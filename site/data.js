// 일정과 정산 기본값. 시각 뒤 est: true 는 공식 시각표가 아닌 추정이다.
window.PLACES = {
  t1:      { name: '나리타공항 제1터미널', at: [35.763092, 140.386406] },
  nrt1:    { name: '나리타공항역 (T1역)', at: [35.765397, 140.385990] },
  nrt2:    { name: '공항 제2빌딩역 (T2·3역)', at: [35.773197, 140.387212] },
  t2:      { name: '나리타공항 제2터미널', at: [35.773254, 140.387589] },
  t3:      { name: '나리타공항 제3터미널', at: [35.778357, 140.384968] },
  nippori: { name: '닛포리역', at: [35.728380, 139.770982] },
  ike:     { name: '이케부쿠로역 (JR)', at: [35.730185, 139.711151] },
  ikeS:    { name: '이케부쿠로역 (세이부선)', at: [35.728092, 139.711037] },
  hotel:   { name: '호텔 메트로폴리탄 도쿄 이케부쿠로', at: [35.728382, 139.708000] },
  tosh:    { name: '도시마엔역', at: [35.742419, 139.647977] },
  studio:  { name: '해리포터 스튜디오 투어 도쿄', at: [35.745634, 139.645657] },
  shibuya: { name: '시부야역 (JR)', at: [35.658500, 139.701400] },
  harajuku: { name: '하라주쿠역 (JR)', at: [35.670215, 139.702427] },
  shinjuku: { name: '신주쿠역 (JR)', at: [35.69033, 139.699785] },
  ginza:   { name: '긴자역 (마루노우치선)', at: [35.672125, 139.764099] },
  parco:   { name: '시부야 파르코', at: [35.662048, 139.698777] },
};

// 맛집. 2024-12-18 이후 한국인 유튜브·블로그 후기(협찬 제외)와 타베로그(좌표·영업시간·예약)로 2026-12-18에 다시 골랐다.
// 예약해야만 들어가는 곳은 뺐다. q는 구글 지도 검색어
window.FOOD_AREAS = {
  hotel: { name: '숙소 근처', from: 'hotel' },
  ike: { name: '이케부쿠로', from: 'ike' },
  shibuya: { name: '시부야', from: 'shibuya' },
  harajuku: { name: '하라주쿠', from: 'harajuku' },
  shinjuku: { name: '신주쿠', from: 'shinjuku' },
  ginza: { name: '긴자', from: 'ginza' },
  tosh: { name: '도시마엔', from: 'tosh' },
};
window.FOOD_NOTE = '한국인이 2024년 12월 이후 올린 유튜브(댓글 있는 한국어 영상)나 블로그 후기가 있는 곳만 골랐습니다. 협찬·광고 글은 뺐습니다. 핀이나 목록을 누르면 대표 메뉴와 가격, 후기 링크(올린 달 표시)가 뜹니다. 가격은 최근 타베로그와 후기 기준(2026-12-18 확인)이라 조금 다를 수 있습니다. 예약 없이 들어가는 곳만, 1인 약 ¥9,000(약 8만 원) 이하만 넣었습니다.';
window.FOODS = [
 {
  "id": "sen-ike",
  "area": "hotel",
  "name": "센",
  "ja": "遷sen",
  "cat": "츠케멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "특제 츠케멘 ¥1,530",
   "미니 차슈덮밥 ¥370",
   "면 소·중·대(170~270g) 같은 값, 특대 370g +¥300"
  ],
  "price": "1인 ¥1,150~1,900",
  "hours": "매일 11:00~22:00 (브레이크 타임 없음)",
  "reserve": "예약 불가",
  "queue": "식권을 먼저 뽑고 줄을 선다. 줄이 자주 생기지만 평일 17시대엔 대기 없이 들어갔다는 후기",
  "at": [
   35.7320158,
   139.7105181
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13313917/",
  "score": 3.62,
  "kr": [
   {
    "type": "blog",
    "title": "[이케부쿠로 맛집] 면에서 맥반석 계란 맛이 난다고? 줄 서는 도쿄 츠케멘 '센(Sen)' 웨이팅 없이 먹은 솔직 후기",
    "url": "https://blog.naver.com/awfd12/224508782504",
    "date": "2026-12-08",
    "author": "고벳놈",
    "comments": null
   },
   {
    "type": "blog",
    "title": "[도쿄 이케부쿠로] 센 : 세련된 업장의 부드럽고 진한 츠케멘",
    "url": "https://blog.naver.com/sand_blog/224101877442",
    "date": "2026-01-15",
    "author": "샌드",
    "comments": null
   }
  ],
  "q": "遷sen 池袋",
  "note": "호텔에서 걸어서 7~8분(서쪽 출구 북쪽 골목, 西池袋1-24-8). 2025년 9월 개업. 면 양을 무료로 대(270g)까지 늘릴 수 있다"
 },
 {
  "id": "suage-ike",
  "area": "hotel",
  "name": "홋카이도 수프카레 스아게 이케부쿠로점",
  "ja": "北海道スープカレー Suage 池袋店",
  "cat": "수프카레",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "파리파리 사쿠라히메 닭과 8가지 채소 카레 ¥1,870",
   "치킨 레그와 7가지 채소 카레(튀김·조림) ¥1,870",
   "생 양고기와 7가지 채소 카레 ¥1,980",
   "밥 대 +¥165"
  ],
  "price": "1인 ¥1,900~2,600",
  "hours": "매일 11:00~22:00 (LO 21:30), 도부백화점 휴무일에 따름",
  "reserve": "예약 불가",
  "queue": "현장 대기. 백화점 식당가 중 대기가 적은 편이라는 후기",
  "at": [
   35.7307449,
   139.7105258
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13261303/",
  "score": 3.49,
  "kr": [
   {
    "type": "blog",
    "title": "겨울 도쿄 여행 스프카레 맛집 '훗카이도 스프 카레 스아게 이케부쿠로점' 후기 (메뉴 추천 및 주문 방법)",
    "url": "https://blog.naver.com/songvely_s/224511763290",
    "date": "2026-12-10",
    "author": "송블리",
    "comments": null
   }
  ],
  "q": "Suage 池袋店 東武百貨店",
  "note": "호텔에서 걸어서 약 4분. 도부백화점 본점 12층 식당가 '스파이스'. 메뉴 가격은 공식 사이트(suage.info, 2026-12-18 확인) 기준"
 },
 {
  "id": "izumo-ike",
  "area": "hotel",
  "name": "이즈모 이케부쿠로",
  "ja": "いづも 池袋",
  "cat": "장어덮밥·이자카야",
  "meal": "점심·저녁·술",
  "sushi": false,
  "menu": [
   "소비에루 우나타마동(장어 계란말이 덮밥) ¥2,890",
   "15시 이후 오토시(자릿세) ¥330"
  ],
  "price": "1인 ¥3,000~4,500",
  "hours": "매일 11:30~23:00 (연중무휴)",
  "reserve": "예약 가능하지만 워크인 가능",
  "queue": "장어덮밥은 수량 한정이라 늦게 가면 품절될 수 있다",
  "at": [
   35.7300224,
   139.7097689
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13240206/",
  "score": 3.46,
  "kr": [
   {
    "type": "blog",
    "title": "[이케부쿠로 맛집] 윤기 좌르르 두툼한 장어덮밥, 우나동 맛집 이즈모 이케부쿠로 이자카야 いづも 池袋 居酒屋",
    "url": "https://blog.naver.com/tokyo_saram/224449732776",
    "date": "2026-10-22",
    "author": "도쿄사람",
    "comments": null
   }
  ],
  "q": "いづも 池袋 西池袋1-13-7",
  "note": "호텔에서 걸어서 4~5분(서쪽 출구 바로 앞, 西池袋1-13-7)"
 },
 {
  "id": "anpuku-ike",
  "area": "hotel",
  "name": "안푸쿠 이케부쿠로점",
  "ja": "あんぷく 池袋店",
  "cat": "카레우동·창작 우동",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "소고기 블랙 카레우동 ¥1,400",
   "8시간 끓인 소힘줄 블랙 카레우동 ¥1,650",
   "카르보나라 우동 약 ¥1,500~1,600"
  ],
  "price": "1인 ¥1,500~2,500",
  "hours": "점심 11:00~15:00 (LO 14:30), 저녁 17:00~23:00 (LO 22:00), 일요일 저녁은 22:00까지. 연말연시 휴무",
  "reserve": "주말 점심은 예약 불가, 저녁은 예약 가능(금·토·일 1인 1음료). 워크인 가능",
  "queue": "24석이라 피크 시간엔 대기. 11시·17시 오픈 직후가 덜 붐빈다",
  "at": [
   35.7324319,
   139.7089887
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13097934/",
  "score": 3.61,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 여행 | 이케부쿠로에서 우연히 먹은 인생 카레우동, 알고 보니 일본 100대 우동 맛집",
    "url": "https://blog.naver.com/offday1118/224513889591",
    "date": "2026-12-12",
    "author": "대만살지호",
    "comments": null
   },
   {
    "type": "blog",
    "title": "2026년 10월 도쿄(3)[츠키지 우니토라본점 , 도쿄국제포럼, 신마루노우치빌딩 테라스카페, 안푸쿠 이케부쿠로, 모스버거, 나리타1터미널 ANA 라운지]",
    "url": "https://blog.naver.com/vq30de/224461583497",
    "date": "2026-11-01",
    "author": "리죠꿍",
    "comments": null
   }
  ],
  "q": "あんぷく 池袋店",
  "note": "호텔에서 걸어서 7~8분(西池袋1-37-8). 타베로그 우동 백명점 2024 선정. 15:00~17:00 브레이크 타임"
 },
 {
  "id": "katsuya-ike-nishi",
  "area": "hotel",
  "name": "카츠야 이케부쿠로 서쪽출구점",
  "ja": "かつや 池袋西口店",
  "cat": "돈카츠·카츠동",
  "meal": "아침·점심·저녁",
  "sushi": false,
  "menu": [
   "카츠동(竹) ¥869",
   "카츠동(松) ¥1,089",
   "더블 로스카츠 정식 ¥1,177",
   "히레카츠 정식 ¥1,056"
  ],
  "price": "1인 ¥900~1,300",
  "hours": "매일 07:00~23:00",
  "reserve": "예약 불가",
  "queue": "식권 없이 자리에서 주문. 아침엔 한산하다는 후기",
  "at": [
   35.7311397,
   139.7094669
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13045939/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 이케부루코역 맛집 카츠야 아침식사하기 좋은 곳",
    "url": "https://blog.naver.com/myohae97088/224227732850",
    "date": "2026-04-23",
    "author": "묘하니",
    "comments": null
   },
   {
    "type": "blog",
    "title": "이케부쿠로 마지막 아침, 윌러버스 타고 나리타공항으로",
    "url": "https://blog.naver.com/sneakyplanner/224248595522",
    "date": "2026-05-04",
    "author": "슬쩍계획형",
    "comments": null
   }
  ],
  "q": "かつや 池袋西口店",
  "note": "호텔에서 걸어서 5~6분(西池袋1-19-1). 19일(토) 아침 후보. 7시 오픈이라 20일(일) 06:35 출발 전에는 못 간다. 가격은 공식 사이트 기준(2026-12-18 확인)"
 },
 {
  "id": "shinpachi-ike",
  "area": "hotel",
  "name": "신파치 식당 이케부쿠로점",
  "ja": "しんぱち食堂 池袋店",
  "cat": "생선구이 정식",
  "meal": "아침·점심·저녁",
  "sushi": false,
  "menu": [
   "아침 은연어구이 정식 ¥583",
   "아침 사이드 생달걀·낫토 각 ¥33",
   "고등어 된장조림 정식+낫토+반찬 약 ¥1,200"
  ],
  "price": "1인 ¥600~1,500",
  "hours": "매일 07:00~23:00",
  "reserve": "예약 불가",
  "queue": "15석. 저녁엔 줄이 생기기도 한다. 카드 불가, QR결제 가능",
  "at": [
   35.7315918,
   139.7104341
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13225763/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "[일본 맛집] 도쿄 이케부쿠로 일본 가정식 맛집｜'신파치 식당' 고등어 된장조림 정식 후기, 가격과 메뉴 추천",
    "url": "https://blog.naver.com/tinyfinds_oo/224445912863",
    "date": "2026-10-18",
    "author": "은은",
    "comments": null
   }
  ],
  "q": "しんぱち食堂 池袋店",
  "note": "호텔에서 걸어서 약 7분(西池袋1-26-5). 19일(토) 아침 후보(7시 오픈). 아침 정식 가격은 체인 아침 메뉴 기사(yomuno, 2026-07-11) 기준"
 },
 {
  "id": "matsuya-azeria",
  "area": "hotel",
  "name": "마츠야 이케부쿠로 아젤리아도리점",
  "ja": "松屋 池袋アゼリア通り店",
  "cat": "규동·정식",
  "meal": "아침·야식",
  "sushi": false,
  "menu": [
   "아침 소시지 에그 정식 ¥540",
   "아침 돼지고기 된장국 정식 ¥550",
   "아침 구운 연어 정식 ¥700",
   "규메시 보통 ¥480"
  ],
  "price": "1인 ¥500~1,200",
  "hours": "24시간 연중무휴",
  "reserve": "예약 불필요",
  "queue": "한국어 키오스크로 주문 후 번호 호출",
  "at": [
   35.7317833,
   139.7060758
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13045970/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 이케부쿠로 가성비 아침식사 맛집 비교 | 마츠야 vs 오오토야 조식 후기",
    "url": "https://blog.naver.com/pink_shower/224185647814",
    "date": "2026-02-16",
    "author": "또또마밍",
    "comments": null
   }
  ],
  "q": "松屋 池袋アゼリア通り店",
  "note": "호텔에서 걸어서 약 7분(西池袋5-2-10 SP-1빌딩 1층). 20일(일) 06:35 출발 전에 먹을 수 있는 유일한 확인된 곳. 아침 메뉴 가격은 마츠야 공식 사이트(2026-12-18 확인). 좌표는 같은 건물 기준"
 },
 {
  "id": "yuuo-ike",
  "area": "hotel",
  "name": "사카나토 마키쿠시노 오미세 마오 이케부쿠로 본관",
  "ja": "魚と巻き串のお店 優男 池袋本館",
  "cat": "이자카야(생선·야채말이 꼬치)",
  "meal": "저녁·술·야식",
  "sushi": false,
  "menu": [
   "오늘의 사시미 1인분 ¥1,078(세금 포함)"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "17:00~새벽 (마감은 출처마다 05:00·07:00으로 다름)",
  "reserve": "예약 가능하지만 워크인 가능",
  "queue": "2·3층까지 있어 자리가 많다. 오토시(자릿세) 있음",
  "at": [
   35.7324517,
   139.709929
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13239477/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄여행 이케부쿠로 맛집 \"사카나토마키쿠시 노오텐 유오\" 이자카야",
    "url": "https://blog.naver.com/oandhair_jy/224477019497",
    "date": "2026-11-14",
    "author": "새우92",
    "comments": null
   }
  ],
  "q": "魚と巻き串のお店 優男 池袋本館",
  "note": "호텔에서 걸어서 약 8분(西池袋1-35-4). 22시 이후 야식·술 후보. 한국어 메뉴판 없음"
 },
 {
  "id": "midori-echika",
  "area": "hotel",
  "name": "다치구이 미도리 에치카 이케부쿠로점",
  "ja": "立喰 美登利 エチカ池袋店",
  "cat": "서서 먹는 초밥",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "런치 세트 8피스 ¥748 (14시까지)",
   "이케부쿠로 니기리 세트 ¥968",
   "특상 니기리 세트 ¥1,518",
   "참치 모둠 ¥1,210"
  ],
  "price": "1인 ¥1,500~3,000",
  "hours": "매일 10:30~21:00 (LO 20:30), 1월 1일만 휴무",
  "reserve": "예약 불가(워크인만)",
  "queue": "대기표 없이 줄을 서면 직원이 안내. 평일 30분·주말 1시간 대기 후기, 토요일 오픈 10분 전에도 줄",
  "at": [
   35.731612,
   139.7079453
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13131023/",
  "score": 3.43,
  "kr": [
   {
    "type": "blog",
    "title": "[스시노미도리 에치카 이케부쿠로] 서서 먹는 스시집, 가성비 최고 이케부쿠로 맛집, 웨이팅 후기",
    "url": "https://blog.naver.com/lulupink_/224383465979",
    "date": "2026-08-20",
    "author": "루루핑크",
    "comments": null
   },
   {
    "type": "blog",
    "title": "도쿄 맛집: 가볍게 즐길 수 있는 타치구이 미도리스시 에치카 이케부쿠로점 후기",
    "url": "https://blog.naver.com/honghongtaka/224245783198",
    "date": "2026-04-08",
    "author": "홍홍타카",
    "comments": null
   }
  ],
  "q": "立喰 美登利 エチカ池袋店",
  "note": "호텔에서 걸어서 약 6분. 역 지하상가 에치카 B1. 키오스크 주문(한국어 없음). 영업시간은 미도리 공식 페이지 기준"
 },
 {
  "id": "kaisenmart-lumine",
  "area": "hotel",
  "name": "카이센마트 루미네 이케부쿠로",
  "ja": "KAISEN MART ルミネ池袋",
  "cat": "사시미 정식·해산물 덮밥",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "카이센 오사시미 정식 ¥1,880",
   "카이센마트 스페셜 덮밥 ¥2,180",
   "튀김과 사시미 정식 ¥1,800",
   "생맥주 추가 +¥400"
  ],
  "price": "1인 ¥1,900~3,000",
  "hours": "11:00~22:00 (LO 21:20), 루미네 휴관일에 따름",
  "reserve": "점심·주말 예약 불가(평일 저녁만 예약 받음). 워크인 가능",
  "queue": "52석. 오후 2시에 대기 없이 앉았다는 후기",
  "at": [
   35.7289047,
   139.7097219
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13246277/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄여행 1일차 점심 | 이케부쿠로 맛집 카이센마트, 한국어로 주문되는 루미네 8층 사시미정식 후기",
    "url": "https://blog.naver.com/pumpanda/224413330512",
    "date": "2026-09-16",
    "author": "말랑판다",
    "comments": null
   }
  ],
  "q": "KAISEN MART ルミネ池袋",
  "note": "호텔에서 걸어서 약 3분. 루미네 이케부쿠로 8층. 한국어 주문 가능, 밥·미소시루 리필. 좌표는 루미네 건물 기준"
 },
 {
  "id": "ringo-ike",
  "area": "hotel",
  "name": "링고 이케부쿠로점",
  "ja": "RINGO 池袋店",
  "cat": "애플파이",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "커스터드 애플파이 오리지널 ¥450",
   "커스터드 애플파이 쇼콜라 ¥530",
   "겨울 한정 피스타치오 베리 애플파이 ¥550 (~2027-02-14)",
   "한정 오픈파이 체리 ¥490 (~2027-01-14)"
  ],
  "price": "1인 ¥450~1,100",
  "hours": "JR 이케부쿠로역 1층 · 10:00~22:00 · 무휴",
  "reserve": "예약 없이 매장 구매",
  "queue": "줄이 자주 생기지만 포장 전용이라 회전이 빠름(평일 저녁 약 9분 대기 후기). 아무 파이 4개 구매 시 ¥84 할인",
  "at": [
   35.731222,
   139.712618
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13192978/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄 디저트] 이케부쿠로 애플파이 맛집 링고(RINGO) 추천 후기",
    "url": "https://blog.naver.com/japan-log/224223813406",
    "date": "2026-03-20",
    "author": "리소",
    "comments": null
   },
   {
    "type": "blog",
    "title": "도쿄 이케부쿠로 디저트 맛집 링고 애플파이 길빵한 후기🗼",
    "url": "https://blog.naver.com/do-it-y/224292833472",
    "date": "2026-05-23",
    "author": "하이루트",
    "comments": null
   }
  ],
  "q": "RINGO 池袋店",
  "url": "https://ringo-applepie.com/shop/ikebukuro/",
  "note": "JR 이케부쿠로역 동쪽 출구 쪽 역사 1층(파르코 옆). 포장 전용이라 좌석 없음. 식어도 맛있게 만든 파이라 숙소에 가져가 먹기 좋음"
 },
 {
  "id": "taneya-seibu",
  "area": "hotel",
  "name": "다네야 세이부 이케부쿠로점",
  "ja": "たねや 西武池袋本店",
  "cat": "화과자(모찌·모나카)",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "밤 만주 구리겟카(栗月下) 1개 ¥1,512 (~2027-01 중순)",
   "밤 과자 구리노코(栗の子) 2개입 ¥994",
   "수제 모나카 시가라키 12개입 ¥3,630"
  ],
  "price": "1인 ¥1,000~1,600 (선물 상자 별도)",
  "hours": "세이부 B1 · 토 10:00~21:00 (일·공휴일 ~20:00)",
  "reserve": "예약 없이 매장 구매",
  "queue": "웨이팅 없이 비교적 여유롭게 구매 가능하다는 후기",
  "at": [
   35.728874,
   139.711629
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 모찌 맛집 이케부쿠로 디저트 타네야 세이부백화점 지하",
    "url": "https://blog.naver.com/sj330035/224485329844",
    "date": "2026-11-20",
    "author": "O리",
    "comments": null
   }
  ],
  "q": "たねや 西武池袋本店",
  "url": "https://www.sogo-seibu.jp/ikebukuro/brand/taneya",
  "note": "세이부 이케부쿠로 본점 지하 1층 데파치카 스위츠&기프트 구역. 포장 전용. 다이후쿠·만주·도라야키를 낱개로도 판매하고 세이부 한정 찐 도라야키가 있다는 후기. 모찌 유통기한은 2일. 메뉴 가격은 다네야 공식 사이트 기준이며 매장마다 취급 품목이 다를 수 있음"
 },
 {
  "id": "vanista-seibu",
  "area": "hotel",
  "name": "바니스타",
  "ja": "VANISTA 西武池袋本店",
  "cat": "바닐라 샌드 쿠키",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "바닐라 샌드 9개입 ¥1,404",
   "바닐라 샌드 14개입 ¥2,160",
   "바닐라 샌드 21개입 ¥3,240"
  ],
  "price": "박스 ¥1,404~3,240",
  "hours": "세이부 B1 · 토 10:00~21:00 (일·공휴일 ~20:00)",
  "reserve": "예약 없이 매장 구매",
  "queue": null,
  "at": [
   35.728874,
   139.711629
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 한정판 오미아게 VANISTA 바니스타",
    "url": "https://blog.naver.com/etrogus/224504362662",
    "date": "2026-12-04",
    "author": "쑥털털이",
    "comments": null
   }
  ],
  "q": "VANISTA 西武池袋本店",
  "url": "https://www.sogo-seibu.jp/ikebukuro/brand/vanista",
  "note": "세이부 이케부쿠로 본점 지하 1층. 포장 전용. 2025-11 문을 연 세이부 이케부쿠로 단독 브랜드로, 다른 백화점이나 공항에 상설 매장이 없어 기념품으로 좋음"
 },
 {
  "id": "nenrinya-seibu",
  "area": "hotel",
  "name": "넨린야 세이부 이케부쿠로점",
  "ja": "ねんりん家 西武池袋本店",
  "cat": "바움쿠헨",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "마운트 바움 싯카리메 1개입 ¥864",
   "마운트 바움 싯카리메 1산 ¥1,890",
   "스트레이트 바움 야와라카메 ¥1,620"
  ],
  "price": "¥864~1,890",
  "hours": "세이부 B1 · 토 10:00~21:00 (일·공휴일 ~20:00)",
  "reserve": "예약 없이 매장 구매",
  "queue": null,
  "at": [
   35.728874,
   139.711629
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄여행 2일째] 츠키지 스시 오마카세 예약방법 | 긴자 호코텐(보행자천국) 이케부쿠로 세이부 넨린야 면세카운터",
    "url": "https://blog.naver.com/glass7998/224113578087",
    "date": "2025-12-18",
    "author": "율율",
    "comments": null
   }
  ],
  "q": "ねんりん家 西武池袋本店",
  "url": "https://www.sogo-seibu.jp/ikebukuro/brand/nenrinya",
  "note": "세이부 이케부쿠로 본점 지하 1층. 포장 전용. 긴자 본점까지 가지 않고 숙소 근처에서 살 수 있는 바움쿠헨 기념품. 가격은 넨린야 공식 사이트 기준"
 },
 {
  "id": "harada-seibu",
  "area": "hotel",
  "name": "가토 페스타 하라다 세이부 이케부쿠로점",
  "ja": "ガトーフェスタ ハラダ 西武池袋本店",
  "cat": "러스크",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "구테 데 로와 8봉 ¥864",
   "구테 데 로와 13봉 ¥1,296",
   "화이트 초코 러스크 10봉 ¥1,080"
  ],
  "price": "¥864~1,296",
  "hours": "세이부 B1 · 토 10:00~21:00 (일·공휴일 ~20:00)",
  "reserve": "예약 없이 매장 구매",
  "queue": null,
  "at": [
   35.728874,
   139.711629
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "【도쿄출장🗼】도쿄 출장 퇴근 후 이케부쿠로 산책🦉 세이부백화점 이케부쿠로 본점 디저트🍘이케부쿠로 러쉬&링고 애플파이&젤라또피케&포켓몬센터🌌도쿄 주술회전 전시회 거리🔮",
    "url": "https://blog.naver.com/tokyonosakura/224116205896",
    "date": "2025-12-20",
    "author": "벚꽃길",
    "comments": null
   },
   {
    "type": "blog",
    "title": "일본여행 안 흔한 간식 기념품 추천! 갸또 러스크 구떼데로와",
    "url": "https://blog.naver.com/zuunslife/224390928738",
    "date": "2026-08-26",
    "author": "즌",
    "comments": null
   }
  ],
  "q": "ガトーフェスタ ハラダ 西武池袋本店",
  "url": "https://www.sogo-seibu.jp/ikebukuro/brand/gateau-festa-harada",
  "note": "세이부 이케부쿠로 본점 지하 1층. 포장 전용. 개별 포장 러스크라 나눠 주는 기념품으로 무난. 가격은 2025-04·2026-08 한국인 후기(타 지점 구매) 기준"
 },
 {
  "id": "harbs-lumine",
  "area": "hotel",
  "name": "하브스 루미네 이케부쿠로점",
  "ja": "HARBS ルミネ池袋店",
  "cat": "케이크 카페",
  "meal": "간식·카페",
  "sushi": false,
  "menu": [
   "밀크 크레이프 ¥1,050",
   "케이크 1조각 ¥930~1,080 (시즌 메뉴)"
  ],
  "price": "1인 ¥1,050~ (케이크 1조각 기준, 음료 별도)",
  "hours": "루미네 1F · 매장 11:00~20:00, 테이크아웃 11:00~21:00",
  "reserve": "예약 없이 방문(매장 착석 줄 또는 포장 줄)",
  "queue": "매장 착석 줄과 포장 줄이 따로 있음. 주말 오후 1시쯤 포장 주문 후 약 20분 대기했다는 후기. 늦게 가면 품절 케이크가 많음",
  "at": [
   35.728813,
   139.709182
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄여행 이케부쿠로 디저트 맛집 하브스 루미네 이케부쿠로점ㅣ케이크 맛집 후기",
    "url": "https://blog.naver.com/uuu9517/224405737325",
    "date": "2026-09-09",
    "author": "룩희",
    "comments": null
   },
   {
    "type": "blog",
    "title": "하브스 이케부쿠로 루미네 지점 포장 꿀팁(웨이팅x) + 케이크 추천",
    "url": "https://blog.naver.com/munji_manji/224375077018",
    "date": "2026-08-12",
    "author": "먼뛰뛰",
    "comments": null
   }
  ],
  "q": "HARBS ルミネ池袋店",
  "url": "https://www.lumine.ne.jp/uploads/pdfs/lumine/000064/000064/261101.pdf",
  "note": "루미네 이케부쿠로 1층으로 숙소에서 가장 가까움. 매장 좌석(카페)과 포장 모두 가능. 가격은 2025-10 한국인 후기 기준(나랑 노랑, 「이케부쿠로 디저트, 루미네 1층 하브스 케이크 웨이팅 후기」)"
 },
 {
  "id": "gpcafe-lumine",
  "area": "hotel",
  "name": "젤라토 피케 카페 크레프리 루미네 이케부쿠로점",
  "ja": "gelato pique cafe creperie ルミネ池袋店",
  "cat": "크레페·젤라토",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "스트로베리 젤라토 크레페 ¥1,290 (2025 봄 시즌 메뉴)",
   "버터·설탕 크레페 (가격 미확인)"
  ],
  "price": "1인 ¥1,300 안팎 (크레페 1개)",
  "hours": "루미네 1F · 11:00~21:00",
  "reserve": "예약 없이 매장 구매",
  "queue": null,
  "at": [
   35.728813,
   139.709182
  ],
  "tabelog": null,
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄여행 이케부쿠로 젤라또 & 크레페 전문점  젤라또 피케 카페 내돈내산 후기",
    "url": "https://blog.naver.com/hey_heesu/223855076955",
    "date": "2025-05-04",
    "author": "HEESU",
    "comments": null
   },
   {
    "type": "blog",
    "title": "[해외] 일본/도쿄 이케부쿠로 카페 추천, 젤라또 피케 카페 크레페(크레이프) Gelato Pique Cafe Creperie",
    "url": "https://blog.naver.com/belia1016/223769471419",
    "date": "2025-02-22",
    "author": "은보배",
    "comments": null
   }
  ],
  "q": "gelato pique cafe creperie ルミネ池袋店",
  "url": "https://www.lumine.ne.jp/uploads/pdfs/lumine/000064/000064/261101.pdf",
  "note": "루미네 이케부쿠로 1층 바깥쪽 스탠드 매장(지하 1층 젤라토 피케 옷 매장과 다름). 실내 좌석은 없고 바깥 테라스석만 있음. 포장 가능. 메뉴는 시즌마다 바뀜"
 },
 {
  "id": "panrizotta-tobu",
  "area": "hotel",
  "name": "팡 리조타 (도부 지하 2층 버터떡)",
  "ja": "パン・リゾッタ 東武百貨店池袋店",
  "cat": "베이커리(버터모찌)",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "버터 모찌 1개 ¥200",
   "버터 모찌 5개입 ¥1,000"
  ],
  "price": "¥200~1,000",
  "hours": "도부 B2 · 10:00~20:00 (도부 B2~3F 기준)",
  "reserve": "예약 없이 매장 구매",
  "queue": "저녁 늦게 가면 몇 개 안 남아 있을 수 있음(19:30쯤 3개 남았다는 후기)",
  "at": [
   35.729785,
   139.71034
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13163870/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "일본 도쿄 버터떡 추천 이케부쿠로 버터떡 파는 곳!! パン・リゾッタ",
    "url": "https://blog.naver.com/saenich/224244394237",
    "date": "2026-04-07",
    "author": "야생도치",
    "comments": null
   }
  ],
  "q": "パン・リゾッタ 東武百貨店池袋店",
  "note": "도부백화점 이케부쿠로점 지하 2층 식품관. 포장 전용. 겉은 바삭하고 속은 쫀득한 버터 모찌로, 숙소에서 먹기 좋은 저렴한 간식"
 },
 {
  "id": "senbikiya-tobu",
  "area": "hotel",
  "name": "교바시 센비키야 도부 이케부쿠로 6층 팔러",
  "ja": "京橋千疋屋 東武池袋6Fパーラー",
  "cat": "과일 파르페",
  "meal": "간식·카페",
  "sushi": false,
  "menu": [
   "딸기 파르페 ¥3,190",
   "딸기 샌드위치 ¥2,640",
   "딸기 와플 ¥3,080",
   "드링크 추가 +¥550"
  ],
  "price": "1인 ¥3,190~3,740",
  "hours": "도부 6F · 10:00~19:00 (L.O. 18:30)",
  "reserve": "예약 없이 방문",
  "queue": "42석. 딸기 메뉴는 2026-11-21부터 2027-03 하순까지이며 수량 한정이라 품절될 수 있음",
  "at": [
   35.729785,
   139.71034
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13050204/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "여름휴가 일본여행🍑 : 도쿄 이케부쿠로 러쉬+마쓰모토키요시 면세💐링고 애플파이🍎GU 가을옷🛍️루미네 젤라또피케 강아지옷🐕‍🦺쓰바메그릴 햄버그🍱센비키야 복숭아 파르페🍑",
    "url": "https://blog.naver.com/tokyonosakura/224370042521",
    "date": "2026-08-06",
    "author": "벚꽃길",
    "comments": null
   }
  ],
  "q": "京橋千疋屋 東武池袋店 パーラー",
  "note": "도부백화점 이케부쿠로점 6층 과일 팔러로 앉아서 먹는 곳. 가격은 공식 딸기 메뉴(2026-11-19 공지) 기준. 19시에 닫으니 오후 일찍 가야 함"
 },
 {
  "id": "dipperdan-alpa",
  "area": "hotel",
  "name": "디퍼 댄 플러스 선샤인시티 알파점",
  "ja": "ディッパーダン プラス サンシャインシティ アルパ",
  "cat": "크레페",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "딸기 바나나 커스터드 초콜릿 크레페 ¥570",
   "바나나 초콜릿 크레페 ¥470",
   "딸기 브라우니 초콜릿 (아이스 포함) ¥750"
  ],
  "price": "1인 ¥450~750",
  "hours": "선샤인시티 알파 B1 · 10:00~20:00 (L.O. 20:00)",
  "reserve": "예약 없이 매장 구매",
  "queue": "줄을 서도 회전이 빠름. 주문·결제 후 교환권을 받고 기다리는 방식. 카드 결제 가능",
  "at": [
   35.729122,
   139.719144
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13003933/",
  "score": null,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 이케부쿠로 선샤인시티 디저트 맛집 디퍼 댄 크레페, 지브리 동구리공화국",
    "url": "https://blog.naver.com/papa_ma/224220065210",
    "date": "2026-03-19",
    "author": "김토토",
    "comments": null
   }
  ],
  "q": "ディッパーダン サンシャインシティ アルパ",
  "note": "선샤인시티 전문점가 알파 지하 1층(숙소에서 도보 약 15분). 포장 위주 크레페 매장. 선샤인시티·포켓몬센터에 가는 날 들르기 좋음. 가격은 2026-03 후기 기준"
 },
 {
  "id": "pbk",
  "area": "ike",
  "name": "PERFECT BEER STAND 이케부쿠로",
  "cat": "술집",
  "meal": "술",
  "sushi": false,
  "menu": [
   "크래프트 맥주",
   "피자"
  ],
  "hours": "매일 11:00~22:00",
  "note": "직접 고른 곳 (한국 후기·가격 미확인). 서서 마시는 가게, IT tower TOKYO 1층",
  "at": [
   35.731307,
   139.707703
  ],
  "kr": [],
  "q": "PERFECT BEER STAND Ikebukuro(PBK)"
 },
 {
  "id": "mutekiya",
  "area": "ike",
  "name": "무테키야",
  "ja": "無敵家",
  "cat": "돈코츠 라멘",
  "meal": "점심·저녁·야식",
  "sushi": false,
  "menu": [
   "겐코츠멘 ¥1,050",
   "차슈멘 ¥1,550"
  ],
  "price": "1인 ¥1,100~1,700",
  "hours": "매일 10:30~03:30",
  "reserve": "예약 불가",
  "queue": "식사 시간엔 줄이 길다. 금요일 밤늦게가 덜 붐빈다",
  "at": [
   35.726913,
   139.711665
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13003927/",
  "score": 3.59,
  "kr": [
   {
    "type": "yt",
    "title": "반경 500m에 라멘집만 100개.. 도쿄 최대 격전지에서 왕좌를 지킨 이에케 라멘 | 도쿄 맛집 여행",
    "url": "https://www.youtube.com/watch?v=_FShmKWJSz8",
    "date": "2026-05-22",
    "author": "이민간귤",
    "comments": 60
   }
  ],
  "q": "無敵家 南池袋",
  "note": "새벽 3:30까지라 야식으로 좋다"
 },
 {
  "id": "hanada",
  "area": "ike",
  "name": "멘도코로 하나다 이케부쿠로점",
  "ja": "麺処 花田 池袋店",
  "cat": "미소 라멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "미소 차슈멘 ¥1,400",
   "매운 미소 차슈멘 ¥1,450",
   "곱빼기 +¥180"
  ],
  "price": "1인 ¥1,100~1,600",
  "hours": "매일 11:00~22:30",
  "reserve": "예약 불가",
  "queue": "줄 서는 가게",
  "at": [
   35.729298,
   139.715574
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13109890/",
  "score": 3.73,
  "kr": [
   {
    "type": "yt",
    "title": "라멘 고수들이 환장하는 맛! 타베로그 3.73점 도쿄식 농후 미소라멘 | 도쿄 맛집 여행",
    "url": "https://www.youtube.com/watch?v=mqwKWlIikFA",
    "date": "2026-12-12",
    "author": "이민간귤",
    "comments": 28
   }
  ],
  "q": "麺処 花田 池袋店",
  "note": "동쪽 출구 쪽"
 },
 {
  "id": "kogumaya",
  "area": "ike",
  "name": "대중 야키니쿠 코구마야 서쪽출구 본점",
  "ja": "大衆焼肉コグマヤ 池袋西口本店",
  "cat": "야키니쿠",
  "meal": "저녁·술",
  "sushi": false,
  "menu": [
   "로스 ¥649",
   "코구마 갈비 ¥649",
   "소 혀 ¥605",
   "생맥주 ¥539 (해피아워 ¥385)"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "금 15:00~23:00 · 토 12:00~23:00 (L.O. 22:00)",
  "reserve": "예약 없이 입장 가능",
  "queue": "저녁 피크엔 대기",
  "at": [
   35.731414,
   139.709535
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13209169/",
  "score": 3.48,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄🇯🇵덕후력 충전 완료🎀이케부쿠로 산리오카페를 곁들인 도쿄여행[이케부쿠로맛집]",
    "url": "https://www.youtube.com/watch?v=WoWS3joCFCk",
    "date": "2025-11-08",
    "author": "백뱅소 BaekBangSo",
    "comments": 15
   }
  ],
  "q": "大衆焼肉コグマヤ 池袋西口本店",
  "note": "호텔 쪽 서쪽 출구"
 },
 {
  "id": "motomura-ike",
  "area": "ike",
  "name": "규카츠 모토무라 이케부쿠로점",
  "ja": "牛かつもと村 池袋店",
  "cat": "규카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "규카츠 정식 130g ¥2,110",
   "규카츠 정식 195g ¥2,810",
   "규카츠 정식 260g ¥3,290"
  ],
  "price": "1인 ¥2,100~3,300",
  "hours": "매일 11:00~22:00 (L.O. 21:30)",
  "reserve": "예약 불가",
  "queue": "가게 앞 줄",
  "at": [
   35.726573,
   139.711909
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13209376/",
  "score": 3.08,
  "kr": [
   {
    "type": "yt",
    "title": "일본 이케부쿠로 혼자 맛집 탐방하기",
    "url": "https://www.youtube.com/watch?v=owOHVdwIFkA",
    "date": "2025-08-15",
    "author": "감은성",
    "comments": 49
   }
  ],
  "q": "牛かつもと村 池袋店",
  "note": "선샤인점과 헷갈리지 않게 '이케부쿠로점'으로"
 },
 {
  "id": "toriton-ike",
  "area": "ike",
  "name": "회전초밥 토리톤 이케부쿠로 도부점",
  "ja": "回転寿し トリトン 池袋東武店",
  "cat": "회전초밥",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "칸파치 1관 ¥300"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "매일 11:00~22:00 (L.O. 21:30)",
  "reserve": "예약 불가",
  "queue": "개점 전부터 줄. 일찍 가기",
  "at": [
   35.730919,
   139.710239
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13192558/",
  "score": 3.45,
  "kr": [
   {
    "type": "yt",
    "title": "🗼시모키타자와&이케부쿠로｜가성비 회전초밥🍣 전설의 오니기리🍙 새로 뚫은 스프카레🍛",
    "url": "https://www.youtube.com/watch?v=KXiLj981PGg",
    "date": "2025-11-09",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 31
   }
  ],
  "q": "回転寿し トリトン 池袋東武店",
  "note": "서쪽 출구 도부백화점 11층. 호텔에서 가깝다"
 },
 {
  "id": "kura-ike",
  "area": "ike",
  "name": "쿠라스시 이케부쿠로 선샤인60도리점",
  "ja": "無添 くら寿司 池袋サンシャイン60通り店",
  "cat": "회전초밥 (체인)",
  "meal": "점심·저녁·야식",
  "sushi": true,
  "menu": [
   "초밥 1접시 ¥150부터",
   "우동 ¥280"
  ],
  "price": "1인 ¥1,500~3,000",
  "hours": "금 11:00~24:00 · 토 10:20~24:00",
  "reserve": "예약 불가",
  "queue": "입구 키오스크에서 한국어 선택 후 번호표. 일요일 1시간 반 대기 후기",
  "at": [
   35.730522,
   139.71649
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13212371/",
  "score": 3.04,
  "kr": [
   {
    "type": "yt",
    "title": "[도쿄 덕질여행#4] 이케부쿠로에서 치이카와 파크 갔다가 눈물 흘린 평범한 오타쿠의 덕질 브이로그🥹",
    "url": "https://www.youtube.com/watch?v=69KjPzI_PTs",
    "date": "2026-09-17",
    "author": "눌구리",
    "comments": 46
   },
   {
    "type": "blog",
    "title": "도쿄 이케부쿠로 첫 끼는 초밥으로! 쿠라스시에서 시작한 여행",
    "url": "https://br8687.tistory.com/entry/%EB%8F%84%EC%BF%84-%EC%9D%B4%EC%BC%80%EB%B6%80%EC%BF%A0%EB%A1%9C-%EC%B2%AB-%EB%81%BC%EB%8A%94-%EC%B4%88%EB%B0%A5%EC%9C%BC%EB%A1%9C-%EC%BF%A0%EB%9D%BC%EC%8A%A4%EC%8B%9C%EC%97%90%EC%84%9C-%EC%8B%9C%EC%9E%91%ED%95%9C-%EC%97%AC%ED%96%89",
    "date": "2025-04-09",
    "author": "재미나게살자"
   }
  ],
  "q": "くら寿司 池袋サンシャイン60通り店",
  "note": "자정까지 영업"
 },
 {
  "id": "sushiteru-ike",
  "area": "ike",
  "name": "스시 테루",
  "ja": "すし輝",
  "cat": "초밥 (카운터·심야)",
  "meal": "저녁·술·야식",
  "sushi": true,
  "menu": [
   "술 포함 1인 약 ¥4,000 사례"
  ],
  "price": "1인 ¥4,000~5,000",
  "hours": "월~토 17:00~02:00 · 일요일 휴무",
  "reserve": "예약 없이 입장 가능",
  "at": [
   35.730679,
   139.707186
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13045156/",
  "score": 3.11,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄 스시 맛집 [이케부쿠로 Sushiteru]",
    "url": "https://www.youtube.com/watch?v=QC5PONsNuRo",
    "date": "2025-08-29",
    "author": "감은성",
    "comments": 2
   }
  ],
  "q": "すし輝 池袋",
  "note": "니시이케부쿠로라 호텔에서 가깝고 새벽 2시까지"
 },
 {
  "id": "hakushaku",
  "area": "ike",
  "name": "코히 센몬칸 하쿠샤쿠 북쪽출구점",
  "ja": "珈琲専門館 伯爵 池袋北口店",
  "cat": "쇼와 레트로 킷사텐",
  "meal": "아침·카페",
  "sushi": false,
  "menu": [
   "모닝 A 세트 ¥800",
   "모닝 C 세트 ¥900",
   "허니 토스트 세트 ¥1,430",
   "케이크 세트 ¥1,230"
  ],
  "price": "1인 ¥800~1,600",
  "hours": "토 08:00~23:45",
  "reserve": "예약 불가",
  "at": [
   35.731763,
   139.711163
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13022885/",
  "score": 3.56,
  "kr": [
   {
    "type": "yt",
    "title": "Tokyo vlog 🇯🇵 여름의 도쿄는 아름답구나 오타쿠 투어 ･ 이케부쿠로 ･ 아키하바라 ･ 도쿄 킷사텐 카페",
    "url": "https://www.youtube.com/watch?v=-jaNYmyw5Uo",
    "date": "2025-07-13",
    "author": "유애리 愛",
    "comments": 113
   }
  ],
  "q": "珈琲専門館 伯爵 池袋北口店",
  "note": "19일 아침 후보"
 },
 {
  "id": "mitsuwa",
  "area": "ike",
  "name": "미츠와 베이커리",
  "ja": "みつわベーカリー",
  "cat": "베이커리",
  "meal": "아침·간식",
  "sushi": false,
  "menu": [
   "카레빵 ¥280",
   "달걀 샌드 ¥356",
   "치즈와플 ¥216"
  ],
  "price": "1인 ¥500~1,000",
  "hours": "토 08:00~24:00",
  "reserve": "예약 불가",
  "at": [
   35.733069,
   139.706872
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13029802/",
  "score": 3.64,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄 빵지순례] 90년 역사의 레트로 심야 빵집! 이케부쿠로 '미츠와 베이커리' 솔직 후기",
    "url": "https://journey-to-joy.tistory.com/1165",
    "date": "2026-08-08",
    "author": "철수의 여행"
   }
  ],
  "q": "みつわベーカリー 池袋",
  "note": "자정까지. 밤 간식이나 다음 날 아침 빵"
 },
 {
  "id": "genkatsu",
  "area": "shibuya",
  "name": "시부야 돈카츠 겐카츠",
  "ja": "渋谷 とんかつ げんかつ",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "로스·히레 런치 ¥1,700",
   "히레카츠 정식 150g ¥3,200"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "금 11:30~15:00, 17:30~22:00 (L.O. 21:30)",
  "reserve": "예약 불가",
  "queue": "오픈 전부터 줄. 저녁 17:30 오픈에 맞춰 가기",
  "at": [
   35.659083,
   139.699284
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13257081/",
  "score": 3.45,
  "kr": [
   {
    "type": "blog",
    "title": "일본 도쿄 시부야 돈카츠 맛집 겐카츠, 또 가고 싶은곳",
    "url": "https://m.blog.naver.com/ddochi087/224435819162",
    "date": "2026-10-09",
    "author": "응디블로그"
   },
   {
    "type": "blog",
    "title": "도쿄 시부야 맛집 겐카츠 평일 점심 메뉴 추천",
    "url": "https://m.blog.naver.com/showlife_19/224239222300",
    "date": "2026-04-03",
    "author": "showlife_19"
   }
  ],
  "q": "渋谷 とんかつ げんかつ",
  "note": "15:00~17:30은 쉬는 시간"
 },
 {
  "id": "toritake",
  "area": "shibuya",
  "name": "토리타케 본점",
  "ja": "鳥竹 総本店",
  "cat": "야키토리",
  "meal": "늦은 점심·저녁·술",
  "sushi": false,
  "menu": [
   "야키토리 1개 ¥350",
   "점심 정식 ¥1,200",
   "츠쿠네 ¥363"
  ],
  "price": "1인 ¥2,000~5,000",
  "hours": "매일 12:00~23:00 (L.O. 22:00)",
  "reserve": "2명은 그냥 들어간다",
  "queue": "쉬는 시간이 없어 15~17시에도 간다",
  "at": [
   35.65804,
   139.698982
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001702/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "은근히 갈 곳 없는 시부야의 터줏대감 맛집",
    "url": "https://www.youtube.com/shorts/sde6PrXf4ls",
    "date": "2026-01-15",
    "author": "처먹기행",
    "comments": 3
   },
   {
    "type": "blog",
    "title": "시부야 야키토리 맛집 토리타케 메뉴 추천 세트 굳",
    "url": "https://blog.naver.com/diego82/224311874254",
    "date": "2026-06-10",
    "author": "diego82"
   }
  ],
  "q": "鳥竹 総本店 渋谷"
 },
 {
  "id": "kiwamiya",
  "area": "shibuya",
  "name": "키와미야 시부야 파르코점",
  "ja": "極味や 渋谷パルコ店",
  "cat": "함바그",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "함바그 M (160g) ¥1,550",
   "밥 세트 +¥450"
  ],
  "price": "1인 ¥2,000~3,000",
  "hours": "금 11:30~23:00 (접수 21:00까지)",
  "reserve": "예약 불가, 줄 선 순서",
  "queue": "줄이 길다",
  "at": [
   35.661952,
   139.698873
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13241227/",
  "score": 3.31,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 시부야 키와미야함바그 | 파르코백화점 맛집 웨이팅",
    "url": "https://m.blog.naver.com/zzzlsdud/224332204089",
    "date": "2026-06-30",
    "author": "zzzlsdud"
   },
   {
    "type": "yt",
    "title": "#시부야 #맛집 #파르코 #키와미와 #함바그 #일본 맛집",
    "url": "https://www.youtube.com/shorts/mPxy_JJw5nA",
    "date": "2026-01-12",
    "author": "AJ-YO(에이제이요)",
    "comments": 1
   }
  ],
  "q": "極味や 渋谷パルコ店",
  "note": "파르코 지하 1층. 직접 구워 먹는 함바그"
 },
 {
  "id": "yasubee-shibuya",
  "area": "shibuya",
  "name": "츠케멘 야스베에 시부야점",
  "ja": "つけ麺屋 やすべえ 渋谷店",
  "cat": "츠케멘",
  "meal": "늦은 점심·저녁·야식",
  "sushi": false,
  "menu": [
   "츠케멘 ¥1,080",
   "미소 츠케멘 ¥1,180",
   "곱빼기 +¥200",
   "특제 토핑 ¥680"
  ],
  "price": "1인 ¥1,100~2,000",
  "hours": "금 11:00~03:00",
  "reserve": "예약 불가",
  "queue": "새벽까지 영업",
  "at": [
   35.657161,
   139.703824
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001149/",
  "score": 3.41,
  "kr": [
   {
    "type": "yt",
    "title": "시부야 츠케멘 인생 맛집🍜 l 도쿄 시부야 출장 맛집 쥬슐랭 1화",
    "url": "https://www.youtube.com/watch?v=a9QxHgrrMLU",
    "date": "2026-08-21",
    "author": "쥬팬더",
    "comments": 8
   }
  ],
  "q": "つけ麺屋 やすべえ 渋谷店",
  "note": "많이 먹으면 곱빼기"
 },
 {
  "id": "maimon-parco",
  "area": "shibuya",
  "name": "가나자와 마이몬 스시 시부야 파르코점",
  "ja": "金沢まいもん寿司 渋谷パルコ店",
  "cat": "회전초밥",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "노도구로 1관 ¥660",
   "한방어 ¥880",
   "게 군함 ¥1,430",
   "단새우 ¥770"
  ],
  "price": "1인 ¥3,000~6,000",
  "hours": "매일 11:00~22:00 (L.O. 21:00)",
  "reserve": "예약 불가, 현장 대기",
  "queue": "1시간 웨이팅 각오. 닌텐도(6층) 가기 전에 7층에서 먼저 접수",
  "at": [
   35.66215,
   139.699139
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13240931/",
  "score": 3.36,
  "kr": [
   {
    "type": "yt",
    "title": "일본 백화점 1시간 웨이팅 필수라는 프리미엄 회전초밥집을 가보다",
    "url": "https://www.youtube.com/watch?v=uW-jGvpXk2o",
    "date": "2026-01-02",
    "author": "토요일의 도쿄",
    "comments": 134
   }
  ],
  "q": "金沢まいもん寿司 渋谷パルコ店",
  "note": "닌텐도 TOKYO와 같은 파르코"
 },
 {
  "id": "mitori-shibuya",
  "area": "shibuya",
  "name": "우메가오카 스시노 미도리 시부야점",
  "ja": "梅丘寿司の美登利総本店 渋谷店",
  "cat": "초밥 (카운터·테이블)",
  "meal": "늦은 점심·저녁",
  "sushi": true,
  "menu": [
   "스탠다드 모둠 + 계란찜 ¥1,870",
   "런치 세트 ¥2,200",
   "마구로 치라시 ¥2,850"
  ],
  "price": "1인 ¥2,000~5,000",
  "hours": "금 11:00~15:00, 17:00~21:00 (L.O. 20:30)",
  "reserve": "예약 없이 현장 번호표",
  "queue": "번호표 먼저 뽑고 주변 구경. 15:00~17:00은 쉬는 시간",
  "at": [
   35.658354,
   139.698996
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13004624/",
  "score": 3.4,
  "kr": [
   {
    "type": "yt",
    "title": "7박 8일 일본여행 3탄 (시부야 스시노미도리, 도토루 커피)",
    "url": "https://www.youtube.com/watch?v=s91eg-jrBRY",
    "date": "2025-12-02",
    "author": "요니또 Yonito",
    "comments": 2
   },
   {
    "type": "yt",
    "title": "미도리 스시 시부야점",
    "url": "https://www.youtube.com/shorts/_sROtIqbXEY",
    "date": "2026-11-28",
    "author": "방구석여포",
    "comments": 1
   }
  ],
  "q": "梅丘寿司の美登利総本店 渋谷店",
  "note": "마크시티 이스트 4층"
 },
 {
  "id": "uogashiya-shibuya",
  "area": "shibuya",
  "name": "스시토 라멘 우오가시야 시부야",
  "ja": "鮨とラーメン うおがしや 渋谷",
  "cat": "초밥·라멘",
  "meal": "점심·간식·저녁",
  "sushi": true,
  "menu": [
   "참치덮밥 100g ¥1,000 · 200g ¥1,900",
   "특상 니기리 7관 ¥1,500",
   "오이가쓰오 라멘 ¥890"
  ],
  "price": "1인 ¥1,000~3,000",
  "hours": "매일 07:00~23:30",
  "reserve": "예약 불가",
  "queue": "영업시간이 길어 애매한 시간에 좋다",
  "at": [
   35.656738,
   139.70446
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13311194/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "요즘 시부야에서 제일 핫🔥한 식당🍣🍜‼️바쁜 여행객에게 강력 추천 【시부야 맛집】",
    "url": "https://www.youtube.com/watch?v=FxhnERtDh0s",
    "date": "2025-08-25",
    "author": "도사남 DoSaNam",
    "comments": 107
   }
  ],
  "q": "鮨とラーメン うおがしや 渋谷",
  "note": "시부야 스트림 쪽 1층"
 },
 {
  "id": "uobei-dogenzaka",
  "area": "shibuya",
  "name": "우오베이 시부야 도겐자카점",
  "ja": "魚べい 渋谷道玄坂店",
  "cat": "회전초밥 (고속 레인)",
  "meal": "간식·저녁",
  "sushi": true,
  "menu": [
   "초밥 대부분 1접시 ¥100대"
  ],
  "price": "1인 ¥1,000~3,000",
  "hours": "11:00~23:00",
  "reserve": "예약 불가",
  "queue": "태블릿 주문, 회전이 빨라 대기가 짧다",
  "at": [
   35.659444,
   139.69793
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13144109/",
  "score": 3.11,
  "kr": [
   {
    "type": "yt",
    "title": "「혼자 도쿄 여행」 도쿄에서 잘 노는 법 | 시부야 쇼핑 꿀정보 + 현지 노포 맛집 EP.2",
    "url": "https://www.youtube.com/watch?v=bt7aOJna0RE",
    "date": "2026-03-13",
    "author": "늘이농",
    "comments": 30
   }
  ],
  "q": "魚べい 渋谷道玄坂店",
  "note": "가장 싸고 빠르다"
 },
 {
  "id": "hatou",
  "area": "shibuya",
  "name": "차테이 하토우",
  "ja": "茶亭 羽當",
  "cat": "킷사텐 (커피·케이크)",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "오리지널 블렌드 ¥1,000",
   "카푸치노 ¥1,200",
   "베이크드 치즈케이크 ¥800"
  ],
  "price": "1인 ¥1,500~2,500",
  "hours": "11:00~23:00 (L.O. 22:00)",
  "reserve": "예약 불가",
  "queue": "시폰케이크는 저녁에 품절되기도. 카드 불가",
  "at": [
   35.660471,
   139.702784
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001169/",
  "score": 3.76,
  "kr": [
   {
    "type": "yt",
    "title": "[🇯🇵일본일상]일본생활 10년차의 가을준비🍁 | 시부야 맛집 | 차테이 하토우 | 젤라또 피케",
    "url": "https://www.youtube.com/watch?v=-SLNyP8tLp4",
    "date": "2025-09-23",
    "author": "도쿄효끼 Hyokki",
    "comments": 11
   },
   {
    "type": "blog",
    "title": "시부야 킷사텐 차테이 하토우｜도쿄에서 제일 좋았던 노포",
    "url": "https://blog.naver.com/yaaaaa111/224426695922",
    "date": "2026-09-30",
    "author": "yaaaaa111"
   }
  ],
  "q": "茶亭 羽當 渋谷"
 },
 {
  "id": "nishimura-shibuya",
  "area": "shibuya",
  "name": "니시무라 후르츠 파라 도겐자카점",
  "ja": "渋谷西村 フルーツパーラー 道玄坂店",
  "cat": "파르페",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "후르츠 파르페 ¥1,830",
   "베리 치즈 파르페 ¥1,780",
   "아마오우 딸기 파르페 ¥3,300"
  ],
  "price": "1인 ¥1,800~3,600",
  "hours": "금 10:30~21:00 (L.O. 20:20)",
  "reserve": "예약 불가",
  "at": [
   35.659832,
   139.699877
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001901/",
  "score": 3.69,
  "kr": [
   {
    "type": "yt",
    "title": "#도쿄여행 #도쿄맛집 #시부야맛집 #도쿄파르페 #니시무라후르츠팔러",
    "url": "https://www.youtube.com/shorts/utOIxF9Bo1I",
    "date": "2025-02-22",
    "author": "아틀리에, 느린",
    "comments": 2
   }
  ],
  "q": "渋谷西村フルーツパーラー 道玄坂店",
  "note": "스크램블 교차로 바로 앞"
 },
 {
  "id": "thematcha-miyashita",
  "area": "shibuya",
  "name": "더 마차 도쿄 미야시타 파크점",
  "ja": "THE MATCHA TOKYO 渋谷MIYASHITA PARK",
  "cat": "말차 음료·소프트",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "말차 라테 ¥900",
   "프리미엄 말차 라테 ¥1,250",
   "말차 소이 라테 (아이스) ¥880"
  ],
  "price": "1인 ¥900~1,500",
  "hours": "11:00~21:00",
  "reserve": "예약 불가",
  "queue": "좌석이 적어 포장 위주",
  "at": [
   35.660879,
   139.701726
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13262078/",
  "score": 3.37,
  "kr": [
   {
    "type": "yt",
    "title": "🗼선배 간호사랑 떠난 3박 4일 도쿄 여행 (ep.2 시부야, 미야시타파크, 더마차 도쿄)",
    "url": "https://www.youtube.com/watch?v=rRAiA0LF1X8",
    "date": "2025-11-11",
    "author": "김나멩",
    "comments": 10
   }
  ],
  "q": "THE MATCHA TOKYO 渋谷 MIYASHITA PARK",
  "note": "말차 소프트도 있다 (가격 미확인)"
 },
 {
  "id": "maisen",
  "area": "harajuku",
  "name": "돈카츠 마이센 아오야마 본점",
  "ja": "とんかつ まい泉 青山本店",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "차미톤 로스카츠 정식 ¥1,990",
   "흑돼지 로스카츠 정식 ¥3,900",
   "흑돼지 카츠주 ¥2,180",
   "히레카츠 샌드 3조각 ¥630"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "금 11:00~22:00 (L.O. 21:00)",
  "reserve": "예약 없이 입장 가능 (203석)",
  "queue": "점심 피크엔 줄. 10분 대기 후기",
  "at": [
   35.66793,
   139.71155
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130602/13001850/",
  "score": 3.43,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄 하면 꼭 찾아가는 오모테산도! 5년 파서 찾은 한국인 입맛에 딱인 맛집 8곳",
    "url": "https://www.youtube.com/watch?v=e8gKuqdLbpw",
    "date": "2025-12-10",
    "author": "세오의 일본살이",
    "comments": 9
   },
   {
    "type": "blog",
    "title": "[2026년 5월] 자유부인 일본 도쿄여행 2박3일, 오모테산도/하라주쿠 ②",
    "url": "https://dengdeng.tistory.com/294",
    "date": "2026-06-16",
    "author": "트리네 사계절"
   }
  ],
  "q": "とんかつ まい泉 青山本店",
  "note": "옛 목욕탕 건물. 오모테산도역 A2 출구 3분"
 },
 {
  "id": "gyozaro",
  "area": "harajuku",
  "name": "하라주쿠 교자로",
  "ja": "原宿餃子樓",
  "cat": "교자",
  "meal": "저녁·간식",
  "sushi": false,
  "menu": [
   "군만두 ¥395",
   "시소 교자 ¥440",
   "물만두 ¥395",
   "밥 (국 포함) ¥340"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:30~22:00",
  "reserve": "예약 불가",
  "queue": "현장 줄",
  "at": [
   35.66751,
   139.70611
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13001284/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "🇯🇵 도쿄 브이로그 ep.2 ㅣ 전직 패션MD의 감도 좋은 숍 투어 3박 4일 도쿄 여행 2편 (하라주쿠, 오모테산도, 아오야마 코스)",
    "url": "https://www.youtube.com/watch?v=PtYRt6dttfw",
    "date": "2025-09-19",
    "author": "에딧 추 Edit_Chu",
    "comments": 19
   }
  ],
  "q": "原宿餃子樓",
  "note": "여러 접시 시켜 배 채우기. 현금만"
 },
 {
  "id": "menchirashi",
  "area": "harajuku",
  "name": "멘치라시",
  "ja": "麺散",
  "cat": "사누키 우동",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "카르보나라 우동 ¥1,000",
   "명란 토핑 +¥200"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:30~22:00 (L.O. 21:30)",
  "reserve": "예약 불가 · 현금 안 받음",
  "queue": "인기 가게라 줄",
  "at": [
   35.66651,
   139.7051
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13225567/",
  "score": 3.57,
  "kr": [
   {
    "type": "yt",
    "title": "충격의 까르보나라 우동 후기..",
    "url": "https://www.youtube.com/shorts/8jPvWcTnYhY",
    "date": "2025-03-01",
    "author": "먹통령 - 맛집 대통령",
    "comments": 6
   }
  ],
  "q": "麺散 原宿",
  "note": "카드·Suica만 된다"
 },
 {
  "id": "jangara",
  "area": "harajuku",
  "name": "규슈 장가라 라멘 하라주쿠점",
  "ja": "九州じゃんがららあめん 原宿店",
  "cat": "돈코츠 라멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "코본샨 라멘 ¥980"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "~22:00 · 휴무 없음",
  "reserve": "예약 불가",
  "queue": "현장 줄",
  "at": [
   35.66959,
   139.70341
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13001244/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "큐슈 장가라돈코츠라멘👍👍#도쿄#하라주쿠#라멘맛집#성시경",
    "url": "https://www.youtube.com/shorts/bTujakgdj8U",
    "date": "2026-10-12",
    "author": "안조용한가족",
    "comments": 4
   }
  ],
  "q": "九州じゃんがら 原宿店",
  "note": "역 바로 앞"
 },
 {
  "id": "tanbo",
  "area": "harajuku",
  "name": "오히츠젠 탄보 오모테산도",
  "ja": "おひつ膳 田んぼ 表参道",
  "cat": "일본 가정식",
  "meal": "점심·이른 저녁",
  "sushi": false,
  "menu": [
   "오히츠젠 (은연어) ¥1,500",
   "꽁치 정식 약 ¥2,400"
  ],
  "price": "1인 ¥1,500~3,000",
  "hours": "월~토 11:00~20:00",
  "reserve": "예약 없이 입장 가능",
  "at": [
   35.66334,
   139.70953
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130602/13003494/",
  "score": 3.46,
  "kr": [
   {
    "type": "yt",
    "title": "오모테산도 힐링스팟 모아모아🌿｜네즈미술관, 추천 일본정식집, 찐 현지인기카페 위주｜구글맵 10곳📍",
    "url": "https://www.youtube.com/watch?v=SBWL2LbH6eU",
    "date": "2025-03-22",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 48
   },
   {
    "type": "yt",
    "title": "오모테산도만 10끼🗼｜고민 없는 맛집들로만｜일본 가정식, 면, 빵, 카페 골고루",
    "url": "https://www.youtube.com/watch?v=hpPMlT5FdNM",
    "date": "2026-04-30",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 22
   }
  ],
  "q": "おひつ膳 田んぼ 表参道",
  "note": "카드 불가 (QR 결제만). 20시 마감. 하라주쿠역에서 약 15분"
 },
 {
  "id": "onodera-kaiten",
  "area": "harajuku",
  "name": "회전초밥 긴자 오노데라 본점 (오모테산도)",
  "ja": "廻転鮨 銀座おのでら 本店",
  "cat": "고급 회전초밥",
  "meal": "저녁",
  "sushi": true,
  "menu": [
   "1인 결제 ¥6,330 사례",
   "최근 후기 1인 ¥7,000~8,000"
  ],
  "price": "1인 ¥6,000~8,000",
  "hours": "10:30~22:30 (21:30 마지막 입장, 붐비면 발권 일찍 마감)",
  "reserve": "예약 불가, 현장 번호표",
  "queue": "번호표 받고 약 1시간. 17시 전에 미리 발권",
  "at": [
   35.66581,
   139.71003
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130602/13264172/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "구글지도 공유🗼도쿄 가성비 스시집 추천! 4박5일 동안 매일 스시 먹기. (오모테산도1,우에노4)",
    "url": "https://www.youtube.com/watch?v=0V4hjRwgY4I",
    "date": "2024-12-30",
    "author": "주뷰리브이로그",
    "comments": 8
   },
   {
    "type": "blog",
    "title": "오모테산도 회전초밥 가이텐즈시 긴자 오노데라 본점",
    "url": "https://nigasa.tistory.com/691",
    "date": "2025-06-09",
    "author": "니가사"
   }
  ],
  "q": "廻転鮨 銀座おのでら 本店 表参道",
  "note": "이름은 긴자지만 오모테산도에 있다. 많이 먹으면 예산 상한에 가깝다"
 },
 {
  "id": "kura-harajuku",
  "area": "harajuku",
  "name": "쿠라스시 하라주쿠점",
  "ja": "くら寿司 原宿店",
  "cat": "회전초밥 (체인)",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "숙성 참치 ¥175",
   "연어 ¥180",
   "자완무시 ¥290",
   "다시 우동 ¥290"
  ],
  "price": "1인 ¥1,500~3,000",
  "hours": "11:00~23:00",
  "reserve": "예약 불가",
  "queue": "245석 대형 매장",
  "at": [
   35.66911,
   139.70623
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13266383/",
  "score": 3.18,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄여행 3일차ㅣ신주쿠 유니클로/모토무라 규카츠, 하라주쿠 쿠라스시",
    "url": "https://blog.naver.com/kangsoeun8/224005358579",
    "date": "2025-09-12",
    "author": "kangsoeun8"
   }
  ],
  "q": "くら寿司 原宿店",
  "note": "가장 싸다"
 },
 {
  "id": "marion",
  "area": "harajuku",
  "name": "마리온 크레페 다케시타도리점",
  "ja": "マリオンクレープ 原宿竹下通り店",
  "cat": "크레페",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "크레페 대부분 ¥600 안팎"
  ],
  "price": "1인 ¥600~1,000",
  "hours": "10:00~21:00",
  "reserve": "포장 전용",
  "queue": "가게 앞에서 주문하고 기다린다",
  "at": [
   35.67127,
   139.70491
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13088711/",
  "score": 3.11,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄] 하라주쿠 맛집 마리온 크레페 추천 메뉴 및 가격 카드결제",
    "url": "https://blog.naver.com/20somethings/224439448070",
    "date": "2026-10-14",
    "author": "20somethings"
   },
   {
    "type": "blog",
    "title": "하라주쿠 맛집 : 도쿄 디저트 먹거리 마리온크레페 가격 메뉴",
    "url": "https://blog.naver.com/mugenms4/224355579585",
    "date": "2026-07-23",
    "author": "mugenms4"
   }
  ],
  "q": "マリオンクレープ 原宿竹下通り店",
  "note": "1977년 다케시타도리 원조 크레페"
 },
 {
  "id": "amam-dacotan",
  "area": "harajuku",
  "name": "아맘 다코탄 오모테산도점",
  "ja": "amam dacotan 表参道店",
  "cat": "베이커리",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "빵 대부분 ¥400 이상",
   "초코 커스터드 ¥550"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "금 11:00~19:00 · 수요일 휴무 · 품절되면 마감",
  "reserve": "예약 없이 구매",
  "queue": "줄 서서 산다. 17시 이후엔 품절 위험",
  "at": [
   35.66455,
   139.71106
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130602/13263952/",
  "score": 3.72,
  "kr": [
   {
    "type": "yt",
    "title": "오모테산도만 10끼🗼｜고민 없는 맛집들로만｜일본 가정식, 면, 빵, 카페 골고루",
    "url": "https://www.youtube.com/watch?v=hpPMlT5FdNM",
    "date": "2026-04-30",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 22
   },
   {
    "type": "yt",
    "title": "도쿄 하면 꼭 찾아가는 오모테산도! 5년 파서 찾은 한국인 입맛에 딱인 맛집 8곳",
    "url": "https://www.youtube.com/watch?v=e8gKuqdLbpw",
    "date": "2025-12-10",
    "author": "세오의 일본살이",
    "comments": 9
   }
  ],
  "q": "アマムダコタン 表参道",
  "note": "19시 마감이라 빠듯하다. 하라주쿠역에서 약 15분"
 },
 {
  "id": "fuunji",
  "area": "shinjuku",
  "name": "후운지 신주쿠 본점",
  "ja": "風雲児 新宿本店",
  "cat": "츠케멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "츠케멘 ¥1,000",
   "토쿠세이 츠케멘 ¥1,200",
   "라멘 ¥950",
   "면 곱빼기 +¥150"
  ],
  "price": "1인 ¥1,000~1,500",
  "hours": "금 11:00~15:00, 17:00~21:00",
  "reserve": "예약 불가 (카운터 15석)",
  "queue": "가게 앞 줄. 17시 오픈 직후나 20시 이후가 수월",
  "at": [
   35.686843,
   139.696648
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13044091/",
  "score": 3.76,
  "kr": [
   {
    "type": "yt",
    "title": "신주쿠 찍고 요코하마, 본격 일본 라멘 성지순례",
    "url": "https://www.youtube.com/watch?v=p9_K9kmJuO4",
    "date": "2026-11-02",
    "author": "면에 미친남자",
    "comments": 114
   },
   {
    "type": "yt",
    "title": "오로지 먹으러 떠난 첫 도쿄여행 🗼 먹보J의 대성공적인 또갈집 코스",
    "url": "https://www.youtube.com/watch?v=-RQYe6nZekI",
    "date": "2025-11-30",
    "author": "지구 zi9oo",
    "comments": 59
   }
  ],
  "q": "風雲児 新宿本店",
  "note": "남쪽 출구 6분, 지하 1층"
 },
 {
  "id": "tonchinkan",
  "area": "shinjuku",
  "name": "돈친칸",
  "ja": "豚珍館",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "돈카츠 ¥1,230",
   "로스카츠 (상) ¥1,380",
   "믹스 프라이 ¥1,480",
   "히레카츠 ¥1,580"
  ],
  "price": "1인 ¥1,200~2,000",
  "hours": "금 11:00~15:00, 17:00~21:30 · 일요일 휴무",
  "reserve": "예약 불가",
  "queue": "저녁 17시대가 비교적 한산",
  "at": [
   35.689571,
   139.696788
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13000809/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄 신주쿠 압도적인 돈까스‼️",
    "url": "https://www.youtube.com/watch?v=CwtHPHxmnRU",
    "date": "2026-11-25",
    "author": "대동맛지도",
    "comments": 8
   },
   {
    "type": "yt",
    "title": "밥과 국이 메인?! 일본 돈까스집",
    "url": "https://www.youtube.com/watch?v=uGj4QMx4D5k",
    "date": "2025-05-23",
    "author": "도쿄로Tokyo-Ro",
    "comments": 8
   }
  ],
  "q": "豚珍館 西新宿",
  "note": "서쪽 출구 5분"
 },
 {
  "id": "menya-musashi-shinjuku",
  "area": "shinjuku",
  "name": "멘야 무사시 신주쿠 총본점",
  "ja": "創始 麺屋武蔵",
  "cat": "츠케멘·라멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "무사시 츠케멘 ¥1,150",
   "노코 츠케멘 ¥950",
   "아지타마 니쿠마시 츠케멘 ¥1,450",
   "라멘 ¥1,170"
  ],
  "price": "1인 ¥1,000~1,500",
  "hours": "금 11:00~22:30",
  "reserve": "예약 불가 (카운터 19석)",
  "queue": "입구 식권 자판기로 사고 줄 선다",
  "at": [
   35.695577,
   139.698656
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13001013/",
  "score": 3.47,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄10끼 아니고 신주쿠만 10끼🗼｜현지 가성비 맛집 위주로 인간 구글맵만 따라와📍",
    "url": "https://www.youtube.com/watch?v=y3PA7Djg77Q",
    "date": "2025-03-03",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 92
   }
  ],
  "q": "創始 麺屋武蔵 西新宿",
  "note": "서쪽 출구 북쪽 5분. 후운지와 같은 츠케멘이라 둘 중 하나만"
 },
 {
  "id": "nagi-goldengai",
  "area": "shinjuku",
  "name": "스고이 니보시 라멘 나기 골든가이 본관",
  "ja": "すごい煮干ラーメン凪 新宿ゴールデン街店本館",
  "cat": "니보시 라멘",
  "meal": "저녁·야식",
  "sushi": false,
  "menu": [
   "스고이 니보시 라멘",
   "스고이 츠케멘 (본관 한정)"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "24시간",
  "reserve": "예약 불가 (2층 8석 안팎)",
  "queue": "식권제. 좁은 계단에서 기다린다. 밤늦게도 줄",
  "at": [
   35.693709,
   139.704512
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13054766/",
  "score": 3.64,
  "kr": [
   {
    "type": "yt",
    "title": "고농축 세상 진한 미친 멸치 라멘",
    "url": "https://www.youtube.com/watch?v=TDIh-oKXui8",
    "date": "2026-11-05",
    "author": "면에 미친남자",
    "comments": 19
   },
   {
    "type": "yt",
    "title": "손님이 끊이지 않아 강제로 24시간 영업하는 신주쿠 해장라멘 맛집",
    "url": "https://www.youtube.com/watch?v=aow1BFpBJdM",
    "date": "2025-11-02",
    "author": "일본 사는 코구마",
    "comments": 17
   }
  ],
  "q": "すごい煮干ラーメン凪 新宿ゴールデン街店 本館",
  "note": "멸치 향이 아주 강하다. 메뉴 가격 미확인"
 },
 {
  "id": "banpaiya-omoide",
  "area": "shinjuku",
  "name": "반파이야 오모이데요코초점",
  "ja": "晩杯屋 思い出横丁店",
  "cat": "서서 마시는 선술집",
  "meal": "저녁·술",
  "sushi": false,
  "menu": [
   "하이볼 등 저가 술",
   "아지후라이·모츠니코미 등 안주"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "금 07:00~23:00 · 연중무휴",
  "reserve": "예약 불가",
  "queue": "서서 마셔서 회전이 빠르다. 주문서에 써서 낸다",
  "at": [
   35.692702,
   139.699709
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13219649/",
  "score": 3.28,
  "kr": [
   {
    "type": "yt",
    "title": "아침 7시 부터 영업 하는 일본 최저가 이자카야🏮 | 도쿄 신주쿠 역 도보 3분",
    "url": "https://www.youtube.com/watch?v=bMR_B6KZzjc",
    "date": "2025-11-28",
    "author": "도사남 DoSaNam",
    "comments": 158
   }
  ],
  "q": "晩杯屋 思い出横丁店",
  "note": "오모이데요코초 안. 현금만. 메뉴 가격 미확인"
 },
 {
  "id": "numazuko-shinjuku",
  "area": "shinjuku",
  "name": "누마즈코 신주쿠 본점",
  "ja": "沼津港 新宿本店",
  "cat": "회전초밥",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "니기리 한 접시 ¥180~1,500",
   "미소시루 ¥300"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "금 11:30~22:30 (L.O. 22:00)",
  "reserve": "예약 불가",
  "queue": "줄이 긴 편은 아니다",
  "at": [
   35.690395,
   139.703157
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13004192/",
  "score": 3.46,
  "kr": [
   {
    "type": "yt",
    "title": "신주쿠 중심가에서 쇼핑하다 배고플 때 딱! 가성비, 퀄리티 다 잡은 회전초밥집🍣",
    "url": "https://www.youtube.com/watch?v=_L6m8BWFqvM",
    "date": "2026-02-06",
    "author": "이민간귤",
    "comments": 10
   },
   {
    "type": "blog",
    "title": "누마즈코 신주쿠점 가성비 스시 초밥 맛집 일본 도쿄 여행",
    "url": "https://m.blog.naver.com/risteard85/224441749458",
    "date": "2026-10-14",
    "author": "risteard85"
   }
  ],
  "q": "回転寿司 沼津港 新宿本店",
  "note": "동쪽 출구 2분"
 },
 {
  "id": "mikore-sushi",
  "area": "shinjuku",
  "name": "미코레 스시",
  "ja": "三是寿司",
  "cat": "가성비 초밥",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "미코짱동 ¥980",
   "니기리 곱빼기 ¥1,300",
   "도시락 ¥1,200"
  ],
  "price": "1인 ¥3,000~4,000",
  "hours": "금 11:30~22:30 (L.O. 22:00)",
  "reserve": "예약 없이 입장 가능",
  "queue": "오픈런 맛집. 56석이라 회전이 빠른 편",
  "at": [
   35.686914,
   139.696669
  ],
  "tabelog": "https://tabelog.com/tokyo/A1318/A131810/13030301/",
  "score": 3.49,
  "kr": [
   {
    "type": "yt",
    "title": "미친💥 양,가격‼️신주쿠 오픈런 No.1👍 스시🍣집‼️【도쿄 여행 맛집】",
    "url": "https://www.youtube.com/watch?v=HUk6hl5FD68",
    "date": "2025-09-19",
    "author": "도사남 DoSaNam",
    "comments": 79
   }
  ],
  "q": "三是寿司 代々木",
  "note": "후운지 바로 옆. 남쪽 출구 6분"
 },
 {
  "id": "sushimaru-shinjuku",
  "area": "shinjuku",
  "name": "스시마루 신주쿠",
  "ja": "鮨丸",
  "cat": "초밥 (카운터·테이블)",
  "meal": "저녁·술",
  "sushi": true,
  "menu": [
   "바라치라시 ¥2,200",
   "조 니기리 ¥3,300",
   "데카동 ¥3,300",
   "토쿠조 니기리 ¥5,500"
  ],
  "price": "1인 ¥4,000~7,000 (세트 + 음료 1잔)",
  "hours": "금 11:30~23:30 (L.O. 23:00)",
  "reserve": "예약 받지만 그냥 들어갈 수 있다 (55석)",
  "queue": "늦게까지 해서 밤에 가기 좋다",
  "at": [
   35.690704,
   139.70349
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13006820/",
  "score": 3.47,
  "kr": [
   {
    "type": "yt",
    "title": "Ep.164 도쿄 신주쿠구 \"스시마루 신주쿠\" 깔끔, 깨끗, 솜씨 좋은 가성비 굿의 스시집편!",
    "url": "https://www.youtube.com/watch?v=JtaLdKS5Jc0",
    "date": "2025-09-12",
    "author": "토요비의 미식 TOYO.B",
    "comments": 26
   }
  ],
  "q": "鮨丸 新宿三丁目",
  "note": "단품을 많이 시키면 예산을 넘기 쉽다. 세트 위주로"
 },
 {
  "id": "cafe-aaliya",
  "area": "shinjuku",
  "name": "카페 아리야",
  "ja": "CAFE AALIYA",
  "cat": "프렌치토스트 카페",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "프렌치토스트 믹스 ¥1,150",
   "메이플 프렌치토스트 ¥830",
   "바닐라 아이스 프렌치토스트 ¥780"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "금 09:00~20:30 (L.O. 20:00)",
  "reserve": "예약 불가",
  "queue": "주말엔 20분쯤 줄. 평일 저녁은 수월",
  "at": [
   35.690518,
   139.704789
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13012089/",
  "score": 3.75,
  "kr": [
   {
    "type": "yt",
    "title": "(도쿄 디저트 무조건저장‼️) 도쿄 살다온 사람이 추천하는 안가면 후회하는 인생 카페👍🏻",
    "url": "https://www.youtube.com/watch?v=fZgle2ckE_Q",
    "date": "2025-05-01",
    "author": "담아",
    "comments": 4
   }
  ],
  "q": "CAFE AALIYA 新宿三丁目",
  "note": "신주쿠3초메 지하. L.O. 20:00이라 일찍"
 },
 {
  "id": "suzukake-isetan",
  "area": "shinjuku",
  "name": "스즈카케 신주쿠 이세탄점",
  "ja": "鈴懸 新宿伊勢丹店",
  "cat": "딸기 다이후쿠",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "딸기 다이후쿠 ¥432",
   "오하기 ¥249",
   "앙와라비 ¥389"
  ],
  "price": "1인 ¥500~1,000",
  "hours": "10:00~20:00",
  "reserve": "포장 매장",
  "queue": "딸기 다이후쿠 줄. 저녁엔 품절될 수 있다",
  "at": [
   35.691223,
   139.704831
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13006772/",
  "score": 3.46,
  "kr": [
   {
    "type": "yt",
    "title": "도쿄10끼 아니고 신주쿠만 10끼🗼｜현지 가성비 맛집 위주로 인간 구글맵만 따라와📍",
    "url": "https://www.youtube.com/watch?v=y3PA7Djg77Q",
    "date": "2025-03-03",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 92
   }
  ],
  "q": "鈴懸 新宿伊勢丹店",
  "note": "이세탄 본관 지하 1층. 20시 마감이라 저녁 전에"
 },
 {
  "id": "mugi-olive",
  "area": "ginza",
  "name": "무기토올리브 긴자 본점",
  "ja": "むぎとオリーブ 銀座本店",
  "cat": "조개 육수 라멘",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "대합 SOBA ¥1,800",
   "대합·가리비 SOBA ¥1,500",
   "니보시 SOBA ¥1,200",
   "곱빼기 +¥150"
  ],
  "price": "1인 ¥1,500~2,500",
  "hours": "토 11:00~21:30 · 수요일 휴무",
  "reserve": "예약 불가",
  "queue": "카운터 15석이라 가게 앞 줄",
  "at": [
   35.669012,
   139.764369
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13164932/",
  "score": 3.76,
  "kr": [
   {
    "type": "yt",
    "title": "🗼긴자 특집｜가성비 야끼니쿠&스시🍣｜메이드복 킷사텐과 추천 카페｜이토야 층별 가이드📎",
    "url": "https://www.youtube.com/watch?v=l1qqnlA4VeQ",
    "date": "2026-03-16",
    "author": "오하도쿄 OHHA TOKYO",
    "comments": 34
   },
   {
    "type": "yt",
    "title": "도쿄vlog🗼긴자 인기풀코스즐기고 도쿄타워,갓파바시 완전정복",
    "url": "https://www.youtube.com/watch?v=JWXVoZ8i8FQ",
    "date": "2026-10-30",
    "author": "은호 eunho",
    "comments": 8
   }
  ],
  "q": "むぎとオリーブ 銀座本店",
  "note": "미쉐린 빕구르망 라멘"
 },
 {
  "id": "imakatsu-ginza",
  "area": "ginza",
  "name": "이마카츠 긴자점",
  "ja": "イマカツ 銀座店",
  "cat": "닭안심카츠·돈카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "이마카츠 젠 ¥2,000",
   "사사미카츠 정식"
  ],
  "price": "1인 ¥2,000~3,000",
  "hours": "토 11:30~16:00, 18:00~22:00 (L.O. 21:30) · 일요일 휴무",
  "reserve": "예약 없이 입장 가능",
  "queue": "인기 시간엔 오픈 전부터 줄",
  "at": [
   35.669602,
   139.768754
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13159038/",
  "score": 3.59,
  "kr": [
   {
    "type": "yt",
    "title": "🇯🇵추성훈님 추천 돈카츠 맛집 ‘이마카츠’ 긴자점 | 닭가슴살이 살살 녹는다",
    "url": "https://www.youtube.com/watch?v=mpV8ucereII",
    "date": "2025-09-23",
    "author": "몬스터희수 HEESUMON",
    "comments": 4
   },
   {
    "type": "yt",
    "title": "Tokyo vlog 평일에 떠난 도쿄 3박4일 코스🗼| 긴자웨스트, 이마카츠, 특별식당, 츠지한",
    "url": "https://www.youtube.com/watch?v=F51iwFkUZ5Y",
    "date": "2026-11-18",
    "author": "sooin수인",
    "comments": 9
   }
  ],
  "q": "イマカツ 銀座店",
  "note": "저녁은 18:00 오픈"
 },
 {
  "id": "bairin",
  "area": "ginza",
  "name": "긴자 바이린 본점",
  "ja": "銀座 梅林 本店",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "스페셜 카츠동 ¥2,300",
   "히레카츠 정식 ¥3,400",
   "로스카츠 정식 ¥3,600",
   "바이린 정식 ¥1,950"
  ],
  "price": "1인 ¥2,500~4,500",
  "hours": "매일 11:30~21:00 (L.O. 20:00)",
  "reserve": "예약 불가 (도착 순)",
  "queue": "가게 앞 줄",
  "at": [
   35.669577,
   139.762681
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13261638/",
  "score": 3.54,
  "kr": [
   {
    "type": "blog",
    "title": "긴자 바이린 본점 돈카츠, 웨이팅 시간 돈부리 맛집 추천 내돈내산",
    "url": "https://m.blog.naver.com/sunshine_308/224167955350",
    "date": "2026-02-01",
    "author": "sunshine_308"
   },
   {
    "type": "yt",
    "title": "[🇯🇵2/2] 도쿄여행 브이로그 | 긴자 바이린 본점 🐷 | 신주쿠 데판야끼 찐맛집",
    "url": "https://www.youtube.com/watch?v=IGFv8AHjzag",
    "date": "2026-08-17",
    "author": "지유다 jiyuda",
    "comments": 1
   }
  ],
  "q": "銀座 梅林 本店",
  "note": "밥 리필 가능. L.O. 20:00이라 일찍. 가격은 공식 사이트(2024-04 기준)"
 },
 {
  "id": "lion",
  "area": "ginza",
  "name": "비어홀 라이온 긴자 7초메점",
  "ja": "ビヤホールライオン 銀座七丁目店",
  "cat": "비어홀",
  "meal": "저녁·술",
  "sushi": false,
  "menu": [
   "삿포로 생맥주 ¥700",
   "로스트비프 ¥2,250",
   "소시지 6종 ¥3,980",
   "니코미 ¥1,480"
  ],
  "price": "1인 ¥4,000~6,000",
  "hours": "토 11:30~22:30 (L.O. 22:00)",
  "reserve": "1층 비어홀은 예약 없이",
  "queue": "현장 대기",
  "at": [
   35.669211,
   139.763168
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13060180/",
  "score": 3.65,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 긴자 라이온 비어홀 본점 생맥주 맛집 메뉴 추천",
    "url": "https://blog.naver.com/99january28/224291562634",
    "date": "2026-05-20",
    "author": "99january28"
   },
   {
    "type": "blog",
    "title": "도쿄 여행 긴자 가볼만한곳, 긴자 라이온 비어홀 본점",
    "url": "https://blog.naver.com/foreverck/223946897160",
    "date": "2025-07-25",
    "author": "foreverck"
   }
  ],
  "q": "ビヤホールライオン 銀座七丁目店",
  "note": "1934년부터 영업한 비어홀"
 },
 {
  "id": "midori-ginza",
  "area": "ginza",
  "name": "우메가오카 스시노 미도리 긴자점",
  "ja": "梅丘寿司の美登利総本店 銀座店",
  "cat": "초밥 (테이블·카운터)",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "오마카세 니기리 ¥4,150",
   "'마츠리' 세트 ¥3,850",
   "고등어 ¥275 · 전복 ¥550"
  ],
  "price": "1인 ¥4,000~6,000",
  "hours": "토 11:00~21:00 (L.O. 20:30)",
  "reserve": "예약 없이 입구 발권기 번호표 (미리 예약하면 1인 ¥800 자리값)",
  "queue": "번호표 뽑고 QR로 순번 확인. 주말 저녁 1시간 넘는 대기 후기 많음",
  "at": [
   35.670383,
   139.759591
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13004995/",
  "score": 3.5,
  "kr": [
   {
    "type": "yt",
    "title": "[🇯🇵1/2] 3번째 도쿄여행 브이로그 | 긴자 미슐렝 인생 라멘집 🍜| 미도리스시 🍣",
    "url": "https://www.youtube.com/watch?v=pkQu2XI9T2A",
    "date": "2026-08-01",
    "author": "지유다 jiyuda",
    "comments": 4
   },
   {
    "type": "yt",
    "title": "회전초밥 NO!🚫도쿄 가면 스시는 꼭! 여기서!!!🍣 스시노 미도리 긴자점!",
    "url": "https://www.youtube.com/watch?v=FoqELtS79yA",
    "date": "2025-05-29",
    "author": "MU:soyou",
    "comments": 4
   }
  ],
  "q": "梅丘寿司の美登利総本店 銀座店",
  "note": "긴자역 A2 출구 4분. 도착하면 번호표부터"
 },
 {
  "id": "onodera-toryumon",
  "area": "ginza",
  "name": "스시 긴자 오노데라 토류몬",
  "ja": "鮨 銀座おのでら 登龍門",
  "cat": "서서 먹는 초밥",
  "meal": "저녁·술",
  "sushi": true,
  "menu": [
   "단새우 다시마절임 ¥680",
   "아카미 ¥550",
   "아카미 즈케 ¥550"
  ],
  "price": "1인 ¥6,000~8,000 (술 포함)",
  "hours": "토 16:00~22:00 (마지막 입장 21:00) · 번호표는 15:00부터",
  "reserve": "예약 불가, 당일 번호표",
  "queue": "번호표 받고 지정 시간에 다시 온다. 15:30 발권에 17시 전 입장 후기",
  "at": [
   35.668941,
   139.767251
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13270948/",
  "score": 3.53,
  "kr": [
   {
    "type": "blog",
    "title": "긴자 오노데라 토류몬 웨이팅 후기 미쉐린 스시를 가성비로",
    "url": "https://blog.naver.com/loveyouu1011/224252562918",
    "date": "2026-04-15",
    "author": "loveyouu1011"
   }
  ],
  "q": "鮨 銀座おのでら 登龍門",
  "note": "미쉐린 오노데라 계열. 많이 먹으면 예산 상한에 가깝다. 투어 뒤 늦게 오면 번호표가 끝났을 수 있다"
 },
 {
  "id": "sushizanmai-honten",
  "area": "ginza",
  "name": "스시잔마이 본점 (츠키지)",
  "ja": "すしざんまい 本店",
  "cat": "초밥 (카운터·테이블)",
  "meal": "저녁·야식",
  "sushi": true,
  "menu": [
   "아카미 ¥382 · 주토로 ¥547 · 오토로 ¥657",
   "보리새우 ¥547",
   "연어 ¥162",
   "12점 + 우롱차 ¥4,441 사례"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "24시간",
  "reserve": "예약 불가",
  "queue": "현장 대기",
  "at": [
   35.665912,
   139.770659
  ],
  "tabelog": "https://tabelog.com/tokyo/A1313/A131301/13002302/",
  "score": 3.42,
  "kr": [
   {
    "type": "yt",
    "title": "차원이 달라 병, 5억 엔 참치 가게에서 한 방에 나았다 - 스시잔마이 츠키지 본점",
    "url": "https://www.youtube.com/watch?v=aA2XM6iCjV0",
    "date": "2026-11-24",
    "author": "monster gourmet",
    "comments": 57
   }
  ],
  "q": "すしざんまい 本店 築地",
  "note": "긴자역에서 걸어서 10분 남짓. 늦어지면 여기"
 },
 {
  "id": "kura-ginza",
  "area": "ginza",
  "name": "쿠라스시 글로벌 기함점 긴자",
  "ja": "くら寿司 グローバル旗艦店 銀座",
  "cat": "회전초밥 (체인)",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "숙성 참치 ¥175",
   "연어 ¥180",
   "자완무시 ¥290",
   "다시 우동 ¥290"
  ],
  "price": "1인 ¥2,000~3,500",
  "hours": "토 10:20~23:00",
  "reserve": "현장 대기, 쿠라스시 앱으로 순번 발권 가능",
  "queue": "앱으로 순번 받고 가면 편하다",
  "at": [
   35.673773,
   139.765136
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13296414/",
  "score": 3.18,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 쿠라스시 긴자 예약 웨이팅 추천메뉴 후기",
    "url": "https://blog.naver.com/99january28/224293695002",
    "date": "2026-05-22",
    "author": "99january28"
   },
   {
    "type": "blog",
    "title": "웨이팅있는 회전초밥맛집 긴자 유니클로건물 6층 쿠라스시",
    "url": "https://m.blog.naver.com/sawol-e/224119390457",
    "date": "2025-12-23",
    "author": "sawol-e"
   }
  ],
  "q": "くら寿司 グローバル旗艦店 銀座",
  "note": "유니클로 긴자 건물. 가장 싸다"
 },
 {
  "id": "kimuraya",
  "area": "ginza",
  "name": "기무라야 긴자 본점",
  "ja": "木村屋總本店 銀座本店",
  "cat": "단팥빵",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "단팥빵 6개 ¥1,980 (개당 ¥300 남짓)"
  ],
  "price": "1인 ¥500~1,500",
  "hours": "매일 10:00~20:00",
  "reserve": "포장",
  "queue": "주말엔 붐비고 품절되는 빵이 있다",
  "at": [
   35.671677,
   139.765278
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13002417/",
  "score": 3.59,
  "kr": [
   {
    "type": "yt",
    "title": "긴자에서 도쿄역까지, 떠나기엔 아직 볼 게 너무 많음😳 (feat. 기무라야 단팥빵·글리치커피)",
    "url": "https://www.youtube.com/watch?v=tUORvNGE9h0",
    "date": "2026-10-03",
    "author": "쌤쌤로그",
    "comments": 15
   }
  ],
  "q": "銀座木村家 本店",
  "note": "150년 넘은 단팥빵 원조. 20시 마감"
 },
 {
  "id": "ginza-west",
  "area": "ginza",
  "name": "긴자 웨스트 본점",
  "ja": "銀座ウエスト 銀座本店",
  "cat": "양과자 찻집",
  "meal": "간식",
  "sushi": false,
  "menu": [
   "파이 아 라 모드 ¥1,650",
   "로열 밀크티 (세트) ¥880"
  ],
  "price": "1인 ¥1,500~2,500",
  "hours": "토 11:00~20:00",
  "reserve": "예약 불가",
  "queue": "번호표 받고 기다린다는 후기",
  "at": [
   35.670431,
   139.760781
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13002565/",
  "score": 3.54,
  "kr": [
   {
    "type": "yt",
    "title": "Tokyo vlog 평일에 떠난 도쿄 3박4일 코스🗼| 긴자웨스트, 이마카츠, 특별식당, 츠지한",
    "url": "https://www.youtube.com/watch?v=F51iwFkUZ5Y",
    "date": "2026-11-18",
    "author": "sooin수인",
    "comments": 9
   },
   {
    "type": "blog",
    "title": "도쿄 긴자 웨스트 본점 GINZA WEST 클래식한 분위기 카페",
    "url": "https://m.blog.naver.com/sksloo4/223771324660",
    "date": "2025-02-24",
    "author": "sksloo4"
   }
  ],
  "q": "銀座ウエスト 銀座本店",
  "note": "1947년 창업. 20시 마감"
 },
 {
  "id": "taki",
  "area": "tosh",
  "name": "도시마엔 타키",
  "ja": "としまえん 多喜",
  "cat": "정식·카레",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "특제 스파이스 카레 ¥1,480",
   "다키동 (해산물 덮밥) ¥1,780",
   "유린기 정식 ¥1,380",
   "생맥주 ¥600"
  ],
  "price": "1인 점심 ¥1,400~2,400 · 저녁 ¥4,000~5,000",
  "hours": "토 11:30~14:30, 17:00~24:00 · 목요일 휴무",
  "reserve": "예약 없이 입장 가능",
  "at": [
   35.743685,
   139.648185
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13178376/",
  "score": 3.08,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄 맛집] 해리포터 스튜디오 도쿄 근처 로컬 맛집! 토시마엔 타키",
    "url": "https://blog.naver.com/ytruth80/224300344059",
    "date": "2026-05-29",
    "author": "진실이 쓰는 진실"
   }
  ],
  "q": "としまえん 多喜",
  "note": "스튜디오에서 걸어서 1~3분. 11:30 개점이라 12:30 입장 전 점심으로 좋다. 밥 곱빼기 +¥100. 저녁은 자릿세 1인 ¥500"
 },
 {
  "id": "yamano-nerima",
  "area": "tosh",
  "name": "멘슈 야마노 (네리마역)",
  "ja": "麺 酒 やまの",
  "cat": "마제소바",
  "meal": "점심·저녁",
  "sushi": false,
  "menu": [
   "토로부타 마제소바 ¥1,450"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "10:30~15:00, 18:00~23:00",
  "reserve": "예약 불가, 식권 자판기",
  "queue": "40분 줄 사례도 있다. 10:30 개점 직후가 안전",
  "at": [
   35.735922,
   139.654221
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13154616/",
  "score": 3.71,
  "kr": [
   {
    "type": "blog",
    "title": "[도쿄/4박5일] 자유여행(멘슈야마노/네리마역 맛집/해리포터 스튜디오 근처 맛집)",
    "url": "https://blog.naver.com/wlsl127/223754384729",
    "date": "2025-02-09",
    "author": "쉰다방"
   }
  ],
  "q": "麺 酒 やまの 練馬",
  "note": "네리마역 3~4분 지하. 남은 양념에 밥을 비벼 먹는 게 명물. 카드 불가. 개점 직후 먹고 한 정거장 가면 12:30 입장에 맞는다"
 },
 {
  "id": "yonchan-nerima",
  "area": "tosh",
  "name": "야키니쿠 사카바 욘짱 (네리마역)",
  "ja": "焼肉酒場 よんちゃん",
  "cat": "야키니쿠",
  "meal": "투어 뒤 저녁·술",
  "sushi": false,
  "menu": [
   "욘짱 갈비 ¥490",
   "소 혀 소금구이 ¥590",
   "호르몬 9종 모둠 ¥2,200",
   "생맥주 (소) ¥420"
  ],
  "price": "1인 ¥3,500~5,500 (2인 ¥6,743 사례)",
  "hours": "토 17:00~05:00",
  "reserve": "예약 없이 입장 가능",
  "queue": "이른 시간에도 만석이었다는 후기. 17시대 추천",
  "at": [
   35.736442,
   139.654913
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13177272/",
  "score": 3.41,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 네리마 현지인 맛집, 가성비 야키니쿠 욘짱 가격 메뉴 꿀팁",
    "url": "https://blog.naver.com/miranj/224193335215",
    "date": "2026-02-24",
    "author": "탑월드통번역센터"
   }
  ],
  "q": "焼肉酒場よんちゃん 練馬",
  "note": "네리마역 남쪽 출구 2분. 한 장 단위로 주문 가능. 오토시 1인 ¥200"
 },
 {
  "id": "kamezushi-tosh",
  "area": "tosh",
  "name": "카메스시",
  "ja": "亀寿司",
  "cat": "동네 초밥집",
  "meal": "점심·저녁",
  "sushi": true,
  "menu": [
   "기본 초밥 모둠 ¥1,500",
   "카메스시 모둠 ¥1,980"
  ],
  "price": "1인 ¥1,500~4,000",
  "hours": "토 12:00~14:00, 17:00~21:00 · 화·수 휴무",
  "reserve": "예약 없이 입장 가능",
  "queue": "22석. 손님 70%가 해리포터 방문객이라 금방 찬다. 17:00 개점 직후 추천",
  "at": [
   35.742713,
   139.649463
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13070814/",
  "score": 3.34,
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 해리포터 스튜디오 근처 현지인 맛집, 카메스시",
    "url": "https://blog.naver.com/osu_bb/223864432862",
    "date": "2025-05-15",
    "author": "쎈욱"
   }
  ],
  "q": "亀寿司 豊島園",
  "note": "도시마엔역 길 건너 2~3분. 카드 불가, 현금 준비"
 },
 {
  "id": "studio-food",
  "area": "tosh",
  "name": "스튜디오 안 식당 (참고)",
  "ja": "Food Hall · Backlot Café · Butterbeer Bar",
  "cat": "스튜디오 내부",
  "meal": "점심·간식",
  "sushi": false,
  "menu": [
   "버터비어 ¥1,280 (컵 포함)",
   "프로즌 버터비어 ¥1,400",
   "백롯카페 기숙사 플레이트 ¥2,950~3,200",
   "푸드홀 브렉퍼스트 ¥2,300"
  ],
  "price": "1인 ¥1,300~4,500",
  "hours": "스튜디오 운영 시간. 푸드홀은 입구 로비, 백롯카페·버터비어 바는 투어 중간",
  "reserve": "예약 필요 없음",
  "queue": "푸드홀은 카운터 주문 후 번호표를 두면 가져다준다",
  "at": [
   35.745634,
   139.645657
  ],
  "url": "https://www.wbstudiotour.jp/the-experience/fooddrink/",
  "kr": [
   {
    "type": "blog",
    "title": "도쿄 해리포터 스튜디오 식당 푸드홀 예약 가격 후기",
    "url": "https://blog.naver.com/yoplait_/224421261257",
    "date": "2026-09-24",
    "author": "완벽하지 않은 하루"
   },
   {
    "type": "yt",
    "title": "도쿄 해리포터 스튜디오, 이건 절대 드시지 마세요",
    "url": "https://www.youtube.com/shorts/RQXJRGrAPCU",
    "date": "2025-11-22",
    "author": "워니스픽"
   }
  ],
  "q": "ワーナー ブラザース スタジオツアー東京 フードホール",
  "note": "밖보다 비싸다. 밖에서 점심을 먹고 안에서는 버터비어만 추천"
 }
];

window.LINES = {
  skyliner: { name: '게이세이 스카이라이너', color: '#1c3f94', icon: '🚄' },
  yamanote: { name: 'JR 야마노테선', short: '야마노테선', color: '#7cb518', icon: '🚃' },
  seibu:    { name: '세이부선', color: '#ef7a00', icon: '🚃' },
  shuttle:  { name: '터미널 무료 셔틀버스', color: '#8a4fbf', icon: '🚌' },
  saikyo:   { name: 'JR 사이쿄선', short: '사이쿄선', color: '#00ac9a', icon: '🚃' },
  shonan:   { name: 'JR 쇼난신주쿠 라인', short: '쇼난신주쿠 라인', color: '#e8590c', icon: '🚃', route: 'saikyo' },
  rinkai:   { name: '린카이선', short: '린카이선', color: '#00418e', icon: '🚃' },
  marunouchi: { name: '도쿄메트로 마루노우치선', short: '마루노우치선', color: '#f62e36', icon: '🚇' },
  sobu:     { name: 'JR 소부선 (각역정차)', short: '소부선', color: '#e6b800', icon: '🚃' },
  chuo:     { name: 'JR 주오선 쾌속', short: '주오선 쾌속', color: '#f15a22', icon: '🚃' },
  fukutoshin: { name: '도쿄메트로 후쿠토신선 (도큐 도요코선 직통)', short: '후쿠토신선', color: '#9c5e31', icon: '🚇' },
  hibiya:   { name: '도쿄메트로 히비야선', short: '히비야선', color: '#8c979e', icon: '🚇' },
  oedo:     { name: '도에이 오에도선', short: '오에도선', color: '#b6007a', icon: '🚇' },
  chiyoda:  { name: '도쿄메트로 지요다선', short: '지요다선', color: '#00a368', icon: '🚇' },
  ginza:    { name: '도쿄메트로 긴자선', short: '긴자선', color: '#f39700', icon: '🚇' },
  yurakucho: { name: '도쿄메트로 유라쿠초선', short: '유라쿠초선', color: '#b8964f', icon: '🚇' },
  walk:     { name: '도보', short: '걷기', color: '#6b7680', icon: '🚶' },
};

// stop: 머무는 곳, move: 다음 장소까지 이동
window.DAYS = [
  {
    date: '2026-12-18', label: '18', dow: '금', title: '나리타에서 이케부쿠로로',
    trains: {
      title: '스카이라이너 시간표 (18일, 닛포리 방면)',
      head: ['T1역', 'T2·3역', '닛포리 도착'],
      rows: [['13:18', '13:22', '14:04'], ['13:38', '13:42', '14:18'], ['13:58', '14:02', '14:38'], ['14:18', '14:22', '15:04'], ['14:38', '14:42', '15:18']],
      main: 2,
      url: 'https://keisei.ekitan.com/naritaacs-i-kr/timetable/station/682-6/d1?dw=0',
    },
    items: [
      { stop: 't1', time: '12:00', title: '나리타공항 도착',
        note: '부산 출발은 T1에 12:00, 인천 출발은 T2에 12:05 도착. 입국심사와 수하물에 1시간~1시간 30분쯤 걸린다고 본다.' },
      { move: 'shuttle', to: 't2', mins: '약 10분 + 대기', fare: '무료',
        note: '부산 출발만 탄다. T1의 6번 승차장에서 출발. 지도의 길은 대략이다.' },
      { stop: 't2', time: '13:40', est: true, title: '제2터미널에서 만나기',
        note: '인천 출발은 여기서 기다린다. 입국이 끝나면 서로 연락한다.' },
      { move: 'walk', to: 'nrt2', mins: '터미널 지하로 이동', note: '역 창구에서 여권과 교환번호로 왕복권을 교환하고, 열차와 좌석을 정한다. 탈 열차 출발 5분 전까지 마친다.' },
      { stop: 'nrt2', time: '14:02', title: '스카이라이너 탑승',
        note: '빠르면 13:42, 늦으면 14:22 열차를 탄다.' },
      { move: 'skyliner', to: 'nippori', dep: '14:02', arr: '14:38', mins: '36분', fare: '왕복권 1인 ¥4,500',
        note: '종점 우에노가 아니라 한 정거장 앞 닛포리에서 내린다.' },
      { stop: 'nippori', time: '14:38', title: '닛포리역에서 환승', note: 'JR 야마노테선 11번 승강장, 이케부쿠로·신주쿠 방면.' },
      { move: 'yamanote', to: 'ike', dep: '14:46', arr: '14:59', mins: '13분', fare: '1인 ¥209' },
      { stop: 'ike', time: '14:59', title: '이케부쿠로역 도착', note: '메트로폴리탄 개찰구로 나간다 (07:00~23:00에만 열림).' },
      { move: 'walk', to: 'hotel', mins: '개찰구에서 1분' },
      { stop: 'hotel', time: '15:05', est: true, title: '숙소 체크인',
        note: '체크인은 15:00부터. 짐을 두고 바로 나간다.' },
      { move: 'walk', to: 'ike', mins: '약 3분', est: true },
      { stop: 'ike', time: '15:40', est: true, title: '사이쿄선 탑승', note: 'JR 이케부쿠로역, 신주쿠·시부야 방면. 쾌속이든 각역정차든 시부야에 선다.' },
      { move: 'saikyo', to: 'shibuya', mins: '10분', fare: '1인 ¥209', note: '후쿠토신선(지하철)도 12분, ¥209.' },
      { stop: 'shibuya', time: '15:50', est: true, title: '시부야역 도착', note: '하치코 출구로 나간다.' },
      { move: 'walk', to: 'parco', mins: '하치코 출구에서 약 8분' },
      { stop: 'parco', time: '16:05', est: true, title: 'Nintendo TOKYO (시부야 파르코 6층)', note: '10:00~21:00 (닌텐도 공식, 2026-12-17 확인). 주말·공휴일엔 정리권으로 들어가는데 18일은 금요일이다.' },
      { move: 'walk', to: 'shibuya', mins: '약 8분' },
      { stop: 'shibuya', time: '시간 남으면', title: '하라주쿠로', tag: '선택', note: '야마노테선 신주쿠·이케부쿠로 방면(외회전).' },
      { move: 'yamanote', to: 'harajuku', mins: '3분', fare: '1인 ¥155' },
      { stop: 'harajuku', time: '시간 남으면', title: '하라주쿠', tag: '선택' },
      { move: 'yamanote', to: 'shinjuku', mins: '5분', fare: '1인 ¥155', note: '여기서도 시간이 남으면 같은 방향으로 두 정거장.' },
      { stop: 'shinjuku', time: '시간 남으면', title: '신주쿠', tag: '선택' },
      { free: true, time: '저녁', title: '멈춘 곳에서 저녁' },
      { move: 'saikyo', to: 'ike', mins: '5분', fare: '1인 ¥199', note: '신주쿠에서 돌아올 때. 시부야에서 바로 오면 사이쿄선 10분 ¥209, 하라주쿠에서는 야마노테선 14분 ¥209.' },
      { stop: 'ike', time: '밤', title: '이케부쿠로역 도착', note: '메트로폴리탄 개찰구는 23:00까지만 열린다.' },
      { move: 'walk', to: 'hotel', mins: '개찰구에서 1분' },
    ],
  },
  {
    date: '2026-12-19', label: '19', dow: '토', title: '해리포터 스튜디오',
    items: [
      { free: true, time: '오전', title: '자유 시간' },
      { stop: 'hotel', time: '11:15', est: true, title: '숙소에서 출발' },
      { move: 'walk', to: 'ikeS', mins: '약 5분', est: true },
      { stop: 'ikeS', time: '11:30', est: true, title: '세이부선 탑승', note: '도시마엔행 직통 열차를 탄다.' },
      { move: 'seibu', to: 'tosh', mins: '17분', fare: '1인 ¥207' },
      { stop: 'tosh', time: '11:50', est: true, title: '도시마엔역 도착' },
      { move: 'walk', to: 'studio', mins: '2분' },
      { stop: 'studio', time: '12:30', title: '해리포터 스튜디오 입장',
        note: '예약 시각 1시간 전부터 들어갈 수 있다. 30분 넘게 늦으면 입장이 보장되지 않는다. 관람은 3~4시간, 재입장 불가.' },
      { move: 'walk', to: 'tosh', mins: '2분' },
      { stop: 'tosh', time: '16:30', est: true, title: '도시마엔역에서 돌아오기' },
      { move: 'seibu', to: 'ikeS', mins: '약 15분', fare: '1인 ¥207', note: '이케부쿠로행.' },
      { stop: 'ikeS', time: '17:00', est: true, title: '이케부쿠로역 도착', note: '힘이 남으면 같은 역의 마루노우치선(이케부쿠로 시발)으로 긴자에 간다. 아니면 숙소로.' },
      { move: 'marunouchi', to: 'ginza', mins: '19분', fare: '1인 ¥209', note: '도시마엔에서 긴자까지 합쳐 약 44분, ¥416.' },
      { stop: 'ginza', time: '시간 남으면', title: '긴자', tag: '선택' },
      { free: true, time: '저녁', title: '긴자에서 저녁' },
      { move: 'marunouchi', to: 'ike', mins: '19분', fare: '1인 ¥209', note: '이케부쿠로행.' },
      { stop: 'ike', time: '밤', title: '이케부쿠로역 도착', note: '메트로폴리탄 개찰구는 23:00까지만 열린다.' },
      { move: 'walk', to: 'hotel', mins: '개찰구에서 1분' },
    ],
  },
  {
    date: '2026-12-20', label: '20', dow: '일', title: '나리타에서 귀국',
    items: [
      { stop: 'hotel', time: '06:35', est: true, title: '체크아웃',
        note: '메트로폴리탄 개찰구는 07:00에 열린다. 서쪽 출구(남)로 들어간다.' },
      { move: 'walk', to: 'ike', mins: '약 3분' },
      { stop: 'ike', time: '06:56', title: '야마노테선 탑승', note: '7번 승강장, 우에노·도쿄 방면.' },
      { move: 'yamanote', to: 'nippori', dep: '06:56', arr: '07:09', mins: '13분', fare: '1인 ¥209' },
      { stop: 'nippori', time: '07:20', title: '스카이라이너 탑승', note: '늦어도 07:45 열차는 타야 한다.' },
      { move: 'skyliner', to: 'nrt2', dep: '07:20', arr: '08:01', mins: '41분', fare: '왕복권 사용' },
      { stop: 'nrt2', time: '08:01', title: '인천행은 여기서 내린다',
        note: 'T3까지 걸어서 약 13분. 11:00 출발.' },
      { move: 'skyliner', to: 'nrt1', part: true, mins: '약 4분', est: true, note: '부산행은 종점까지 간다.' },
      { stop: 'nrt1', time: '08:05', est: true, title: 'T1역 도착' },
      { move: 'walk', to: 't1', mins: '약 5분' },
      { stop: 't1', time: '11:45', title: '부산행 출발' },
    ],
  },
];

// 정산 기본 항목. payer: 'busan' | 'incheon' | 'each'(각자 결제), amount 는 2인 합계
window.SEED = [
  { id: 's1', date: '2026-12-18', time: '13:50', cat: 'move', title: '스카이라이너 왕복권 2장 (¥9,000, 카드 청구액)', amount: 76385, cur: 'KRW', payer: 'busan', paid: true },
  { id: 's2', date: '2026-12-18', time: '14:46', cat: 'move', title: '야마노테선 닛포리 → 이케부쿠로', amount: 418, cur: 'JPY', payer: 'each' },
  { id: 's3', date: '2026-12-18', time: '15:05', cat: 'stay', title: '호텔 숙박비', amount: 240000, cur: 'KRW', payer: 'incheon', paid: true },
  { id: 's4', date: '2026-12-18', time: '15:06', cat: 'stay', title: '호텔 수수료', amount: 800, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's9', date: '2026-12-18', time: '15:07', cat: 'food', title: '호텔 조식', amount: 7000, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's10', date: '2026-12-18', time: '19:00', cat: 'food', title: '저녁 ¥8,500 중 부산 출발 몫 (¥7,000 내고 거스름돈 ¥500 받음)', amount: 6500, cur: 'JPY', payer: 'busan', paid: true },
  { id: 's11', date: '2026-12-18', time: '19:01', cat: 'food', title: '저녁 ¥8,500 중 인천 출발 몫', amount: 2000, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's12', date: '2026-12-18', time: '21:00', cat: 'food', title: '편의점', amount: 1517, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's5', date: '2026-12-19', time: '11:30', cat: 'move', title: '세이부선 이케부쿠로 → 도시마엔', amount: 414, cur: 'JPY', payer: 'each' },
  { id: 's6', date: '2026-12-19', time: '12:30', cat: 'ticket', title: '해리포터 스튜디오 2장 (¥14,600, 카드 청구액)', amount: 122996, cur: 'KRW', payer: 'busan', paid: true },
  { id: 's13', date: '2026-12-19', time: '14:00', cat: 'food', title: '버터맥주', amount: 3160, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's7', date: '2026-12-19', time: '16:30', cat: 'move', title: '세이부선 도시마엔 → 이케부쿠로', amount: 414, cur: 'JPY', payer: 'each' },
  { id: 's14', date: '2026-12-19', time: '17:00', cat: 'food', title: '점저', amount: 4500, cur: 'JPY', payer: 'busan', paid: true },
  { id: 's15', date: '2026-12-19', time: '20:00', cat: 'food', title: '야키토리', amount: 3500, cur: 'JPY', payer: 'incheon', paid: true },
  { id: 's8', date: '2026-12-20', time: '06:56', cat: 'move', title: '야마노테선 이케부쿠로 → 닛포리', amount: 418, cur: 'JPY', payer: 'each' },
];

window.TODO = [
  { id: 'hp', title: '해리포터 스튜디오 예매', done: true, note: '19일 12:30, 성인 2명 ¥14,600. 예매 완료. 환불 불가, 시간 변경은 1건 ¥1,500.', url: 'https://www.wbstudiotour.jp/en/tickets/' },
  { id: 'hotel', title: '숙소 예약', done: true, note: '호텔 메트로폴리탄, 12-18 ~ 12-20. 예약 완료.', url: 'https://ikebukuro.metropolitan.jp/' },
  { id: 'sky', title: '스카이라이너 왕복권 구매', done: true, note: '2명분 ¥9,000, 부산 출발이 결제. 1인 ¥4,500. 승차역은 Narita Airport Terminal 2･3. 나리타의 두 역에서만 교환된다.', url: 'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/ko/' },
  { id: 'vjw', title: 'Visit Japan Web 등록', note: '각자 등록한다. 부산 출발 등록 완료. QR 코드는 캡처해 둔다.', url: 'https://services.digital.go.jp/en/visit-japan-web/' },
  { id: 'suica', title: 'Suica 준비', note: '1인 ¥3,000짜리를 산다. 계획을 다 돌아도 지하철·JR·세이부선 요금은 1인 ¥1,968이다. 남은 돈은 환불되지 않으니 마지막 날 공항 편의점에서 쓴다. 충전은 현금만 된다.', url: 'https://www.jreast.co.jp/ko/multi/welcomesuica/welcomesuica.html' },
  { id: 'wifi', title: '포켓 와이파이 예약', done: true, note: '12-18 ~ 12-20. 예약 완료. 김해공항 국제선 1층 3번 출구 옆에서 받고 반납한다(06:00~22:00). 제2터미널에서 만나기 전까지 친구는 쓸 수 없다.', url: 'https://www.wifidosirak.com/' },
  { id: 'pass', title: '여권과 항공권 확인', note: '유효기간, 영문 이름 철자.' },
  { id: 'cash', title: '엔화 현금 조금', note: '교통카드 충전과 현금만 받는 가게에 대비한다.' },
];

// 계획 탭: 이케부쿠로역에서 각 지역으로 가는 교통편.
// 2026-12-18(금) 16:00 출발로 Yahoo!路線情報에서 조회 (2026-12-16). IC카드 1인 운임. 좌표는 OpenStreetMap 역 위치
window.PLAN = {
  from: 'ike',
  note: '이케부쿠로역 출발, 12-18(금) 16:00 기준 (2026-12-16 Yahoo!路線情報 조회). IC카드 1인 운임. 숙소에서 역까지 걷는 3~5분은 빠져 있다.',
  url: 'https://transit.yahoo.co.jp/',
  stations: {"ike": {"name": "이케부쿠로", "at": [35.729955, 139.710508]}, "shinjuku": {"name": "신주쿠", "at": [35.69033, 139.699785]}, "shibuya": {"name": "시부야", "at": [35.658713, 139.701637]}, "harajuku": {"name": "하라주쿠", "at": [35.670215, 139.702427]}, "meiji": {"name": "메이지진구마에", "at": [35.668696, 139.704851]}, "ginza": {"name": "긴자", "at": [35.672125, 139.764099]}, "akiba": {"name": "아키하바라", "at": [35.698551, 139.774276]}, "ochanomizu": {"name": "오차노미즈", "at": [35.700087, 139.76455]}, "omotesando": {"name": "오모테산도", "at": [35.66523, 139.712393]}, "jiyugaoka": {"name": "지유가오카", "at": [35.607546, 139.669052]}, "nakameguro": {"name": "나카메구로", "at": [35.64414, 139.698832]}, "ebisu": {"name": "에비스", "at": [35.646708, 139.709427]}, "yoyogi": {"name": "요요기", "at": [35.68376, 139.701839]}, "roppongi": {"name": "롯폰기", "at": [35.663206, 139.731649]}, "osaki": {"name": "오사키", "at": [35.61939, 139.728487]}, "teleport": {"name": "도쿄텔레포트", "at": [35.627091, 139.778084]}, "shinkiba": {"name": "신키바", "at": [35.646067, 139.827125]}},
  dests: [
    { name: '신주쿠', station: 'shinjuku', dir: 'left', opts: [
      { mins: 5, fare: 199, transfers: 0, legs: [{ line: 'saikyo', from: 'ike', to: 'shinjuku' }], note: '쾌속·각역정차 모두' },
      { mins: 9, fare: 199, transfers: 0, legs: [{ line: 'yamanote', from: 'ike', to: 'shinjuku' }], note: '신주쿠·시부야 방면(내회전)' },
    ] },
    { name: '시부야', station: 'shibuya', dir: 'left', tag: '18일 시부야 파르코', opts: [
      { mins: 10, fare: 209, transfers: 0, legs: [{ line: 'saikyo', from: 'ike', to: 'shibuya' }], note: '쇼난신주쿠 라인도 10분, 같은 요금' },
      { mins: 12, fare: 209, transfers: 0, legs: [{ line: 'fukutoshin', from: 'ike', to: 'shibuya' }], note: '급행' },
    ] },
    { name: '하라주쿠', station: 'harajuku', dir: 'left', opts: [
      { mins: 13, fare: 209, transfers: 0, legs: [{ line: 'yamanote', from: 'ike', to: 'harajuku' }], note: '신주쿠·시부야 방면(내회전)' },
      { mins: 17, fare: 209, transfers: 1, legs: [{ line: 'saikyo', from: 'ike', to: 'shinjuku' }, { line: 'yamanote', from: 'shinjuku', to: 'harajuku' }] },
      { mins: 20, fare: 209, transfers: 0, legs: [{ line: 'fukutoshin', from: 'ike', to: 'meiji' }, { line: 'walk', from: 'meiji', to: 'harajuku' }], note: '메이지진구마에에서 걸어서' },
    ] },
    { name: '긴자', station: 'ginza', opts: [
      { mins: 19, fare: 209, transfers: 0, legs: [{ line: 'marunouchi', from: 'ike', to: 'ginza' }], note: '이케부쿠로 시발이라 앉아 가기 쉽다' },
    ] },
    { name: '아키하바라', station: 'akiba', opts: [
      { mins: 20, fare: 253, transfers: 0, legs: [{ line: 'yamanote', from: 'ike', to: 'akiba' }], note: '우에노·도쿄 방면(외회전)' },
      { mins: 21, fare: 364, transfers: 1, legs: [{ line: 'marunouchi', from: 'ike', to: 'ochanomizu' }, { line: 'sobu', from: 'ochanomizu', to: 'akiba' }] },
      { mins: 25, fare: 253, transfers: 2, legs: [{ line: 'saikyo', from: 'ike', to: 'shinjuku' }, { line: 'chuo', from: 'shinjuku', to: 'ochanomizu' }, { line: 'sobu', from: 'ochanomizu', to: 'akiba' }] },
    ] },
    { name: '아오야마·오모테산도', station: 'omotesando', dir: 'left', opts: [
      { mins: 21, fare: 209, transfers: 1, legs: [{ line: 'fukutoshin', from: 'ike', to: 'meiji' }, { line: 'chiyoda', from: 'meiji', to: 'omotesando' }], note: '가장 싸다' },
      { mins: 21, fare: 387, transfers: 1, legs: [{ line: 'saikyo', from: 'ike', to: 'shibuya' }, { line: 'ginza', from: 'shibuya', to: 'omotesando' }], note: '시부야에서 한조몬선을 타도 같다' },
    ] },
    { name: '지유가오카', station: 'jiyugaoka', opts: [
      { mins: 22, fare: 389, transfers: 0, legs: [{ line: 'fukutoshin', from: 'ike', to: 'jiyugaoka' }], note: '급행 모토마치·추카가이행, 갈아타지 않는다' },
      { mins: 31, fare: 389, transfers: 0, legs: [{ line: 'fukutoshin', from: 'ike', to: 'jiyugaoka' }], note: '각역정차' },
    ] },
    { name: '롯폰기', station: 'roppongi', opts: [
      { mins: 25, fare: 387, transfers: 1, legs: [{ line: 'saikyo', from: 'ike', to: 'ebisu' }, { line: 'hibiya', from: 'ebisu', to: 'roppongi' }] },
      { mins: 27, fare: 377, transfers: 1, legs: [{ line: 'yamanote', from: 'ike', to: 'yoyogi' }, { line: 'oedo', from: 'yoyogi', to: 'roppongi' }] },
      { mins: 28, fare: 252, transfers: 1, legs: [{ line: 'fukutoshin', from: 'ike', to: 'nakameguro' }, { line: 'hibiya', from: 'nakameguro', to: 'roppongi' }], note: '가장 싸다' },
    ] },
    { name: '오다이바', station: 'teleport', opts: [
      { mins: 29, fare: 588, transfers: 0, legs: [{ line: 'saikyo', from: 'ike', to: 'osaki' }, { line: 'rinkai', from: 'osaki', to: 'teleport', through: true }], note: '사이쿄선 쾌속 신키바행이 린카이선으로 직통' },
      { mins: 33, fare: 588, transfers: 1, legs: [{ line: 'shonan', from: 'ike', to: 'osaki' }, { line: 'rinkai', from: 'osaki', to: 'teleport' }] },
      { mins: 48, fare: 524, transfers: 1, legs: [{ line: 'yurakucho', from: 'ike', to: 'shinkiba' }, { line: 'rinkai', from: 'shinkiba', to: 'teleport' }] },
    ] },
  ],
};

// 공항 탭: 나리타 T1·T2의 도착층(1F)과 역(B1F) 시설. 나리타공항 공식 실내 지도(Mapxus) 데이터에서 위치를 가져왔다 (2026-12-17)
window.AIRPORT = {
 "note": "위치는 나리타공항 공식 실내 지도 데이터 (2026-12-17 확인). 1층 화장실 일부는 세관을 지나기 전, 짐 찾는 곳 안에 있다.",
 "terminals": {
  "T1": {
   "name": "제1터미널",
   "who": "부산 출발 (나)",
   "center": [
    35.7642,
    140.3853
   ],
   "building": "b1f7eac9-464b-49df-aa67-24210e1f9b16",
   "steps": [
    "세관을 지나 1층 도착 로비(북쪽 또는 남쪽 윙)로 나온다.",
    "현금이 더 필요하면 1층 가운데 ATM 모음(6대)이나 환전소에 들른다.",
    "1층 6번 승차장에서 무료 터미널 셔틀(T2행, 약 10분)을 탄다.",
    "T2에 내리면 제2터미널 탭을 본다."
   ]
  },
  "T2": {
   "name": "제2터미널",
   "who": "인천 출발 (친구) · 만나는 곳",
   "center": [
    35.7732,
    140.3878
   ],
   "building": "b32584d9-027d-4863-aa2e-3482e8fc2fb3",
   "steps": [
    "인천 출발은 세관을 지나 1층 도착 로비 A 또는 B로 나와 기다린다.",
    "만나면 지하 1층 역으로 내려간다.",
    "SKYLINER & 게이세이선 매표·안내소에서 여권과 교환번호로 왕복권을 교환한다.",
    "바로 옆 JR동일본 여행 서비스 센터에서 Welcome Suica를 산다 (역의 전용 발매기도 있다).",
    "게이세이 개찰구로 들어가 스카이라이너를 탄다."
   ]
  }
 },
 "floors": {
  "1F": "1층 · 도착 로비",
  "B1F": "지하 1층 · 역"
 },
 "cats": {
  "hall": {
   "label": "도착 로비",
   "icon": "🛬",
   "color": "#10202b"
  },
  "meet": {
   "label": "만남 장소",
   "icon": "🤝",
   "color": "#10202b"
  },
  "rail": {
   "label": "스카이라이너·Suica",
   "icon": "🚆",
   "color": "#d62839"
  },
  "gate": {
   "label": "개찰구",
   "icon": "🚪",
   "color": "#d62839"
  },
  "atm": {
   "label": "ATM",
   "icon": "🏧",
   "color": "#1c5d99"
  },
  "fx": {
   "label": "환전",
   "icon": "💱",
   "color": "#1c5d99"
  },
  "cvs": {
   "label": "편의점",
   "icon": "🏪",
   "color": "#1b7f5c"
  },
  "toilet": {
   "label": "화장실",
   "icon": "🚻",
   "color": "#6b5b95"
  },
  "shuttle": {
   "label": "터미널 셔틀",
   "icon": "🚌",
   "color": "#8a4fbf"
  },
  "info": {
   "label": "안내",
   "icon": "ℹ️",
   "color": "#5a6872"
  },
  "tel": {
   "label": "와이파이·SIM",
   "icon": "📶",
   "color": "#5a6872"
  },
  "bus": {
   "label": "버스 카운터",
   "icon": "🎫",
   "color": "#5a6872"
  }
 },
 "pois": [
  {
   "t": "T1",
   "f": "1F",
   "c": "hall",
   "name": "도착 로비 (남쪽 윙)",
   "at": [
    35.763865,
    140.385768
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "hall",
   "name": "도착 로비 (북쪽 윙)",
   "at": [
    35.765014,
    140.384996
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "meet",
   "name": "미팅 포인트",
   "at": [
    35.763778,
    140.385457
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "meet",
   "name": "미팅 포인트",
   "at": [
    35.765345,
    140.385092
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "atm",
   "name": "ATM 모음 (세븐은행·유초·SMBC·AEON·지바·게이요)",
   "at": [
    35.763899,
    140.384926
   ],
   "note": "6대가 한곳에 있다"
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "atm",
   "name": "AEON 은행 ATM",
   "at": [
    35.764,
    140.386428
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "fx",
   "name": "GPA 외화 환전",
   "at": [
    35.763778,
    140.385543
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "fx",
   "name": "GPA 외화 환전",
   "at": [
    35.764848,
    140.384749
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "fx",
   "name": "게이요 은행 환전",
   "at": [
    35.763778,
    140.386015
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "fx",
   "name": "자동 외화 매입기",
   "at": [
    35.763878,
    140.384942
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "cvs",
   "name": "미니스톱",
   "at": [
    35.764004,
    140.38645
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "info",
   "name": "관광·공항 안내 카운터",
   "at": [
    35.764108,
    140.384835
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "info",
   "name": "NARITA BEYOND (관광 안내)",
   "at": [
    35.764039,
    140.385017
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "shuttle",
   "name": "6번 승차장: 터미널 셔틀 (T2·T3행)",
   "at": [
    35.764195,
    140.385119
   ],
   "note": "무료, T2까지 약 10분"
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "tel",
   "name": "AnyFone · J Wifi & Mobile · SoftBank 렌탈",
   "at": [
    35.764304,
    140.384921
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "tel",
   "name": "JAL ABC (와이파이 대여·수하물)",
   "at": [
    35.763873,
    140.387222
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "tel",
   "name": "JAL ABC (와이파이 대여·수하물)",
   "at": [
    35.765601,
    140.385377
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "bus",
   "name": "버스 카운터",
   "at": [
    35.763991,
    140.385457
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "bus",
   "name": "버스 카운터",
   "at": [
    35.763995,
    140.385913
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "bus",
   "name": "버스 카운터",
   "at": [
    35.765023,
    140.385178
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.763203,
    140.384996
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.763216,
    140.386439
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.76322,
    140.387372
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.763634,
    140.384996
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.763778,
    140.386487
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.764531,
    140.384363
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.764687,
    140.384642
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.764744,
    140.383886
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.765628,
    140.385119
   ]
  },
  {
   "t": "T1",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.765854,
    140.384658
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "rail",
   "name": "SKYLINER & 게이세이선 매표·안내소",
   "at": [
    35.764256,
    140.38527
   ],
   "note": "스카이라이너 왕복권 교환"
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "rail",
   "name": "JR동일본 여행 서비스 센터",
   "at": [
    35.764191,
    140.38543
   ],
   "note": "Welcome Suica 판매"
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "rail",
   "name": "철도 승차권 판매",
   "at": [
    35.76474,
    140.385447
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "rail",
   "name": "철도 승차권 판매",
   "at": [
    35.764748,
    140.385881
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "gate",
   "name": "게이세이 개찰구 (스카이라이너)",
   "at": [
    35.764929,
    140.385704
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "gate",
   "name": "JR 개찰구",
   "at": [
    35.764878,
    140.385814
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "cvs",
   "name": "패밀리마트",
   "at": [
    35.764579,
    140.385329
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "cvs",
   "name": "로손",
   "at": [
    35.764348,
    140.384824
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.764304,
    140.385876
   ]
  },
  {
   "t": "T1",
   "f": "B1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.764478,
    140.384733
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "hall",
   "name": "국제선 도착 로비 A",
   "at": [
    35.772814,
    140.388188
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "hall",
   "name": "국제선 도착 로비 B",
   "at": [
    35.773819,
    140.387437
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "atm",
   "name": "ATM (지바·유초·게이요)",
   "at": [
    35.773493,
    140.387802
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "atm",
   "name": "ATM (MUFG·SMBC)",
   "at": [
    35.773157,
    140.388038
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "fx",
   "name": "지바 은행 환전",
   "at": [
    35.773062,
    140.388145
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "fx",
   "name": "GPA 외화 환전",
   "at": [
    35.774085,
    140.387431
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "fx",
   "name": "자동 외화 매입기",
   "at": [
    35.773419,
    140.38785
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "cvs",
   "name": "JAL PLAZA (남쪽 도착 로비)",
   "at": [
    35.772509,
    140.38851
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "cvs",
   "name": "MAKIBA",
   "at": [
    35.774211,
    140.387281
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "info",
   "name": "관광 안내소",
   "at": [
    35.773083,
    140.387909
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "shuttle",
   "name": "8번 승차장: 터미널 셔틀 (T1·T3행)",
   "at": [
    35.773667,
    140.387254
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "shuttle",
   "name": "18번 승차장: 터미널 셔틀 (T1·T3행)",
   "at": [
    35.771917,
    140.388515
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "tel",
   "name": "AnyFone · J Wifi & Mobile · SoftBank 렌탈",
   "at": [
    35.773423,
    140.387667
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "tel",
   "name": "JAL ABC (와이파이 대여·수하물)",
   "at": [
    35.772344,
    140.388445
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "bus",
   "name": "버스 카운터",
   "at": [
    35.772687,
    140.388118
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "bus",
   "name": "버스 카운터",
   "at": [
    35.773762,
    140.387346
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.772322,
    140.388858
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773314,
    140.387984
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773554,
    140.388445
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773762,
    140.389266
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773989,
    140.389432
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.774106,
    140.389009
   ]
  },
  {
   "t": "T2",
   "f": "1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.77445,
    140.387324
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "rail",
   "name": "SKYLINER & 게이세이선 매표·안내소",
   "at": [
    35.772957,
    140.38749
   ],
   "note": "스카이라이너 왕복권 교환"
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "rail",
   "name": "JR동일본 여행 서비스 센터",
   "at": [
    35.772992,
    140.387565
   ],
   "note": "Welcome Suica 판매"
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "rail",
   "name": "철도 승차권 판매",
   "at": [
    35.773223,
    140.387287
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "gate",
   "name": "게이세이 개찰구 (입구)",
   "at": [
    35.773262,
    140.387287
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "gate",
   "name": "게이세이 출구 개찰구",
   "at": [
    35.773588,
    140.386906
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "gate",
   "name": "JR 개찰구",
   "at": [
    35.773354,
    140.387322
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "atm",
   "name": "세븐은행 ATM",
   "at": [
    35.773218,
    140.387807
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "atm",
   "name": "세븐은행 ATM",
   "at": [
    35.773719,
    140.387517
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "cvs",
   "name": "세븐일레븐",
   "at": [
    35.773749,
    140.387523
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "cvs",
   "name": "패밀리마트",
   "at": [
    35.772953,
    140.387394
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "tel",
   "name": "Telecom Square · XCom Global",
   "at": [
    35.773388,
    140.387877
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.772792,
    140.38741
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773083,
    140.387952
   ]
  },
  {
   "t": "T2",
   "f": "B1F",
   "c": "toilet",
   "name": "화장실",
   "at": [
    35.773475,
    140.387571
   ]
  }
 ]
};
