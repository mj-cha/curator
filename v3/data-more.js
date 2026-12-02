/* 고수템 3.0 에디토리얼 데이터 Part 2 (황금배합 식단 · 새벽 수영 출근반 · 러닝 부상 방지 · 홈카페/살림 4선) */
STORIES.push(
  {
    id:'pilates-yuna', cat:'필라테스', tag:'마스터 강사 · 2차 확장 시드', help:127,
    title:'기구 필라테스 첫 달, 레깅스 풀세트부터 사지 마세요',
    who:'이유나 · 머슬케어필라테스 마스터 강사 (CES·PPES)',
    badges:['마스터 강사 자문', '체형·논슬립 기준'],
    intro:'리포머·체어 위에서 발이 미끄러지지 않는 논슬립 토삭스 1켤레면 첫 수업 준비는 끝납니다.',
    photo:'./assets/bali.webp',
    lookbook:['./assets/sleeve.webp','./assets/towel.webp','./assets/bottle.webp','./assets/mirror.webp'],
    why:'복부·흉곽 호흡을 배우는 첫 달에 과한 보정 압박 레깅스를 입으면 오히려 갈비뼈 움직임을 방해합니다.',
    stuck:'인스타 운동복 광고 때문에 15만 원어치 상·하의 세트를 먼저 사야만 스튜디오에 갈 수 있을 것처럼 느낍니다.',
    fit:'체형 교정·코어 강화를 위해 소형 기구 필라테스 원데이·1개월 입문을 앞둔 분께 맞습니다.',
    baseTotal:156000,
    actions:[
      {id:'pl1', t:'5분 · 지퍼·단추 없는 집 티셔츠와 신축성 바지 1벌 확인', d:'기구 시트 찢김을 막기 위해 금속 지퍼 없는 옷이면 첫 수업 충분합니다.'},
      {id:'pl2', t:'5분 · 평일 낮 빈 시간대 원데이 체형 진단반 먼저 체험하기', d:'정기권 결제 전 강사 호흡 티칭 스타일이 나와 맞는지 1회 확인하세요.'}
    ],
    gears:[
      {
        id:'pl-g1', name:'바닥 실리콘 논슬립 필라테스 양말 (1~2켤레)', img:'./assets/sleeve.webp', avoid:false, base:18000,
        tip:'맨발이나 일반 면양말은 캐리지 위에서 미끄러져 위험합니다. 발바닥 전체에 실리콘 도트가 촘촘한 기본형이면 충분합니다.',
        offers:[
          {store:'네이버쇼핑 2켤레 묶음 (비제휴)', tag:'비제휴 최저', cls:'', sub:'배송비 포함 실결제가', price:7900, url:'https://search.shopping.naver.com/search/all?query=%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4+%EB%85%BC%EC%8A%AC%EB%A6%BD+%EC%96%91%EB%A7%90'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'논슬립 토삭스 2켤레', price:8900, url:'https://www.coupang.com/np/search?q=%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4+%EB%85%BC%EC%8A%AC%EB%A6%BD+%EC%96%91%EB%A7%90'}
        ]
      },
      {
        id:'pl-g2', name:'강압박 보정 레깅스 3벌 패키지 & 개인 폼롤러 선구매', img:'./assets/belt.webp', avoid:true, base:119000,
        tip:'첫 달엔 호흡이 편한 기본 핏 1벌로 시작하고, 폼롤러는 센터 비치용으로 충분합니다.',
        offers:[
          {store:'첫 달 세트 구매 보류 (센터 기구·소도구 이용)', tag:'0원 보류', cls:'', sub:'4회 출석 후 추가 구매 결정', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'golden-shake', cat:'살림·식단', tag:'1잔 862원 · 72% 절약', help:312,
    title:'편의점 단백질 음료 대신, 1잔 862원 혈당·단백질 황금배합',
    who:'의사·약사·트레이너 4대 기준 교차 검증 가방',
    badges:['성분표 실측', '월 7.9만 절약', '단위당 단가 검증'],
    intro:'시판 음료(월 10.5만 원)나 전용 쉐이크(1잔 3,070원) 대신 무첨가 분리완두단백과 식이섬유를 배합해 당류 0g·단백질 24g을 완성했습니다.',
    photo:'./assets/garden.jpg',
    lookbook:['./assets/can.webp','./assets/bottle.webp','./assets/digest.webp','./assets/candy.webp'],
    why:'일반 단백질 파우더만 마시면 식이섬유가 0~1g뿐이라 포만감과 식전 혈당 방어 효과가 반감되고, 시판 전용 파우치는 1회 단가가 3배 비쌉니다.',
    stuck:'광고 쉐이크마다 저당을 내세우지만 실제로는 말토덱스트린이나 비싼 소분 포장비가 절반 이상을 차지합니다.',
    fit:'아침 공복·운동 전후 부담 없는 속 편한 식물성 단백질 루틴을 월 2.5만 원대로 정착시킬 분께 맞습니다.',
    baseTotal:105000,
    actions:[
      {id:'gs1', t:'3분 · 집에 있는 텀블러에 물 250ml 먼저 넣고 가루 타기', d:'전용 전동 쉐이커 없이도 물 먼저 넣으면 뭉침 없이 잘 풀립니다.'}
    ],
    gears:[
      {
        id:'gs-g1', name:'무첨가 분리완두단백 대용량 원물 파우더', img:'./assets/can.webp', avoid:false, base:38000,
        tip:'유당 0g·당류 0g 기준. 1회 30g당 단백질 24g을 약 620원 단가로 채워 줍니다.',
        offers:[
          {store:'다나와·직구 최저가 비교 (비제휴)', tag:'비제휴 최저', cls:'', sub:'나우푸드 피 프로틴 무맛 907g 기준', price:21500, url:'https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%9A%B0%ED%91%B8%EB%93%9C+%ED%94%BC%ED%94%84%EB%A1%9C%ED%8B%B4'},
          {store:'쿠팡 로켓직구', tag:'[제휴]', cls:'aff', sub:'빠른 직구 배송', price:22900, url:'https://www.coupang.com/np/search?q=%EB%82%98%EC%9A%B0%ED%91%B8%EB%93%9C+%ED%94%BC%ED%94%84%EB%A1%9C%ED%8B%B4'}
        ]
      },
      {
        id:'gs-g2', name:'난소화성 말토덱스트린 / 차전자피 식이섬유', img:'./assets/digest.webp', avoid:false, base:22000,
        tip:'1회 5g 이상 식이섬유 보강용(1회 약 240원). 단백질 단독 섭취의 부족한 식이섬유를 정확히 메웁니다.',
        offers:[
          {store:'네이버쇼핑 1kg 벌크 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'100g당 단가 최저 순 정렬', price:13900, url:'https://search.shopping.naver.com/search/all?query=%EB%82%9C%EC%86%8C%ED%99%94%EC%84%B1+%EB%A7%90%ED%86%A0%EB%8D%B1%EC%8A%A4%ED%8A%B8%EB%A6%B0'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'무첨가 식이섬유 파우더', price:14800, url:'https://www.coupang.com/np/search?q=%EC%B0%A8%EC%A0%84%EC%9E%90%ED%94%BC+%EA%B0%80%EB%A3%A8'}
        ]
      },
      {
        id:'gs-g3', name:'1포 3,500원대 인스타 광고 다이어트 소분 쉐이크 박스', img:'./assets/candy.webp', avoid:true, base:49000,
        tip:'원물 대비 1회 단가가 3.5배 이상 높고 당알코올 함량이 높은 경우가 많아 정기 구매 비추천입니다.',
        offers:[
          {store:'고가 소분 박스 구매 제외 (원물 배합으로 대체)', tag:'0원 제외', cls:'', sub:'월 7.9만 원 반복 지출 절약', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'dawn-swim', cat:'수영', tag:'새벽 출근반 · 15분 샤워컷', help:116,
    title:'6시 수영 끝나고 7시 40분 출근, 직장인 초경량 그물백',
    who:'이프랑 · 새벽반 직장인 수영 시드 요약',
    badges:['새벽 출근 동선 최적화', '짐 무게 -60%'],
    intro:'노트북 백팩을 메고 출근해야 하는 새벽반 직장인이 파우치 5개를 2개로 줄인 44,000원 실전 구성입니다.',
    photo:'./assets/uni-clean.webp',
    lookbook:['./assets/pouch.webp','./assets/hairoil.webp','./assets/towel.webp','./assets/cap.webp'],
    why:'새벽 수영을 포기하게 만드는 건 체력이 아니라 젖은 수건 무게와 15분 안에 끝내야 하는 샤워 시간입니다.',
    stuck:'올인원 워시 대신 샴푸·트리트먼트·바디워시·클렌징폼을 따로 챙기면 사물함 정리하다 지각합니다.',
    fit:'출근 전 오전 6시~7시 강습을 등록한 직장인 입문자께 맞습니다.',
    baseTotal:98000,
    actions:[
      {id:'dw1', t:'5분 · 전날 밤 현관 앞에 수영 메쉬백 미리 걸어 두기', d:'새벽 5시 30분 기상 직후 고민 시간을 0초로 줄여 출석률을 지켜 줍니다.'}
    ],
    gears:[
      {
        id:'dw-g1', name:'염소 제거 올인원 스윔 워시 (머리~몸 1개 통합)', img:'./assets/bottle.webp', avoid:false, base:24000,
        tip:'샴푸와 바디워시를 하나로 합쳐 샤워 시간을 5분 단축하고 살결 락스 냄새를 잡아 줍니다.',
        offers:[
          {store:'네이버쇼핑 최저가 (비제휴)', tag:'비제휴 최저', cls:'', sub:'약산성 스윔 올인원 워시 배송비 포함', price:15900, url:'https://search.shopping.naver.com/search/all?query=%EC%88%98%EC%98%81+%EC%98%AC%EC%9D%B8%EC%9B%90+%EC%9B%8C%EC%8B%9C'},
          {store:'쿠팡 로켓배송', tag:'[제휴]', cls:'aff', sub:'휴대용 튜브 타입', price:16800, url:'https://www.coupang.com/np/search?q=%EC%88%98%EC%98%81+%EC%98%AC%EC%9D%B8%EC%9B%90+%EC%9B%8C%EC%8B%9C'}
        ]
      },
      {
        id:'dw-g2', name:'5분 방치형 단지형 대용량 헤어팩', img:'./assets/hairoil.webp', avoid:true, base:26000,
        tip:'공공 샤워실 새벽반에선 5분 방치할 시간이 없습니다. 씻고 나와 바르는 노워시 오일 소량이 훨씬 빠릅니다.',
        offers:[
          {store:'단지형 헤어팩 제외 (집 보유 에센스 활용)', tag:'0원 제외', cls:'', sub:'샤워 시간 5분 단축', price:0, url:''}
        ]
      }
    ]
  }
);
