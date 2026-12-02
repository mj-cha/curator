/* 고수템 3.0 에디토리얼 데이터 Part 1 (카테고리 아이콘 · 히어로 슬라이드 · 핵심 검증 가방 4선) */
const ICONS = {
  '전체':'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  '수영':'<path d="M2 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><path d="M2 20c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><circle cx="15" cy="7" r="2"/><path d="m7 13 4-3 3 2"/>',
  '필라테스':'<circle cx="12" cy="5" r="2"/><path d="M6 19c2-4 4-6 6-6s4 2 6 6"/><path d="M4 11h16"/>',
  '러닝':'<circle cx="15" cy="5" r="2"/><path d="m9 11 3-2 3 2 3-1"/><path d="m11 14-3 5"/><path d="m13 13 3 3-1 4"/>',
  '살림·식단':'<path d="M12 21V11"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7Z"/><path d="M12 14c0-3.5-2.8-6-6.5-6 0 3.5 2.8 6 6.5 6Z"/>',
  '홈카페':'<path d="M4 11h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z"/><path d="M16 12h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 7c0-1.5 1-2 1-3M12 7c0-1.5 1-2 1-3"/>',
  '여행·캠핑':'<path d="M3 20 12 4l9 16H3Z"/><path d="M12 12v8"/>'
};

const HERO_SLIDES = [
  { k:'ISSUE 01 · SWIMMING ON-RAMP', t:'현직 수영강사(자격 5종)가 첫 달 빼라고 말린 3가지 · 85,000원 절약', img:'./assets/swim-clean-flatlay.webp' },
  { k:'ISSUE 02 · REAL FLAT-LAY', t:'물먹는오예 · 왕초보 첫 수영 강습 실물 가방과 0원 집 대안', img:'./assets/swim.jpg' },
  { k:'ISSUE 03 · GOLDEN FORMULA', t:'의사·약사·트레이너 기준 교차 검증 · 1잔 862원 혈당·단백질 배합', img:'./assets/garden.jpg' }
];

const STORIES = [
  {
    id:'swim-coach', cat:'수영', tag:'자격 5종 확인 · -8.5만 절약', help:218,
    title:'첫 수영 강습, 3가지만 빼도 85,000원 아낍니다',
    who:'김민정 · 덕수초 수영강사 (생체2급·라이프가드 등 5종)',
    badges:['국가공인 자격 확인', '뒷광고 0건', '고수 5인 교차판정'],
    intro:'장바구니만 채운 채 결제를 미루지 마세요. 오리발·미러수경·전용워시 세트를 빼고 실내풀 정석 3종만 남겼습니다.',
    photo:'./assets/swim-clean-flatlay.webp',
    lookbook:['./assets/goggles.webp','./assets/suit.webp','./assets/cap.webp','./assets/fins.webp'],
    why:'매달 신규반 첫날마다 초급 레인에서 못 쓰는 오리발과 눈 아픈 노패킹 수경을 사 와 반값에 중고로 내놓는 분들을 너무 많이 봤습니다.',
    stuck:'AI 요약은 홍보글만 모아서 보여 주고, 쇼핑몰 묶음 풀세트(14~18만 원)는 첫 달에 안 쓰는 장비까지 한꺼번에 끼워 팝니다.',
    fit:'구민체육센터·사설 수영장 초급반 등록 직후 탭 15개를 열어 두고 고민 중인 입문자께 맞습니다.',
    baseTotal:148000,
    actions:[
      {id:'sc1', t:'5분 · 등록한 수영장 수모 규정(천 수모 금지 여부) 확인', d:'공공 수영장 대부분은 실리콘 수모만 허용합니다.'},
      {id:'sc2', t:'5분 · 집 서랍 지퍼백·30ml 소분 공병 2개 먼저 챙기기', d:'전용 방수 파우치와 대용량 워시 지출 2.5만 원을 0원으로 줄입니다.'}
    ],
    gears:[
      {
        id:'sc-g1', name:'실내 클리어 실리콘 패킹 수경', img:'./assets/goggles.webp', avoid:false, base:28000,
        tip:'고수 5명 중 4명 실내 초급 추천. 어두운 실내풀에선 미러 렌즈 대신 시야가 밝은 투명 패킹 수경이 기준입니다.',
        offers:[
          {store:'미개봉 당근·고수템 중고 시세', tag:'미개봉 중고', cls:'used', sub:'택 달린 미사용 보관품 평균', price:9000, url:'https://www.bunjang.co.kr/search/products?q=%ED%8C%A8%ED%82%B9%20%EC%88%98%EA%B2%BD%20%EB%AF%B8%EA%B0%9C%EB%B4%89'},
          {store:'네이버쇼핑 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가 기준', price:19500, url:'https://search.shopping.naver.com/search/all?query=%ED%94%BC%EB%8B%89%EC%8A%A4%20%ED%81%B4%EB%A6%AC%EC%96%B4%20%ED%8C%A8%ED%82%B9%20%EC%88%98%EA%B2%BD'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'내일 새벽 도착 · 무료반품', price:20000, url:'https://www.coupang.com/np/search?q=%ED%81%B4%EB%A6%AC%EC%96%B4+%ED%8C%A8%ED%82%B9+%EC%88%98%EA%B2%BD'}
        ]
      },
      {
        id:'sc-g2', name:'폴리에스터 100% 탄탄이 연습 수영복', img:'./assets/suit.webp', avoid:false, base:69000,
        tip:'2만 원대 일반 스판은 락스물에 두 달이면 늘어납니다. 원단 혼용률 폴리에스터 100%(내염소)만 확인하세요.',
        offers:[
          {store:'가성비 내염소 연습복 (비제휴)', tag:'비제휴 최저', cls:'', sub:'후그·토네이도 기본 라인 배송비 포함', price:39000, url:'https://search.shopping.naver.com/search/all?query=%ED%83%84%ED%83%84%EC%9D%B4+%EC%8B%A4%EB%82%B4%EC%88%98%EC%98%81%EB%B3%B5'},
          {store:'쿠팡 로켓와우 (사이즈 교환 용이)', tag:'[제휴]', cls:'aff', sub:'토르소 사이즈 고민 시 무료교환 활용', price:42000, url:'https://www.coupang.com/np/search?q=%ED%83%84%ED%83%84%EC%9D%B4+%EC%88%98%EC%98%81%EB%B3%B5'}
        ]
      },
      {
        id:'sc-g3', name:'단색 실리콘 수모', img:'./assets/cap.webp', avoid:false, base:16000,
        tip:'천 수모는 물이 스며들고 벗겨집니다. 미개봉 중고나 기본 단색 실리콘 수모면 충분합니다.',
        offers:[
          {store:'미착용 택 보유 중고·나눔', tag:'미개봉 중고', cls:'used', sub:'사은품·미착용 매물 다수', price:5000, url:'https://www.bunjang.co.kr/search/products?q=%EC%8B%A4%EB%A6%AC%EC%BD%98%20%EC%88%98%EB%AA%A8%20%EC%83%88%EC%83%81%ED%92%88'},
          {store:'네이버쇼핑 단색 기본형 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 합산가', price:9500, url:'https://search.shopping.naver.com/search/all?query=%EB%8B%A8%EC%83%89+%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'기본 단색 실리콘 캡', price:10500, url:'https://www.coupang.com/np/search?q=%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8'}
        ]
      },
      {
        id:'sc-g4', name:'초급 첫 달 오리발 (숏핀·롱핀)', img:'./assets/fins.webp', avoid:true, base:55000,
        tip:'첫 두 달은 발차기 기초만 배워 사물함 짐만 됩니다. 8주 차 강사 반입 공지 후 발볼에 맞춰 구매하세요 (0원 보류).',
        offers:[
          {store:'첫 달 구매 보류 · 8주 후 강사 공지 확인', tag:'0원 보류', cls:'', sub:'오리발 데이 규격(숏핀/롱핀) 확인 후 구매', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'ohye-swim', cat:'수영', tag:'실물 유튜버 가방 · 왕초보', help:164,
    title:'물먹는오예의 왕초보 첫 수영 가방 실물 조합',
    who:'물먹는오예 · 수영 유튜버 공개 시드 요약',
    badges:['출처 표기 메타 시드', '실물 누끼 4종', '과소비 소거'],
    intro:'배럴 메쉬 파우치·뷰 수경·말랑이 케이스 중 무엇을 새로 사고 무엇을 집 물건으로 대체할지 한눈에 나눴습니다.',
    photo:'./assets/swim.jpg',
    lookbook:['./assets/seed/ohye-beginner/110.webp','./assets/seed/ohye-beginner/112.webp','./assets/seed/ohye-beginner/116.webp','./assets/seed/ohye-beginner/104.webp'],
    why:'예쁜 풀세트를 다 담으면 첫 달부터 20만 원이 훌쩍 넘지만, 메인 백은 집 에코백으로 대체하고 핵심 수경·수모만 챙기면 절반 이하로 줄어듭니다.',
    stuck:'유튜브 영상을 끝까지 봐도 각 물건의 비제휴 최저가와 미개봉 중고 시세를 일일이 따로 검색해야 했습니다.',
    fit:'실제 수영 유튜버가 쓰는 검증 모델명 그대로 가격비교만 빠르게 끝내고 싶은 분께 맞습니다.',
    baseTotal:219000,
    actions:[
      {id:'oh1', t:'3분 · 겉가방은 집 에코백/리유저블백으로 시작하기', d:'샤워실 안에는 4L 그물 파우치 하나만 들고 들어갑니다.'},
      {id:'oh2', t:'3분 · 새 수경 안쪽 렌즈 손가락으로 문지르지 않기', d:'출고 코팅이 살아 있어 첫 달엔 안티포그액을 따로 안 사도 됩니다.'}
    ],
    gears:[
      {
        id:'oh-g1', name:'뷰(VIEW) 블레이드제로 클리어/미러 수경', img:'./assets/seed/ohye-beginner/116.webp', avoid:false, base:45880,
        tip:'시야각이 넓어 초보부터 중급까지 오래 쓰는 모델. 단, 어두운 실내풀 첫 달이라면 투명·블루 렌즈 쪽이 훨씬 잘 보입니다.',
        offers:[
          {store:'번개장터 미개봉 신품 시세', tag:'미개봉 중고', cls:'used', sub:'선물·중복 구매 미개봉 매물', price:29000, url:'https://www.bunjang.co.kr/search/products?q=%EB%B7%B0%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%EC%A0%9C%EB%A1%9C'},
          {store:'다나와·네이버 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가', price:38900, url:'https://search.shopping.naver.com/search/all?query=%EB%B7%B0+%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%EC%A0%9C%EB%A1%9C'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'정품 로켓배송', price:41500, url:'https://www.coupang.com/vp/products/5385549648'}
        ]
      },
      {
        id:'oh-g2', name:'샤워장 반입용 메쉬 스윔 파우치 4L', img:'./assets/seed/ohye-beginner/112.webp', avoid:false, base:19000,
        tip:'물이 바로 빠지는 그물망 파우치. 다이소 2천 원 메쉬백이나 동호회 나눔 파우치로 대체해도 기능은 똑같습니다.',
        offers:[
          {store:'집 지퍼백 · 다이소 메쉬망 대체', tag:'대체품', cls:'', sub:'물빠짐 그물망 바구니 활용', price:2000, url:''},
          {store:'공식몰·네이버 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배럴 메쉬 스윔 백 4L', price:19000, url:'https://www.getbarrel.com/shop/goodsView/0000056369'}
        ]
      },
      {
        id:'oh-g3', name:'500ml 대용량 샴푸·바디워시 본통 휴대', img:'./assets/bottle.webp', avoid:true, base:28000,
        tip:'무겁고 펌프가 눌려 가방 안에서 샙니다. 집에 있는 워시를 30ml 공병에 덜어 가면 0원입니다.',
        offers:[
          {store:'집 보유 샴푸·워시 30ml 공병 소분', tag:'0원 집 대안', cls:'', sub:'추가 지출 0원 · 무게 80% 감소', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'water-swim', cat:'수영', tag:'실물 유튜버 가방 · 코어 4종', help:139,
    title:'워터양의 군더더기 없는 실내수영 코어 파우치',
    who:'워터양 · 수영 유튜버 공개 시드 요약',
    badges:['출처 표기 메타 시드', '실착 내구성 검증'],
    intro:'화려한 신상 대신 1년 넘게 락스물에서 버틴 코어 수영복·수경·습식타월만 추린 실전 가방입니다.',
    photo:'./assets/swim-dawn-clean.webp',
    lookbook:['./assets/towel.webp','./assets/goggles.webp','./assets/suit.webp','./assets/pouch.webp'],
    why:'수영장 다닌 지 석 달만 지나도 결국 손이 가는 건 빨리 마르고 안 늘어나는 기본 템 4개뿐이었습니다.',
    stuck:'감성 코디 수영복은 어깨끈이 얇아 강습 도중 신경 쓰이고 내구성이 약해 금방 해집니다.',
    fit:'주 2~3회 강습과 주말 자유수영을 꾸준히 이어 갈 실속파 입문자께 맞습니다.',
    baseTotal:135000,
    actions:[
      {id:'wt1', t:'3분 · 무거운 호텔 면 수건 대신 얇은 스포츠 타월 1장만 넣기', d:'출근길 백팩 무게가 절반으로 줄어듭니다.'}
    ],
    gears:[
      {
        id:'wt-g1', name:'초극세사/PVA 컴팩트 스포츠 타월', img:'./assets/towel.webp', avoid:false, base:18000,
        tip:'물기를 꽉 짜서 케이스에 넣으면 젖은 수건 냄새가 나지 않습니다.',
        offers:[
          {store:'집 얇은 수건 활용', tag:'0원 집 대안', cls:'', sub:'첫 2주 체험 기간 무료 대체', price:0, url:''},
          {store:'네이버쇼핑 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가', price:9900, url:'https://search.shopping.naver.com/search/all?query=%EC%88%98%EC%98%81+%EC%8A%A4%ED%8F%AC%EC%B8%A0%ED%83%80%EC%9B%94'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'케이스 포함 스포츠 타월', price:11900, url:'https://www.coupang.com/np/search?q=%EC%88%98%EC%98%81+%EC%8A%A4%ED%8F%AC%EC%B8%A0%ED%83%80%EC%9B%94'}
        ]
      },
      {
        id:'wt-g2', name:'새 수경용 김서림 방지액 첫날 선구매', img:'./assets/eyedrop.webp', avoid:true, base:12000,
        tip:'새 수경은 공장 출고 안티포그 코팅이 이미 발라져 있습니다. 2~3주 뒤 실제로 김이 서릴 때 구매하세요.',
        offers:[
          {store:'첫 달 선구매 보류 (출고 코팅 활용)', tag:'0원 보류', cls:'', sub:'3주 사용 후 필요 시 구매', price:0, url:''}
        ]
      }
    ]
  }
];
