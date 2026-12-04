/* 고수템 3.0 에디토리얼 데이터 Part 3 (워터양 1분 수영존 정리 · 100% 실제 실물 사진) */
STORIES.push(
  {
    id:'water-zone', cat:'2년차·케어', tag:'1분 가방 싸기 · 집 안 수영존', help:132,
    title:'수영 가방 1분 만에 챙기는 집 안 수영존 실물 정리',
    who:'워터양 × 물먹는오예 · 강습 2년 차',
    badges:['유튜브 원문 확인', '실물 8종 합본', '다이소 3천원 정리'],
    intro:'수영복과 수모가 늘어나기 시작할 때, 다이소 적층형 서랍장(3,000원)과 수모 걸이만으로 1분 만에 가방을 싸는 실전 동선입니다.',
    photo:'./assets/bag-water-zone.webp',
    lookbook:['./assets/seed/water-zone/25.webp','./assets/seed/water-zone/24.webp','./assets/seed/water-zone/27.webp','./assets/seed/water-zone/33.webp'],
    why:'귀찮은 걸 싫어해서 손이 바로 가는 위치에 수영복·수경·수모를 모아 두어야 주 3회 출석이 끊기지 않습니다.',
    stuck:'수영복과 수경이 여기저기 흩어져 있으면 출발 전 10분씩 찾다가 결국 강습을 빠지게 됩니다.',
    fit:'수영 2~3개월 차에 접어들어 수경·수모가 2개 이상 늘어난 분께 맞습니다.',
    baseTotal:92000,
    actions:[
      {id:'wz1', t:'5분 · 현관 근처에 수영복·수경·수모 전용 1칸 자리 고정', d:'그날 기분 따라 3종을 집어 만두처럼 말아 넣으면 1분 만에 출발합니다.'}
    ],
    gears:[
      {
        id:'wz-g1', name:'다이소 3칸 적층형 서랍장 & 1칸 수경 서랍함', img:'./assets/seed/water-zone/25.webp', avoid:false, base:18000,
        tip:'워터양 Best 3 정리템. 홈이 있어 쌓아도 안 흔들리고 대충 접어 넣어도 쏙 들어갑니다(개당 3,000원).',
        offers:[
          {store:'다이소 3칸 적층형 서랍장 (다이소몰)', tag:'워터양 Best 3', cls:'used', sub:'수영복 1초컷 정리 서랍', price:3000, url:'https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1045474'},
          {store:'다이소 1칸 적층형 서랍장 (다이소몰)', tag:'수경 전용칸', cls:'', sub:'수경·코마개 분리 보관', price:3000, url:'https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1045477'}
        ]
      },
      {
        id:'wz-g2', name:'브랑키아 실리콘 수모 & 저스트포미 메쉬 파우치', img:'./assets/seed/water-zone/33.webp', avoid:false, base:34000,
        tip:'두세 시간 오래 수영하는 날 안 찢어지고 얇은 브랑키아 수모(16,000원)와 물 빠짐 좋은 저스트포미 파우치(18,000원)입니다.',
        offers:[
          {store:'다나와 브랑키아 실리콘 수모 (비제휴)', tag:'장시간용', cls:'', sub:'얇고 내구성 높은 실리콘', price:16000, url:'https://search.danawa.com/dsearch.php?query=%EB%B8%8C%EB%9E%91%ED%82%A4%EC%95%84+%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8'},
          {store:'저스트포미 메쉬 파우치 (공식몰)', tag:'워터양 픽', cls:'', sub:'화장품·수영용품 수납', price:18000, url:'https://www.justforme.co.kr/Acc/?idx=131'}
        ]
      },
      {
        id:'wz-g3', name:'미즈노 엑셀아이 등 논패킹 여분 수경 (초보 보류)', img:'./assets/seed/water-zone/23.webp', avoid:true, base:48900,
        tip:'워터양 본인도 논패킹 수경은 손이 잘 안 가 안쪽 칸에 넣어 둡니다. 초급반에서는 패킹형 1개로 충분합니다.',
        offers:[
          {store:'논패킹 여분 수경 구매 보류 (0원)', tag:'0원 보류', cls:'', sub:'스타트 물샘·눈 압박 방지', price:0, url:''}
        ]
      }
    ]
  }
);
