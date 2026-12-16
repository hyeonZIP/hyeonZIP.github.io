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
  akiba:   { name: '아키하바라역', at: [35.698400, 139.773100] },
};

// 맛집. 좌표와 영업시간은 구글 지도 기준 (2026-12-16 확인). q는 구글 지도 검색어
window.FOODS = [
  { id: 'pbk', name: 'PERFECT BEER STAND 이케부쿠로', cat: '술집', at: [35.731307, 139.707703],
    hours: '매일 11:00~22:00', note: '맥주와 피자 전문, 서서 마시는 가게. IT tower TOKYO 1층', q: 'PERFECT BEER STAND Ikebukuro(PBK)' },
];

window.LINES = {
  skyliner: { name: '게이세이 스카이라이너', color: '#1c3f94', icon: '🚄' },
  yamanote: { name: 'JR 야마노테선', color: '#7cb518', icon: '🚃' },
  seibu:    { name: '세이부선', color: '#ef7a00', icon: '🚃' },
  shuttle:  { name: '터미널 무료 셔틀버스', color: '#8a4fbf', icon: '🚌' },
  walk:     { name: '도보', color: '#6b7680', icon: '🚶' },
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
      { stop: 'ike', time: '15:40', est: true, title: '야마노테선 탑승', note: '7번 승강장, 우에노·도쿄 방면(외회전). 갈아타지 않고 10정거장.' },
      { move: 'yamanote', to: 'akiba', mins: '20분', fare: '1인 ¥253' },
      { stop: 'akiba', time: '16:00', est: true, title: '아키하바라 도착' },
      { free: true, time: '저녁', title: '아키하바라 구경, 저녁' },
      { move: 'yamanote', to: 'ike', mins: '20분', fare: '1인 ¥253', note: '우에노·이케부쿠로 방면(내회전)을 탄다.' },
      { stop: 'ike', time: '밤', title: '이케부쿠로역 도착', note: '메트로폴리탄 개찰구는 23:00까지만 열린다.' },
      { move: 'walk', to: 'hotel', mins: '개찰구에서 1분' },
    ],
    // 체크인 뒤 갈 만한 곳. 12-18(금) 16:00 이케부쿠로 출발로 Yahoo!路線情報에서 조회 (2026-12-16), IC카드 1인 운임
    options: {
      title: '숙소에서 각 지역까지 (이케부쿠로역 출발)',
      note: '12-18(금) 16:00 출발 기준, IC카드 1인 운임. 숙소에서 역까지 걷는 시간(약 3~5분)은 빠져 있다.',
      url: 'https://transit.yahoo.co.jp/',
      list: [
        { name: '신주쿠', dir: 'left', station: '신주쿠역', at: [35.690900, 139.700300], mins: 5, fare: 199, route: 'JR 사이쿄선 쾌속, 직통' },
        { name: '시부야', dir: 'left', station: '시부야역', at: [35.658000, 139.701600], mins: 10, fare: 209, route: 'JR 사이쿄선 쾌속, 직통', alt: '후쿠토신선 급행 12분 ¥209' },
        { name: '하라주쿠', dir: 'left', station: '하라주쿠역', at: [35.670500, 139.702400], mins: 13, fare: 209, route: 'JR 야마노테선 신주쿠·시부야 방면, 직통' },
        { name: '긴자', station: '긴자역', at: [35.671700, 139.765000], mins: 19, fare: 209, route: '도쿄메트로 마루노우치선, 직통 (이케부쿠로 시발)' },
        { name: '아키하바라', station: '아키하바라역', at: [35.698400, 139.773100], mins: 20, fare: 253, route: 'JR 야마노테선 우에노·도쿄 방면, 직통' },
        { name: '아오야마·오모테산도', dir: 'left', station: '오모테산도역', at: [35.665200, 139.712400], mins: 21, fare: 387, route: 'JR 사이쿄선 → 시부야에서 긴자선 환승', alt: '후쿠토신선으로 메이지진구마에(하라주쿠)까지 ¥209, 거기서 오모테산도 거리를 따라 걷기' },
        { name: '지유가오카', station: '지유가오카역', at: [35.607600, 139.668800], mins: 22, fare: 389, route: '후쿠토신선 급행(모토마치·추카가이행), 직통' },
        { name: '롯폰기', station: '롯폰기역', at: [35.664100, 139.731600], mins: 25, fare: 387, route: 'JR 사이쿄선 → 에비스에서 히비야선 환승', alt: '후쿠토신선 → 나카메구로에서 히비야선 28분 ¥252' },
        { name: '오다이바', station: '도쿄텔레포트역', at: [35.627400, 139.778800], mins: 29, fare: 588, route: 'JR 사이쿄선 쾌속(신키바행), 린카이선으로 직통' },
      ],
    },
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
      { move: 'seibu', to: 'ikeS', mins: '17분', fare: '1인 ¥207' },
      { stop: 'ikeS', time: '17:00', est: true, title: '이케부쿠로역 도착' },
      { free: true, time: '저녁', title: '자유 시간' },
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
  { id: 'suica', title: 'Suica 준비', note: 'Welcome Suica는 남은 돈이 환불되지 않으니 조금씩 충전한다.', url: 'https://www.jreast.co.jp/ko/multi/welcomesuica/welcomesuica.html' },
  { id: 'wifi', title: '포켓 와이파이 예약', done: true, note: '12-18 ~ 12-20. 예약 완료. 김해공항 국제선 1층 3번 출구 옆에서 받고 반납한다(06:00~22:00). 제2터미널에서 만나기 전까지 친구는 쓸 수 없다.', url: 'https://www.wifidosirak.com/' },
  { id: 'pass', title: '여권과 항공권 확인', note: '유효기간, 영문 이름 철자.' },
  { id: 'cash', title: '엔화 현금 조금', note: '교통카드 충전과 현금만 받는 가게에 대비한다.' },
];
