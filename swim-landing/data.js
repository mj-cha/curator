/* 고수템 수영 입문 랜딩 (SWIM ON-RAMP) 정식 데이터 모듈 · 마스터 v3.7 & 발표 v4.2 정합 */
const SWIM_SITUATIONS = {
  indoor: {
    label: '구민체육센터 실내 초급반',
    badge: '공공 25m 실내풀 · 실리콘 수모 규정',
    desc: '구민체육센터 실내 25m 초급반 기준, 첫 달에 반입이 제한되거나 시야를 가리는 장비 세 가지부터 걷어냈습니다. 이 첫 화면에는 외부 판매 링크가 단 하나도 없습니다.',
    tip: '첫날 준비물 핵심: 천 수모 반입 금지 센터가 많으니 단색 실리콘 수모와 밝은 투명 패킹 수경만 먼저 챙기세요.'
  },
  dawn: {
    label: '평일 새벽 출근반',
    badge: '채광 없는 새벽 레인 · 30초 빠른 샤워',
    desc: '자연 채광이 없는 새벽 6시 반 기준, 어두운 미러 렌즈 대신 바닥 T자 라인이 선명한 클리어 패킹 수경과 30ml 소분 샤워 동선을 우선 반영했습니다.',
    tip: '출근 전 핵심: 젖은 수건 부피를 줄이는 습식 스포츠 타월과 집 공병 소분 조합이 출근 가방 무게를 절반으로 줄여 줍니다.'
  },
  free: {
    label: '주말 자유수영 · 야외풀',
    badge: '자율 레인 · 채광 조건 분리',
    desc: '주말 자유수영 및 채광이 강한 풀 기준, 실내외 겸용 세미 스모크 수경 옵션과 자율 발차기 판 대여 여부를 구분해 첫 달 정석만 남겼습니다.',
    tip: '자유수영 핵심: 센터 비치용 킥판 대여 가능 여부를 먼저 확인하면 개인 훈련 도구를 미리 살 필요가 없습니다.'
  }
};

const AVOID_ITEMS = [
  {
    id: 'av-fins',
    rank: '첫 달 보류 1위 · 고수 5인 전원 일치',
    name: '초급반 오리발 (숏핀·롱핀) & 스트로크 패들',
    saved: 55000,
    img: '../v3/assets/fins.webp',
    summary: '초급 1~2개월 차는 자유형·배영 맨발 물잡기 기초만 배워 레인 반입 자체가 제한됩니다.',
    detail: '강습장마다 3개월 차에 허용하는 규격(부드러운 고무 롱핀 vs 훈련용 하이드로 숏핀)이 다릅니다. 미리 사면 사물함 짐만 되거나 반값 중고로 내놓게 되니 강사님 공지 뒤에 발볼을 재고 구매하세요.'
  },
  {
    id: 'av-mirror',
    rank: '첫 달 보류 2위 · 고수 5인 중 4인 경고',
    name: '블랙 미러 렌즈 & 노패킹 선수용 수경',
    saved: 28000,
    img: '../v3/assets/goggles.webp',
    summary: '실내 수영장에서는 물속 시야가 어둡고, 실리콘 패킹이 없으면 눈 주위 압박통으로 적응이 어렵습니다.',
    detail: '초급반은 물속에서 강사님의 손동작 각도와 바닥 중앙선을 또렷하게 봐야 합니다. 대회용 노패킹·블랙 미러 수경은 6개월 이후 중급 연수반에 올라갈 때 추가해도 충분합니다.'
  },
  {
    id: 'av-wash',
    rank: '0원 집 물건 대안 · 과소비 즉시 차단',
    name: '전용 스윔 워시 대용량 본통 & 하드 케이스 세트',
    saved: 25000,
    img: '../v3/assets/bottle.webp',
    summary: '집 서랍 지퍼백과 30ml 여행용 공병 소분으로 대체하면 첫 달 부가 지출은 0원입니다.',
    detail: '500ml 본통은 무겁고 샤워 바구니에서 펌프가 눌려 새기 일쑤입니다. 첫 달은 집에 있는 약산성 바디워시를 작은 공병에 덜어 가고, 한 달 완주 후 그물 파우치만 들이세요.'
  }
];

const CROSS_ISSUES = {
  goggles: {
    title: '수경 렌즈 · 패킹 기준',
    proLabel: '실내 투명·블루 패킹형 추천 4인',
    conLabel: '미러 조건부 의견 1인',
    ratio: 80,
    comments: [
      { badge: '국가자격 5종 · 김민정 강사', text: '초급 레인에서는 강사 시범 동작과 거리 감각을 익혀야 해서 밝은 투명 실리콘 패킹형이 가장 안전합니다.' },
      { badge: '새벽반 4년 숙련자 · 해시인증', text: '끈을 걸지 않고 눈에 살짝 눌렀을 때 2초 동안 흡착되면 내 안구 곡률에 맞는 수경입니다.' },
      { badge: '자유수영 2년 숙련자 · 소수의견', text: '통창 채광이 강한 지상 수영장 낮 시간대라면 은은한 블루 클리어 렌즈도 눈부심이 덜합니다.' }
    ]
  },
  cap: {
    title: '수모 소재 · 센터 반입 규정',
    proLabel: '단색 실리콘 수모 추천 4인',
    conLabel: '스판·메쉬 조건부 1인',
    ratio: 80,
    comments: [
      { badge: '국가자격 5종 · 김민정 강사', text: '구민체육센터와 공공 풀 대부분은 수질·머리카락 관리 때문에 천·스판 수모 입장을 제한합니다. 실리콘이 표준입니다.' },
      { badge: '실내강습 1년 숙련자 · 해시인증', text: '멋모르고 천 수모 샀다가 첫날 데스크에서 제지당해 현장 매점에서 정가로 실리콘 수모를 또 샀습니다.' },
      { badge: '장발 3년 숙련자 · 팁', text: '머리가 길어 조임이 답답하면 무봉제 돔형 실리콘 수모를 고르면 이마 압박이 훨씬 덜합니다.' }
    ]
  },
  suit: {
    title: '연습 수영복 원단 · 내구성',
    proLabel: '폴리에스터 100% 탄탄이 추천 5인',
    conLabel: '패션 스판 비추천 일치',
    ratio: 100,
    comments: [
      { badge: '국가자격 5종 · 김민정 강사', text: '치마형 비치웨어나 헐렁한 래시가드는 물을 머금어 발차기와 유선형 자세 교정에 방해가 됩니다.' },
      { badge: '주3회 강습 3년 숙련자 · 해시인증', text: '일반 폴리우레탄 혼방 수영복은 소독약(염소)에 두세 달이면 엉덩이 원단이 얇아집니다. 혼용률 폴리 100%만 보세요.' },
      { badge: '입문 6개월 완주자 · 실착팁', text: '탄탄이는 신축성이 적으니 평소 옷 사이즈 대신 어깨부터 가랑이까지 재는 토르소 둘레표를 꼭 대조하세요.' }
    ]
  }
};

const CORE_GEARS = [
  {
    id: 'goggles',
    step: '필수 01',
    name: '실내 클리어 실리콘 패킹 수경',
    spec: '코걸이 3단 교체 · 김서림 방지 기본 코팅 · 안구 압박 완화 패킹',
    img: '../v3/assets/goggles.webp',
    marketBase: 28000,
    newPrice: 19500,
    usedPrice: 9000,
    mentorNote: '새 수경 안쪽은 절대 손톱이나 수건으로 문지르지 마세요. 물로만 헹궈 쓰면 기본 코팅이 오래 유지됩니다.',
    offers: [
      { store: '미개봉 당근·번개장터 평균 시세', type: '미개봉 중고', badgeCls: 'used', note: '택 달린 미사용 보관품 실거래 기준', price: 9000, url: 'https://www.bunjang.co.kr/search/products?q=%ED%8C%A8%ED%82%B9%20%EC%88%98%EA%B2%BD%20%EB%AF%B8%EA%B0%9C%EB%B4%89' },
      { store: '네이버쇼핑 최저가 (비제휴)', type: '비제휴 최저', badgeCls: 'neutral', note: '배송비 포함 최종가 기준', price: 19500, url: 'https://search.shopping.naver.com/search/all?query=%ED%94%BC%EB%8B%89%EC%8A%A4%20%ED%81%B4%EB%A6%AC%EC%96%B4%20%ED%8C%A8%ED%82%B9%20%EC%88%98%EA%B2%BD' },
      { store: '쿠팡 로켓배송', type: '[제휴]', badgeCls: 'aff', note: '내일 새벽 도착 · 미개봉 무료반품', price: 20000, url: 'https://www.coupang.com/np/search?q=%ED%81%B4%EB%A6%AC%EC%96%B4+%ED%8C%A8%ED%82%B9+%EC%88%98%EA%B2%BD' }
    ]
  },
  {
    id: 'suit',
    step: '필수 02',
    name: '폴리에스터 100% 내염소 탄탄이 연습복',
    spec: '폴리에스터 100% · 앞면 안감 적용 · 미들컷/4부 기본 강습형',
    img: '../v3/assets/suit.webp',
    marketBase: 69000,
    newPrice: 39000,
    usedPrice: 39000,
    noUsedReason: '위생 품목 (신품 최저가 권장)',
    mentorNote: '화려한 한정판 프린트 대신 단색 네이비·블랙 기본 라인을 고르면 같은 원단으로 3만 원 이상 아낄 수 있습니다.',
    offers: [
      { store: '네이버쇼핑 내염소 기본 라인 (비제휴)', type: '비제휴 최저', badgeCls: 'neutral', note: '후그·토네이도 탄탄이 배송비 포함 최종가', price: 39000, url: 'https://search.shopping.naver.com/search/all?query=%ED%83%84%ED%83%84%EC%9D%B4+%EC%8B%A4%EB%82%B4%EC%88%98%EC%98%81%EB%B3%B5' },
      { store: '쿠팡 로켓와우 (사이즈 교환 용이)', type: '[제휴]', badgeCls: 'aff', note: '토르소 경계 체형일 때 무료교환 활용', price: 42000, url: 'https://www.coupang.com/np/search?q=%ED%83%84%ED%83%84%EC%9D%B4+%EC%88%98%EC%98%81%EB%B3%B5' }
    ]
  },
  {
    id: 'cap',
    step: '필수 03',
    name: '단색 실리콘 수모 (공공 풀 표준)',
    spec: '100% 실리콘 · 안쪽 미끄럼 방지 엠보 · 공공 수영장 반입 통과',
    img: '../v3/assets/cap.webp',
    marketBase: 16000,
    newPrice: 9500,
    usedPrice: 5000,
    mentorNote: '수모는 소모품이라 사은품으로 받은 미개봉 새 상품이 중고 장터에 5천 원대에 가장 많이 올라옵니다.',
    offers: [
      { store: '미착용 택 보유 중고·나눔 시세', type: '미개봉 중고', badgeCls: 'used', note: '미개봉 포장 상태 매물 기준', price: 5000, url: 'https://www.bunjang.co.kr/search/products?q=%EC%8B%A4%EB%A6%AC%EC%BD%98%20%EC%88%98%EB%AA%A8%20%EC%83%88%EC%83%81%ED%92%88' },
      { store: '네이버쇼핑 단색 기본형 (비제휴)', type: '비제휴 최저', badgeCls: 'neutral', note: '배송비 포함 최종가 기준', price: 9500, url: 'https://search.shopping.naver.com/search/all?query=%EB%8B%A8%EC%83%89+%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8' },
      { store: '쿠팡 로켓배송', type: '[제휴]', badgeCls: 'aff', note: '기본 단색 실리콘 캡 로켓배송', price: 10500, url: 'https://www.coupang.com/np/search?q=%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8' }
    ]
  },
  {
    id: 'pouch',
    step: '필수 04',
    name: '샤워장 물빠짐 그물망 & 30ml 소분 공병',
    spec: '샤워 바구니 대용 · 집 지퍼백 대체 시 0원 / 메쉬망 신품 2,500원',
    img: '../v3/assets/seed/ohye-beginner/112.webp',
    marketBase: 45000,
    newPrice: 2500,
    usedPrice: 0,
    mentorNote: '첫 주는 집 지퍼백과 샘플 공병(0원)으로 충분하며, 물빠짐 망이 필요할 때만 2천 원대 기본 메쉬백을 추가하세요.',
    offers: [
      { store: '집 지퍼백 + 보유 워시 30ml 소분', type: '0원 집 대안', badgeCls: 'used', note: '추가 구매 없이 오늘 바로 준비 완료', price: 0, url: '' },
      { store: '생활용품점 기본 메쉬 스윔백 (비제휴)', type: '비제휴 최저', badgeCls: 'neutral', note: '근처 매장 또는 묶음 배송 기준', price: 2500, url: 'https://search.shopping.naver.com/search/all?query=%EC%88%98%EC%98%81%EC%9E%A5+%EB%A9%94%EC%89%AC+%EB%AA%A9%EC%9A%95%EA%B0%80%EB%B0%A9' }
    ]
  }
];
