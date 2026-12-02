/* 고수템 3.0 에디토리얼 데이터 Part 3 (러닝 · 홈카페) */
STORIES.push(
  {
    id:'run-minho', cat:'러닝', tag:'러닝 6년 차 · 부상 방지', help:204,
    title:'퇴근 후 한강 5km 첫 달, 카본화와 워치는 빼고 뛰세요',
    who:'민호 · 직장인 러닝 6년 차 (하프 완주)',
    badges:['발목 부상 방지', '중고 바람막이 활용'],
    intro:'기록 욕심에 산 40만 원 GPS 워치보다 물집 막아 주는 1만 원대 러닝 양말 한 켤레가 달리기 습관을 지켜 줬습니다.',
    photo:'./assets/run.webp',
    lookbook:['./assets/jacket.webp','./assets/belt.webp','./assets/gel.webp','./assets/bottle.webp'],
    why:'처음 3개월 주 2회 습관이 붙기 전에 장비부터 과투자하면 한 달 뒤 당근행이 됩니다.',
    stuck:'러닝 크루 유튜브를 보면 카본 플레이트 신발과 고가 시계가 기본 준비물처럼 느껴집니다.',
    fit:'퇴근 후 동네 공원·한강에서 3~5km 슬로우 조깅부터 시작할 입문자께 맞습니다.',
    baseTotal:580000,
    actions:[
      {id:'rn1', t:'5분 · 면 티셔츠 대신 집에 있는 폴리 운동복 1벌 꺼내기', d:'땀을 머금는 순면만 피하면 새 러닝복을 살 필요가 없습니다.'}
    ],
    gears:[
      {
        id:'rn-g1', name:'아치 서포트 논슬립 러닝 전용 양말', img:'./assets/belt.webp', avoid:false, base:15000,
        tip:'발바닥 물집의 80%는 헐렁한 일반 양말 탓입니다. 피부 접촉 소모품이라 새상품으로 2켤레만 준비하세요.',
        offers:[
          {store:'네이버쇼핑 2켤레 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가', price:9800, url:'https://search.shopping.naver.com/search/all?query=%EB%9F%AC%EB%8B%9D+%EC%A0%84%EC%9A%A9+%EC%96%91%EB%A7%90'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'스포츠 쿠션 러닝삭스', price:11500, url:'https://www.coupang.com/np/search?q=%EB%9F%AC%EB%8B%9D+%EC%96%91%EB%A7%90'}
        ]
      },
      {
        id:'rn-g2', name:'경량 방풍 러닝 바람막이', img:'./assets/jacket.webp', avoid:false, base:89000,
        tip:'대회 기념품이나 한 시즌 착용 후 내놓는 상태 좋은 중고 매물이 많아 반값 이하로 구하기 좋습니다.',
        offers:[
          {store:'번개장터·중고 S급 매물 시세', tag:'중고 추천', cls:'used', sub:'한 시즌 미만 착용 방풍 자켓', price:30000, url:'https://www.bunjang.co.kr/search/products?q=%EB%9F%AC%EB%8B%9D%20%EB%B0%94%EB%9E%8C%EB%A7%89%EC%9D%B4'},
          {store:'네이버쇼핑 이월 신품 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가', price:59000, url:'https://search.shopping.naver.com/search/all?query=%EB%9F%AC%EB%8B%9D+%EA%B2%BD%EB%9F%89+%EB%B0%94%EB%9E%8C%EB%A7%89%EC%9D%B4'}
        ]
      },
      {
        id:'rn-g3', name:'초급 첫 달 40만 원대 GPS 러닝 워치 & 에너지 젤 박스', img:'./assets/gel.webp', avoid:true, base:415000,
        tip:'5~10km 이하 조깅은 스마트폰 무료 앱과 물 한 모금이면 충분합니다. 주 3회 3개월 달성 후 보상처럼 장만하세요.',
        offers:[
          {store:'첫 석 달 구매 보류 (스마트폰 무료 러닝앱 활용)', tag:'0원 보류', cls:'', sub:'41.5만 원 초기 과소비 차단', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'homecafe-drip', cat:'홈카페', tag:'3만 원 정석 · 청소 간편', help:94,
    title:'저가 에스프레소 머신 대신, 실패 없는 핸드드립 3종 시작법',
    who:'현우 · 홈카페 4년 차 직장인',
    badges:['주방 자리 절약', '중고 드리퍼 활용'],
    intro:'압력 약한 10만 원대 반자동 머신은 청소만 귀찮아 방치됩니다. 드리퍼와 원두 그라인더 두 개면 아침 커피값이 월 8만 원 굳습니다.',
    photo:'./assets/bali.webp',
    lookbook:['./assets/bottle.webp','./assets/can.webp','./assets/mirror.webp','./assets/pouch.webp'],
    why:'물줄기로 3분 내려 마시는 과정 자체가 번잡한 머신 세척보다 훨씬 오래 이어집니다.',
    stuck:'유튜브 홈카페 브이로그를 보면 수십만 원대 머신과 저울·드립포트 풀세트를 다 사야 할 것 같습니다.',
    fit:'배달 아메리카노 지출을 줄이고 주말 아침 깔끔한 드립 커피 한 잔을 내리고 싶은 분께 맞습니다.',
    baseTotal:168000,
    actions:[
      {id:'hc1', t:'5분 · 동네 로스터리에서 핸드드립 분쇄도로 소량(200g)만 사 보기', d:'그라인더를 사기 전에 내 입맛에 맞는 산미·고소함부터 찾으세요.'}
    ],
    gears:[
      {
        id:'hc-g1', name:'하리오 V60 수지/세라믹 드리퍼 02 + 여과지', img:'./assets/bottle.webp', avoid:false, base:22000,
        tip:'전 세계 카페 표준 규격이라 레시피가 가장 많고 물로 헹구면 설거지가 10초 만에 끝납니다.',
        offers:[
          {store:'네이버쇼핑 세트 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'드리퍼+여과지 100매 배송비 포함', price:11900, url:'https://search.shopping.naver.com/search/all?query=%ED%95%98%EB%A6%AC%EC%98%A4+v60+%EB%93%9C%EB%A6%AC%ED%8D%BC+02'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'하리오 V60 02 세트', price:12800, url:'https://www.coupang.com/np/search?q=%ED%95%98%EB%A6%AC%EC%98%A4+v60+%EB%93%9C%EB%A6%AC%ED%8D%BC'}
        ]
      },
      {
        id:'hc-g2', name:'10만 원 이하 저압 가정용 에스프레소 머신', img:'./assets/can.webp', avoid:true, base:99000,
        tip:'추출 압력이 불안정하고 스팀 노즐 세척이 번거로워 중고장터 방출 1순위 품목입니다.',
        offers:[
          {store:'구매 비추천 (드리퍼 세트로 대체)', tag:'0원 제외', cls:'', sub:'주방 공간 확보 및 9.9만 원 절약', price:0, url:''}
        ]
      }
    ]
  }
);
