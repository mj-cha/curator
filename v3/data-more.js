/* 고수템 3.0 에디토리얼 데이터 Part 2 (이프랑 목욕바구니 · 오퐁 주4회 효율파 · 100% 실제 실물 사진) */
STORIES.push(
  {
    id:'dawn-swim', cat:'직장인 경량', tag:'주 3회 직장인 · 목욕바구니', help:186,
    title:'모든 수영인의 가방은 결국 목욕 바구니로 간다',
    who:'이프랑 × 물먹는오예 · 주 3회 직장인 강습',
    badges:['유튜브 원문 확인', '실물 8종 합본', '짐 무게 -60%'],
    intro:'블럭마트 목욕바구니(5,100원)와 다이소 꿀통(1,000원), 스완스 발키리 패킹 수경, 센티 싱글백으로 정리한 직장인 정석 가방입니다.',
    photo:'./assets/bag-ifrang-swim.webp',
    lookbook:['./assets/seed/ifrang-swim/58.webp','./assets/seed/ifrang-swim/72.webp','./assets/seed/ifrang-swim/61.webp','./assets/seed/ifrang-swim/69.webp'],
    why:'새벽·퇴근 수영을 포기하게 만드는 건 체력이 아니라 젖은 수건 무게와 15분 안에 끝내야 하는 샤워 동선입니다.',
    stuck:'비싼 방수 백팩과 소분 공병 세트를 따로 챙기면 사물함 정리하다 지각하고 물도 안 빠집니다.',
    fit:'출근 전 오전 6시~7시 또는 퇴근 직후 주 3회 강습을 다니는 직장인 입문자께 맞습니다.',
    baseTotal:158000,
    actions:[
      {id:'dw1', t:'3분 · 다이소 꿀통 2개입(1,000원)에 집 샴푸·바디워시 덜기', d:'비싼 소분 공병 세트 없이 개당 500원으로 샤워 파우치를 끝냅니다.'},
      {id:'dw2', t:'3분 · 수모 안쪽과 이마 유분을 폼클렌징으로 닦기', d:'이프랑 실전 팁: 강습 중 실리콘 수모가 위로 말려 올라가는 현상을 줄여 줍니다.'}
    ],
    gears:[
      {
        id:'dw-g1', name:'블럭마트 가성비 목욕바구니 & 다이소 꿀통 2개입', img:'./assets/seed/ifrang-swim/58.webp', avoid:false, base:29000,
        tip:'물구멍이 크고 손잡이가 말랑해 팔에 끼고 샤워하기 편합니다(5,100원). 공병은 다이소 꿀통(1,000원)이면 충분합니다.',
        offers:[
          {store:'다이소 꿀통 소분용기 2개입 (다이소몰)', tag:'이프랑 1천원 픽', cls:'used', sub:'개당 500원 소분 공병', price:1000, url:'https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=96286'},
          {store:'블럭마트 목욕바구니 (다나와 비제휴)', tag:'Best 3', cls:'', sub:'물 잘 빠지는 샤워 바구니', price:5100, url:'https://search.danawa.com/dsearch.php?query=%EB%B8%94%EB%9F%AD%EB%A7%88%ED%8A%B8+%EB%AA%A9%EC%9A%95%EB%B0%94%EA%B5%AC%EB%8B%88'}
        ]
      },
      {
        id:'dw-g2', name:'스완스 발키리 패킹 수경 & 헤이엄 실리콘 수모', img:'./assets/seed/ifrang-swim/72.webp', avoid:false, base:54900,
        tip:'고무 패킹이 밀착해 스타트할 때도 안 벗겨져 2년 넘게 쓴 수경(33,900원)과 덜 조이는 헤이엄 수모(14,000원)입니다.',
        offers:[
          {store:'헤이엄 실리콘 수모 (공식몰 비제휴)', tag:'주3회 정착', cls:'', sub:'얇고 부드러운 실리콘', price:14000, url:'https://hey-um.com/products/sh-sksk'},
          {store:'스완스 발키리 패킹 수경 (다나와 비제휴)', tag:'2년 정착', cls:'', sub:'스타트 물샘 방지 패킹형', price:33900, url:'https://search.danawa.com/dsearch.php?query=%EC%8A%A4%EC%99%84%EC%8A%A4+%EB%B0%9C%ED%82%A4%EB%A6%AC+%EC%88%98%EA%B2%BD'}
        ]
      },
      {
        id:'dw-g3', name:'DMC 엘리트맥스 숏핀 (입문 초기 구매 보류)', img:'./assets/seed/ifrang-swim/62.webp', avoid:true, base:109000,
        tip:'발목 힘이 생기고 오리발 데이 반입 공지가 뜬 8주 차 이후에 발 치수 맞춰 사세요 (초급 첫 달 0원 보류).',
        offers:[
          {store:'첫 두 달 구매 보류 · 강사 공지 후 구매', tag:'0원 보류', cls:'', sub:'10.9만 원 초기 과소비 차단', price:0, url:''}
        ]
      }
    ]
  },
  {
    id:'opong-swim', cat:'효율·바구니', tag:'주 4회 효율파 · 샤워 1분컷', help:148,
    title:'들어가자마자 걸고 빼면 끝, 주 4회 퇴근 효율파 가방',
    who:'오퐁 × 물먹는오예 · 주 4회 퇴근 수영',
    badges:['유튜브 원문 확인', '실물 8종 합본', '케이스 0원 팁'],
    intro:'루프루프 보글 메쉬백·아레나 코브라 울트라·이케아 렌사레 조합으로 샤워실 동선을 1분으로 줄인 실전 가방입니다.',
    photo:'./assets/bag-opong-swim.webp',
    lookbook:['./assets/seed/opong-swim/95.webp','./assets/seed/opong-swim/92.webp','./assets/seed/opong-swim/99.webp','./assets/seed/opong-swim/89.webp'],
    why:'논패킹 수경은 강습 스타트 때 물이 새서 결국 고무 패킹형으로 돌아왔고, 수경 케이스는 매번 여닫기 귀찮아 수모에 말아 보관합니다.',
    stuck:'소분 공병에 매번 채워 넣는 것도 귀찮고, 흐물거리는 메쉬백은 선반에서 자꾸 쓰러집니다.',
    fit:'대중교통으로 퇴근 후 주 3~4회 빠르게 씻고 나오고 싶은 효율 중시 직장인께 맞습니다.',
    baseTotal:164000,
    actions:[
      {id:'op1', t:'1분 · 수경 하드케이스 대신 마른 실리콘 수모에 돌돌 말기', d:'수경 케이스(1.5만 원) 지출과 파우치 부피를 동시에 없앱니다.'},
      {id:'op2', t:'1분 · 수모에 물 받아 중성세제 몇 방울로 수영복 1분 헹구기', d:'샤워하는 동안 락스 물을 빼 탄탄이 수명을 2배 늘립니다.'}
    ],
    gears:[
      {
        id:'op-g1', name:'루프루프 보글 메쉬백 & 이케아 렌사레 2.5L', img:'./assets/seed/opong-swim/95.webp', avoid:false, base:22500,
        tip:'샤워장에 들어가자마자 걸 수도 있고 선반에 세워도 잘 서는 메쉬백(19,000원)과 젖은 옷용 이케아 렌사레(3,330원)입니다.',
        offers:[
          {store:'이케아 렌사레 2.5L (다나와 비제휴)', tag:'물샘 차단', cls:'used', sub:'젖은 수영복 방수백 기본', price:3330, url:'https://prod.danawa.com/info/?pcode=112251809'},
          {store:'루프루프 보글 메쉬백 블랙 (공식몰)', tag:'오퐁 픽', cls:'', sub:'탄탄하게 서는 샤워 메쉬백', price:19000, url:'https://looploop.co.kr/product/LP5BGBMBK'}
        ]
      },
      {
        id:'op-g2', name:'아레나 코브라 울트라 패킹 수경', img:'./assets/seed/opong-swim/92.webp', avoid:false, base:67500,
        tip:'논패킹에서 스타트 물샘을 겪고 정착한 패킹형 모델. 초급 입문자는 절반 가격인 스완스 발키리(33,900원)로 시작해도 충분합니다.',
        offers:[
          {store:'스완스 발키리 패킹 (가성비 대안)', tag:'입문 정석', cls:'used', sub:'동급 패킹 밀착 절반 가격', price:33900, url:'https://search.danawa.com/dsearch.php?query=%EC%8A%A4%EC%99%84%EC%8A%A4+%EB%B0%9C%ED%82%A4%EB%A6%AC+%EC%88%98%EA%B2%BD'},
          {store:'아레나 코브라 울트라 (다나와 비제휴)', tag:'오퐁·초록 픽', cls:'', sub:'넓은 시야 · 고무 패킹', price:65780, url:'https://prod.danawa.com/info/?pcode=112261843'}
        ]
      },
      {
        id:'op-g3', name:'수경 전용 하드케이스 (첫 달 구매 생략)', img:'./assets/seed/opong-swim/89.webp', avoid:true, base:15000,
        tip:'마음이 급한 강습 전후엔 하드케이스에 넣기 번거롭습니다. 마른 실리콘 수모 안쪽에 말아 넣으면 렌즈 스크래치를 0원으로 막습니다.',
        offers:[
          {store:'실리콘 수모에 말아 보관 (0원 대안)', tag:'0원 해결', cls:'', sub:'파우치 부피 + 1.5만 절약', price:0, url:''}
        ]
      }
    ]
  }
);
