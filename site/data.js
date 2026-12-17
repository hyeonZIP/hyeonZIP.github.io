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

// 맛집. 타베로그 가게 페이지 지도 좌표와 메뉴·후기, 광고가 아닌 개인 유튜브 영상을 근거로 2026-12-17에 골랐다.
// 예약해야만 들어가는 곳은 뺐다. q는 구글 지도 검색어
window.FOOD_AREAS = {
  ike: { name: '이케부쿠로', from: 'ike' },
  shibuya: { name: '시부야', from: 'shibuya' },
  harajuku: { name: '하라주쿠', from: 'harajuku' },
  shinjuku: { name: '신주쿠', from: 'shinjuku' },
  ginza: { name: '긴자', from: 'ginza' },
  tosh: { name: '도시마엔', from: 'tosh' },
};
window.FOOD_NOTE = '핀이나 목록을 누르면 대표 메뉴와 가격이 뜹니다. 가격은 타베로그 메뉴와 최근 후기 기준(2026-12-17 확인)이라 조금 다를 수 있습니다. 예약 없이 들어가는 곳만 골랐습니다. 초밥은 술 한 잔 포함 1인 약 ¥9,000(약 8만 원) 이하만 넣었습니다.';
window.FOODS = [
 {
  "id": "pbk",
  "area": "ike",
  "name": "PERFECT BEER STAND 이케부쿠로",
  "cat": "술집",
  "meal": "술",
  "menu": [
   "크래프트 맥주",
   "피자"
  ],
  "price": null,
  "hours": "매일 11:00~22:00",
  "reserve": null,
  "queue": null,
  "note": "서서 마시는 가게. IT tower TOKYO 1층 (직접 고른 곳, 가격 미확인)",
  "at": [
   35.731307,
   139.707703
  ],
  "tabelog": null,
  "score": null,
  "yt": null,
  "q": "PERFECT BEER STAND Ikebukuro(PBK)"
 },
 {
  "id": "hakushaku",
  "area": "ike",
  "name": "코히 센몬칸 하쿠샤쿠 북쪽출구점",
  "ja": "珈琲専門館 伯爵 池袋北口店",
  "cat": "쇼와 레트로 킷사텐",
  "meal": "아침·점심",
  "menu": [
   "모닝A 세트 (토스트·샐러드·삶은 달걀) ¥800",
   "나폴리탄 세트 ¥1,350",
   "새우 도리아 세트 ¥1,350"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "월~토 08:00~23:45",
  "reserve": "예약 불가",
  "queue": "100석",
  "at": [
   35.731763,
   139.711163
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13022885/",
  "score": 3.56,
  "yt": "https://www.youtube.com/watch?v=azQmM91SfE4",
  "q": "珈琲専門館 伯爵 池袋北口店",
  "note": "19일 아침 후보"
 },
 {
  "id": "mutekiya",
  "area": "ike",
  "name": "무테키야",
  "ja": "無敵家",
  "cat": "돈코츠 쇼유 라멘",
  "meal": "저녁·야식",
  "menu": [
   "무테키야 라멘 니쿠타마 ¥1,550",
   "차슈멘 ¥1,550",
   "겐코츠멘 ¥1,050"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "10:30~03:30",
  "reserve": "예약 불가 · 현금만",
  "queue": "줄로 유명. 금요일 19시에 대기 없었다는 후기, 밤늦게는 한산",
  "at": [
   35.726913,
   139.711665
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13003927/",
  "score": 3.59,
  "yt": "https://www.youtube.com/watch?v=pwoH90QGrYM",
  "q": "無敵家 池袋"
 },
 {
  "id": "hanada",
  "area": "ike",
  "name": "멘도코로 하나다 이케부쿠로점",
  "ja": "麺処 花田 池袋店",
  "cat": "미소 라멘",
  "meal": "점심·저녁",
  "menu": [
   "매운 미소 차슈멘 (아지타마) ¥1,450",
   "미소 차슈멘 ¥1,400"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:00~22:30",
  "reserve": "예약 불가 · 식권기 현금만",
  "queue": "줄이 끊이지 않는 가게. 카운터 16석",
  "at": [
   35.729298,
   139.715574
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13109890/",
  "score": 3.73,
  "yt": "https://www.youtube.com/watch?v=mqwKWlIikFA",
  "q": "麺処 花田 池袋店"
 },
 {
  "id": "anpuku",
  "area": "ike",
  "name": "안푸쿠 이케부쿠로점",
  "ja": "あんぷく 池袋店",
  "cat": "창작 우동·이자카야",
  "meal": "저녁·술",
  "menu": [
   "카르보나라 우동 ¥1,590",
   "안푸쿠 세트 (술 포함) ¥1,380"
  ],
  "price": "1인 ¥1,600~3,000",
  "hours": "월~토 11:00~15:00, 17:00~23:00 (L.O. 22:00)",
  "reserve": "예약 없이 들어갈 수 있다",
  "at": [
   35.73244,
   139.708997
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13097934/",
  "score": 3.61,
  "yt": "https://www.youtube.com/watch?v=Ruhsymnf96o",
  "q": "あんぷく 池袋店"
 },
 {
  "id": "kogumaya",
  "area": "ike",
  "name": "대중 야키니쿠 코구마야 서쪽출구 본점",
  "ja": "大衆焼肉コグマヤ 池袋西口本店",
  "cat": "야키니쿠·호르몬",
  "meal": "저녁·술",
  "menu": [
   "코구마 갈비 ¥649",
   "우설 ¥605",
   "하라미 ¥495",
   "징기스칸 ¥429"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "금 15:00~23:00 · 토 12:00~23:00 (L.O. 22:00)",
  "reserve": "예약 없이 들어갈 수 있다",
  "queue": "개점부터 붐빈다는 후기",
  "at": [
   35.731414,
   139.709535
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13209169/",
  "score": 3.48,
  "yt": "https://www.youtube.com/watch?v=0ztUkz-0PQw",
  "q": "大衆焼肉コグマヤ 池袋西口本店"
 },
 {
  "id": "daikichi",
  "area": "ike",
  "name": "돈카츠 다이키치",
  "ja": "とんかつ 大吉",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "menu": [
   "돈카츠 정식 ¥1,300",
   "특 로스·히레 반반 정식 ¥2,800",
   "우메오로시 히레카츠 ¥1,450"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 10:00~22:00 (L.O. 21:30)",
  "reserve": "예약 없이 들어갈 수 있다",
  "queue": "평일 점심 대기 없음 후기",
  "at": [
   35.730872,
   139.71007
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13125799/",
  "score": 3.47,
  "yt": "https://www.youtube.com/watch?v=9Aa2M5LLRDc",
  "q": "とんかつ 大吉 池袋 ホープセンター",
  "note": "역 서쪽 출구 호프센터 지하 1층"
 },
 {
  "id": "momobukuro",
  "area": "ike",
  "name": "밤 파르페 모모부쿠로",
  "ja": "夜パフェ専門店 モモブクロ",
  "cat": "파르페",
  "meal": "간식·야식",
  "menu": [
   "시즌 파르페 ¥2,580",
   "콩가루 라테 ¥550"
  ],
  "price": "1인 ¥2,000~3,000",
  "hours": "금 17:00~01:00 · 토 15:00~01:00 (L.O. 00:30)",
  "reserve": "19시 이후는 예약 없이 입장",
  "queue": "자주 만석. 번호표 받고 30~40분 기다렸다는 후기",
  "at": [
   35.732907,
   139.710023
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13235689/",
  "score": 3.58,
  "yt": "https://www.youtube.com/watch?v=t4CK15nXbnM",
  "q": "夜パフェ専門店 モモブクロ 池袋"
 },
 {
  "id": "mitsuwa",
  "area": "ike",
  "name": "미츠와 베이커리",
  "ja": "みつわベーカリー",
  "cat": "빵집 (테이크아웃)",
  "meal": "간식·아침",
  "menu": [
   "카레빵 ¥280",
   "달걀 샌드 ¥356",
   "앙도넛 ¥270"
  ],
  "price": "1인 ¥1,000 이하",
  "hours": "월~토 08:00~24:00 · 일 09:00~24:00",
  "reserve": "예약 불가",
  "at": [
   35.733069,
   139.706872
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13029802/",
  "score": 3.64,
  "yt": "https://www.youtube.com/watch?v=0vQl0EnZN8Y",
  "q": "みつわベーカリー 池袋",
  "note": "20일 이른 아침용으로 전날 사 둘 만하다"
 },
 {
  "id": "samurai",
  "area": "shibuya",
  "name": "이에케 라멘 사무라이 시부야 본점",
  "ja": "横浜家系らーめん侍 渋谷本店",
  "cat": "이에케이 라멘",
  "meal": "점심·저녁",
  "menu": [
   "돈코츠쇼유 라멘 ¥1,000",
   "전부 올린 라멘 ¥1,350",
   "공깃밥 중 ¥200"
  ],
  "price": "1인 ¥1,000~1,500",
  "hours": "매일 11:00~21:00 (L.O. 20:45)",
  "reserve": "예약 불가 · 식권제, 현금만",
  "queue": "평일 19시대 5분 정도 대기 후기",
  "at": [
   35.658783,
   139.699113
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13262063/",
  "score": 3.65,
  "yt": "https://www.youtube.com/watch?v=0I5d9CvYjZs",
  "q": "横浜家系らーめん侍 渋谷本店"
 },
 {
  "id": "oniyanma",
  "area": "shibuya",
  "name": "오니얀마 시부야 파르코점",
  "ja": "おにやんま 渋谷パルコ店",
  "cat": "사누키 우동",
  "meal": "점심·저녁·간식",
  "menu": [
   "토리텐 붓카케 우동 ¥560",
   "디럭스 ¥980 (곱빼기 ¥1,260)"
  ],
  "price": "1인 ¥600~1,300",
  "hours": "월~금 11:00~21:00 · 토·일 ~21:30",
  "reserve": "예약 불가",
  "at": [
   35.662142,
   139.698811
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13241218/",
  "score": 3.54,
  "yt": "https://www.youtube.com/watch?v=_2lrpFapLwE",
  "q": "おにやんま 渋谷パルコ店",
  "note": "닌텐도 TOKYO와 같은 파르코 지하 1층"
 },
 {
  "id": "toritake",
  "area": "shibuya",
  "name": "토리타케 총본점",
  "ja": "鳥竹 総本店",
  "cat": "야키토리·이자카야",
  "meal": "점심·저녁·술",
  "menu": [
   "야키토리동 ¥1,200",
   "꼬치 1개 ¥300~350",
   "맥주 큰 병 ¥800~820"
  ],
  "price": "1인 ¥2,000~3,000 (술 마시면 ~¥5,000)",
  "hours": "매일 12:00~23:00 (L.O. 22:00)",
  "reserve": "예약은 5명 이상만. 2명은 그냥 들어간다",
  "queue": "128석",
  "at": [
   35.65804,
   139.698982
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001702/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=Ls1mFp3Mo88",
  "q": "鳥竹 総本店 渋谷"
 },
 {
  "id": "genkatsu",
  "area": "shibuya",
  "name": "시부야 돈카츠 겐카츠",
  "ja": "渋谷 とんかつ げんかつ",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "menu": [
   "로스카츠 정식 130g ¥2,500",
   "특상 로스카츠 정식 ¥3,300",
   "히레카츠 정식 150g ¥3,200"
  ],
  "price": "1인 ¥2,500~3,500",
  "hours": "평일 11:30~15:00, 17:30~22:00 (L.O. 21:30)",
  "reserve": "예약 불가",
  "queue": "9석뿐이라 붐빌 수 있다",
  "at": [
   35.659083,
   139.699284
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13257081/",
  "score": 3.45,
  "yt": "https://www.youtube.com/watch?v=9hgjCF7d0Fg",
  "q": "渋谷 とんかつ げんかつ"
 },
 {
  "id": "kiwamiya",
  "area": "shibuya",
  "name": "키와미야 시부야 파르코점",
  "ja": "極味や 渋谷パルコ店",
  "cat": "함바그",
  "meal": "점심·저녁",
  "menu": [
   "함바그 M 160g ¥1,550",
   "세트 +¥450 (밥·국·샐러드 리필, 아이스크림)"
  ],
  "price": "1인 ¥2,000~3,000",
  "hours": "평일 11:30~23:00 (접수 21:00까지)",
  "reserve": "예약 불가, 줄 선 순서",
  "queue": "늘 줄이 있다. 30분~2시간. 둘 다 와야 줄을 설 수 있다",
  "at": [
   35.661952,
   139.698873
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13241227/",
  "score": 3.31,
  "yt": "https://www.youtube.com/watch?v=BHKGceBgvJE",
  "q": "極味や 渋谷パルコ店",
  "note": "파르코 지하 1층"
 },
 {
  "id": "kenick",
  "area": "shibuya",
  "name": "케닉 카레",
  "ja": "ケニックカレー",
  "cat": "키마 카레",
  "meal": "점심·저녁",
  "menu": [
   "케닉 카레 × 루로우판 ¥1,600",
   "케닉 카레 × 마파 키마 ¥1,800",
   "라씨 ¥500"
  ],
  "price": "1인 ¥1,600~2,300 (저녁엔 음료 1잔 필수)",
  "hours": "화~금 11:30~15:00, 18:00~21:00 · 월요일 휴무",
  "reserve": "예약 불가",
  "queue": "평일 19시 넘으면 대기 없음 후기",
  "at": [
   35.661127,
   139.698313
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13245082/",
  "score": 3.67,
  "yt": "https://www.youtube.com/watch?v=oKtHzifbYHM",
  "q": "ケニックカレー 渋谷"
 },
 {
  "id": "hatou",
  "area": "shibuya",
  "name": "사테이 하토우",
  "ja": "茶亭 羽當",
  "cat": "킷사텐·디저트",
  "meal": "간식",
  "menu": [
   "블렌드 커피 약 ¥1,000",
   "카푸치노 ¥1,200",
   "시폰 케이크 ¥750"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "11:00~23:00 (L.O. 22:00)",
  "reserve": "예약 불가",
  "queue": "50석",
  "at": [
   35.660471,
   139.702784
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13001169/",
  "score": 3.76,
  "yt": "https://www.youtube.com/watch?v=qUJx6U8obwU",
  "q": "茶亭 羽當 渋谷"
 },
 {
  "id": "miyashita",
  "area": "shibuya",
  "name": "미야시타 카페 +소프트크림",
  "ja": "MIYASHITA CAFE +softcream",
  "cat": "소프트크림",
  "meal": "간식",
  "menu": [
   "피스타치오 소프트 ¥760",
   "크레이프 소프트(베리) ¥1,760"
  ],
  "price": "1인 ¥500~1,800",
  "hours": "11:00~21:00",
  "reserve": "예약 불가",
  "queue": "저녁에 몇 명 줄 서는 정도",
  "at": [
   35.660695,
   139.701671
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13248368/",
  "score": 3.46,
  "q": "MIYASHITA CAFE softcream 渋谷"
 },
 {
  "id": "menchirashi",
  "area": "harajuku",
  "name": "멘치라시",
  "ja": "麺散",
  "cat": "사누키 우동",
  "meal": "점심·저녁",
  "menu": [
   "카르보나라 가마타마 우동 ¥1,000",
   "명란 토핑 +¥200"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:30~22:00 (L.O. 21:30)",
  "reserve": "예약 불가 · 현금 안 받음 (카드·Suica만)",
  "queue": "주말엔 1시간 가까이 줄. 금요일 저녁은 덜하다",
  "at": [
   35.666507,
   139.7051
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13225567/",
  "score": 3.57,
  "yt": "https://www.youtube.com/shorts/PD4Mv9txqgE",
  "q": "麺散 原宿"
 },
 {
  "id": "gyozaro",
  "area": "harajuku",
  "name": "하라주쿠 교자로",
  "ja": "原宿餃子樓",
  "cat": "교자",
  "meal": "저녁·술",
  "menu": [
   "군만두 6개 ¥395",
   "물만두 6개 ¥395",
   "시소 교자 ¥440",
   "밥 (국 포함) ¥340"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:30~22:00",
  "reserve": "예약 불가 · 현금만",
  "queue": "줄 서는 가게",
  "at": [
   35.667511,
   139.70611
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13001284/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=Y4gH8h2Cot0",
  "q": "原宿餃子樓"
 },
 {
  "id": "jangara",
  "area": "harajuku",
  "name": "규슈 장가라 라멘 하라주쿠점",
  "ja": "九州じゃんがららあめん 原宿店",
  "cat": "돈코츠 라멘",
  "meal": "점심·저녁",
  "menu": [
   "코본샨 ¥980",
   "아지타마 ¥1,010",
   "젠부이리 (전부 올림) ¥1,590"
  ],
  "price": "1인 ¥1,000~1,600",
  "hours": "매일 ~22:00",
  "reserve": "예약 불가",
  "at": [
   35.669593,
   139.70341
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13001244/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=bjL0stuUwr0",
  "q": "九州じゃんがららあめん 原宿店"
 },
 {
  "id": "maisen",
  "area": "harajuku",
  "name": "돈카츠 마이센 아오야마 본점",
  "ja": "とんかつ まい泉 青山本店",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "menu": [
   "차미톤 로스카츠 정식 ¥1,990",
   "흑돼지 가츠주 ¥2,180",
   "흑돼지 로스카츠 정식 ¥3,900"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "매일 11:00~22:00 (L.O. 21:00)",
  "reserve": "예약 없이 들어갈 수 있다",
  "queue": "20분쯤 기다렸다는 후기. 큰 가게",
  "at": [
   35.667933,
   139.711546
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130602/13001850/",
  "score": 3.43,
  "yt": "https://www.youtube.com/watch?v=J9h3M7lswTo",
  "q": "とんかつ まい泉 青山本店",
  "note": "오모테산도역 A2 출구 3분"
 },
 {
  "id": "initial",
  "area": "harajuku",
  "name": "이니셜 오모테산도",
  "ja": "INITIAL 表参道",
  "cat": "파르페",
  "meal": "간식",
  "menu": [
   "딸기·초콜릿 파르페 ¥2,600",
   "딸기·말차 파르페 ¥2,600",
   "젤라토 싱글 ¥480"
  ],
  "price": "1인 ¥500~2,600",
  "hours": "평일 12:00~22:00 (L.O. 21:15)",
  "reserve": "예약 불가",
  "at": [
   35.666127,
   139.704499
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13233470/",
  "score": 3.59,
  "yt": "https://www.youtube.com/shorts/r98Z06wgmVg",
  "q": "INITIAL 表参道"
 },
 {
  "id": "littlebakery",
  "area": "harajuku",
  "name": "더 리틀 베이커리 도쿄",
  "ja": "The Little BAKERY Tokyo",
  "cat": "베이커리 카페",
  "meal": "간식",
  "menu": [
   "크로플 ¥594",
   "빵푸딩 위드 베리 ¥540",
   "마르게리타 피자 ¥700"
  ],
  "price": "1인 ¥600~1,500",
  "hours": "09:00~21:00 · 목요일 휴무",
  "reserve": "예약 불가",
  "at": [
   35.66642,
   139.705062
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13254959/",
  "score": 3.55,
  "yt": "https://www.youtube.com/watch?v=edyQxxn7OTo",
  "q": "The Little BAKERY Tokyo"
 },
 {
  "id": "marion",
  "area": "harajuku",
  "name": "마리온 크레페 다케시타도리점",
  "ja": "マリオンクレープ 原宿竹下通り店",
  "cat": "크레페",
  "meal": "간식",
  "menu": [
   "스노스노 스트로베리 ¥800 (겨울 한정)",
   "마론 너츠 몽블랑 ¥830"
  ],
  "price": "1인 ¥1,000 미만",
  "hours": "10:00~21:00",
  "reserve": "예약 불가",
  "queue": "평일 낮 8명 대기 후기",
  "at": [
   35.67127,
   139.704907
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13088711/",
  "score": 3.11,
  "yt": "https://www.youtube.com/watch?v=UP5sXQn22TY",
  "q": "マリオンクレープ 原宿竹下通り店",
  "note": "1977년 다케시타도리 원조 크레페"
 },
 {
  "id": "fuunji",
  "area": "shinjuku",
  "name": "후운지 신주쿠 본점",
  "ja": "風雲児 新宿本店",
  "cat": "츠케멘",
  "meal": "점심·저녁",
  "menu": [
   "츠케멘 ¥1,000 (곱빼기 무료)",
   "특제 츠케멘 ¥1,200",
   "특제 라멘 ¥1,150"
  ],
  "price": "1인 ¥1,000~1,400",
  "hours": "11:00~15:00, 17:00~21:00 · 정기휴일 없음",
  "reserve": "예약 불가",
  "queue": "줄 서는 가게. 21:00에 닫아 19:30 전후 도착 권장",
  "at": [
   35.686843,
   139.696648
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13044091/",
  "score": 3.76,
  "yt": "https://www.youtube.com/watch?v=5iB0LRsuoPs",
  "q": "風雲児 新宿本店"
 },
 {
  "id": "sasamoto",
  "area": "shinjuku",
  "name": "사사모토 (오모이데요코초)",
  "ja": "ささもと 新宿店",
  "cat": "꼬치·모츠야키",
  "meal": "저녁·술",
  "menu": [
   "꼬치 ¥260~300 (카시라·탄·하츠)",
   "쿠시니코미(조림) ¥260",
   "그날의 추천 모둠"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "월~토 15:30~23:00 (L.O. 22:30) · 일요일 휴무",
  "reserve": "예약 불가",
  "queue": "18석. 금요일 19시 전 15~20분 대기 후기. 메뉴판 없이 거의 맡김",
  "at": [
   35.69296,
   139.69953
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13000779/",
  "score": 3.71,
  "yt": "https://www.youtube.com/watch?v=Ym4vrkUHVyg",
  "q": "ささもと 新宿 思い出横丁"
 },
 {
  "id": "tonchinkan",
  "area": "shinjuku",
  "name": "돈친칸",
  "ja": "豚珍館",
  "cat": "돈카츠",
  "meal": "점심·저녁",
  "menu": [
   "돈카츠 정식 ¥1,230 (밥·된장국 리필)",
   "로스카츠(상) ¥1,380",
   "믹스 프라이 ¥1,480"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "월~금 11:00~15:00, 17:00~21:30 · 토 17:00~22:00 · 일·공휴일 휴무",
  "reserve": "예약 불가",
  "queue": "회전이 빠르다. 저녁 마감이 일러 일찍 간다",
  "at": [
   35.689571,
   139.696788
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13000809/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=3ul_bUY0984",
  "q": "豚珍館 新宿"
 },
 {
  "id": "jiro-shinjuku",
  "area": "shinjuku",
  "name": "라멘 지로 신주쿠 오타키바시도리점",
  "ja": "ラーメン二郎 新宿小滝橋通り店",
  "cat": "라멘 (지로)",
  "meal": "저녁·야식",
  "menu": [
   "라멘 ¥1,000",
   "부타이리 라멘 ¥1,400",
   "츠케멘 ¥1,200"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "월~토 11:00~23:00 (L.O. 22:30) · 일 ~22:00",
  "reserve": "예약 불가",
  "queue": "20시 이후엔 대기 없음 후기. 토핑은 식권 낼 때 말한다",
  "at": [
   35.696361,
   139.698324
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13001044/",
  "score": 3.64,
  "yt": "https://www.youtube.com/watch?v=W1y6MwUjwL0",
  "q": "ラーメン二郎 新宿小滝橋通り店"
 },
 {
  "id": "gifuya",
  "area": "shinjuku",
  "name": "기후야 (오모이데요코초)",
  "ja": "岐阜屋",
  "cat": "중화요리·술",
  "meal": "저녁·술·야식",
  "menu": [
   "볶음밥 ¥700",
   "목이버섯 달걀볶음 ¥700",
   "군만두 ¥450",
   "라멘 ¥550"
  ],
  "price": "1인 ¥1,000~3,000",
  "hours": "09:00~01:00",
  "reserve": "예약 불가",
  "queue": "카운터석이라 회전이 빠르다",
  "at": [
   35.693278,
   139.699545
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13000757/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=GtN-ILPjQSw",
  "q": "岐阜屋 新宿 思い出横丁"
 },
 {
  "id": "ikedaya",
  "area": "shinjuku",
  "name": "차노 이케다야",
  "ja": "茶の池田や",
  "cat": "말차 소프트크림",
  "meal": "간식",
  "menu": [
   "말차 소프트 ¥350",
   "진한 말차 소프트 ¥500",
   "말차 후부키 ¥400"
  ],
  "price": "1인 ¥350~500",
  "hours": "10:00~22:00",
  "reserve": "예약 불가",
  "queue": "대기 짧은 편",
  "at": [
   35.690419,
   139.698766
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13049584/",
  "score": 3.7,
  "q": "茶の池田や 新宿"
 },
 {
  "id": "juniibun",
  "area": "shinjuku",
  "name": "주니분 베이커리 신주쿠점",
  "ja": "ジュウニブンベーカリー 新宿店",
  "cat": "베이커리",
  "meal": "간식·다음 날 아침",
  "menu": [
   "주니분 크림빵 ¥324",
   "크루아상 ¥346"
  ],
  "price": "1인 ¥1,000 미만",
  "hours": "월~토 10:00~20:30 · 게이오 백화점 휴무일 따름",
  "reserve": "예약 불가",
  "at": [
   35.690783,
   139.699582
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13220673/",
  "score": 3.75,
  "yt": "https://www.youtube.com/watch?v=bj99agMGiWA",
  "q": "ジュウニブンベーカリー 新宿店"
 },
 {
  "id": "hashigo",
  "area": "ginza",
  "name": "시나멘 하시고 본점",
  "ja": "支那麺 はしご 本店",
  "cat": "탄탄멘·라멘",
  "meal": "저녁",
  "menu": [
   "파이코 탄탄멘 (돼지갈비 커틀릿) ¥1,200"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "토요일은 11:00~21:00까지",
  "reserve": "예약 불가",
  "queue": "인기 시간대엔 가게 안에서 대기. 토요일은 21시 마감이라 일찍 간다",
  "at": [
   35.67162,
   139.76146
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13092185/",
  "score": 3.7,
  "yt": "https://www.youtube.com/watch?v=QmUHviJks2g",
  "q": "支那麺 はしご 本店 銀座"
 },
 {
  "id": "bairin",
  "area": "ginza",
  "name": "긴자 바이린 본점",
  "ja": "銀座 梅林 本店",
  "cat": "돈카츠·카츠동",
  "meal": "점심·저녁",
  "menu": [
   "스페셜 카츠동 ¥2,400",
   "로스카츠 정식 ¥3,800"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "매일 11:30~21:00 (L.O. 20:00)",
  "reserve": "예약 불가",
  "queue": "17:30에 이미 줄이 있었다는 후기. L.O. 20:00",
  "at": [
   35.66958,
   139.76268
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13261638/",
  "score": 3.54,
  "yt": "https://www.youtube.com/watch?v=Qrpk96zHXCQ",
  "q": "銀座 梅林 本店"
 },
 {
  "id": "hangetsu",
  "area": "ginza",
  "name": "스파이시 카리 하우스 긴자 한게츠",
  "ja": "スパイシーカリーハウス 銀座半月",
  "cat": "스파이스 카레",
  "meal": "점심·저녁",
  "menu": [
   "카레 두 가지 모둠 (치킨+그날의 카레) ¥1,300"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "월~토 11:00~22:00",
  "reserve": "예약 불가 · 식권제",
  "queue": "작은 카운터 가게",
  "at": [
   35.67127,
   139.76126
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13246897/",
  "score": 3.74,
  "yt": "https://www.youtube.com/watch?v=pyg7Xv2pc54",
  "q": "スパイシーカリーハウス 銀座半月"
 },
 {
  "id": "donton",
  "area": "ginza",
  "name": "모츠야키 돈톤 (유라쿠초 고가 밑)",
  "ja": "もつやき 登運とん",
  "cat": "모츠야키·이자카야",
  "meal": "저녁·술",
  "menu": [
   "꼬치 1개 약 ¥210 (2개부터)",
   "생홉피"
  ],
  "price": "1인 ¥3,000~5,000",
  "hours": "토·일 12:00~22:00",
  "reserve": "예약 불가",
  "queue": "좁아서 합석이 많다. 금방 들어간다는 후기",
  "at": [
   35.67296,
   139.76078
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130102/13012733/",
  "score": 3.49,
  "yt": "https://www.youtube.com/watch?v=bBtngCo3ooA",
  "q": "もつやき 登運とん 有楽町"
 },
 {
  "id": "lion",
  "area": "ginza",
  "name": "비어홀 라이온 긴자 7초메점",
  "ja": "ビヤホールライオン 銀座七丁目店",
  "cat": "비어홀",
  "meal": "저녁·술",
  "menu": [
   "삿포로 생맥주 ¥700~",
   "소시지 3종 모둠 ¥2,080",
   "치킨 가라아게 4개 ¥1,300"
  ],
  "price": "1인 ¥3,000~6,000",
  "hours": "토 11:30~22:30 (L.O. 22:00) · 연중무휴",
  "reserve": "1층 비어홀은 예약 불가 (그냥 들어간다)",
  "at": [
   35.66921,
   139.76317
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13060180/",
  "score": 3.65,
  "yt": "https://www.youtube.com/watch?v=a73G70XtVEM",
  "q": "ビヤホールライオン 銀座七丁目店"
 },
 {
  "id": "juichibo",
  "area": "ginza",
  "name": "주이치보 커피점",
  "ja": "十一房珈琲店",
  "cat": "킷사텐·디저트",
  "meal": "간식",
  "menu": [
   "카페 모카 ¥1,070",
   "가토 쇼콜라 ¥650",
   "커피 ¥930~"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "매일 11:00~21:30",
  "reserve": "예약 불가",
  "at": [
   35.67489,
   139.76576
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13007721/",
  "score": 3.75,
  "yt": "https://www.youtube.com/watch?v=yY_Liu6gqVk",
  "q": "十一房珈琲店 銀座"
 },
 {
  "id": "ginger",
  "area": "ginza",
  "name": "긴자노 진저 본점",
  "ja": "銀座のジンジャー 銀座本店",
  "cat": "빙수·생강 디저트",
  "meal": "간식",
  "menu": [
   "계절 빙수 ¥2,000",
   "밤 빙수 ¥2,750",
   "생강 디저트 ¥1,650"
  ],
  "price": "1인 ¥2,000~3,000",
  "hours": "매일 11:00~20:00",
  "reserve": "그냥 방문 (전화 예약 없음)",
  "queue": "바로 들어갔다는 후기",
  "at": [
   35.67513,
   139.76702
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13143693/",
  "score": 3.7,
  "yt": "https://www.youtube.com/watch?v=ewA4WcKnRKQ",
  "q": "銀座のジンジャー 銀座本店"
 },
 {
  "id": "giantstep",
  "area": "tosh",
  "name": "더 자이언트 스텝",
  "ja": "THE GIANT STEP",
  "cat": "수제 햄버거",
  "meal": "점심",
  "menu": [
   "베이컨 치즈버거 ¥1,380",
   "버거 대부분 ¥1,300부터"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "토·일 11:00~20:00 (L.O. 19:30) · 월·화 휴무",
  "reserve": "예약 없이 입장 (토·일 16시 이후만 좌석 예약 받음)",
  "at": [
   35.7408,
   139.64898
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13208032/",
  "score": 3.52,
  "q": "THE GIANT STEP 豊島園"
 },
 {
  "id": "111",
  "area": "tosh",
  "name": "이치이치이치 (111)",
  "ja": "111",
  "cat": "탄탄멘",
  "meal": "점심",
  "menu": [
   "탄탄멘 ¥1,100",
   "국물 없는 탄탄멘 ¥1,000",
   "아부치동 ¥1,000"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "11:30~14:30, 17:30~21:30 · 수요일 휴무",
  "reserve": "예약 가능하지만 필수 아님",
  "queue": "13석. 11:30 오픈 직후 권장",
  "at": [
   35.74095,
   139.6492
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13267549/",
  "score": 3.44,
  "yt": "https://www.youtube.com/watch?v=pQoSZd1Y-wk",
  "q": "111 豊島園 担々麺"
 },
 {
  "id": "inosho",
  "area": "tosh",
  "name": "노우사이멘 이노쇼 (네리마역)",
  "ja": "濃菜麺 井の庄",
  "cat": "라멘·츠케멘",
  "meal": "점심",
  "menu": [
   "노우사이멘 ¥780 (야채 곱빼기 ¥850)",
   "매운 노우사이멘 ¥880",
   "노우사이 츠케멘 ¥820"
  ],
  "price": "1인 ¥1,000~2,000",
  "hours": "10:00~16:30, 17:30~23:00 · 연중무휴",
  "reserve": "예약 불가",
  "at": [
   35.73749,
   139.65227
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13094245/",
  "score": 3.62,
  "yt": "https://www.youtube.com/watch?v=IZmp-ykSCAE",
  "q": "濃菜麺 井の庄 練馬",
  "note": "네리마역 서쪽 출구 1분. 도시마엔에서 세이부선 한 정거장"
 },
 {
  "id": "mitaya",
  "area": "tosh",
  "name": "라멘 미타야 (네리마역)",
  "ja": "ラーメン見田家",
  "cat": "이에케이 라멘",
  "meal": "점심",
  "menu": [
   "라멘 보통 ¥850, 중 ¥950",
   "공깃밥 무료"
  ],
  "price": "1인 ¥1,000 안팎",
  "hours": "화~토 09:00~01:00",
  "reserve": "예약 불가",
  "queue": "서서 먹는 가게라 회전이 빠르다",
  "at": [
   35.73733,
   139.65369
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13249447/",
  "score": 3.58,
  "yt": "https://www.youtube.com/watch?v=zBN5mijhYQk",
  "q": "ラーメン見田家 練馬",
  "note": "네리마역 A2 출구 1분"
 },
 {
  "id": "yoiyoi",
  "area": "tosh",
  "name": "젤라테리아 요이요이",
  "ja": "Gelateria YoiYoi",
  "cat": "젤라토",
  "meal": "간식",
  "menu": [
   "젤라토 컵 ¥500",
   "3가지 맛 ¥1,100"
  ],
  "price": "1인 ¥1,000 이하",
  "hours": "토 12:00~01:00 · 화요일 휴무",
  "reserve": "예약 불가",
  "at": [
   35.74278,
   139.64924
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13263234/",
  "score": 3.4,
  "q": "ジェラテリア ヨイヨイ 豊島園",
  "note": "투어 끝나고 역 가는 길"
 },
 {
  "id": "studio-food",
  "area": "tosh",
  "name": "스튜디오 안 식당 (참고)",
  "ja": "Food Hall · Backlot Café · Butterbeer Bar",
  "cat": "스튜디오 내부",
  "meal": "점심·간식",
  "menu": [
   "버터비어 ¥1,280 (텀블러 포함)",
   "치즈버거 ¥1,700 · 피시앤칩스 ¥1,800",
   "백롯 카페 로스트비프 플레이트 ¥3,200"
  ],
  "price": "식사 1인 ¥2,000~3,800",
  "hours": "재입장 불가라 안에서 먹으려면 투어 중에",
  "reserve": "예약 없음",
  "queue": "밖에서 점심 먹고 안에서는 버터비어·간식만 추천",
  "at": [
   35.745634,
   139.645657
  ],
  "url": "https://www.wbstudiotour.jp/the-experience/fooddrink/",
  "q": "Warner Bros. Studio Tour Tokyo"
 },
 {
  "id": "toriton-ike",
  "area": "ike",
  "name": "회전초밥 토리톤 이케부쿠로 도부점",
  "ja": "回転寿し トリトン 池袋東武店",
  "cat": "회전초밥",
  "meal": "점심·저녁",
  "menu": [
   "홋카이도 샐러드 군함 ¥143",
   "홋카이도 문어 ¥341",
   "활전복 ¥451",
   "킹크랩 비교 군함 ¥693"
  ],
  "price": "1인 ¥4,000~6,000 (12~15접시, 추정)",
  "hours": "11:00~22:00 (L.O. 21:30) · 도부백화점 11층",
  "reserve": "예약 불가, 가게 앞 터치패널 번호표",
  "queue": "늘 1시간 안팎 대기. 번호표 뽑고 백화점에서 기다린다. 발권은 11:00부터",
  "at": [
   35.73092,
   139.71024
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13192558/",
  "score": 3.45,
  "q": "回転寿し トリトン 池袋東武店",
  "note": "홋카이도 체인. Suica 결제 가능",
  "sushi": true
 },
 {
  "id": "wakataka-ike",
  "area": "ike",
  "name": "마와시즈시 와카타카 선샤인60거리점",
  "ja": "回し鮨 若貴 池袋サンシャイン60通り店",
  "cat": "회전초밥",
  "meal": "점심·저녁",
  "menu": [
   "특선 런치 12관+된장국 ¥900",
   "참다랑어 붉은살 ¥340",
   "혼마구로 나카오치 ¥390",
   "3종 모둠 ¥390"
  ],
  "price": "1인 ¥2,500~4,000 (술 포함)",
  "hours": "토 11:00~22:00 (L.O. 21:45)",
  "reserve": "예약 불가",
  "at": [
   35.72951,
   139.7156
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13009868/",
  "score": 3.46,
  "q": "回し鮨 若貴 池袋サンシャイン60通り店",
  "note": "동쪽 출구 선샤인 거리",
  "sushi": true
 },
 {
  "id": "sakura-ike",
  "area": "ike",
  "name": "다치구이 사쿠라즈시",
  "ja": "立喰 さくら寿司",
  "cat": "스시 (서서 먹는)",
  "meal": "점심·저녁",
  "menu": [
   "오늘의 추천 3관 ¥770",
   "오징어 3관 ¥660",
   "1관 ¥70~350"
  ],
  "price": "1인 ¥3,500~6,000 (배불리)",
  "hours": "10:00~22:00",
  "reserve": "예약 불가, 가게 앞에서 대기",
  "queue": "보통 10~20분",
  "at": [
   35.73034,
   139.70994
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13039505/",
  "score": 3.49,
  "q": "立喰 さくら寿司 池袋",
  "note": "서쪽 출구 호프센터 지하 1층. 쇼케이스 보고 직원에게 주문",
  "sushi": true
 },
 {
  "id": "midori-echika-ike",
  "area": "ike",
  "name": "다치구이 미도리 에치카 이케부쿠로점",
  "ja": "立喰 美登利 エチカ池袋店",
  "cat": "스시 (서서 먹는)",
  "meal": "점심·저녁",
  "menu": [
   "1관 ¥88~",
   "고급 1관 ¥300대",
   "10여 관+아라지루 ¥1,705 사례"
  ],
  "price": "1인 ¥3,000~4,500 (20관 안팎, 추정)",
  "hours": "10:30~21:00 (L.O. 20:30)",
  "reserve": "예약 불가, 가게 앞 줄",
  "queue": "주말 점심 40분 안팎, 금요일 19시는 1~2명. 터치패널 주문",
  "at": [
   35.73162,
   139.70795
  ],
  "tabelog": "https://tabelog.com/tokyo/A1305/A130501/13131023/",
  "score": 3.43,
  "q": "立喰 美登利 エチカ池袋店",
  "note": "우메가오카 미도리 계열. 역 지하 에치카. 21시 마감",
  "sushi": true
 },
 {
  "id": "kamezushi-tosh",
  "area": "tosh",
  "name": "가메즈시",
  "ja": "亀寿司",
  "cat": "스시 세트 (동네 스시집)",
  "meal": "투어 뒤 저녁",
  "menu": [
   "가메즈시 ¥1,980",
   "특상 스시 ¥3,520",
   "도로타쿠 마키 ¥1,200",
   "병맥주 ¥800"
  ],
  "price": "1인 ¥4,000~5,500 (추정)",
  "hours": "토 12:00~14:00, 17:00~21:00 · 화·수 휴무",
  "reserve": "예약 받지만 그냥 들어갈 수 있다",
  "queue": "해리포터 손님으로 금방 찬다. 17:00 개점 직후가 안전",
  "at": [
   35.74271,
   139.64946
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13070814/",
  "score": 3.34,
  "q": "亀寿司 豊島園",
  "note": "도시마엔역 140m. 점심 개점이 12:00이라 입장 전에는 빠듯하다",
  "sushi": true
 },
 {
  "id": "momotaro-nerima",
  "area": "tosh",
  "name": "모모타로스시 에미오 네리마점",
  "ja": "桃太郎すし エミオ練馬店",
  "cat": "스시 세트",
  "meal": "점심",
  "menu": [
   "니기리 7관 런치 (자완무시·된장국) ¥1,580",
   "니기리 9관 세트 ¥1,680",
   "모둠 10관 ¥2,300"
  ],
  "price": "1인 ¥2,000~3,500",
  "hours": "11:00~22:00 · 무휴",
  "reserve": "예약 불가, 터치패널 주문",
  "at": [
   35.73792,
   139.65489
  ],
  "tabelog": "https://tabelog.com/tokyo/A1321/A132102/13260033/",
  "score": 3.26,
  "q": "桃太郎すし エミオ練馬店",
  "note": "네리마역 바로 앞 (에미오 2층). 11:00에 먹고 한 정거장 가면 12:30 입장에 맞는다",
  "sushi": true
 },
 {
  "id": "mitori-shibuya",
  "area": "shibuya",
  "name": "우메가오카 스시노 미도리 시부야점",
  "ja": "梅丘寿司の美登利総本店 渋谷店",
  "cat": "스시 (세트·단품)",
  "meal": "저녁",
  "menu": [
   "초특선 니기리 ¥2,100 (점심 가격일 수 있음)",
   "극상 마구로즈쿠시 하프 ¥1,650",
   "마구로 지라시 ¥2,850"
  ],
  "price": "1인 ¥4,000~6,000 (배불리)",
  "hours": "평일 11:00~15:00, 17:00~21:00 (L.O. 20:30)",
  "reserve": "예약 없이 가게 앞 발권기 번호표",
  "queue": "늘 줄. 평일 19시 13팀 30분, 50분 후기도. 시부야 도착하자마자 번호표부터",
  "at": [
   35.658354,
   139.698996
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13004624/",
  "score": 3.4,
  "yt": "https://www.youtube.com/watch?v=09E7gh1SUi8",
  "q": "梅丘寿司の美登利総本店 渋谷店 マークシティ",
  "note": "마크시티 이스트몰 4층. 금요일 21시 마감",
  "sushi": true
 },
 {
  "id": "maimon-parco",
  "area": "shibuya",
  "name": "가나자와 마이몬 스시 시부야 파르코점",
  "ja": "金沢まいもん寿司 渋谷パルコ店",
  "cat": "회전초밥",
  "meal": "저녁",
  "menu": [
   "10관 세트 ¥4,070",
   "노도구로 1관 ¥660",
   "간부리 (겨울 방어) ¥880",
   "마구로즈쿠시 ¥1,815"
  ],
  "price": "1인 ¥5,000~7,000 (배불리)",
  "hours": "매일 11:00~22:00 (L.O. 21:00)",
  "reserve": "예약 불가, 입구 옆 발권기",
  "queue": "19시 13팀에 1시간 반 걸린 후기. 2명은 카운터석. 닌텐도 가기 전에 발권 추천",
  "at": [
   35.66215,
   139.699139
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13240931/",
  "score": 3.36,
  "yt": "https://www.youtube.com/watch?v=uPw2AYeuR9M",
  "q": "金沢まいもん寿司 渋谷パルコ店",
  "note": "닌텐도 TOKYO와 같은 파르코 7층",
  "sushi": true
 },
 {
  "id": "uogashiya-shibuya",
  "area": "shibuya",
  "name": "스시와 라멘 우오가시야 시부야",
  "ja": "鮨とラーメン うおがしや 渋谷",
  "cat": "스시 + 라멘",
  "meal": "저녁·야식",
  "menu": [
   "특상 니기리 7관 + 라멘 ¥2,300",
   "마구로동 (참치 200g) ¥1,900",
   "특상 니기리 5관 ¥1,300"
  ],
  "price": "1인 ¥2,000~3,500 (배불리)",
  "hours": "매일 07:00~23:30",
  "reserve": "예약 불가",
  "queue": "카운터 12석이라 잠깐 줄",
  "at": [
   35.656738,
   139.70446
  ],
  "tabelog": "https://tabelog.com/tokyo/A1303/A130301/13311194/",
  "score": 3.49,
  "q": "鮨とラーメン うおがしや 渋谷",
  "note": "늦게까지 열어서 밤에 가기 좋다",
  "sushi": true
 },
 {
  "id": "megumi-harakado",
  "area": "harajuku",
  "name": "마구로돈야 메구미 하라카도점",
  "ja": "まぐろ問屋 恵み ハラカド店",
  "cat": "초밥 (터치패널 주문)",
  "meal": "저녁",
  "menu": [
   "참치 4종 ¥418",
   "혼마구로 주토로 ¥924",
   "오토로 1관 ¥825",
   "연어 이쿠라 군함 ¥748"
  ],
  "price": "1인 ¥4,000~6,000 (배불리)",
  "hours": "매일 11:00~23:00 (L.O. 21:30)",
  "reserve": "예약 없이 가게 앞 터치패널 접수",
  "queue": "저녁에 바로 들어갔다는 후기 여럿",
  "at": [
   35.668406,
   139.70489
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13296103/",
  "score": 3.28,
  "q": "まぐろ問屋 恵み ハラカド店",
  "note": "하라카도 5층. 하라주쿠에 3.4 넘는 스시집이 없어 차선",
  "sushi": true
 },
 {
  "id": "kura-harajuku",
  "area": "harajuku",
  "name": "쿠라스시 하라주쿠점",
  "ja": "くら寿司 原宿店",
  "cat": "회전초밥 (체인)",
  "meal": "저녁",
  "menu": [
   "숙성 참치 ¥175",
   "연어 ¥180",
   "자완무시 ¥290"
  ],
  "price": "1인 ¥2,000~3,500 (12~15접시)",
  "hours": "매일 11:00~23:00",
  "reserve": "예약 없이 입장",
  "at": [
   35.669113,
   139.706228
  ],
  "tabelog": "https://tabelog.com/tokyo/A1306/A130601/13266383/",
  "score": 3.18,
  "q": "くら寿司 原宿店",
  "note": "대형 체인, 가장 싸다",
  "sushi": true
 },
 {
  "id": "numazuko-shinjuku",
  "area": "shinjuku",
  "name": "누마즈코 신주쿠 본점",
  "ja": "沼津港 新宿本店",
  "cat": "회전초밥 (직원에게 주문)",
  "meal": "저녁",
  "menu": [
   "접시 ¥180~1,500",
   "주토로 ¥520",
   "사시미 5종 ¥1,500"
  ],
  "price": "1인 ¥3,000~5,000 (배불리)",
  "hours": "11:30~22:30 (L.O. 22:00)",
  "reserve": "예약 불가",
  "queue": "저녁 20시 전후 대기 없었다는 후기",
  "at": [
   35.690395,
   139.703157
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13004192/",
  "score": 3.46,
  "yt": "https://www.youtube.com/watch?v=aqyk6MFhdEA",
  "q": "沼津港 新宿本店",
  "note": "동쪽 출구 2분, 52석",
  "sushi": true
 },
 {
  "id": "tachizushi-shinjuku",
  "area": "shinjuku",
  "name": "다치즈시 요코초 신주쿠 니시구치",
  "ja": "立ち寿司横丁 新宿西口",
  "cat": "스시 (서서 먹는·좌석 있음)",
  "meal": "저녁",
  "menu": [
   "겨울 특선 모둠 ¥2,580",
   "겨울 7관 모둠 ¥1,580",
   "네기토로 군함 2관 ¥240"
  ],
  "price": "1인 ¥2,500~4,000 (배불리)",
  "hours": "11:30~22:30 (L.O. 22:00)",
  "reserve": "예약 불가",
  "queue": "평일 19시 약 5분. 종이에 써서 주문",
  "at": [
   35.688766,
   139.698086
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13222849/",
  "score": 3.43,
  "yt": "https://www.youtube.com/shorts/m-UwEVImf8c",
  "q": "立ち寿司横丁 新宿西口",
  "note": "서서 먹으면 세트 ¥100 할인, 하이볼 반값",
  "sushi": true
 },
 {
  "id": "namaenashi-shinjuku",
  "area": "shinjuku",
  "name": "이름 없는 스시집",
  "ja": "名前のない寿司屋",
  "cat": "스시 (서서 먹는)",
  "meal": "저녁",
  "menu": [
   "오늘의 특가 1관 ¥10 (음료 주문 시)",
   "사시미 모둠 ¥600"
  ],
  "price": "1인 ¥2,000~4,000",
  "hours": "평일 17:00~23:00",
  "reserve": "예약 불가",
  "queue": "3팀에 약 20분. 밥이 떨어지면 일찍 닫는다",
  "at": [
   35.694941,
   139.702415
  ],
  "tabelog": "https://tabelog.com/tokyo/A1304/A130401/13211983/",
  "score": 3.44,
  "yt": "https://www.youtube.com/watch?v=UF-VM5VjqoI",
  "q": "名前のない寿司屋 歌舞伎町",
  "note": "가부키초 골목. 1인 1음료 필수, 오토시 있음",
  "sushi": true
 },
 {
  "id": "midori-ginza",
  "area": "ginza",
  "name": "우메가오카 스시노 미도리 긴자점",
  "ja": "梅丘寿司の美登利総本店 銀座店",
  "cat": "스시 (테이블·카운터)",
  "meal": "저녁",
  "menu": [
   "오마카세 니기리 ¥4,150",
   "세트 '마츠리' ¥3,850",
   "고등어 ¥275 · 전복 ¥550"
  ],
  "price": "1인 ¥5,000~7,000 (음료 포함)",
  "hours": "토 11:00~21:00 (L.O. 20:30)",
  "reserve": "예약 없이 가게 앞 발권기 번호표 (좌석 예약은 자리값 1인 ¥800)",
  "queue": "저녁엔 늘 대기. 번호표 뽑고 근처에서 기다린다. 토요일은 일찍 발권",
  "at": [
   35.670383,
   139.759591
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13004995/",
  "score": 3.5,
  "q": "梅丘寿司の美登利総本店 銀座店",
  "note": "네타가 크고 가성비 좋다. 긴자역 A2 출구 4분",
  "sushi": true
 },
 {
  "id": "toyama-ginza",
  "area": "ginza",
  "name": "가이텐 토야마즈시 긴자",
  "ja": "廻転とやま鮨 銀座",
  "cat": "회전초밥",
  "meal": "저녁",
  "menu": [
   "게살·게내장 군함 ¥489",
   "대게 이쿠라 군함 ¥759",
   "홍게 토야마 모리 ¥799",
   "노도구로 1관 약 ¥798"
  ],
  "price": "1인 ¥5,000~7,000 (배불리)",
  "hours": "토 11:00~21:00 (L.O. 20:30)",
  "reserve": "예약 없이 발권기 번호표, LINE 알림",
  "queue": "주말엔 줄. 번호표 뽑고 근처에서 대기",
  "at": [
   35.669865,
   139.759612
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130103/13242663/",
  "score": 3.49,
  "q": "廻転とやま鮨 銀座 コリドー",
  "note": "도야마 흰새우·게 특화. 코리도 거리 B1",
  "sushi": true
 },
 {
  "id": "onodera-toryumon",
  "area": "ginza",
  "name": "스시 긴자 오노데라 토류몬",
  "ja": "鮨 銀座おのでら 登龍門",
  "cat": "스시 (서서 먹는, 고급 네타)",
  "meal": "저녁",
  "menu": [
   "아마에비 다시마 숙성 ¥680",
   "아카미 ¥550",
   "9관 + 생맥주 ¥5,900 사례"
  ],
  "price": "1인 ¥7,000~9,000 (예산 상한에 가까움)",
  "hours": "토 16:00~22:00 (마지막 입장 21:00)",
  "reserve": "예약 불가. 당일 번호표 (토요일 15:00부터)",
  "queue": "15:30 발권에 17시 전 입장 후기. 투어 뒤 늦게 오면 번호표가 끝났을 수 있다",
  "at": [
   35.668941,
   139.767251
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13270948/",
  "score": 3.53,
  "yt": "https://www.youtube.com/watch?v=8hWcMf5OsW0",
  "q": "鮨 銀座おのでら 登龍門",
  "note": "미슐랭 오노데라 계열. 히가시긴자역 1분. QR 셀프 주문",
  "sushi": true
 },
 {
  "id": "sushizanmai-honten",
  "area": "ginza",
  "name": "스시잔마이 본점",
  "ja": "すしざんまい 本店",
  "cat": "스시 (카운터·테이블)",
  "meal": "저녁·야식",
  "menu": [
   "주토로 ¥547 · 오토로 ¥657",
   "마구로잔마이 세트 ¥4,158",
   "연어 ¥162"
  ],
  "price": "1인 ¥4,000~6,000 (배불리)",
  "hours": "24시간",
  "reserve": "예약 불가",
  "queue": "저녁 10분 안팎. 144석이라 회전이 빠르다",
  "at": [
   35.665912,
   139.770659
  ],
  "tabelog": "https://tabelog.com/tokyo/A1313/A131301/13002302/",
  "score": 3.42,
  "q": "すしざんまい 本店 築地",
  "note": "쓰키지 장외시장. 긴자역에서 걸어서 13분 안팎. 24시간이라 늦어도 된다",
  "sushi": true
 },
 {
  "id": "hinazushi-ginza",
  "area": "ginza",
  "name": "히나즈시 니시긴자점 (무한리필)",
  "ja": "雛鮨 西銀座店",
  "cat": "스시 무한리필",
  "meal": "저녁",
  "menu": [
   "무한리필 2시간 남성 ¥5,489",
   "주문서에 적어 한 번에 20개까지"
  ],
  "price": "1인 ¥6,000~7,000 (음료 1잔 포함)",
  "hours": "토 11:00~22:30",
  "reserve": "예약 받지만 그냥 가도 된다",
  "queue": "예약 없이 가면 45분 대기 안내 받은 후기",
  "at": [
   35.67311,
   139.76349
  ],
  "tabelog": "https://tabelog.com/tokyo/A1301/A130101/13002486/",
  "score": 3.36,
  "q": "雛鮨 西銀座店",
  "note": "많이 먹으면 가장 싸다. 긴자역 옆 니시긴자 2층",
  "sushi": true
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
  { id: 's3', date: '2026-12-18', time: '15:05', cat: 'stay', title: '숙소 2박 (예약가 약 65만 원)', amount: 650000, cur: 'KRW', payer: 'busan' },
  { id: 's4', date: '2026-12-18', time: '15:06', cat: 'stay', title: '숙박세', amount: 800, cur: 'JPY', payer: 'busan' },
  { id: 's5', date: '2026-12-19', time: '11:30', cat: 'move', title: '세이부선 이케부쿠로 → 도시마엔', amount: 414, cur: 'JPY', payer: 'each' },
  { id: 's6', date: '2026-12-19', time: '12:30', cat: 'ticket', title: '해리포터 스튜디오 2장 (¥14,600, 카드 청구액)', amount: 122996, cur: 'KRW', payer: 'busan', paid: true },
  { id: 's7', date: '2026-12-19', time: '16:30', cat: 'move', title: '세이부선 도시마엔 → 이케부쿠로', amount: 414, cur: 'JPY', payer: 'each' },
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
