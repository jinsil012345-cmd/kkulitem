/* =========================================================
   꿀아이템 ITEMS_DATA
   ---------------------------------------------------------
   상품을 추가할 때는 아래 배열에 객체 하나만 붙이면 됩니다.
   번호(no) · 사진(image) · 한줄요약(summary) · 링크(link) ·
   대가성 고지(disclosure)가 카드에 자동으로 렌더링됩니다.

   필드 설명
   - no         : 영상에 노출하는 3자리 번호 (중복 금지)
   - name       : 상품명
   - brand      : 브랜드 / 판매처
   - summary    : 카드에 보이는 한 줄 요약 (24자 안팎 권장)
   - price      : 현재 판매가(원, 숫자)
   - wasPrice   : 정가(원, 숫자) — 없으면 null
   - image      : 사진 경로 (assets/ 아래)
   - link       : 상품 페이지 주소 (지금은 공식몰 바로가기)
   - linkType   : "official" | "affiliate"
   - channel    : 판매처 이름
   - category   : 분류 (검색·필터용)
   - tags       : 검색 키워드
   - specs      : [{label, value}] 상세 정보 표
   - checkedAt  : 가격·정보 확인 날짜
   - disclosure : 대가성 고지 (없으면 기본 문구 사용)
   ========================================================= */
window.ITEMS_DATA = [
  {
    no: "101",
    name: "인디언 패턴 카본 전기요",
    brand: "한일의료기",
    summary: "침대에 깔면 그날 밤부터 포근한 카본 열선 전기요",
    price: 49000,
    wasPrice: 120000,
    image: "assets/101.jpg",
    link: "https://www.hanilmedical.kr/product/%EC%9D%B8%EB%94%94%EC%96%B8-%ED%8C%A8%ED%84%B4-%EC%B9%B4%EB%B3%B8-%EC%A0%84%EA%B8%B0%EC%9A%94/130/category/51/display/1/",
    linkType: "official",
    channel: "한일의료기 공식 온라인몰",
    category: "겨울 침구",
    tags: ["전기요", "전기장판", "카본", "탄소", "겨울", "침구", "이불", "한일의료기"],
    specs: [
      { label: "사이즈", value: "싱글 105×180cm · 더블(단일난방) 135×180cm" },
      { label: "색상", value: "인디언 베이지 · 핑크 · 블루 · 그레이" },
      { label: "정가 / 판매가", value: "120,000원 → 49,000원" },
      { label: "배송", value: "무료배송" }
    ],
    checkedAt: "2026-12-17",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "102",
    name: "무릎 온열 찜질기",
    brand: "한일의료기",
    summary: "책상·소파에서 무릎만 따뜻하게, 착용형 온열 찜질기",
    price: 44800,
    wasPrice: 89800,
    image: "assets/102.jpg",
    link: "https://www.hanilmedical.kr/product/%EB%AC%B4%EB%A6%8E-%EC%98%A8%EC%97%B4-%EC%B0%9C%EC%A7%88%EA%B8%B0/117/category/51/display/1/",
    linkType: "official",
    channel: "한일의료기 공식 온라인몰",
    category: "온열 찜질",
    tags: ["무릎", "찜질기", "온열", "하운드투스", "겨울", "온열기"],
    specs: [
      { label: "구성", value: "무릎 착용형 찜질기 1개 (단일 상품)" },
      { label: "정가 / 판매가", value: "89,800원 → 44,800원" },
      { label: "배송", value: "무료배송" }
    ],
    checkedAt: "2026-12-17",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "103",
    name: "하운드투스 1인 온열 방석",
    brand: "한일의료기",
    summary: "앉는 순간 따뜻, 사무실 의자·차량에 두는 온열 방석",
    price: 29800,
    wasPrice: 49000,
    image: "assets/103.jpg",
    link: "https://www.hanilmedical.kr/product/%ED%95%98%EC%9A%B4%EB%93%9C%ED%88%AC%EC%8A%A4-1%EC%9D%B8-%EC%98%A8%EC%97%B4-%EB%B0%A9%EC%84%9D/169/category/51/display/1/",
    linkType: "official",
    channel: "한일의료기 공식 온라인몰",
    category: "온열 방석",
    tags: ["방석", "온열방석", "전기방석", "사무실", "차량", "하운드투스", "겨울"],
    specs: [
      { label: "색상", value: "블랙 · 네이비 · 그레이 · 레드" },
      { label: "정가 / 판매가", value: "49,000원 → 29,800원" },
      { label: "배송", value: "무료배송" }
    ],
    checkedAt: "2026-12-17",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "104",
    name: "코멧 키친 접시 정리대 (2개)",
    brand: "코멧",
    summary: "싱크대 속 접시를 세워 두는 1개당 1,530원 철망 정리대",
    price: 3060,
    wasPrice: 12000,
    image: "assets/104.jpg",
    link: "https://www.coupang.com/vp/products/1689763922",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방 정리",
    tags: ["접시정리대", "식기정리", "싱크대정리", "주방수납", "선반", "코멧"],
    specs: [
      { label: "구성", value: "2개 세트 (1개당 1,530원)" },
      { label: "사이즈", value: "230 × 185 × 95mm" },
      { label: "정가 / 판매가", value: "12,000원 → 3,060원 (74% 할인)" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "105",
    name: "회전형 원형 트레이 23.5cm",
    brand: "다이소",
    summary: "돌리기만 하면 냉장고 안쪽 양념통까지 꺼내지는 2,000원 트레이",
    price: 2000,
    wasPrice: null,
    image: "assets/105.jpg",
    link: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1063378",
    linkType: "official",
    channel: "다이소몰 (품번 1063378)",
    category: "주방·냉장고 정리",
    tags: ["회전트레이", "턴테이블", "양념통정리", "냉장고정리", "다이소", "수납"],
    specs: [
      { label: "사이즈", value: "지름 23.5cm · 높이 3.5cm" },
      { label: "색상", value: "투명" },
      { label: "가격", value: "2,000원" },
      { label: "평점 / 리뷰", value: "4.8점 (2,217건)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "106",
    name: "스르륵 자동 계란보관함 (투명)",
    brand: "바른리빙",
    summary: "한 알 꺼내면 다음 계란이 스르륵 굴러 나오는 냉장고 계란 디스펜서",
    price: 2850,
    wasPrice: 14600,
    image: "assets/106.jpg",
    link: "https://www.coupang.com/vp/products/8176112350",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방·냉장고 정리",
    tags: ["계란보관함", "계란디스펜서", "스르륵", "냉장고정리", "자취", "주방수납"],
    specs: [
      { label: "구성", value: "투명 1개 (약 30 × 19.9 × 7cm)" },
      { label: "정가 / 판매가", value: "14,600원 → 2,850원 (80% 할인)" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" },
      { label: "재고", value: "색상 옵션별 재고 차이 있음 (화이트 품절 확인)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "107",
    name: "파스키에 브리오슈 트레쎄 식빵 (냉동) 500g",
    brand: "파스키에",
    summary: "최화정이 '내 영혼을 바쳐' 맛있다던 그 브리오슈 식빵",
    price: 8980,
    wasPrice: null,
    image: "assets/107.jpg",
    link: "https://www.coupang.com/vp/products/1775111365",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "브런치·식빵",
    tags: ["파스키에", "브리오슈", "트레쎄", "브리오슈 트레쎄", "식빵", "냉동식빵", "프렌치토스트", "최화정", "최화정 빵", "브런치", "토스트"],
    specs: [
      { label: "제품", value: "파스키에 브리오슈 트레쎄 식빵 (냉동) · 500g · 11조각 내외" },
      { label: "원산지·제조", value: "프랑스 BRIOCHE PASQUIER (Les Cerqueux) · 1936년 시작" },
      { label: "특징", value: "머리 땋은 모양으로 구운 브리오슈에 은은한 오렌지꽃향" },
      { label: "가격", value: "8,980원 (1팩) · 2팩 17,580원" },
      { label: "평점 / 리뷰", value: "4.5점 · 리뷰 2.3만 건+" },
      { label: "배송", value: "로켓배송 (로켓프레시)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "109",
    name: "리나린 아이패드 탈부착 종이질감 필름 (메탈펜촉 포함)",
    brand: "리나린",
    summary: "붙이면 종이처럼 사각사각, 떼면 다시 선명한 화면",
    price: 16390,
    wasPrice: null,
    image: "assets/109.jpg",
    link: "https://www.coupang.com/vp/products/9440197256?itemId=28077019528&vendorItemId=88517693931",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "태블릿 액세서리",
    tags: ["종이질감 필름", "아이패드 종이질감", "애플펜슬", "메탈펜촉", "탈부착 필름", "필기감", "아이패드 액세서리", "리나린"],
    specs: [
      { label: "구성", value: "탈부착 종이질감 필름 1매 + 메탈 펜촉 포함" },
      { label: "특징", value: "마그네틱 탈부착 — 필기할 땐 종이질감, 영상 볼 땐 선명한 화면" },
      { label: "호환", value: "아이패드 기종별 옵션 선택 (구매 전 적용 모델 확인)" },
      { label: "가격", value: "16,390원 (쿠팡 가격 추적 기준 · 14,750~16,390원 변동)" },
      { label: "평점 / 리뷰", value: "5.0점 · 리뷰 142건+" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "108",
    name: "세제일체형 주방 설거지브러시 원터치 회전 세척솔 2개 세트",
    brand: "홀스지아",
    summary: "누르면 세제가 쏙, 헤드가 꺾이는 긴손잡이 주방솔 2개 세트",
    price: 8900,
    wasPrice: 11900,
    image: "assets/108.jpg",
    link: "https://www.coupang.com/vp/products/9701015146",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방·설거지",
    tags: ["설거지솔", "주방솔", "세제일체형", "세제분사", "회전헤드", "각도조절", "긴손잡이", "냄비솔", "설거지브러시", "코팅팬", "홀스지아"],
    specs: [
      { label: "구성", value: "2개 1세트 (세제 분사 브러시 · 걸이 고리 포함)" },
      { label: "특징", value: "손잡이 일체형 세제통 · 버튼 누르면 세제 분사 · 원터치 회전(각도 조절) 헤드" },
      { label: "정가 / 판매가", value: "11,900원 → 8,900원 (25% 할인, 1세트당 8,900원)" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" },
      { label: "평점 / 상품평", value: "상품평 3건 (2026-12-16 등록 신상)" },
      { label: "쿠팡상품번호", value: "9701015146" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "110",
    name: "레꼴뜨 무선 캡슐 커터 본느 초퍼 RCP-7",
    brand: "레꼴뜨",
    summary: "통마늘 넣고 두 번 누르면 껍질까지 쏙, 무선 만능 초퍼",
    price: 91000,
    wasPrice: 129000,
    image: "assets/110.jpg",
    link: "https://www.coupang.com/vp/products/8618408912?itemId=25002835737",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방 가전",
    tags: ["레꼴뜨", "무선 캡슐 커터", "캡슐 커터 본느", "RCP-7", "마늘 다지기", "전동 다지기", "초퍼", "다지기", "휘핑", "이유식"],
    specs: [
      { label: "구성", value: "본체 · 유리 용기 · 칼날 3종(4중 칼날·거품기·양면 강판) · USB 케이블 등 10종" },
      { label: "특징", value: "충전식 무선 · 용기 누름식 작동 · 20,000RPM · 유리 용기" },
      { label: "크기 / 무게", value: "약 128 × 230mm · 1.5kg" },
      { label: "정가 / 판매가", value: "129,000원 → 91,000원 (29% 할인)" },
      { label: "평점 / 상품평", value: "4.7점 · 상품평 1,026건" },
      { label: "배송", value: "로켓배송 (무료배송)" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "111",
    name: "AURRA 휴대용 충전식 미니 밀봉기 실링기 (화이트, 1개)",
    brand: "AURRA",
    summary: "냉장고에 착 붙여 두고 과자봉지 한 번에 밀봉하는 미니 실링기",
    price: 9600,
    wasPrice: 9890,
    image: "assets/111.jpg",
    link: "https://www.coupang.com/vp/products/9445500448",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방 가전",
    tags: ["미니실링기", "미니 밀봉기", "과자 봉지 밀봉기", "과자봉지 밀봉기", "자석 실링기", "냉장고 자석", "LED 디스플레이", "충전식 실링기", "커팅 기능", "AURRA"],
    specs: [
      { label: "구성", value: "본체 1개 (화이트) · USB Type-C 충전" },
      { label: "특징", value: "후면 자석으로 냉장고에 부착 · 숨겨진 커터로 개봉+밀봉 2in1 · LED 디스플레이 다단계(P1~P6) 조절" },
      { label: "실링 폭", value: "원터치 약 10cm 열선" },
      { label: "정가 / 판매가", value: "9,890원 → 9,600원 (3% 할인)" },
      { label: "상품평", value: "185건" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" },
      { label: "쿠팡상품번호", value: "9445500448" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "112",
    name: "위즈웰 가정용 진공포장기 PRO + 롤팩 + 비닐팩 10p + 지퍼백 2p 세트 WH6030",
    brand: "위즈웰",
    summary: "롤 커터 내장 30cm 광폭, 고기·채소를 한 번에 진공 밀봉하는 진공포장기",
    price: 108000,
    wasPrice: 179000,
    image: "assets/112.jpg",
    link: "https://www.coupang.com/vp/products/8527242366",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방 가전",
    tags: ["진공포장기", "가정용 진공포장기", "진공실링기", "위즈웰", "WH6030", "롤커터", "롤 보관", "30cm", "광폭", "수비드", "식재료 보관"],
    specs: [
      { label: "구성", value: "본체 + 진공롤 1p + 진공팩 10p + 진공지퍼백 2p" },
      { label: "특징", value: "진공롤 내부 보관 · 비닐 커터 내장 · 최대 30cm 폭 롤 · 건조/수분/밀봉/진공 4개 모드 · 65kPa" },
      { label: "크기 / 무게", value: "400 × 150 × 116mm · 2.42kg · 화이트" },
      { label: "정가 / 판매가", value: "179,000원 → 108,000원 (와우쿠폰 적용 시 95,530원, 46% 할인)" },
      { label: "상품평", value: "47건" },
      { label: "배송", value: "로켓배송 (무료배송)" },
      { label: "쿠팡상품번호", value: "8527242366" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "113",
    name: "포미니 미피 자동 거품 디스펜서 AP-MIFFYHAND P (핑크, 400ml)",
    brand: "포미니 (Anyport)",
    summary: "창 안 미피 피규어에 무드등까지, 손만 대면 거품이 쏙",
    price: 38900,
    wasPrice: 43200,
    image: "assets/113.jpg",
    link: "https://www.coupang.com/vp/products/8116067837?itemId=23009603685",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "욕실·핸드케어",
    tags: ["자동 손세정기", "자동 거품 디스펜서", "거품 손세정기", "미피", "피규어", "무드등", "핸드워시", "거품 비누", "욕실 인테리어", "충전식", "포미니", "AP-MIFFYHAND"],
    specs: [
      { label: "구성", value: "디스펜서 본품 1개 (핑크 · AP-MIFFYHAND-P) · Type-C 충전식" },
      { label: "특징", value: "0.25초 적외선 센서 자동 거품 분사 · 작동 시 본체 무드등 자동 점등 · 투명 창 안 미피 피규어" },
      { label: "거품량 조절", value: "3단계 (0.6초 / 1.0초 / 1.5초)" },
      { label: "용량 / 배터리", value: "400ml · 1200mAh · IPX4 생활 방수" },
      { label: "크기", value: "125 × 96 × 201mm (거치식 · 무타공 벽걸이 겸용)" },
      { label: "정가 / 판매가", value: "43,200원 → 38,900원 (10% 할인)" },
      { label: "상품평", value: "리뷰 98건 (2026-12-17 가격 추적 기준)" },
      { label: "배송", value: "로켓배송 (19,800원 이상 무료배송)" },
      { label: "쿠팡상품번호", value: "8116067837" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "114",
    name: "모제핀 길이조절 욕실 화장실 틈새 청소솔, 2개, 화이트",
    brand: "모제핀 (MOJEPIN)",
    summary: "허리 안 숙이고 서서 쓱싹, 접으면 쏙 들어가는 틈새솔",
    price: 14660,
    wasPrice: 28000,
    image: "assets/114.jpg",
    link: "https://www.coupang.com/vp/products/9813112497?itemId=96304822049",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "욕실 청소",
    tags: ["틈새 청소솔", "길이조절 청소솔", "욕실 청소솔", "타일 줄눈", "변기 옆 틈새", "배수구", "창틀 청소", "신축식", "텔레스코픽", "모제핀", "MOJEPIN", "화장실 청소"],
    specs: [
      { label: "구성", value: "청소솔 2개 + 벽걸이 고리 1개 (화이트)" },
      { label: "길이", value: "약 38.5~115cm 길이조절 (신축식 스테인리스 봉)" },
      { label: "소재", value: "스테인리스 스틸 · PP · 나일론 솔모" },
      { label: "특징", value: "납작한 빗자루형(L자) 헤드 · 약 2cm 틈새 대응 · 물티슈를 끼워 창틀 닦기 · 접어서 벽걸이 보관" },
      { label: "정가 / 판매가", value: "28,000원 → 14,660원 (평소 15,600원에서 6% 추가 할인, 정가 대비 48% · 2026-12-18 역대최저)" },
      { label: "상품평", value: "86건 (평점 5.0)" },
      { label: "배송", value: "로켓배송" },
      { label: "쿠팡상품번호", value: "9813112497" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "115",
    name: "헤누스 휴대용 믹서기 충전식 텀블러 무선 전동 프로틴 쉐이커, 핑크",
    brand: "헤누스",
    summary: "텀블러인 줄 알았는데 뚜껑이 믹서기, 버튼 한 번으로 갓 갈아 마시는 무선 믹서기",
    price: 18560,
    wasPrice: 23200,
    image: "assets/115.jpg",
    link: "https://www.coupang.com/vp/products/8366696386?itemId=24366367908",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "주방 가전",
    tags: ["텀블러 믹서기", "휴대용 믹서기", "무선 믹서기", "미니 블렌더", "미니 주서기", "보틀 믹서기", "충전식 믹서기", "프로틴 쉐이커", "과일주스", "스무디", "헤누스", "핑크"],
    specs: [
      { label: "색상", value: "핑크" },
      { label: "형태", value: "충전식 텀블러형 무선 믹서기 (링 손잡이 보틀)" },
      { label: "정가 / 판매가", value: "23,200원 → 18,560원 (20% 할인 · 2026-12-18 역대최저)" },
      { label: "상품평", value: "51건 (로우차트 가격 추적 기준)" },
      { label: "배송", value: "로켓배송" },
      { label: "쿠팡상품번호", value: "8366696386" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "116",
    name: "무타공 자석 부착식 길이조절 2단 신발 정리대 현관 수납용 40~73cm, 1개, 회색",
    brand: "미표기",
    summary: "드릴 없이 현관문에 자석으로 착, 폭도 40~73cm 쭉 늘리는 2단 신발·우산 정리대",
    price: 11900,
    wasPrice: 13800,
    image: "assets/116.jpg",
    link: "https://www.coupang.com/vp/products/9785409243?itemId=29297207105",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "현관 수납",
    tags: ["자석 신발정리대", "현관문 신발 정리대", "무타공 신발장", "길이조절 신발정리대", "슬리퍼 거치대", "우산 걸이", "자석부착 정리대", "2단 신발 수납", "현관 정리대", "신발 선반"],
    specs: [
      { label: "색상 / 구성", value: "회색 · 2단 신발 정리대 1개" },
      { label: "특징", value: "무타공 자석 부착 · 길이조절 신축봉 40~73cm · 2단 수납(위칸 운동화 · 아래칸 슬리퍼) · 옆면 후크에 우산·가방" },
      { label: "설치", value: "타공·드릴 없이 철제 현관문에 자석으로 부착" },
      { label: "정가 / 판매가", value: "13,800원 → 11,900원 (14% 할인 · 2026-12-16 로우차트 관측 역대최저)" },
      { label: "상품평", value: "18건 (로우차트 기준)" },
      { label: "배송", value: "로켓배송" },
      { label: "쿠팡상품번호", value: "9785409243" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "117",
    name: "오릭 접이식 빨래바구니 이동식 세탁바구니 대용량 빨래수납함 바퀴형, 베이지",
    brand: "오릭 (ORIK)",
    summary: "1초 만에 납작하게 접어 세탁기 옆 틈새에 쏙, 바퀴 달린 대용량 빨래바구니",
    price: 14900,
    wasPrice: null,
    image: "assets/117.jpg",
    link: "https://www.coupang.com/vp/products/9547050101",
    linkType: "official",
    channel: "쿠팡 (판매자로켓)",
    category: "세탁·수납",
    tags: ["접이식 빨래바구니", "바퀴 달린 빨래바구니", "이동식 빨래바구니", "세탁바구니", "빨래 수납함", "틈새 수납", "대용량 빨래바구니", "폴딩 바구니", "자취방", "신혼집", "오릭"],
    specs: [
      { label: "구성", value: "접이식 빨래바구니 1개 (베이지)" },
      { label: "특징", value: "바퀴 달린 이동식 · 양쪽 손잡이 · 타공 통풍 구조 · 접으면 납작해지는 접이식" },
      { label: "판매가", value: "14,900원 (2026-12-18 폴센트 쿠팡 가격 확인 기준)" },
      { label: "배송", value: "판매자로켓" },
      { label: "쿠팡상품번호", value: "9547050101" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "118",
    name: "캣트럴파크 강아지 고양이 스팀 브러쉬 강아지빗 고양이빗브러쉬 스팀빗, 화이트, 1개",
    brand: "캣트럴파크 (CATTRALPARK)",
    summary: "미세 스팀으로 털 안 날리고, 뭉친 털이 한 번에 쏙 빠지는 스팀 빗",
    price: 11410,
    wasPrice: null,
    image: "assets/118.jpg",
    link: "https://www.coupang.com/vp/products/8121935513?itemId=24239716011",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "반려동물 미용",
    tags: ["스팀 브러쉬", "스팀 빗", "스팀브러시", "반려동물 스팀 브러쉬", "강아지 빗", "고양이 빗", "죽은 털 제거", "털 날림 방지", "정전기 방지", "미스트 브러쉬", "캣트럴파크", "CATTRALPARK"],
    specs: [
      { label: "색상 / 구성", value: "화이트 · 스팀 브러쉬 1개 (오렌지 색상은 11,900원 별도 옵션)" },
      { label: "특징", value: "미세 스팀(미스트) 분사로 털 날림·정전기 방지 · 버튼 하나로 스팀 분사 · 빗에 모인 죽은 털이 뭉쳐 한 번에 떼어지는 구조" },
      { label: "사용법", value: "물통에 물을 채우고 원터치 버튼을 누른 채 빗질하면 미세 스팀이 나와 털을 가라앉힘" },
      { label: "인증 / 제조", value: "KC 인증 배터리 XU102325-20001B · 제조국 중국 · 제조/수입 캣트럴파크" },
      { label: "판매가", value: "11,410원 (화이트, 2026-12-18 쿠팡 베스트셀러 페이지 확인)" },
      { label: "상품평", value: "347건 (평점 4.0 · 쿠팡 베스트셀러 기준)" },
      { label: "배송", value: "로켓배송" },
      { label: "쿠팡상품번호", value: "8121935513" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "119",
    name: "아이리버 발열 트리니 마그네틱 360도 듀얼 손난로 겸 보조배터리 2p, HW-D50, 웜그레이",
    brand: "아이리버 (iriver)",
    summary: "자석으로 똑 떼어 양손에 하나씩, LCD로 온도·잔량 보는 보조배터리 겸용 손난로",
    price: 35900,
    wasPrice: 95000,
    image: "assets/119.jpg",
    link: "https://www.coupang.com/vp/products/9192039458?itemId=27040677659",
    linkType: "official",
    channel: "쿠팡 (로켓배송)",
    category: "손난로·방한",
    tags: ["자석 손난로", "분리형 손난로", "듀얼 손난로", "마그네틱 손난로", "충전식 손난로", "보조배터리 손난로", "손난로 보조배터리", "LCD 온도표시", "3단 온도조절", "아이리버", "iriver", "HW-D50", "트리니", "양손 손난로", "커플 손난로", "겨울 필수템"],
    specs: [
      { label: "구성", value: "듀얼세트 2개 (웜그레이) · 모델명 HW-D50 · C to C 케이블·스트랩·설명서" },
      { label: "배터리", value: "개당 3.7V 5,000mAh급 (제품 각인 4,900mAh) · 2개 합계 10,000mAh급" },
      { label: "발열", value: "360도 양면 발열 · 3단계 온도조절 45℃ / 50℃ / 55℃" },
      { label: "디스플레이", value: "상단 LCD에 설정 온도와 배터리 잔량을 숫자로 표시" },
      { label: "보조배터리", value: "정격 입력 5V 2.5A · 출력 5V 2A (스마트폰 충전 겸용)" },
      { label: "크기 / 무게", value: "개당 95×29×29mm · 약 105g (2개 약 210g)" },
      { label: "사용 시간", value: "한 개 기준 사양표 최대 5시간 · 충전 약 3.5시간 (표기별 상이)" },
      { label: "인증", value: "KC R-R-src-HW-D50 · YU10944-23005A · 품질보증 1년" },
      { label: "정가 / 판매가", value: "95,000원 → 35,900원 (62% 할인 · 2026-12-18 쿠팡 확인, 와우쿠폰 별도)" },
      { label: "상품평", value: "약 300건 (평점 4.15~5.0, 조회 시점별 표기 상이)" },
      { label: "배송", value: "로켓배송" },
      { label: "쿠팡상품번호", value: "9192039458" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "120",
    name: "PZAA 4구 빠른신발건조기 스마트 항온탈취 휴대용 가정용 무소음, 흰색, Pz-10",
    brand: "PZAA",
    summary: "접어서 쏙 보관하는 4구 신발 건조기, 항온 열풍·탈취로 젖은 신발 뽀송하게",
    price: 13900,
    wasPrice: null,
    image: "assets/120.jpg",
    link: "https://www.coupang.com/vp/products/9124116472",
    linkType: "official",
    channel: "쿠팡 (로켓직구)",
    category: "신발 관리",
    tags: ["접이식 신발건조기", "신발 건조기", "4구 신발건조기", "신발 말리기", "운동화 건조기", "신발 냄새 제거", "48도 항온", "항온 건조기", "탈취 건조기", "접이식 건조기", "겨울 신발", "장마 신발", "PZAA", "Pz-10"],
    specs: [
      { label: "구성 / 색상", value: "4구 접이식 신발 건조기 1개 · 흰색 · 모델명 Pz-10" },
      { label: "특징", value: "4구 접이식 암 · 스마트 항온 건조 · 탈취 · 무소음 · 휴대용" },
      { label: "사용", value: "접어서 보관, 펼쳐서 운동화·실내화 등 신발 2켤레 동시 건조" },
      { label: "판매가", value: "13,900원 (2026-12-18 폴센트 쿠팡 가격 확인 기준)" },
      { label: "배송", value: "로켓직구" },
      { label: "쿠팡상품번호", value: "9124116472" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "121",
    name: "히트베어 사무실 발난로 가정용 미니 온풍기 저소음 탁상용 전기 히터 책상 난방기 절전형, 베이지, ND-PTC02",
    brand: "베온 (히트베어)",
    summary: "손잡이로 각도 조절하는 500W PTC 미니 온풍기, 책상 위·발밑에 훈훈",
    price: 21910,
    wasPrice: null,
    image: "assets/121.jpg",
    link: "https://www.coupang.com/vp/products/9254438618",
    linkType: "official",
    channel: "쿠팡 (판매자로켓)",
    category: "계절가전·온풍기",
    tags: ["미니 온풍기", "탁상용 온풍기", "미니 히터", "발난로", "책상 히터", "사무실 히터", "PTC 히터", "저소음 히터", "각도조절", "저전력", "500W", "베온", "히트베어", "ND-PTC02", "겨울 필수템"],
    specs: [
      { label: "모델명 / 색상", value: "베온 히트베어 ND-PTC02 · 베이지" },
      { label: "소비전력", value: "정격 500W (측정 소비전력 약 478W · 한국에너지공단 등록 자료)" },
      { label: "난방 방식", value: "PTC 히터 · 1단 풍량 · 상하 각도조절" },
      { label: "특징", value: "손잡이 겸 받침대 · 저소음 · 책상 위·발밑 겸용" },
      { label: "판매가", value: "21,910원 (2026-12-18 네이버 가격비교·폴센트 쿠팡 가격 확인 기준)" },
      { label: "상품평", value: "9건 (2026-12-18 네이버 가격비교 기준)" },
      { label: "배송", value: "판매자로켓 (무료배송)" },
      { label: "쿠팡상품번호", value: "9254438618" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "122",
    name: "젤센 불멍 벽난로 무드등 초음파 가습기, ZH-1000F, 블랙",
    brand: "젤센 (ZELSEN)",
    summary: "장작 타는 듯한 3D 불꽃 미스트 무드등, 리모컨·타이머로 자는 동안 자동 꺼짐",
    price: 35010,
    wasPrice: 94100,
    image: "assets/122.jpg",
    link: "https://www.coupang.com/vp/products/8431147830",
    linkType: "official",
    channel: "쿠팡 (무료배송·내일 도착)",
    category: "가습기·무드등",
    tags: ["벽난로 가습기", "불멍 가습기", "불꽃 가습기", "불멍 무드등", "벽난로 무드등", "3D 불꽃", "불꽃 미스트", "아로마 가습기", "초음파 가습기", "리모컨 가습기", "타이머 가습기", "무드등 가습기", "젤센", "ZELSEN", "ZH-1000F", "겨울 가습기", "집들이 선물"],
    specs: [
      { label: "구성 / 모델명", value: "본체 + 리모컨 · 모델명 ZH-1000F · 블랙 (화이트 옵션 별도)" },
      { label: "가습 방식", value: "초음파식 · 상부급수 · 150ml · 최대 7시간 연속 가습" },
      { label: "불꽃 연출", value: "장작 창 안 불꽃 + 윗면 틈으로 불꽃 미스트 · RGB 컬러 불꽃 조명" },
      { label: "편의 기능", value: "리모컨 컨트롤 · 3단계 타이머 · 자동 꺼짐 안전설계 · 아로마 오일 사용 가능" },
      { label: "전원", value: "USB 전원 · 5V 2A / 5W" },
      { label: "크기 / 무게", value: "260 × 100 × 97mm · 약 600g" },
      { label: "인증 / 제조", value: "KC R-R-sAc-ZH-1000F · 출시 2024.11 · 제조/수입 (주)마이크로스톤 · 중국" },
      { label: "정가 / 판매가", value: "94,100원 → 35,010원 (62% 할인 · 2026-12-18 쿠팡 브랜드샵 확인, 쿠폰할인 별도)" },
      { label: "상품평", value: "21건 (쿠팡 기준)" },
      { label: "배송", value: "무료배송 (내일 도착)" },
      { label: "쿠팡상품번호", value: "8431147830" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  },
  {
    no: "123",
    name: "Ditwo 스마트 머그워머 보온 컵 받침대 4단 온도조절, 화이트, 1개",
    brand: "Ditwo",
    summary: "숫자로 온도 보고 4단계로 맞추는 머그워머, 2~12시간 타이머에 8시간 자동 꺼짐까지",
    price: 26800,
    wasPrice: 36800,
    image: "assets/123.jpg",
    link: "https://www.coupang.com/vp/products/8371685721?itemId=24191708296",
    linkType: "official",
    channel: "쿠팡 (무료배송·내일 도착)",
    category: "주방가전·머그워머",
    tags: ["머그워머", "스마트 머그워머", "컵워머", "전기 머그워머", "보온 컵받침", "컵 보온기", "4단 온도조절", "디지털 온도표시", "타이머 머그워머", "자동 꺼짐", "자동 전원 차단", "사무실 머그워머", "책상 필수템", "겨울 필수템", "Ditwo", "A208"],
    specs: [
      { label: "구성 / 모델명", value: "본체 1개 · 모델명 A208 · 화이트 (블랙 옵션 별도)" },
      { label: "온도 조절", value: "4단계 터치 조절 (40·55·65·80℃) · 숫자 디스플레이에 온도 표시" },
      { label: "타이머 / 안전", value: "2~12시간 타이머 설정 · 8시간 자동 꺼짐 · 220V 유선" },
      { label: "소비전력", value: "18W" },
      { label: "크기 / 열판", value: "본체 약 120×120×20mm · 열판 지름 약 94mm" },
      { label: "사용 가능 컵", value: "바닥이 평평한 도자기 머그·내열 유리컵·금속컵 (이중 진공 텀블러·종이컵·플라스틱은 비권장)" },
      { label: "가열 방식", value: "컵을 올려 온도를 유지하는 보온형 (물을 끓이지 않음 · 목표 온도까지 20~30분)" },
      { label: "정가 / 판매가", value: "36,800원 → 26,800원 (27% 할인 · 2026-12-18 쿠팡 확인)" },
      { label: "상품평", value: "434건 (한 달간 100명 이상 구매)" },
      { label: "배송", value: "무료배송 (내일 도착)" },
      { label: "쿠팡상품번호", value: "8371685721" }
    ],
    checkedAt: "2026-12-18",
    disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
  }
];
