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

// 맛집. 좌표와 영업시간은 구글 지도 기준 (2026-12-16 확인). q는 구글 지도 검색어
window.FOODS = [
  { id: 'pbk', name: 'PERFECT BEER STAND 이케부쿠로', cat: '술집', at: [35.731307, 139.707703],
    hours: '매일 11:00~22:00', note: '맥주와 피자 전문, 서서 마시는 가게. IT tower TOKYO 1층', q: 'PERFECT BEER STAND Ikebukuro(PBK)' },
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
