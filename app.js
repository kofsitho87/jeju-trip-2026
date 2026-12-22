/* 제주, 서쪽부터 일주일 — app logic (tabs, cards, checks, photos, Kakao Maps) */
(function () {
  "use strict";

  var STORAGE = {
    key: "kakao_map_js_key",
    checks: "jeju2026.checks.v1",
    choices: "jeju2026.choices.v1"
  };

  /* ── storage helpers (never throw) ───────────────────────────── */
  var storageOk = true;
  try {
    var __t = "jeju2026.__test__";
    window.localStorage.setItem(__t, "1");
    window.localStorage.removeItem(__t);
  } catch (err) {
    storageOk = false;
  }

  function storageGetRaw(key) {
    if (!storageOk) return null;
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageGetJson(key, fallback) {
    var raw = storageGetRaw(key);
    if (!raw) return fallback;
    try {
      var v = JSON.parse(raw);
      return (v && typeof v === "object") ? v : fallback;
    } catch (e) { return fallback; }
  }
  function storageSetJson(key, value) {
    if (!storageOk) return;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  /* ── state ───────────────────────────────────────────────────── */
  var state = {
    dayIdx: 0,
    choices: {},
    checks: storageGetJson(STORAGE.checks, {}),
    activeCardId: null
  };

  var mapState = {
    status: "idle", // idle | loading | ready | error
    map: null,
    overlays: [],
    polyline: null,
    watcher: null
  };

  /* ── element refs ────────────────────────────────────────────── */
  var tabsEl = document.getElementById("dayTabs");
  var checksPanelEl = document.querySelector(".checks-panel");
  var checksToggleEl = document.getElementById("checksToggle");
  var checksBodyEl = document.getElementById("checksBody");
  var checksCountEl = document.getElementById("checksCount");
  var storageAlertEl = document.getElementById("storageAlert");
  var routeTitleEl = document.getElementById("routeTitle");
  var choiceToggleEl = document.getElementById("choiceToggle");
  var dayMemoEl = document.getElementById("dayMemo");
  var mapSkyEl = document.getElementById("mapSky");
  var mapWindEl = document.getElementById("mapWind");
  var mapShellEl = document.getElementById("mapShell");
  var mapEl = document.getElementById("map");
  var mapSetupEl = document.getElementById("mapSetup");
  var setupTitleEl = document.getElementById("setupTitle");
  var keyFormEl = document.getElementById("keyForm");
  var keyInputEl = document.getElementById("keyInput");
  var keyErrorEl = document.getElementById("keyError");
  var zoomInEl = document.getElementById("zoomIn");
  var zoomOutEl = document.getElementById("zoomOut");
  var mapAltToggleEl = document.getElementById("mapAltToggle");
  var mapHintEl = document.getElementById("mapHint");
  var cardsEl = document.getElementById("cards");
  var weatherSourceTextEl = document.getElementById("weatherSourceText");

  /* ── tiny helpers ────────────────────────────────────────────── */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  function scrollIntoViewSafe(el, block) {
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: block || "center" });
    } catch (e) {
      el.scrollIntoView();
    }
  }

  function naverUrl(stop) {
    var q = stop.naverQuery || (stop.name + " " + (stop.address || ""));
    return "https://map.naver.com/p/search/" + encodeURIComponent(q.trim());
  }

  function linkHtml(link) {
    var ext = link.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return '<a href="' + esc(link.href) + '"' + ext + ">" + esc(link.label) + "</a>";
  }

  function checkLinksFor(stop) {
    var links = (stop.check && stop.check.links) ? stop.check.links.slice() : [];
    if (!links.length) {
      links.push({ label: "네이버 지도에서 확인 ↗", href: naverUrl(stop), external: true });
    }
    return links;
  }

  /* ── data selectors ──────────────────────────────────────────── */
  function getCounts(day) {
    var confirmed = 0;
    var suggested = 0;
    var check = 0;
    day.stops.forEach(function (stop) {
      if (stop.free || !stop.status) return;
      if (stop.status === "confirmed") confirmed += 1;
      else if (stop.status === "suggested") suggested += 1;
      if (stop.check) check += 1;
    });
    return { confirmed: confirmed, suggested: suggested, check: check };
  }

  function getAllChecks() {
    var items = [];
    TRIP.days.forEach(function (day, dayIdx) {
      day.stops.forEach(function (stop) {
        if (stop.check) items.push({ dayIdx: dayIdx, stop: stop });
      });
    });
    return items;
  }

  function findStop(cardId) {
    for (var d = 0; d < TRIP.days.length; d += 1) {
      var stops = TRIP.days[d].stops;
      for (var s = 0; s < stops.length; s += 1) {
        if (stops[s].cardId === cardId) return { dayIdx: d, stop: stops[s] };
      }
    }
    return null;
  }

  function getChoiceInfo(day, dayIdx) {
    if (!day.choices) return null;
    var groupIds = Object.keys(day.choices);
    if (!groupIds.length) return null;
    var groupId = groupIds[0];
    var grp = day.choices[groupId];
    var chosen = state.choices[dayIdx] && state.choices[dayIdx][groupId];
    var currentOption = null;
    for (var i = 0; i < grp.options.length; i += 1) {
      if (grp.options[i].id === chosen) { currentOption = grp.options[i]; break; }
    }
    if (!currentOption) currentOption = grp.options[0];
    var nextOption = grp.options[0];
    for (var j = 0; j < grp.options.length; j += 1) {
      if (grp.options[j].id !== currentOption.id) { nextOption = grp.options[j]; break; }
    }
    return { group: groupId, groupDef: grp, currentOption: currentOption, nextOption: nextOption };
  }

  function getActiveStops(day, dayIdx) {
    var out = [];
    var num = 0;
    day.stops.forEach(function (stop) {
      var item = Object.assign({}, stop);
      if (!stop.free && !stop.noMap && typeof stop.lat === "number" && typeof stop.lng === "number") {
        num += 1;
        item.num = num;
      } else {
        item.num = null;
      }
      out.push(item);
    });
    return out;
  }

  /* ── choices ─────────────────────────────────────────────────── */
  function initChoices() {
    var stored = storageGetJson(STORAGE.choices, {});
    state.choices = {};
    TRIP.days.forEach(function (day, idx) {
      var dayChoices = {};
      if (day.choices) {
        Object.keys(day.choices).forEach(function (groupId) {
          var grp = day.choices[groupId];
          var saved = stored[idx] && stored[idx][groupId];
          var valid = false;
          for (var i = 0; i < grp.options.length; i += 1) {
            if (grp.options[i].id === saved) { valid = true; break; }
          }
          dayChoices[groupId] = valid ? saved : grp.default;
        });
      }
      state.choices[idx] = dayChoices;
    });
  }

  function saveChoices() {
    storageSetJson(STORAGE.choices, state.choices);
  }

  function setChoice(groupId, optionId) {
    var day = TRIP.days[state.dayIdx];
    if (!day.choices || !day.choices[groupId]) return;
    var ok = false;
    day.choices[groupId].options.forEach(function (o) { if (o.id === optionId) ok = true; });
    if (!ok) return;
    state.choices[state.dayIdx][groupId] = optionId;
    saveChoices();
    state.activeCardId = null;
    renderDay();
  }

  /* ── rendering: tabs ─────────────────────────────────────────── */
  function renderTabs() {
    tabsEl.innerHTML = TRIP.days.map(function (day, idx) {
      var c = getCounts(day);
      var w = day.weather;
      var isHi = w.pop >= 50 || w.wind;
      var active = idx === state.dayIdx;
      var aria = day.dateAria + " " + day.region +
        " 오전 " + w.morning + " 오후 " + w.afternoon +
        " 최저 " + w.min + "도 최고 " + w.max + "도 강수확률 " + w.pop + "%" +
        (w.wind ? " 강한 바람" : "") +
        " 확정 " + c.confirmed + " · 제안 " + c.suggested +
        (c.check ? " 확인 필요 " + c.check + "건" : "");
      return '<button type="button" class="tab' + (active ? " is-active" : "") + '" data-day="' + idx + '" aria-pressed="' + active + '" aria-label="' + esc(aria) + '">' +
        (c.check ? '<span class="tab-check-badge" aria-hidden="true">' + c.check + "</span>" : "") +
        '<span class="tab-dow">' + esc(day.dow) + "</span>" +
        '<span class="tab-date">' + esc(day.date) + "</span>" +
        '<span class="tab-icon" aria-hidden="true">' + esc(w.icon) + "</span>" +
        '<span class="tab-temp">' + w.min + "°/" + w.max + "°</span>" +
        '<span class="tab-pop' + (isHi ? " is-hi" : "") + '">' + w.pop + "%</span>" +
        '<span class="tab-counts">확정 ' + c.confirmed + " · 제안 " + c.suggested + "</span>" +
        "</button>";
    }).join("");
  }

  /* ── rendering: checks panel ─────────────────────────────────── */
  function renderChecksPanel() {
    var items = getAllChecks();
    checksCountEl.textContent = items.length + "건";
    var html = "";
    var lastDay = -1;
    items.forEach(function (item) {
      var dayIdx = item.dayIdx;
      var stop = item.stop;
      var day = TRIP.days[dayIdx];
      if (dayIdx !== lastDay) {
        if (lastDay !== -1) html += "</div>";
        html += '<div class="checks-day-group"><p class="checks-day-title">' +
          esc(day.dateLabel) + " " + esc(day.dow) + "요일 · " + esc(day.region) + "</p>";
        lastDay = dayIdx;
      }
      var checked = !!state.checks[stop.cardId];
      var links = checkLinksFor(stop).map(linkHtml).join("");
      html += '<div class="check-item' + (checked ? " is-checked" : "") + '" data-check-card="' + esc(stop.cardId) + '">' +
        '<input type="checkbox" class="check-box" data-check-id="' + esc(stop.cardId) + '" aria-label="' + esc(stop.name + " — " + stop.check.text) + '"' + (checked ? " checked" : "") + ">" +
        '<div class="check-item-main">' +
          '<button type="button" class="check-item-go" data-goto-card="' + esc(stop.cardId) + '">' +
            '<span class="check-item-text">' + esc(stop.name) + " · " + esc(stop.check.text) + "</span>" +
            '<span class="go-hint">카드로 이동 →</span>' +
          "</button>" +
          '<div class="check-item-meta">' + links + "</div>" +
        "</div>" +
      "</div>";
    });
    if (lastDay !== -1) html += "</div>";
    checksBodyEl.innerHTML = html;
  }

  function setPanelOpen(open) {
    checksToggleEl.setAttribute("aria-expanded", open ? "true" : "false");
    checksBodyEl.hidden = !open;
  }

  function openChecksPanelFromCard(cardEl) {
    setPanelOpen(true);
    var cardId = cardEl ? cardEl.dataset.cardId : null;
    if (cardId) {
      var item = checksBodyEl.querySelector('[data-check-card="' + cardId + '"]');
      if (item) {
        item.classList.add("is-flash");
        setTimeout(function () { item.classList.remove("is-flash"); }, 1400);
        scrollIntoViewSafe(item, "center");
        return;
      }
    }
    scrollIntoViewSafe(checksPanelEl, "start");
  }

  /* ── rendering: cards ────────────────────────────────────────── */
  function cardHtml(stop) {
    var isFree = !!stop.free;
    var statusPill = stop.status === "suggested"
      ? '<span class="pill pill-suggested">제안</span>'
      : (stop.status === "confirmed"
        ? '<span class="pill pill-confirmed">확정</span>'
        : '<span class="pill pill-free">여유</span>');
    var choicePill = stop.choiceBadge ? '<span class="pill pill-choice">' + esc(stop.choiceBadge) + "</span>" : "";
    var checkPill = stop.check ? '<span class="pill pill-check">! 확인 필요 1건</span>' : "";
    var naver = stop.noMap ? "" :
      '<a class="naver-link" href="' + esc(naverUrl(stop)) + '" target="_blank" rel="noopener noreferrer">네이버 지도 ↗</a>';

    var numBtn;
    if (stop.num != null) {
      numBtn = '<button type="button" class="num-btn' + (stop.status === "suggested" ? " is-suggested" : "") +
        '" data-num-card="' + esc(stop.cardId) + '" aria-label="' + stop.num + '번 지도에서 강조">' + stop.num + "</button>";
    } else {
      numBtn = '<span class="num-btn is-free" aria-hidden="true">·</span>';
    }

    var addrRow = stop.noMap ? "" :
      '<div class="addr-row">' +
        '<span class="addr">' + esc(stop.address) + "</span>" +
        '<button type="button" class="copy-btn" data-copy="' + esc(stop.address) + '">주소 복사</button>' +
      "</div>";

    var gallery = (stop.images && stop.images.length)
      ? '<div class="card-gallery" role="group" aria-label="' + esc(stop.name) + ' 사진">' +
        stop.images.map(function (src, idx) {
          var alt = stop.name + " 사진 " + (idx + 1);
          return '<button type="button" class="gallery-btn" data-gallery-card="' + esc(stop.cardId) +
            '" data-gallery-index="' + idx + '" aria-label="' + esc(alt + " 크게 보기") + '">' +
            '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" width="220" height="140">' +
            "</button>";
        }).join("") +
      "</div>"
      : "";

    var hoursLine = stop.hours
      ? '<p class="hours">' + esc(TRIP.meta.dataNote) + " · " + esc(stop.hours) + "</p>"
      : "";
    var verifiedLine = stop.verified
      ? '<p class="verified">✓ ' + esc(stop.verified) + "</p>"
      : "";
    var extraLinks = (stop.links && stop.links.length)
      ? '<p class="extra-links">' + stop.links.map(linkHtml).join("") + "</p>"
      : "";

    var checkRow = "";
    if (stop.check) {
      var checked = !!state.checks[stop.cardId];
      var cLinks = checkLinksFor(stop).map(linkHtml).join("");
      checkRow = '<div class="check-row' + (checked ? " is-checked" : "") + '" data-check-row="' + esc(stop.cardId) + '">' +
        '<label class="check-label">' +
          '<input type="checkbox" class="check-box" data-check-id="' + esc(stop.cardId) + '"' + (checked ? " checked" : "") + ">" +
          "<span>" + esc(stop.check.text) + "</span>" +
        "</label>" +
        '<div class="check-links">' + cLinks + "</div>" +
        '<button type="button" class="to-checks" data-to-checks>↑ 확인 필요 모아보기</button>' +
      "</div>";
    }

    return '<article class="card' + (isFree ? " is-free" : "") + '" id="card-' + esc(stop.cardId) +
      '" data-card-id="' + esc(stop.cardId) + '">' +
      '<div class="card-top">' +
        '<div class="badges">' + statusPill + choicePill + checkPill + "</div>" +
        naver +
      "</div>" +
      '<div class="card-head">' +
        numBtn +
        '<div class="head-text">' +
          '<p class="meta"><time>' + esc(stop.time) + "</time> · " + esc(stop.category) + "</p>" +
          "<h3>" + esc(stop.name) + "</h3>" +
        "</div>" +
      "</div>" +
      addrRow +
      gallery +
      '<p class="desc">' + esc(stop.desc) + "</p>" +
      hoursLine +
      verifiedLine +
      extraLinks +
      checkRow +
    "</article>";
  }

  function renderCards(day, stops) {
    cardsEl.innerHTML = stops.map(cardHtml).join("");
  }

  /* ── rendering: day ──────────────────────────────────────────── */
  function renderDay() {
    var day = TRIP.days[state.dayIdx];
    routeTitleEl.textContent = day.route;
    dayMemoEl.textContent = day.memo || "";

    mapSkyEl.textContent = "오전 " + day.weather.morning + " → 오후 " + day.weather.afternoon;
    mapWindEl.textContent = "강수 " + day.weather.pop + "%" + (day.weather.wind ? " · 강한 바람" : "");

    choiceToggleEl.hidden = true;
    choiceToggleEl.textContent = "";
    mapAltToggleEl.hidden = true;
    mapAltToggleEl.textContent = "";
    mapHintEl.hidden = false;

    var activeStops = getActiveStops(day, state.dayIdx);
    renderCards(day, activeStops);
    drawMap(activeStops);

    if (state.activeCardId && document.getElementById("card-" + state.activeCardId)) {
      var card = document.getElementById("card-" + state.activeCardId);
      if (card) card.classList.add("is-active");
      syncPinActive(state.activeCardId);
    }
  }

  /* ── card / pin focus ────────────────────────────────────────── */
  function syncPinActive(cardId) {
    var pins = document.querySelectorAll(".map-pin");
    for (var i = 0; i < pins.length; i += 1) {
      var on = pins[i].getAttribute("data-card-id") === cardId;
      pins[i].classList.toggle("is-active", on);
    }
  }

  function highlightCard(cardId, opts) {
    opts = opts || {};
    var card = document.getElementById("card-" + cardId);
    if (!card) return;
    var prev = document.querySelectorAll(".card.is-active");
    for (var i = 0; i < prev.length; i += 1) prev[i].classList.remove("is-active");
    card.classList.add("is-active");
    state.activeCardId = cardId;
    syncPinActive(cardId);
    if (opts.scroll) scrollIntoViewSafe(card, "center");
  }

  function focusMarker(cardId) {
    var loc = findStop(cardId);
    if (!loc) return;
    var stop = loc.stop;
    highlightCard(cardId, { scroll: false });
    if (mapState.map && typeof stop.lat === "number" && window.kakao && window.kakao.maps) {
      try {
        var pos = new window.kakao.maps.LatLng(stop.lat, stop.lng);
        if (mapState.map.getLevel() > 5) mapState.map.setLevel(5);
        mapState.map.panTo(pos);
        if (window.matchMedia("(max-width: 900px)").matches) {
          scrollIntoViewSafe(mapShellEl, "center");
        }
      } catch (e) { /* ignore */ }
    }
  }

  function navigateToCard(cardId) {
    var loc = findStop(cardId);
    if (!loc) return;
    var dayChanged = state.dayIdx !== loc.dayIdx;
    var choiceChanged = false;
    if (dayChanged) {
      state.dayIdx = loc.dayIdx;
      state.activeCardId = null;
    }
    if (loc.stop.choice) {
      var g = loc.stop.choice.group;
      var cur = state.choices[state.dayIdx] && state.choices[state.dayIdx][g];
      if (cur !== loc.stop.choice.id) {
        state.choices[state.dayIdx][g] = loc.stop.choice.id;
        saveChoices();
        choiceChanged = true;
      }
    }
    setPanelOpen(false);
    if (dayChanged) {
      renderTabs();
      renderDay();
    } else if (choiceChanged) {
      renderDay();
    }
    window.requestAnimationFrame(function () {
      highlightCard(cardId, { scroll: true });
    });
  }

  /* ── check checkbox sync ─────────────────────────────────────── */
  function saveChecks() {
    storageSetJson(STORAGE.checks, state.checks);
  }

  function syncCheckUI(cardId) {
    var checked = !!state.checks[cardId];
    var boxes = document.querySelectorAll('input[data-check-id="' + cardId + '"]');
    for (var i = 0; i < boxes.length; i += 1) boxes[i].checked = checked;
    var row = document.querySelector('[data-check-row="' + cardId + '"]');
    if (row) row.classList.toggle("is-checked", checked);
    var item = checksBodyEl.querySelector('[data-check-card="' + cardId + '"]');
    if (item) item.classList.toggle("is-checked", checked);
  }

  /* ── photo lightbox ──────────────────────────────────────────── */
  var lightbox = { el: null, imgEl: null, nameEl: null, countEl: null, prevEl: null, nextEl: null, items: [], idx: 0, name: "", lastFocus: null, swipeJust: false };

  function ensureLightbox() {
    if (lightbox.el) return lightbox.el;
    var el = document.createElement("div");
    el.className = "lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "사진 크게 보기");
    el.hidden = true;
    el.innerHTML =
      '<figure class="lightbox-figure">' +
        '<img class="lightbox-img" alt="">' +
        '<figcaption class="lightbox-cap"><span class="lightbox-name"></span> <span class="lightbox-count"></span></figcaption>' +
      "</figure>" +
      '<button type="button" class="lightbox-close" aria-label="닫기">×</button>' +
      '<button type="button" class="lightbox-nav lightbox-prev" aria-label="이전 사진">‹</button>' +
      '<button type="button" class="lightbox-nav lightbox-next" aria-label="다음 사진">›</button>';
    document.body.appendChild(el);
    lightbox.el = el;
    lightbox.imgEl = el.querySelector(".lightbox-img");
    lightbox.nameEl = el.querySelector(".lightbox-name");
    lightbox.countEl = el.querySelector(".lightbox-count");
    lightbox.prevEl = el.querySelector(".lightbox-prev");
    lightbox.nextEl = el.querySelector(".lightbox-next");

    el.addEventListener("click", function (e) {
      if (lightbox.swipeJust) return;
      if (e.target.closest(".lightbox-prev")) { stepLightbox(-1); return; }
      if (e.target.closest(".lightbox-next")) { stepLightbox(1); return; }
      closeLightbox();
    });

    var startX = null, startY = null;
    el.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var t = e.changedTouches && e.changedTouches[0];
      var dx = t ? t.clientX - startX : 0;
      var dy = t ? t.clientY - startY : 0;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        lightbox.swipeJust = true;
        setTimeout(function () { lightbox.swipeJust = false; }, 450);
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
      if (el.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    });
    return el;
  }

  function showLightboxItem() {
    var src = lightbox.items[lightbox.idx];
    var alt = lightbox.name + " 사진 " + (lightbox.idx + 1);
    lightbox.imgEl.src = src;
    lightbox.imgEl.alt = alt;
    lightbox.nameEl.textContent = lightbox.name;
    lightbox.countEl.textContent = (lightbox.idx + 1) + " / " + lightbox.items.length;
    var multi = lightbox.items.length > 1;
    lightbox.prevEl.hidden = !multi;
    lightbox.nextEl.hidden = !multi;
  }

  function openLightbox(cardId, index) {
    var loc = findStop(cardId);
    if (!loc || !loc.stop.images || !loc.stop.images.length) return;
    var el = ensureLightbox();
    lightbox.items = loc.stop.images.slice();
    lightbox.name = loc.stop.name;
    lightbox.idx = Math.max(0, Math.min(lightbox.items.length - 1, index || 0));
    lightbox.lastFocus = document.activeElement;
    showLightboxItem();
    el.hidden = false;
    document.body.classList.add("lightbox-open");
    var closeBtn = el.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox.el || lightbox.el.hidden) return;
    lightbox.el.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lightbox.lastFocus && typeof lightbox.lastFocus.focus === "function") {
      try { lightbox.lastFocus.focus(); } catch (e) { /* ignore */ }
    }
    lightbox.lastFocus = null;
  }

  function stepLightbox(dir) {
    if (!lightbox.items.length) return;
    lightbox.idx = (lightbox.idx + dir + lightbox.items.length) % lightbox.items.length;
    showLightboxItem();
  }

  /* ── copy address ────────────────────────────────────────────── */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function handleCopy(btn) {
    var text = btn.getAttribute("data-copy") || "";
    copyText(text).then(function (ok) {
      var prev = btn.textContent;
      btn.textContent = ok ? "복사됨 ✓" : "복사 실패";
      btn.classList.toggle("is-done", ok);
      setTimeout(function () {
        btn.textContent = prev;
        btn.classList.remove("is-done");
      }, 1500);
    });
  }

  /* ── Kakao Maps SDK ──────────────────────────────────────────── */
  function getKakaoKey() {
    var winKey = "";
    try { winKey = String(window.KAKAO_MAP_JS_KEY || "").trim(); } catch (e) { winKey = ""; }
    var storedKey = (storageGetRaw(STORAGE.key) || "").trim();
    return winKey || storedKey;
  }

  function showMapSetup(mode, message) {
    mapShellEl.classList.add("is-unready");
    mapSetupEl.hidden = false;
    if (mode === "error") {
      setupTitleEl.textContent = "지도를 불러오지 못했어요";
      keyErrorEl.hidden = false;
      keyErrorEl.textContent = message || "키 값과 도메인 등록을 확인한 뒤 다시 시도해 주세요.";
    } else {
      setupTitleEl.textContent = "카카오 지도를 켜려면 JavaScript 키가 필요해요";
      keyErrorEl.hidden = true;
      keyErrorEl.textContent = "";
    }
    keyInputEl.value = "";
  }

  function startKakaoSdk(key) {
    mapState.status = "loading";
    mapShellEl.classList.add("is-unready");
    mapSetupEl.hidden = true;

    var finished = false;
    function fail(message) {
      if (finished || mapState.status === "ready") return;
      finished = true;
      clearTimeout(mapState.watcher);
      mapState.status = "error";
      showMapSetup("error", message);
    }
    function succeed() {
      if (finished) return;
      finished = true;
      clearTimeout(mapState.watcher);
      mapState.status = "ready";
      mapShellEl.classList.remove("is-unready");
      mapSetupEl.hidden = true;
      initKakaoMap();
    }

    clearTimeout(mapState.watcher);
    mapState.watcher = setTimeout(function () {
      if (mapState.status === "loading") {
        fail("지도 서버 응답이 없어요. 키 값과 도메인 등록을 확인한 뒤 다시 시도해 주세요.");
      }
    }, 8000);

    function boot() {
      try {
        if (window.kakao && window.kakao.maps && typeof window.kakao.maps.load === "function") {
          window.kakao.maps.load(function () { succeed(); });
        } else {
          fail("카카오 지도 스크립트를 불러오지 못했어요. 키 값과 도메인 등록을 확인해 주세요.");
        }
      } catch (err) {
        fail("카카오 지도를 초기화하지 못했어요. 키 값과 도메인 등록을 확인해 주세요.");
      }
    }

    if (window.kakao && window.kakao.maps && typeof window.kakao.maps.load === "function") {
      boot();
      return;
    }

    var old = document.getElementById("kakao-maps-sdk");
    if (old) old.parentNode.removeChild(old);

    var script = document.createElement("script");
    script.id = "kakao-maps-sdk";
    script.async = true;
    script.src = "https://dapi.kakao.com/v2/maps/sdk.js?appkey=" + encodeURIComponent(key) + "&autoload=false";
    script.onload = function () { boot(); };
    script.onerror = function () {
      fail("카카오 지도 스크립트를 불러오지 못했어요. 키 값과 도메인 등록을 확인해 주세요.");
    };
    document.head.appendChild(script);
  }

  function initKakaoMap() {
    try {
      var kakao = window.kakao;
      mapState.map = new kakao.maps.Map(mapEl, {
        center: new kakao.maps.LatLng(33.45, 126.55),
        level: 9
      });

      if (window.ResizeObserver) {
        var lastW = mapShellEl.clientWidth;
        var resizeTimer = null;
        var ro = new ResizeObserver(function () {
          var w = mapShellEl.clientWidth;
          if (Math.abs(w - lastW) < 2) return;
          lastW = w;
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(function () {
            if (!mapState.map) return;
            try { if (typeof mapState.map.relayout === "function") mapState.map.relayout(); } catch (e) {}
            drawMap(getActiveStops(TRIP.days[state.dayIdx], state.dayIdx));
          }, 180);
        });
        ro.observe(mapShellEl);
      }

      renderDay();
    } catch (err) {
      mapState.status = "error";
      showMapSetup("error", "카카오 지도를 초기화하지 못했어요. 키 값과 도메인 등록을 확인해 주세요.");
    }
  }

  function drawMap(stops) {
    if (mapState.status !== "ready" || !mapState.map || !window.kakao || !window.kakao.maps) return;
    var kakao = window.kakao;

    for (var i = 0; i < mapState.overlays.length; i += 1) {
      try { mapState.overlays[i].overlay.setMap(null); } catch (e) {}
    }
    mapState.overlays = [];
    if (mapState.polyline) {
      try { mapState.polyline.setMap(null); } catch (e) {}
      mapState.polyline = null;
    }

    var pts = [];
    stops.forEach(function (stop) {
      if (stop.num == null || typeof stop.lat !== "number" || typeof stop.lng !== "number") return;
      var pos = new kakao.maps.LatLng(stop.lat, stop.lng);
      pts.push(pos);

      var wrap = document.createElement("div");
      wrap.className = "pin-wrap";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-pin" + (stop.status === "suggested" ? " is-suggested" : "");
      btn.setAttribute("data-card-id", stop.cardId);
      btn.setAttribute("aria-label", stop.num + "번 " + stop.name + " — 카드로 이동");
      btn.innerHTML = '<span class="pin-num">' + stop.num + "</span>" +
        (stop.check ? '<span class="pin-bang" aria-hidden="true">!</span>' : "");
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        highlightCard(stop.cardId, { scroll: true });
      });
      wrap.appendChild(btn);

      var overlay = new kakao.maps.CustomOverlay({
        position: pos,
        content: wrap,
        clickable: true,
        xAnchor: 0.5,
        yAnchor: 1.0,
        zIndex: 3
      });
      overlay.setMap(mapState.map);
      mapState.overlays.push({ overlay: overlay, el: btn, cardId: stop.cardId, pos: pos });
    });

    if (pts.length > 1) {
      mapState.polyline = new kakao.maps.Polyline({
        path: pts,
        strokeWeight: 2.5,
        strokeColor: "#14695a",
        strokeOpacity: 0.85,
        strokeStyle: "dashed",
        map: mapState.map
      });
    }

    if (pts.length === 1) {
      mapState.map.setCenter(pts[0]);
      mapState.map.setLevel(4);
    } else if (pts.length > 1) {
      var bounds = new kakao.maps.LatLngBounds();
      pts.forEach(function (p) { bounds.extend(p); });
      mapState.map.setBounds(bounds);
    }

    if (state.activeCardId) syncPinActive(state.activeCardId);
  }

  /* ── events ──────────────────────────────────────────────────── */
  function switchDay(idx) {
    if (idx < 0 || idx >= TRIP.days.length || idx === state.dayIdx) return;
    state.dayIdx = idx;
    state.activeCardId = null;
    renderTabs();
    renderDay();
  }

  function bindEvents() {
    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-day]");
      if (!btn) return;
      switchDay(Number(btn.getAttribute("data-day")));
    });

    tabsEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var cur = e.target.closest("button[data-day]");
      if (!cur) return;
      e.preventDefault();
      var dir = e.key === "ArrowRight" ? 1 : -1;
      var nextIdx = (Number(cur.getAttribute("data-day")) + dir + TRIP.days.length) % TRIP.days.length;
      switchDay(nextIdx);
      var nextBtn = tabsEl.querySelector('button[data-day="' + nextIdx + '"]');
      if (nextBtn) nextBtn.focus();
    });

    checksToggleEl.addEventListener("click", function () {
      var open = checksToggleEl.getAttribute("aria-expanded") === "true";
      setPanelOpen(!open);
    });

    checksBodyEl.addEventListener("click", function (e) {
      var go = e.target.closest("button[data-goto-card]");
      if (!go) return;
      navigateToCard(go.getAttribute("data-goto-card"));
    });

    choiceToggleEl.addEventListener("click", function () {
      var info = getChoiceInfo(TRIP.days[state.dayIdx], state.dayIdx);
      if (!info) return;
      setChoice(info.group, info.nextOption.id);
    });

    mapAltToggleEl.addEventListener("click", function () {
      var info = getChoiceInfo(TRIP.days[state.dayIdx], state.dayIdx);
      if (!info) return;
      setChoice(info.group, info.nextOption.id);
    });

    cardsEl.addEventListener("click", function (e) {
      var numBtn = e.target.closest("button[data-num-card]");
      if (numBtn) { focusMarker(numBtn.getAttribute("data-num-card")); return; }
      var copyBtn = e.target.closest("button[data-copy]");
      if (copyBtn) { handleCopy(copyBtn); return; }
      var galleryBtn = e.target.closest("button[data-gallery-index]");
      if (galleryBtn) {
        openLightbox(galleryBtn.getAttribute("data-gallery-card"), Number(galleryBtn.getAttribute("data-gallery-index")));
        return;
      }
      var toChecks = e.target.closest("button[data-to-checks]");
      if (toChecks) {
        openChecksPanelFromCard(toChecks.closest(".card"));
        return;
      }
    });

    document.addEventListener("change", function (e) {
      var cb = e.target.closest ? e.target.closest('input[data-check-id]') : null;
      if (!cb) return;
      var cardId = cb.getAttribute("data-check-id");
      if (cb.checked) state.checks[cardId] = true;
      else delete state.checks[cardId];
      saveChecks();
      syncCheckUI(cardId);
    });

    zoomInEl.addEventListener("click", function () {
      if (!mapState.map) return;
      var lvl = mapState.map.getLevel();
      if (lvl > 1) mapState.map.setLevel(lvl - 1);
    });
    zoomOutEl.addEventListener("click", function () {
      if (!mapState.map) return;
      var lvl = mapState.map.getLevel();
      if (lvl < 14) mapState.map.setLevel(lvl + 1);
    });

    keyFormEl.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = keyInputEl.value.trim();
      if (!val) {
        keyErrorEl.hidden = false;
        keyErrorEl.textContent = "카카오 JavaScript 키를 붙여넣어 주세요.";
        keyInputEl.focus();
        return;
      }
      try { window.localStorage.setItem(STORAGE.key, val); } catch (err) { /* still try loading */ }
      if (mapState.status === "error") {
        window.location.reload();
        return;
      }
      startKakaoSdk(val);
    });
  }

  /* ── init ────────────────────────────────────────────────────── */
  function init() {
    if (!storageOk) storageAlertEl.hidden = false;
    if (weatherSourceTextEl) weatherSourceTextEl.textContent = TRIP.meta.weatherSource;

    initChoices();
    renderTabs();
    renderChecksPanel();
    bindEvents();
    renderDay();
    setupMap();
  }

  function setupMap() {
    var key = getKakaoKey();
    if (!key) {
      showMapSetup("setup");
      return;
    }
    startKakaoSdk(key);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
