/* 고수템 3.0 에디토리얼 데이터 Part 1 (진짜 실물 브랜드 SKU · 유튜버 5인 실물 합본 보드 · AI 더미 0장) */
const ICONS = {
  '전체':'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  '왕초보':'<path d="M2 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><circle cx="15" cy="7" r="2"/><path d="m7 13 4-3 3 2"/>',
  '직장인 경량':'<rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
  '효율·바구니':'<path d="M6 10h12l-1.5 9h-9L6 10Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  '2년차·케어':'<path d="M12 3v18"/><path d="M5 12h14"/><circle cx="12" cy="12" r="9"/>'
};

const HERO_SLIDES = [
  { k:'ISSUE 01 · REAL SWIM BAG', t:'물먹는오예 · 왕초보 첫 수영 실물 8종 합본 (배럴·뷰·후그·코멧)', img:'./assets/bag-ohye-beginner.webp' },
  { k:'ISSUE 02 · WORKDAY MINIMAL', t:'이프랑 · 결국 목욕 바구니로 정착한 주 3일 직장인 실물 가방', img:'./assets/bag-ifrang-swim.webp' },
  { k:'ISSUE 03 · CORE 2-YEAR BAG', t:'워터양 · 예쁜 쓰레기는 안 사는 2년 차 칸칸이 백팩 실물 합본', img:'./assets/bag-water-swim.webp' }
];

const STORIES = [
  {
    id:'swim-coach', cat:'직장인 경량', tag:'자격 5종 자문 · 실물 정석', help:218,
    title:'첫 수영 강습, 3가지만 빼고 실제 모델 3종으로 시작',
    who:'김민정 강사 자문 + 초록(촉촉한 초록칩) 실물 가방',
    badges:['현직 강사 자격 5종', '뒷광고 0건', '유튜버 5인 교차'],
    intro:'장바구니만 채운 채 결제를 미루지 마세요. 오리발·논패킹·전용워시 본통을 빼고 스완스 발키리·센티 탄탄이·헤이엄 수모 실물 정석만 남겼습니다.',
    photo:'./assets/bag-ohye-swim.webp',
    lookbook:['./assets/seed/ifrang-swim/72.webp','./assets/seed/ifrang-swim/61.webp','./assets/seed/ifrang-swim/69.webp','./assets/seed/water-swim/12.webp'],
    why:'매달 신규반 첫날마다 초급 레인에서 못 쓰는 오리발과 눈 아픈 논패킹 수경을 사 와 반값에 중고로 내놓는 분들을 너무 많이 봤습니다.',
    stuck:'쇼핑몰 묶음 풀세트(14~18만 원)는 첫 달에 안 쓰는 장비까지 끼워 팔고, 블로그 후기는 실제 모델명이 빠져 재검색하게 됩니다.',
    fit:'구민체육센터·사설 수영장 초급반 등록 직후 바로 결제할 실물 모델을 찾는 입문자께 맞습니다.',
    baseTotal:158000,
    actions:[
      {id:'sc1', t:'5분 · 등록한 수영장 수모·래쉬가드 규정 확인', d:'공공 수영장 대부분은 실리콘 수모와 실내용 경영 수영복만 허용합니다.'},
      {id:'sc2', t:'5분 · 다이소 꿀통 2개입(1,000원)에 집 샴푸 덜기', d:'전용 워시 본통과 파우치 지출 3만 원을 1천 원으로 줄입니다.'}
    ],
    gears:[
      {
        id:'sc-g1', name:'스완스 발키리 패킹 수경 (안경 착용자는 피닉스 PN-504S 도수)', img:'./assets/seed/ifrang-swim/72.webp', avoid:false, base:61400,
        tip:'이프랑 2년 정착 패킹 수경(33,900원). 안경 착용자는 피닉스 노미러 도수 수경 PN-504S(1.8만 원대)를 안경 도수보다 0.5~1.0 낮춰 고르세요.',
        offers:[
          {store:'피닉스 도수 PN-504S (다나와 비제휴)', tag:'안경 초보', cls:'used', sub:'양안 분리 투명 노미러 도수', price:18500, url:'https://search.danawa.com/dsearch.php?query=%ED%94%BC%EB%8B%89%EC%8A%A4+PN-504S+%EB%8F%84%EC%88%98%EC%88%98%EA%B2%BD'},
          {store:'스완스 발키리 패킹 (다나와 비제휴)', tag:'비제휴 정석', cls:'', sub:'배송비 포함 최저가 비교', price:33900, url:'https://search.danawa.com/dsearch.php?query=%EC%8A%A4%EC%99%84%EC%8A%A4+%EB%B0%9C%ED%82%A4%EB%A6%AC+%EC%88%98%EA%B2%BD'}
        ]
      },
      {
        id:'sc-g2', name:'센티 팔레트 싱글백 / 후그 단색 폴리 100% 탄탄이', img:'./assets/seed/ifrang-swim/61.webp', avoid:false, base:79200,
        tip:'2만 원대 스판은 락스 염소에 두 달이면 삭습니다. 예산형은 후그·토네이도 단색 탄탄이(3.9만), 활동성까지 챙기면 센티 팔레트 싱글백(6.8만)이 정석입니다.',
        offers:[
          {store:'후그 단색 탄탄이 (다나와 비제휴)', tag:'가성비 1픽', cls:'', sub:'폴리 100% 내염소 기본 라인', price:39000, url:'https://search.danawa.com/dsearch.php?query=%ED%9B%84%EA%B7%B8+%ED%83%84%ED%83%84%EC%9D%B4+%EC%88%98%EC%98%81%EB%B3%B5'},
          {store:'센티 팔레트 싱글백 (다나와 비제휴)', tag:'이프랑 픽', cls:'', sub:'어깨끈 안 꼬이는 한겹 탄탄이', price:68000, url:'https://search.danawa.com/dsearch.php?query=%EC%84%BC%ED%8B%B0+%ED%8C%94%EB%A0%88%ED%8A%B8+%EC%8B%B1%EA%B8%80%EB%B0%B1'}
        ]
      },
      {
        id:'sc-g3', name:'헤이엄 실리콘 수모 (공공 풀 표준)', img:'./assets/seed/ifrang-swim/69.webp', avoid:false, base:21000,
        tip:'천 수모는 구민체육센터에서 출입을 막는 곳이 많습니다. 얇고 두통이 적은 헤이엄 실리콘 수모(14,000원)나 미개봉 중고(6,000원)로 시작하세요.',
        offers:[
          {store:'미착용 택 보유 중고·나눔', tag:'미개봉 중고', cls:'used', sub:'사은품·미착용 매물 시세', price:6000, url:'https://www.bunjang.co.kr/search/products?q=%EC%8B%A4%EB%A6%AC%EC%BD%98%20%EC%88%98%EB%AA%A8%20%EB%AF%B8%EA%B0%9C%EB%B4%89'},
          {store:'헤이엄 공식몰 (비제휴)', tag:'이프랑 픽', cls:'', sub:'주 3일 강습 착용 실리콘 수모', price:14000, url:'https://hey-um.com/products/sh-sksk'}
        ]
      },
      {
        id:'sc-g4', name:'마레스 뉴 클리퍼 · DMC 엘리트맥스 등 오리발(핀)', img:'./assets/seed/water-swim/12.webp', avoid:true, base:55000,
        tip:'첫 두 달은 발차기 기초만 배워 사물함 짐만 됩니다. 8주 차 강사 반입 공지 후 롱핀/숏핀 규격에 맞춰 구매하세요 (0원 보류).',
        offers:[
          {store:'첫 달 구매 보류 · 8주 후 강사 공지 확인', tag:'0원 보류', cls:'', sub:'오리발 데이 규격 확인 후 구매', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'ohye-swim', cat:'왕초보', tag:'실물 유튜버 가방 · 왕초보', help:164,
    title:'물먹는오예의 왕초보 첫 수영 가방 실물 조합',
    who:'물먹는오예 · 수영 4년 차 유튜버 (영상 원문 대조)',
    badges:['유튜브 원문 확인', '실물 8종 합본', '과소비 소거'],
    intro:'배럴 하프문 토트백·뷰 블레이드제로·배럴 V백 수영복 중 무엇을 새로 사고 무엇을 집 물건으로 대체할지 한눈에 나눴습니다.',
    photo:'./assets/bag-ohye-beginner.webp',
    lookbook:['./assets/seed/ohye-beginner/110.webp','./assets/seed/ohye-beginner/112.webp','./assets/seed/ohye-beginner/116.webp','./assets/seed/ohye-beginner/104.webp'],
    why:'예쁜 풀세트를 다 담으면 첫 달부터 20만 원이 넘지만, 겉가방은 집 에코백으로 대체하고 핵심 수경·수영복·수모만 챙기면 절반 이하로 줄어듭니다.',
    stuck:'유튜브 영상을 끝까지 봐도 각 물건의 비제휴 다나와 최저가와 공식몰 시세를 일일이 따로 검색해야 했습니다.',
    fit:'실제 수영 유튜버가 쓰는 검증 모델명 그대로 가격비교만 빠르게 끝내고 싶은 분께 맞습니다.',
    baseTotal:219000,
    actions:[
      {id:'oh1', t:'3분 · 겉가방은 집 에코백/이케아 렌사레(3,330원)로 시작', d:'샤워실 안에는 메쉬백 또는 목욕바구니 하나만 들고 들어갑니다.'},
      {id:'oh2', t:'3분 · 새 수경 안쪽 렌즈 손가락으로 문지르지 않기', d:'출고 코팅이 살아 있어 첫 달엔 안티포그액을 따로 안 사도 됩니다.'}
    ],
    gears:[
      {
        id:'oh-g1', name:'뷰(VIEW) 블레이드제로 수경', img:'./assets/seed/ohye-beginner/116.webp', avoid:false, base:45880,
        tip:'물먹는오예 4년 최애 수경. 논패킹이지만 얼굴에 잘 맞고 출근 전 눈 자국이 덜 남습니다. 단, 초보 물샘이 걱정되면 스완스 발키리 패킹형을 권합니다.',
        offers:[
          {store:'번개장터 미개봉 신품 시세', tag:'미개봉 중고', cls:'used', sub:'선물·중복 구매 미개봉 매물', price:29000, url:'https://www.bunjang.co.kr/search/products?q=%EB%B7%B0%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%EC%A0%9C%EB%A1%9C'},
          {store:'다나와 최저가 비교 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 최종가 비교', price:38900, url:'https://search.danawa.com/dsearch.php?query=%EB%B7%B0+%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%EC%A0%9C%EB%A1%9C'}
        ]
      },
      {
        id:'oh-g2', name:'배럴 우먼 샌드 리플렉션 V백 수영복', img:'./assets/seed/ohye-beginner/104.webp', avoid:false, base:79200,
        tip:'끈이 이어진 V백이라 강습 중 타이백처럼 끈이 풀릴 걱정이 없습니다.',
        offers:[
          {store:'배럴 공식몰 (비제휴)', tag:'공식몰 정품', cls:'', sub:'샌드 리플렉션 V백 원피스', price:79200, url:'https://www.getbarrel.com/shop/goodsView/0000056432'}
        ]
      },
      {
        id:'oh-g3', name:'배럴 메쉬 스윔 백 4L (또는 이케아 렌사레)', img:'./assets/seed/ohye-beginner/112.webp', avoid:false, base:19000,
        tip:'물이 바로 빠지는 그물망 파우치. 예산을 아끼면 이케아 렌사레(3,330원)나 블럭마트 목욕바구니(5,100원)로 대체 가능합니다.',
        offers:[
          {store:'이케아 렌사레 2.5L (다나와)', tag:'가성비 대체', cls:'used', sub:'초록·오퐁 실사용 방수가방', price:3330, url:'https://prod.danawa.com/info/?pcode=112251809'},
          {store:'배럴 공식몰 (비제휴)', tag:'공식몰 정품', cls:'', sub:'배럴 메쉬 스윔 백 4L', price:19000, url:'https://www.getbarrel.com/shop/goodsView/0000056369'}
        ]
      }
    ]
  },
  {
    id:'water-swim', cat:'2년차·케어', tag:'실물 유튜버 가방 · 2년 차 코어', help:139,
    title:'워터양의 예쁜 쓰레기 없는 칸칸이 백팩 조합',
    who:'워터양 × 물먹는오예 · 프리다이빙 5년 · 강습 2년',
    badges:['유튜브 원문 확인', '실물 8종 합본'],
    intro:'화려한 신상 대신 2년 넘게 락스물에서 살아남은 아레나 코브라 스와이프·SOOO 샴푸·스윙앤슬라이드 타올만 추린 실전 가방입니다.',
    photo:'./assets/bag-water-swim.webp',
    lookbook:['./assets/seed/water-swim/1.webp','./assets/seed/water-swim/10.webp','./assets/seed/water-swim/22.webp','./assets/seed/water-swim/21.webp'],
    why:'수영장 다닌 지 석 달만 지나도 결국 손이 가는 건 빨리 마르고 안 늘어나는 코어 템뿐이었습니다.',
    stuck:'일반 샴푸는 두피 트러블을 부르고, 케이스에 매번 수경을 넣는 건 귀찮아서 결국 안 쓰게 됩니다.',
    fit:'주 2~3회 강습과 주말 자유수영을 꾸준히 이어 갈 실속파 입문자께 맞습니다.',
    baseTotal:158000,
    actions:[
      {id:'wt1', t:'3분 · 수경 하드케이스 대신 마른 실리콘 수모에 감싸 보관', d:'파우치 부피와 지출 1.5만 원을 0원으로 줄입니다.'}
    ],
    gears:[
      {
        id:'wt-g1', name:'스윙 앤 슬라이드 타올 / 피닉스 건식타올', img:'./assets/seed/water-swim/10.webp', avoid:false, base:18000,
        tip:'워터양 픽 스윙 앤 슬라이드(11,000원)는 세탁기·건조기 사용이 가능하고, 초록 픽 피닉스 초극세사 건식타올(5,900원)은 습식처럼 굳지 않습니다.',
        offers:[
          {store:'피닉스 초극세사 건식 스포츠타올 (다나와)', tag:'초록 Best 3', cls:'', sub:'면 수건 부피 1/3 · 굳지 않는 건식', price:5900, url:'https://prod.danawa.com/info/?pcode=101113046'},
          {store:'스윙 앤 슬라이드 타올 (스마트스토어)', tag:'워터양 픽', cls:'', sub:'건조기 가능 · 긴 머리용', price:11000, url:'https://smartstore.naver.com/swingslide/products/4530494182'}
        ]
      },
      {
        id:'wt-g2', name:'브랑키아 원드롭 안티포그 (첫 달 선구매 보류)', img:'./assets/seed/water-swim/21.webp', avoid:true, base:15000,
        tip:'새 수경은 공장 출고 안티포그 코팅이 이미 발라져 있습니다. 2~3주 뒤 실제로 김이 서릴 때 구매하세요.',
        offers:[
          {store:'첫 달 선구매 보류 (출고 코팅 활용)', tag:'0원 보류', cls:'', sub:'코팅 벗겨진 둘째 달 구매', price:0, url:''}
        ]
      }
    ]
  }
];
