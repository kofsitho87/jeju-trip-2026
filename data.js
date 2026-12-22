/* 제주 여행 확정 일정표 (2026-12-23 ~ 2026-12-29)
 * 출처: documents/제주-여행-확정-일정표-2026-12.md (2026-12-22 저장)
 * 좌표: maps CLI로 장소명·도로명주소를 대조해 확인한 좌표 (제주도 내 lat 33.1–33.6, lng 126.1–127.0)
 * 개인정보(실명·예약번호·연락처) 없음. 공개 장소 정보만 포함.
 */
const TRIP = {
  meta: {
    eyebrow: "JEJU / 2026. 12. 23 — 29",
    title: "제주, 서쪽부터 일주일",
    updated: "2026. 12. 22 기준",
    dataNote: "12/22 자료",
    weatherSource: "2026-12-22 기준 예보 · 제주 여행 확정 일정표",
    weatherLegend: "최저/최고 · 강수확률"
  },

  days: [
    /* ───────────── 12/23 (수) · 한경 ───────────── */
    {
      id: "1223",
      dow: "수",
      date: "23",
      dateLabel: "12/23",
      dateAria: "12월 23일",
      region: "한경",
      route: "제주시 → 새별오름 → 한경",
      memo: "저녁은 혼저 금능과 찰리스 중 한 곳만 감.",
      weather: { min: 7, max: 13, morning: "흐림", afternoon: "흐림", pop: 30, wind: true, icon: "☁️" },
      choices: {
        dinner: {
          default: "honjeo",
          options: [
            { id: "honjeo", label: "혼저 · 금능", toggle: "찰리스로 변경" },
            { id: "charlis", label: "찰리스 한림협재본점", toggle: "혼저로 변경" }
          ]
        }
      },
      stops: [
        {
          cardId: "1223-01",
          time: "11:15",
          category: "교통",
          name: "제주국제공항",
          address: "제주시 공항로 2",
          lat: 33.506840,
          lng: 126.492723,
          status: "confirmed",
          desc: "위탁 수하물 15kg 수령 후 1층 5번 게이트 → 렌터카하우스 8구역 9번 셔틀(7~10분).",
          images: ["images/1223-01-1.jpg", "images/1223-01-2.jpg", "images/1223-01-3.jpg"],
          hours: "에어서울 RS6407 · 김포 09:55 → 제주 11:15 · 2인 발권 완료",
          phone: "1661-2626"
        },
        {
          cardId: "1223-02",
          time: "12:00",
          category: "교통",
          name: "제주마음렌트카",
          address: "제주시 서해안로 620-13",
          lat: 33.515549,
          lng: 126.503401,
          status: "confirmed",
          desc: "스포티지 휘발유 차량 인수 완료 예상. 제2운전자 무료 등록 시 실물 면허증 필수. 모바일·사진 불가.",
          images: ["images/1223-02-1.jpg", "images/1223-02-2.jpg", "images/1223-02-3.jpg"],
          hours: "12/23 11:30 예약, 12:00 인수 예상 · 12/29 11:30 반납",
          phone: "064-747-6869"
        },
        {
          cardId: "1223-03",
          time: "12:25",
          category: "식당",
          name: "도토리키친 본점",
          address: "제주시 북성로 59 1층",
          lat: 33.515388,
          lng: 126.518617,
          status: "confirmed",
          desc: "청귤소바 점심. 대기가 길면 일행 한 명이 새우리 포장을 먼저 다녀오는 방법도 있어요.",
          images: ["images/1223-03-1.jpg", "images/1223-03-2.jpg", "images/1223-03-3.jpg", "images/1223-03-4.jpg", "images/1223-03-5.jpg", "images/1223-03-6.jpg", "images/1223-03-7.jpg", "images/1223-03-8.jpg"],
          hours: "매일 11:00–17:00 · 휴게 공지 없음 · 주문 마감 16:30",
          verified: "12:25 점심 가능 · 사전 예약 없이 현장 접수",
          phone: "0507-1463-1021"
        },
        {
          cardId: "1223-04",
          time: "13:30",
          category: "식당",
          name: "제주시 새우리",
          address: "제주시 무근성7길 24",
          lat: 33.514601,
          lng: 126.520754,
          status: "confirmed",
          desc: "도토리키친에서 걸어서 딱새우김밥 포장. 주문 대기를 감안해 13:50까지 차로 돌아와요.",
          images: ["images/1223-04-1.jpg", "images/1223-04-2.jpg", "images/1223-04-3.jpg", "images/1223-04-4.jpg", "images/1223-04-5.jpg", "images/1223-04-6.jpg", "images/1223-04-7.jpg", "images/1223-04-8.jpg"],
          hours: "매일 09:00–19:30 · 별도 휴게·주문 마감 미표기 · 재료 소진 시 종료",
          verified: "13:30 영업 시간 내 · 현장 주문 가능, 예약 선택",
          phone: "064-900-2527"
        },
        {
          cardId: "1223-05",
          time: "14:05",
          category: "식당",
          name: "아베베베이커리 제주점",
          address: "제주시 동문로6길 4",
          lat: 33.512658,
          lng: 126.528795,
          status: "confirmed",
          desc: "동문시장 도넛 포장. 주차·줄서기 포함 30분 배정. 14:35 출발을 목표로 하고 줄이 길면 한 명이 주차를 맡아요.",
          images: ["images/1223-05-1.jpg", "images/1223-05-2.jpg", "images/1223-05-3.jpg", "images/1223-05-4.jpg", "images/1223-05-5.jpg", "images/1223-05-6.jpg", "images/1223-05-7.jpg", "images/1223-05-8.jpg"],
          hours: "매일 09:30–20:30 · 별도 휴게·주문 마감 미표기",
          verified: "14:05 영업 시간 내 · 현장 구매와 예약 가능",
          phone: "010-8857-0750"
        },
        {
          cardId: "1223-06",
          time: "15:35",
          category: "관광",
          name: "새별오름",
          address: "제주시 애월읍 봉성리 산59-8",
          lat: 33.366274,
          lng: 126.357616,
          status: "confirmed",
          desc: "동문시장부터 차로 50~60분 예상. 정상까지 약 20~30분, 16:40 하산 완료 목표. 16시 이후 도착하거나 강풍이면 정상 대신 입구 억새길만 걸어요.",
          images: ["images/1223-06-1.jpg", "images/1223-06-2.jpg", "images/1223-06-3.jpg", "images/1223-06-4.jpg", "images/1223-06-5.jpg", "images/1223-06-6.jpg", "images/1223-06-7.jpg"],
          hours: "야외 탐방 · 일몰 약 17:25 · 별도 예약·주문 해당 없음"
        },
        {
          cardId: "1223-07",
          time: "17:10",
          category: "카페",
          name: "플로웨이브",
          address: "제주시 한림읍 장원길 63-12",
          lat: 33.413538,
          lng: 126.282348,
          status: "confirmed",
          desc: "낙화놀이 라바플라워 관람 희망. 1인 1메뉴 주문 후 팔찌 수령. 일반석은 일찍 자리 잡고 전용 룸은 별도 예약해요. 우천·강풍 시 취소 가능. 당일 @flowave_jeju DM 또는 네이버 톡톡으로 확인하세요.",
          images: ["images/1223-07-1.jpg", "images/1223-07-2.jpg", "images/1223-07-3.jpg", "images/1223-07-4.jpg", "images/1223-07-5.jpg", "images/1223-07-6.jpg", "images/1223-07-7.jpg", "images/1223-07-8.jpg"],
          hours: "연중무휴 16:00–22:00 · 휴게 공지 없음 · 주문 마감 21:00 · 17:10 일반석 현장 이용 가능, 전용 룸 별도 예약",
          phone: "0507-1305-9367",
          check: {
            text: "23일 낙화놀이 진행 여부와 시각 문의",
            links: [
              { label: "전화 0507-1305-9367", href: "tel:0507-1305-9367" },
              { label: "당일 인스타 DM ↗", href: "https://instagram.com/flowave_jeju", external: true }
            ]
          }
        },
        {
          cardId: "1223-08a",
          time: "19:35",
          category: "식당",
          name: "혼저 · 금능",
          naverQuery: "혼저 흑돼지 제주 한림",
          address: "제주시 한림읍 한림로 158",
          lat: 33.385742,
          lng: 126.224919,
          status: "confirmed",
          choice: { group: "dinner", id: "honjeo" },
          choiceBadge: "저녁 후보 A · 택1",
          desc: "저녁 후보 A · 흑돼지. 카페에서 약 20~25분으로 찰리스보다 멀지만 한경 숙소에 가까워요. 20:55 출발 목표.",
          images: ["images/1223-08a-1.jpg", "images/1223-08a-2.jpg", "images/1223-08a-3.jpg", "images/1223-08a-4.jpg", "images/1223-08a-5.jpg", "images/1223-08a-6.jpg", "images/1223-08a-7.jpg"],
          hours: "수 12:00–22:00 · 휴게 15:00–16:30 · 주문 마감 21:00",
          verified: "19:35 휴게 종료 후 · 현장 방문과 네이버 예약 가능",
          phone: "0507-1362-9173"
        },
        {
          cardId: "1223-08b",
          time: "19:20",
          category: "식당",
          name: "찰리스 한림협재본점",
          address: "제주시 한림읍 사가동길 2",
          lat: 33.415579,
          lng: 126.263483,
          status: "confirmed",
          choice: { group: "dinner", id: "charlis" },
          choiceBadge: "저녁 후보 B · 택1",
          desc: "저녁 후보 B · 갈치파스타와 피자. 카페에서 약 10분으로 가깝지만 숙소까지는 멀어 20:40 출발 목표.",
          images: ["images/1223-08b-1.jpg", "images/1223-08b-2.jpg", "images/1223-08b-3.jpg", "images/1223-08b-4.jpg", "images/1223-08b-5.jpg", "images/1223-08b-6.jpg", "images/1223-08b-7.jpg", "images/1223-08b-8.jpg"],
          hours: "수 11:30–22:00 · 월 2회 비정기 휴무, 23일 휴무 공지 없음 · 후기상 주문 마감 21:00 · 네이버 예약 가능",
          phone: "010-6774-4531",
          check: {
            text: "23일 19:20 사전 예약 필수 여부",
            links: [{ label: "전화 010-6774-4531", href: "tel:010-6774-4531" }]
          }
        },
        {
          cardId: "1223-09",
          time: "21:20",
          category: "숙소",
          name: "제주의 나무야2",
          naverQuery: "제주시 한경면 금등4길 138-1",
          address: "제주시 한경면 금등4길 138-1",
          lat: 33.350680,
          lng: 126.196930,
          status: "confirmed",
          desc: "뒷집 1층 안쪽 현관. 한경까지 야간 운전은 혼저에서 약 20~25분, 찰리스에서 약 30~40분 예상. 공연이나 식사가 길어지면 입실이 늦어져요.",
          images: ["images/1223-09-1.jpg", "images/1223-09-2.jpg", "images/1223-09-3.jpg", "images/1223-09-4.jpg", "images/1223-09-5.jpg", "images/1223-09-6.jpg", "images/1223-09-7.jpg", "images/1223-09-8.jpg"],
          hours: "12/23–24 · 3인 예약 · 16:00 이후 입실 · 11:00 이전 퇴실"
        }
      ]
    },

    /* ───────────── 12/24 (목) · 서귀포·남원 ───────────── */
    {
      id: "1224",
      dow: "목",
      date: "24",
      dateLabel: "12/24",
      dateAria: "12월 24일",
      region: "서귀포·남원",
      route: "한경 → 안덕 → 1100로 → 남원",
      memo: "희망 순서예요. 차를 먼저 마시려면 13:20 회수다옥 → 16:00 마켓 → 19:30 남원 숙소로 바꾸면 됩니다.",
      weather: { min: 8, max: 14, morning: "맑음", afternoon: "구름많음", pop: 20, wind: false, icon: "⛅" },
      stops: [
        {
          cardId: "1224-01",
          time: "10:30",
          category: "숙소",
          name: "제주의 나무야2",
          naverQuery: "제주시 한경면 금등4길 138-1",
          address: "제주시 한경면 금등4길 138-1",
          lat: 33.350680,
          lng: 126.196930,
          status: "confirmed",
          desc: "뒷집 1층 안쪽 현관 · 10:30 퇴실 후 조수리 이동.",
          images: ["images/1223-09-1.jpg", "images/1223-09-2.jpg", "images/1223-09-3.jpg", "images/1223-09-4.jpg", "images/1223-09-5.jpg", "images/1223-09-6.jpg", "images/1223-09-7.jpg", "images/1223-09-8.jpg"],
          hours: "12/23–24 · 3인 예약 · 16:00 이후 입실 · 11:00 이전 퇴실"
        },
        {
          cardId: "1224-02",
          time: "11:00",
          category: "식당",
          name: "숨비식탁",
          address: "제주시 한경면 낙수로 21 1층",
          lat: 33.333547,
          lng: 126.226540,
          status: "confirmed",
          desc: "아점 · 전날까지 네이버 예약 권장. 예약 인원에 맞춰 준비하므로 현장 방문은 전화 문의 후 결정. 식사 후 마켓 개장까지 자유시간.",
          images: ["images/1224-02-1.jpg", "images/1224-02-2.jpg", "images/1224-02-3.jpg", "images/1224-02-4.jpg", "images/1224-02-5.jpg", "images/1224-02-6.jpg"],
          hours: "화~토 11:00–15:00 · 일·월 및 물질일 휴무 · 주문 마감 14:50 · 네이버 예약 가능",
          check: {
            text: "24일 물질 휴무·11시 예약을 전날 확인",
            links: []
          }
        },
        {
          cardId: "1224-03",
          time: "16:00",
          category: "관광",
          name: "바이나흐튼 크리스마스 마켓",
          address: "서귀포시 안덕면 평화로 654",
          lat: 33.291312,
          lng: 126.327799,
          status: "confirmed",
          desc: "야외 마켓 무료, 박물관은 별도 1,000원. 이브 혼잡 감안 15시부터 주차 여유. 희망 순서면 16:15 바로 출발해야 차 주문 가능할 수 있어요.",
          images: ["images/1224-03-1.jpg", "images/1224-03-2.jpg", "images/1224-03-3.jpg", "images/1224-03-4.jpg", "images/1224-03-5.jpg", "images/1224-03-6.jpg", "images/1224-03-7.jpg", "images/1224-03-8.jpg"],
          hours: "2026.11.21~12.25 매일 16:00–20:00 · 12.26~2027.01.03 14:00–18:00",
          phone: "010-4602-7976"
        },
        {
          cardId: "1224-04",
          time: "16:55",
          category: "식당",
          name: "회수다옥",
          address: "서귀포시 1100로 453-38",
          lat: 33.286261,
          lng: 126.450856,
          status: "confirmed",
          desc: "마켓에서 약 30~40분 예상. 한상차림은 예약 없이 가능하나 늦으면 대기 중 마감 가능. 프리미엄 맛김차림은 사전 예약 필수라 차 먼저 코스 추천.",
          images: ["images/1224-04-1.jpg", "images/1224-04-2.jpg", "images/1224-04-3.jpg", "images/1224-04-4.jpg", "images/1224-04-5.jpg", "images/1224-04-6.jpg", "images/1224-04-7.jpg", "images/1224-04-8.jpg"],
          hours: "연중무휴 · 관광공사 09:30–17:30(주문 17:00), 네이버 09:30–18:00(주문 17:30)",
          phone: "064-739-2794",
          check: {
            text: "24일 주문 마감이 17시인지 17시 30분인지 확인",
            links: [{ label: "전화 064-739-2794", href: "tel:064-739-2794" }]
          }
        },
        {
          cardId: "1224-05",
          time: "18:50",
          category: "숙소",
          name: "남원 쉬멍스파 201호",
          naverQuery: "제주 서귀포시 남원읍 태수로143번길 132-30",
          address: "서귀포시 남원읍 태수로143번길 132-30",
          lat: 33.289788,
          lng: 126.725304,
          status: "confirmed",
          desc: "체크인 · 객실 내 개인 온수 스파, 수영장 없음.",
          images: ["images/1224-05-1.jpg", "images/1224-05-2.jpg", "images/1224-05-3.jpg", "images/1224-05-4.jpg", "images/1224-05-5.jpg", "images/1224-05-6.jpg"],
          hours: "12/24–26 · 3인 예약 · 16:00–23:00 입실 · 11:00 이전 퇴실 · 부지 내 무료 공용 주차"
        }
      ]
    },

    /* ───────────── 12/25 (금) · 서귀포·남원 ───────────── */
    {
      id: "1225",
      dow: "금",
      date: "25",
      dateLabel: "12/25",
      dateAria: "12월 25일",
      region: "서귀포·남원",
      route: "남원 → 서귀포 시내 → 남원",
      memo: "숙소 출발과 복귀만 확정이고, [제안] 표시는 아직 정하지 않은 곳이에요.",
      weather: { min: 8, max: 11, morning: "한때 비", afternoon: "비", pop: 60, wind: true, icon: "🌧️" },
      stops: [
        {
          cardId: "1225-01",
          time: "09:25",
          category: "숙소",
          name: "남원 쉬멍스파 201호",
          naverQuery: "제주 서귀포시 남원읍 태수로143번길 132-30",
          address: "서귀포시 남원읍 태수로143번길 132-30",
          lat: 33.289788,
          lng: 126.725304,
          status: "confirmed",
          desc: "비가 오면 실내 위주로 움직이는 3인 일정.",
          images: ["images/1224-05-1.jpg", "images/1224-05-2.jpg", "images/1224-05-3.jpg", "images/1224-05-4.jpg", "images/1224-05-5.jpg", "images/1224-05-6.jpg"],
          hours: "12/24–26 · 3인 예약 · 16:00–23:00 입실 · 11:00 이전 퇴실 · 부지 내 무료 공용 주차"
        },
        {
          cardId: "1225-02",
          time: "10:00",
          category: "관광",
          name: "서귀포 감귤박물관",
          address: "서귀포시 효돈순환로 441",
          lat: 33.271562,
          lng: 126.607467,
          status: "suggested",
          desc: "오전 · 실내 전시와 온실 위주 관람. 11:30 출발.",
          images: ["images/1225-02-1.jpg", "images/1225-02-2.jpg", "images/1225-02-3.jpg", "images/1225-02-4.jpg", "images/1225-02-5.jpg", "images/1225-02-6.jpg", "images/1225-02-7.jpg"],
          hours: "09:00–18:00 · 17:30 입장 마감 · 1월 1일, 설·추석 연휴 휴무",
          phone: "064-760-6398"
        },
        {
          cardId: "1225-03",
          time: "12:00",
          category: "식당",
          name: "네거리식당",
          address: "서귀포시 서문로29번길 20",
          lat: 33.248530,
          lng: 126.559324,
          status: "suggested",
          desc: "점심 · 갈치국이나 갈치구이. 혼잡 감안 13:30까지 여유.",
          images: ["images/1225-03-1.jpg", "images/1225-03-2.jpg", "images/1225-03-3.jpg", "images/1225-03-4.jpg", "images/1225-03-5.jpg", "images/1225-03-6.jpg"],
          hours: "통상 매일 07:00–21:40 · 주문 마감 20:40 · 예약 가능",
          phone: "064-762-5513",
          check: {
            text: "25일 성탄절 12시 영업 여부",
            links: [{ label: "전화 064-762-5513", href: "tel:064-762-5513" }]
          }
        },
        {
          cardId: "1225-04",
          time: "14:00",
          category: "관광",
          name: "왈종미술관",
          address: "서귀포시 칠십리로214번길 30",
          lat: 33.245293,
          lng: 126.573672,
          status: "suggested",
          desc: "오후 · 실내 전시 관람 후 저녁 전까지 자유시간. 야외 조각정원은 날씨 따라 결정.",
          images: ["images/1225-04-1.jpg", "images/1225-04-2.jpg", "images/1225-04-3.jpg", "images/1225-04-4.jpg", "images/1225-04-5.jpg", "images/1225-04-6.jpg", "images/1225-04-7.jpg", "images/1225-04-8.jpg"],
          hours: "네이버 12/25 성탄절 10:00–18:00 · 월 휴관",
          phone: "064-763-3600"
        },
        {
          cardId: "1225-05",
          time: "17:00",
          category: "식당",
          name: "자리돔횟집",
          address: "서귀포시 동홍동로 7",
          lat: 33.255567,
          lng: 126.574672,
          status: "suggested",
          desc: "저녁 · 고등어회. 이른 저녁 방문, 붐비면 포장해 숙소 복귀.",
          images: ["images/1225-05-1.jpg", "images/1225-05-2.jpg", "images/1225-05-3.jpg", "images/1225-05-4.jpg", "images/1225-05-5.jpg", "images/1225-05-6.jpg", "images/1225-05-7.jpg"],
          hours: "12/25 성탄절 11:00–21:30 · 화 휴무 · 휴게 15:00–16:00",
          verified: "성탄절 17:00 휴게 종료 후 · 현장 방문과 전화 예약 가능",
          phone: "064-733-1239"
        },
        {
          cardId: "1225-06",
          time: "19:10",
          category: "숙소",
          name: "남원 쉬멍스파 201호",
          naverQuery: "제주 서귀포시 남원읍 태수로143번길 132-30",
          address: "서귀포시 남원읍 태수로143번길 132-30",
          lat: 33.289788,
          lng: 126.725304,
          status: "confirmed",
          desc: "숙소 복귀 · 개인 온수 스파로 마무리.",
          images: ["images/1224-05-1.jpg", "images/1224-05-2.jpg", "images/1224-05-3.jpg", "images/1224-05-4.jpg", "images/1224-05-5.jpg", "images/1224-05-6.jpg"],
          hours: "12/24–26 · 3인 예약 · 16:00–23:00 입실 · 11:00 이전 퇴실 · 부지 내 무료 공용 주차"
        }
      ]
    },

    /* ───────────── 12/26 (토) · 제주시·구좌 ───────────── */
    {
      id: "1226",
      dow: "토",
      date: "26",
      dateLabel: "12/26",
      dateAria: "12월 26일",
      region: "제주시·구좌",
      route: "남원 → 제주시 → 함덕 → 세화",
      memo: "저녁은 백암숯불집(추천)과 탐나는문어(대안) 중 한 곳만 감. 오전은 자유 일정이에요.",
      weather: { min: 0, max: 3, morning: "비/눈", afternoon: "비/눈", pop: 60, wind: true, icon: "🌨️" },
      choices: {
        dinner: {
          default: "baegam",
          options: [
            { id: "baegam", label: "백암숯불집 세화본점", toggle: "탐나는문어로 변경" },
            { id: "tamna", label: "탐나는문어 하도점", toggle: "백암숯불집으로 변경" }
          ]
        }
      },
      stops: [
        {
          cardId: "1226-01",
          time: "11:00 전",
          category: "숙소",
          name: "남원 쉬멍스파 201호",
          naverQuery: "제주 서귀포시 남원읍 태수로143번길 132-30",
          address: "서귀포시 남원읍 태수로143번길 132-30",
          lat: 33.289788,
          lng: 126.725304,
          status: "confirmed",
          desc: "3인 체크아웃. 이후 오전은 자유 일정이에요.",
          images: ["images/1224-05-1.jpg", "images/1224-05-2.jpg", "images/1224-05-3.jpg", "images/1224-05-4.jpg", "images/1224-05-5.jpg", "images/1224-05-6.jpg"],
          hours: "12/24–26 · 3인 예약 · 16:00–23:00 입실 · 11:00 이전 퇴실 · 부지 내 무료 공용 주차"
        },
        {
          cardId: "1226-free",
          time: "이후",
          category: "여유",
          name: "오전 자유 일정",
          free: true,
          noMap: true,
          status: null,
          desc: "체크아웃 후 공항으로 이동하기 전까지 자유 시간. 1명 귀국편 배웅을 위해 12:05까지 제주국제공항 도착.",
          hours: ""
        },
        {
          cardId: "1226-02",
          time: "12:05 까지",
          category: "교통",
          name: "제주국제공항",
          address: "제주시 공항로 2",
          lat: 33.506840,
          lng: 126.492723,
          status: "confirmed",
          desc: "1명 귀국편 배웅 후 2인은 12:15 공항에서 함덕 출발.",
          images: ["images/1223-01-1.jpg", "images/1223-01-2.jpg", "images/1223-01-3.jpg"],
          hours: "귀국편 에어부산 · 12/26 13:05 제주 출발",
          phone: "1661-2626"
        },
        {
          cardId: "1226-03",
          time: "13:05–13:50",
          category: "식당",
          name: "순풍해장국 함덕점",
          address: "제주시 조천읍 신북로 604 1층",
          lat: 33.539861,
          lng: 126.673989,
          status: "confirmed",
          desc: "점심 · 고사리 육내탕. 전용 주차장 있음.",
          images: ["images/1226-03-1.jpg", "images/1226-03-2.jpg", "images/1226-03-3.jpg", "images/1226-03-4.jpg", "images/1226-03-5.jpg", "images/1226-03-6.jpg", "images/1226-03-7.jpg"],
          hours: "토 06:00–21:00 · 화 휴무 · 휴게 15:00–16:00 · 주문 마감 20:20(네이버 기준)",
          verified: "13:05 점심은 휴게 전 · 네이버 예약 가능",
          phone: "064-782-8866"
        },
        {
          cardId: "1226-04",
          time: "14:00–14:30",
          category: "관광",
          name: "함덕해수욕장",
          address: "제주시 조천읍 조함해안로 525",
          lat: 33.542726,
          lng: 126.669089,
          status: "confirmed",
          desc: "평지 산책로 따라 겨울 바다. 14:30 월정리 출발. 바람 거세면 짧게.",
          images: ["images/1226-04-1.jpg", "images/1226-04-2.jpg", "images/1226-04-3.jpg", "images/1226-04-4.jpg", "images/1226-04-5.jpg", "images/1226-04-6.jpg", "images/1226-04-7.jpg", "images/1226-04-8.jpg"],
          hours: "산책로 상시 개방 · 겨울 비개장"
        },
        {
          cardId: "1226-05",
          time: "15:00–15:35",
          category: "카페",
          name: "모래비 커피 로스터스",
          address: "제주시 구좌읍 해맞이해안로 462",
          lat: 33.555587,
          lng: 126.796239,
          status: "confirmed",
          desc: "월정리 바다 보이는 실내 커피. 만차 시 인근 공영주차장. 15:35 세화 출발.",
          images: ["images/1226-05-1.jpg", "images/1226-05-2.jpg", "images/1226-05-3.jpg", "images/1226-05-4.jpg", "images/1226-05-5.jpg", "images/1226-05-6.jpg", "images/1226-05-7.jpg", "images/1226-05-8.jpg"],
          hours: "매일 09:00–18:00",
          verified: "15:00 영업 시간 내 · 예약 없이 방문 가능",
          phone: "064-782-2306"
        },
        {
          cardId: "1226-06",
          time: "16:00",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "2인 체크인. 지도에 '우디플레이스'로 표시될 수 있어요. 주소로 검색.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        },
        {
          cardId: "1226-07a",
          time: "18:00",
          category: "식당",
          name: "백암숯불집 세화본점",
          address: "제주시 구좌읍 해맞이해안로 1402",
          lat: 33.526461,
          lng: 126.856556,
          status: "confirmed",
          choice: { group: "dinner", id: "baegam" },
          choiceBadge: "저녁 후보 A · 추천",
          desc: "양념소갈비 600g 55,000원. 숙소와 같은 세화리. 직접 굽고, 15~20분 대기 후기 있음.",
          images: ["images/1226-07a-1.jpg", "images/1226-07a-2.jpg", "images/1226-07a-3.jpg", "images/1226-07a-4.jpg", "images/1226-07a-5.jpg", "images/1226-07a-6.jpg", "images/1226-07a-7.jpg"],
          hours: "토 11:00–23:00 · 주문 마감 21:00 · 네이버 예약 가능",
          verified: "토요일 영업시간과 주문 마감 확인",
          phone: "010-9956-5379"
        },
        {
          cardId: "1226-07b",
          time: "18:00",
          category: "식당",
          name: "탐나는문어 하도점",
          address: "제주시 구좌읍 해맞이해안로 1852",
          lat: 33.522166,
          lng: 126.897971,
          status: "confirmed",
          choice: { group: "dinner", id: "tamna" },
          choiceBadge: "저녁 후보 B · 대안",
          desc: "해물전골·문어파래전 각 15,000원. 볶음은 달고 돼지고기 포함. 바다 보려면 해 지기 전 방문.",
          images: ["images/1226-07b-1.jpg", "images/1226-07b-2.jpg", "images/1226-07b-3.jpg", "images/1226-07b-4.jpg", "images/1226-07b-5.jpg", "images/1226-07b-6.jpg", "images/1226-07b-7.jpg"],
          hours: "토 10:00–21:00 · 주문 마감 20:00 · 월 휴무 · 크리스마스 정상영업 공지",
          verified: "토요일 영업시간과 주문 마감 확인",
          phone: "064-784-6080"
        }
      ]
    },

    /* ───────────── 12/27 (일) · 구좌·성산 ───────────── */
    {
      id: "1227",
      dow: "일",
      date: "27",
      dateLabel: "12/27",
      dateAria: "12월 27일",
      region: "구좌·성산",
      route: "세화 → 삼달 → 성산 → 세화",
      memo: "",
      weather: { min: 0, max: 5, morning: "비/눈", afternoon: "비", pop: 60, wind: true, icon: "🌨️" },
      stops: [
        {
          cardId: "1227-01",
          time: "08:45",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "세화에서 삼달리로 출발. 오늘도 같은 숙소.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        },
        {
          cardId: "1227-02",
          time: "09:30–10:20",
          category: "관광",
          name: "김영갑갤러리 두모악",
          address: "서귀포시 성산읍 삼달로 137",
          lat: 33.371895,
          lng: 126.854136,
          status: "confirmed",
          desc: "옛 교실에서 오름·들판 사진 감상. 성산 타쿠마스시까지 이동·주차 40분 배정.",
          images: ["images/1227-02-1.jpg", "images/1227-02-2.jpg", "images/1227-02-3.jpg", "images/1227-02-4.jpg", "images/1227-02-5.jpg", "images/1227-02-6.jpg", "images/1227-02-7.jpg", "images/1227-02-8.jpg"],
          hours: "겨울(11–2월) 09:30–17:00 · 입장 마감 16:20 · 월요일 휴관 · 성인 5,000원",
          phone: "064-784-9907"
        },
        {
          cardId: "1227-03",
          time: "11:00–12:00",
          category: "식당",
          name: "성산 타쿠마스시",
          address: "서귀포시 성산읍 섭지코지로 15",
          lat: 33.439031,
          lng: 126.918492,
          status: "confirmed",
          desc: "초밥 점심 후 제주커피박물관 바움 이동.",
          images: ["images/1227-03-1.jpg", "images/1227-03-2.jpg", "images/1227-03-3.jpg", "images/1227-03-4.jpg", "images/1227-03-5.jpg", "images/1227-03-6.jpg", "images/1227-03-7.jpg", "images/1227-03-8.jpg"],
          hours: "매일 11:00–22:00 · 휴게 15:30–17:00 · 주문 마감 21:15",
          verified: "일요일 11시 영업 시작 · 예약 안 함",
          phone: "064-783-4894"
        },
        {
          cardId: "1227-04",
          time: "12:40–14:00",
          category: "관광",
          name: "제주커피박물관 바움",
          address: "서귀포시 성산읍 서성일로1168번길 89-17",
          lat: 33.439848,
          lng: 126.899003,
          status: "confirmed",
          desc: "전시 관람 및 드립커피 휴식. 바로 옆 빛의 벙커 도보 이동.",
          images: ["images/1227-04-1.jpg", "images/1227-04-2.jpg", "images/1227-04-3.jpg", "images/1227-04-4.jpg", "images/1227-04-5.jpg", "images/1227-04-6.jpg", "images/1227-04-7.jpg"],
          hours: "매일 09:00–18:00 · 주문 마감 17:40",
          verified: "일요일 오후 관람 가능",
          phone: "064-784-2255"
        },
        {
          cardId: "1227-05",
          time: "14:00–15:00",
          category: "관광",
          name: "빛의 벙커",
          address: "서귀포시 성산읍 서성일로1168번길 89-17 A동",
          lat: 33.439939,
          lng: 126.899019,
          status: "confirmed",
          desc: "반 고흐 미디어아트 전시. 바움과 같은 주소라 주차 그대로. 15:00 세화 출발.",
          images: ["images/1227-05-1.jpg", "images/1227-05-2.jpg", "images/1227-05-3.jpg", "images/1227-05-4.jpg", "images/1227-05-5.jpg", "images/1227-05-6.jpg", "images/1227-05-7.jpg", "images/1227-05-8.jpg"],
          hours: "매일 10:00–18:00 · 성인 19,000원 (네이버 특가 8,800~15,200원)",
          verified: "일요일 오후 관람 가능",
          phone: "1522-2653"
        },
        {
          cardId: "1227-06",
          time: "16:00–17:10 예정",
          category: "카페",
          name: "고래상점 제주",
          address: "제주시 구좌읍 세화14길 9",
          lat: 33.520041,
          lng: 126.860517,
          status: "confirmed",
          desc: "각자 30ml 향수 만들기(1시간~1시간 10분). 취소 환불: 24일까지 전액, 25일 50%, 26일부터 불가.",
          images: ["images/1227-06-1.jpg", "images/1227-06-2.jpg", "images/1227-06-3.jpg", "images/1227-06-4.jpg", "images/1227-06-5.jpg", "images/1227-06-6.jpg", "images/1227-06-7.jpg"],
          hours: "매일 10:00–22:00 · 예약 필요 · 향수 1인 40,000원",
          phone: "010-9543-2182",
          check: {
            text: "27일(일) 16:00 2인 가능 여부 확인 후 예약",
            links: [{ label: "전화 010-9543-2182", href: "tel:010-9543-2182" }]
          }
        },
        {
          cardId: "1227-07",
          time: "17:20–18:40",
          category: "식당",
          name: "청파식당횟집",
          address: "제주시 구좌읍 세평항로 12",
          lat: 33.524499,
          lng: 126.853645,
          status: "confirmed",
          desc: "고등어회 저녁. 선착순·조기마감 가능, 출발 전 전화(064-784-7775). 대안: 돈구어(흑돼지, 세평항로 38, 22:00까지, 0507-1316-9392).",
          images: ["images/1227-07-1.jpg", "images/1227-07-2.jpg", "images/1227-07-3.jpg", "images/1227-07-4.jpg", "images/1227-07-5.jpg", "images/1227-07-6.jpg", "images/1227-07-7.jpg", "images/1227-07-8.jpg"],
          hours: "12/27(일) 17:00–21:00 특별 영업 · 주문 마감 20:00 · 예약 불가",
          verified: "12/27 17시 영업 공지 확인",
          phone: "064-784-7775"
        },
        {
          cardId: "1227-08",
          time: "18:50",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "숙소 복귀.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        }
      ]
    },

    /* ───────────── 12/28 (월) · 구좌·성산 ───────────── */
    {
      id: "1228",
      dow: "월",
      date: "28",
      dateLabel: "12/28",
      dateAria: "12월 28일",
      region: "구좌·성산",
      route: "세화 → 송당 → 삼달·신산 → 종달 → 세화",
      memo: "",
      weather: { min: 2, max: 9, morning: "구름많음", afternoon: "구름많음", pop: 30, wind: true, icon: "⛅" },
      stops: [
        {
          cardId: "1228-01",
          time: "09:30",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "송당으로 출발. 오후 강풍 전 야외 일정 마무리.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        },
        {
          cardId: "1228-02",
          time: "10:00–10:55",
          category: "관광",
          name: "거슨새미오름 둘레길",
          address: "제주시 구좌읍 송당리 산145",
          lat: 33.451301,
          lng: 126.760534,
          status: "confirmed",
          desc: "정상 대신 숲길. 전날 눈비로 미끄러우면 일찍 복귀.",
          images: ["images/1228-02-1.jpg", "images/1228-02-2.jpg", "images/1228-02-3.jpg", "images/1228-02-4.jpg", "images/1228-02-5.jpg", "images/1228-02-6.jpg", "images/1228-02-7.jpg"],
          hours: "둘레길 약 50–70분 · 낮 시간 산책"
        },
        {
          cardId: "1228-03",
          time: "11:30–12:10",
          category: "관광",
          name: "덴드리",
          naverQuery: "덴드리 제주 성산 삼달로 28-1",
          address: "서귀포시 성산읍 삼달로 28-1",
          lat: 33.369768,
          lng: 126.866117,
          status: "confirmed",
          desc: "귤 따기 체험 바구니당 13,000원 후기. 수확 종료 시 카페 휴식.",
          images: ["images/1228-03-1.jpg", "images/1228-03-2.jpg", "images/1228-03-3.jpg", "images/1228-03-4.jpg", "images/1228-03-5.jpg", "images/1228-03-6.jpg", "images/1228-03-7.jpg", "images/1228-03-8.jpg"],
          hours: "10:00–18:30 · 목요일 휴무 · 주문 마감 17:30 · 예약 불가",
          phone: "0507-1486-1178",
          check: {
            text: "27일 또는 28일 오전 11:30 귤 수확 가능 여부 문의",
            links: [{ label: "전화 0507-1486-1178", href: "tel:0507-1486-1178" }]
          }
        },
        {
          cardId: "1228-04",
          time: "12:40–13:30",
          category: "식당",
          name: "신산나들목식당",
          address: "서귀포시 성산읍 일주동로 5100",
          lat: 33.381794,
          lng: 126.876503,
          status: "confirmed",
          desc: "점심 두루치기. 14시 휴게라 늦지 않게 도착(0507-1379-4200). 대안: 종달미소(한식 뷔페, 종달로 60-15, 15:00까지).",
          images: ["images/1228-04-1.jpg", "images/1228-04-2.jpg", "images/1228-04-3.jpg", "images/1228-04-4.jpg", "images/1228-04-5.jpg", "images/1228-04-6.jpg", "images/1228-04-7.jpg", "images/1228-04-8.jpg"],
          hours: "월 11:00–22:00 · 휴게 14:00–17:00 · 일요일 휴무",
          verified: "월요일 점심 영업 확인(네이버 기준)",
          phone: "0507-1379-4200"
        },
        {
          cardId: "1228-05",
          time: "14:20–14:40",
          category: "관광",
          name: "종달리 돌담길",
          naverQuery: "종달리 돌담길 제주 구좌 종달로5길 27",
          address: "제주시 구좌읍 종달로5길 27 일대",
          lat: 33.493486,
          lng: 126.899120,
          status: "confirmed",
          desc: "종달리사무소 → 책방 쪽 산책. 바람 세면 짧게.",
          hours: "마을 골목 · 낮 시간 산책"
        },
        {
          cardId: "1228-06",
          time: "14:45–15:20",
          category: "카페",
          name: "소심한책방",
          address: "제주시 구좌읍 종달동길 36-10",
          lat: 33.490531,
          lng: 126.902804,
          status: "confirmed",
          desc: "독립서점. 휴무면 근처 북카페로. 점심 휴무 날 있어 @sosimbook 확인.",
          images: ["images/1228-06-1.jpg", "images/1228-06-2.jpg", "images/1228-06-3.jpg", "images/1228-06-4.jpg", "images/1228-06-5.jpg", "images/1228-06-6.jpg", "images/1228-06-7.jpg"],
          hours: "10:00–18:00 · 부정기 휴무",
          phone: "070-8147-0848",
          links: [{ label: "@sosimbook ↗", href: "https://instagram.com/sosimbook", external: true }]
        },
        {
          cardId: "1228-07",
          time: "15:30–16:30",
          category: "카페",
          name: "종달리746",
          address: "제주시 구좌읍 종달동길 29-9 1층",
          lat: 33.491870,
          lng: 126.902519,
          status: "confirmed",
          desc: "북카페. 골목 안 주차 금지. 책방에서 약 200m 도보.",
          images: ["images/1228-07-1.jpg", "images/1228-07-2.jpg", "images/1228-07-3.jpg", "images/1228-07-4.jpg", "images/1228-07-5.jpg", "images/1228-07-6.jpg", "images/1228-07-7.jpg", "images/1228-07-8.jpg"],
          hours: "09:00–18:00 · 일요일 휴무 · 주문 마감 17:30",
          verified: "월요일 영업 · 주문 마감 2시간 전 도착",
          phone: "0503-7152-9300"
        },
        {
          cardId: "1228-08",
          time: "17:00",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "숙소 잠시 휴식 후 세화 저녁.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        },
        {
          cardId: "1228-09",
          time: "18:00–19:00",
          category: "식당",
          name: "만물식당",
          address: "제주시 구좌읍 세평항로 46-6",
          lat: 33.526719,
          lng: 126.855743,
          status: "confirmed",
          desc: "세화 생선조림 저녁 후 숙소 복귀.",
          images: ["images/1228-09-1.jpg", "images/1228-09-2.jpg", "images/1228-09-3.jpg", "images/1228-09-4.jpg", "images/1228-09-5.jpg", "images/1228-09-6.jpg"],
          hours: "매일 09:00–21:00",
          verified: "월요일 저녁 영업",
          phone: "064-784-1366"
        }
      ]
    },

    /* ───────────── 12/29 (화) · 제주시 ───────────── */
    {
      id: "1229",
      dow: "화",
      date: "29",
      dateLabel: "12/29",
      dateAria: "12월 29일",
      region: "제주시",
      route: "세화 → 제주시 → 공항",
      memo: "주유·교통 고려해 09:40 퇴실·출발을 권장해요.",
      weather: { min: 6, max: 10, morning: "구름많음", afternoon: "구름많음", pop: 30, wind: false, icon: "⛅" },
      stops: [
        {
          cardId: "1229-01",
          time: "11:00",
          category: "숙소",
          name: "세화해변 깊은 여운 2호",
          naverQuery: "우디플레이스 제주 구좌 세화7길 41-1",
          address: "제주시 구좌읍 세화7길 41-1",
          lat: 33.523000,
          lng: 126.862060,
          status: "confirmed",
          desc: "체크아웃 마감. 주유·교통 고려 09:40 퇴실·출발 권장.",
          images: ["images/1226-06-1.jpg", "images/1226-06-2.jpg", "images/1226-06-3.jpg", "images/1226-06-4.jpg", "images/1226-06-5.jpg", "images/1226-06-6.jpg", "images/1226-06-7.jpg"],
          hours: "12/26 16:00 입실 · 12/29 11:00 퇴실 마감 · 2인 예약",
          phone: "0502-5552-8636"
        },
        {
          cardId: "1229-02",
          time: "11:30",
          category: "교통",
          name: "제주마음렌트카",
          address: "제주시 서해안로 620-13",
          lat: 33.515549,
          lng: 126.503401,
          status: "confirmed",
          desc: "차량 반납 후 공항행 셔틀 탑승.",
          images: ["images/1223-02-1.jpg", "images/1223-02-2.jpg", "images/1223-02-3.jpg"],
          hours: "예약 확정 · 12/23 11:30 인수 ~ 12/29 11:30 반납",
          phone: "064-747-6869"
        },
        {
          cardId: "1229-03",
          time: "12:20",
          category: "교통",
          name: "제주국제공항",
          address: "제주시 공항로 2",
          lat: 33.506840,
          lng: 126.492723,
          status: "confirmed",
          desc: "늦어도 이 시각까지 도착. 위탁 수하물 15kg 접수 후 탑승구 이동.",
          images: ["images/1223-01-1.jpg", "images/1223-01-2.jpg", "images/1223-01-3.jpg"],
          hours: "에어부산 BX8320 · 제주 13:05 → 김포 14:25 · 2인 발권 완료",
          phone: "1661-2626"
        }
      ]
    }
  ]
};
