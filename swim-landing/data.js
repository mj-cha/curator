/* 고수템 수영 입문 랜딩 (SWIM ON-RAMP v2.0) · 진짜 실물 브랜드 SKU · 유튜버 5인 원문 URL 정합 */
const YOUTUBER_BOARDS = [
  {
    id: 'ohye',
    label: '물먹는오예 (왕초보)',
    who: '물먹는오예 · 수영 4년 차 유튜버',
    summary: '배럴 하프문 토트백 · 뷰 블레이드제로 · 배럴 샌드 리플렉션 V백 · 스포츠 건식 타올',
    quote: '"친한 친구가 수영을 처음 시작하면 딱 이렇게 싸라고 할 구성이에요. 습식 타월은 굳어서 건식 타올로 바꿨습니다."',
    img: '../v3/assets/bag-ohye-beginner.webp',
    videoUrl: 'https://www.youtube.com/watch?v=XDooThhS0io'
  },
  {
    id: 'chorok',
    label: '초록 (퇴근 경량)',
    who: '초록(촉촉한 초록칩) × 물먹는오예 · 6개월 차 직장인',
    summary: '이케아 렌사레 2.5L(3,330원) · 나헤 드라이백 · 아레나 코브라 울트라 · 피닉스 건식타올(5,900원)',
    quote: '"경량화만이 살 길이에요. 가벼워서 회사 사람들은 퇴근 후 수영 다니는 줄도 몰라요."',
    img: '../v3/assets/bag-ohye-swim.webp',
    videoUrl: 'https://www.youtube.com/watch?v=3I2S5XNQ2Ec'
  },
  {
    id: 'ifrang',
    label: '이프랑 (주3회 목욕바구니)',
    who: '이프랑 × 물먹는오예 · 주 3회 직장인 강습',
    summary: '블럭마트 목욕바구니(5,100원) · 다이소 꿀통(1,000원) · 스완스 발키리 · 센티 싱글백 · 헤이엄 수모',
    quote: '"모든 수영인의 가방은 결국 목욕 바구니로 가요. 스완스 발키리는 스타트할 때도 안 벗겨져 2년 넘게 썼어요."',
    img: '../v3/assets/bag-ifrang-swim.webp',
    videoUrl: 'https://www.youtube.com/watch?v=EBupUjDWC8Y'
  },
  {
    id: 'opong',
    label: '오퐁 (주4회 효율파)',
    who: '오퐁 × 물먹는오예 · 주 4회 퇴근 수영',
    summary: '루프루프 보글 메쉬백 · 아레나 코브라 울트라 · 나이키 컷아웃 · 곰림픽 수모 · 모레모 미라클10',
    quote: '"논패킹 쓰다 스타트 때 물이 들어와 패킹형 코브라 울트라로 바꿨어요. 수경은 수모에 말아 다녀요."',
    img: '../v3/assets/bag-opong-swim.webp',
    videoUrl: 'https://www.youtube.com/watch?v=brbl3joDHRE'
  },
  {
    id: 'water',
    label: '워터양 (2년 차 코어)',
    who: '워터양 × 물먹는오예 · 프리다이빙 5년 · 강습 2년',
    summary: '리얼리굿스윔 백팩 · 히지 샤워박스 · 아레나 스와이프 · SOOO 염소제거 샴푸 · 스윙앤슬라이드 타올',
    quote: '"예쁜 쓰레기는 안 사요. 일반 샴푸 쓰면 두피 트러블이 나서 SOOO 220ml 통째로 들고 다녀요."',
    img: '../v3/assets/bag-water-swim.webp',
    videoUrl: 'https://www.youtube.com/watch?v=6o2cXBfBfJw'
  }
];

const SWIM_SITUATIONS = {
  indoor: {
    label: '구민체육센터 실내 초급반',
    badge: '공공 25m 실내풀 · 실리콘 수모 · 탄탄이 기준',
    desc: '구민체육센터 초급 1~2개월 차는 오리발 반입이 제한되고 래쉬가드·천 수모가 거절되는 곳이 많습니다. 실제 유튜버 5인과 현직 강사(김민정 자문)가 교차 검증한 실물 모델만 남겼습니다.',
    tip: '결제 1순위: 스완스 발키리 패킹 수경(33,900원) + 센티/후그 탄탄이 + 헤이엄 실리콘 수모(14,000원).'
  },
  dawn: {
    label: '평일 새벽 · 퇴근 출근반',
    badge: '초경량 15분 샤워컷 · 면 수건 제외',
    desc: '출근 전·퇴근 후 수영을 포기하게 만드는 1순위는 젖은 면 수건 무게와 소분 번거로움입니다. 이프랑·초록님이 정착한 5천 원대 건식 타올과 1천 원 다이소 꿀통 조합을 적용했습니다.',
    tip: '경량 1순위: 피닉스 초극세사 건식타올(5,900원) + 이케아 렌사레 2.5L(3,330원) + 다이소 꿀통(1,000원).'
  },
  glasses: {
    label: '안경 착용 · 민감피부 초보',
    badge: '양안 분리 도수 수경 · 락스 케어',
    desc: '도수 없는 일반 수경은 강사 손동작이 안 보이고, 일반 샴푸는 락스 잔향으로 트러블을 부릅니다. 물먹는오예·워터양 실물 검증 도수 수경과 염소제거 루틴만 골랐습니다.',
    tip: '맞춤 1순위: 피닉스 노미러 도수 수경 PN-504S(안경 도수보다 0.5~1.0 낮게) + SOOO 염소제거 샴푸 220ml(18,500원).'
  }
};

const AVOID_ITEMS = [
  {
    id: 'av-fins',
    rank: '첫 달 보류 1위 · 유튜버·강사 전원 일치',
    name: '마레스 뉴 클리퍼 · DMC 엘리트맥스 등 오리발(핀)',
    saved: 55000,
    img: '../v3/assets/seed/water-swim/12.webp',
    summary: '초급 1~2개월 차는 맨발 발차기 기초만 배워 레인 반입 자체가 제한됩니다.',
    detail: '강습장마다 3개월 차에 허용하는 규격(롱핀 vs 숏핀)이 다릅니다. 미리 샀다가 반값 중고로 내놓지 말고, 강사님이 핀 반입일을 공지한 뒤 발볼에 맞춰 사세요.'
  },
  {
    id: 'av-mirror',
    rank: '첫 달 보류 2위 · 워터양·오퐁·김민정 자문 경고',
    name: '미즈노 엑셀아이 등 선수용 논패킹 · 진한 미러 수경',
    saved: 48900,
    img: '../v3/assets/seed/water-zone/23.webp',
    summary: '논패킹은 눈두덩 압박통과 물샘이 잦고, 진한 미러는 실내 조명이 어두울 때 바닥선이 안 보입니다.',
    detail: '실제 영상에서 워터양은 논패킹 수경을 안쪽 칸에 넣어 둔 채 패킹 수경만 쓰고, 오퐁 역시 스타트 시 물샘 때문에 패킹형으로 돌아왔습니다.'
  },
  {
    id: 'av-wash',
    rank: '첫 달 0원 대안 · 초록·이프랑 실전 팁',
    name: '고가 수입 샴푸 대용량 본통 · 5만 원대 대형 백팩',
    saved: 45000,
    img: '../v3/assets/seed/water-swim/22.webp',
    summary: '첫 2주는 집 샴푸를 다이소 꿀통(1,000원)에 덜어 쓰고, 트러블이 생길 때만 SOOO 220ml로 넘어가도 충분합니다.',
    detail: '입수 전 수돗물로 머리와 피부를 먼저 흠뻑 적셔 포화시키면 락스물 흡수가 크게 줄어듭니다. 겉가방은 집 에코백 + 이케아 렌사레(3,330원)면 끝납니다.'
  }
];

const CROSS_ISSUES = {
  goggles: {
    title: '수경 모델 · 패킹 vs 논패킹',
    proLabel: '패킹형 실내 추천 4인',
    conLabel: '논패킹 조건부 1인(물먹는오예)',
    ratio: 80,
    comments: [
      { badge: '이프랑 (영상 2:12)', text: '스완스 발키리 패킹 수경(33,900원)은 고무가 꽉 잡아 스타트 때도 안 벗겨지고 2년 넘게 썼습니다.' },
      { badge: '오퐁 (영상 3:11) · 워터양 (4:15)', text: '논패킹 쓰다 스타트 때 물이 들어와 아레나 코브라 울트라 패킹으로 정착했습니다.' },
      { badge: '물먹는오예 (영상 4:32 · 2:12)', text: '뷰 블레이드제로(45,880원)는 출근 전 눈 자국이 덜 남고, 안경 착용자는 피닉스 도수 수경(PN-504S)이 필수입니다.' }
    ]
  },
  cap: {
    title: '수모 · 타월 실착 기준',
    proLabel: '실리콘 수모 · 건식 타올 5인 일치',
    conLabel: '습식 타월 주의(굳음·냄새)',
    ratio: 90,
    comments: [
      { badge: '김민정 강사 자문 (자격 5종)', text: '구민체육센터는 수질 관리 때문에 천 수모·래쉬가드 입장을 제한하는 곳이 많아 실리콘 수모가 안전합니다.' },
      { badge: '이프랑 (영상 5:07 · 5:43)', text: '헤이엄 실리콘 수모(14,000원)는 얇아 두통이 덜하고, 이마 유분을 폼클렌징으로 닦으면 수모가 덜 올라갑니다.' },
      { badge: '물먹는오예 (영상 9:07) · 초록 (2:16)', text: '습식 타월은 돌처럼 굳고 매번 물 묻혀야 해서, 피닉스 초극세사 건식타올(5,900원)로 바꿨습니다.' }
    ]
  },
  suit: {
    title: '수영복 원단 · 컷 선택',
    proLabel: '폴리 100% 탄탄이 · 일체형 끈 5인 일치',
    conLabel: '타이백·저가 스판 초보 비추',
    ratio: 100,
    comments: [
      { badge: '물먹는오예 (영상 7:08)', text: '배럴 샌드 리플렉션 V백(79,200원)처럼 끈이 이어진 V백·Y백을 권해요. 타이백은 강습 중 끈이 풀리면 난감합니다.' },
      { badge: '이프랑 (영상 3:27)', text: '센티 팔레트 싱글백(68,000원)은 어깨끈이 꼬이지 않아 강습 활동성이 편합니다.' },
      { badge: '김민정 강사 자문', text: '일반 스판은 락스 염소가 탄성사를 끊어 2~3개월이면 삭습니다. 폴리 100% 탄탄이를 토르소 둘레에 맞춰 한 치수 넉넉히 고르세요.' }
    ]
  }
};

const CORE_GEARS = [
  {
    id: 'goggles',
    step: '결제 01 · 수경',
    name: '스완스 발키리 패킹 / 피닉스 도수 PN-504S',
    spec: '이프랑 2년 정착(스완스 발키리) · 안경 착용자는 피닉스 노미러 도수 PN-504S (안경 도수 -0.5~1.0)',
    img: '../v3/assets/seed/ifrang-swim/72.webp',
    marketBase: 61400,
    newPrice: 33900,
    usedPrice: 18500,
    mentorNote: '안경 착용자는 피닉스 PN-504S 양안 분리 투명 렌즈(1.8만 원대)로 고르세요. 새 수경 안쪽은 절대 손가락으로 문지르지 마세요.',
    offers: [
      { store: '피닉스 도수 수경 PN-504S (안경 초보 · 다나와)', type: '도수 최저', badgeCls: 'used', note: '양안 분리 투명 노미러 · 1.8만 원대', price: 18500, url: 'https://search.danawa.com/dsearch.php?query=%ED%94%BC%EB%8B%89%EC%8A%A4+PN-504S+%EB%8F%84%EC%88%98%EC%88%98%EA%B2%BD' },
      { store: '스완스 발키리 패킹 수경 (다나와 비제휴)', type: '비제휴 정석', badgeCls: 'neutral', note: '이프랑 2년 착용 모델 · 배송비 포함 확인', price: 33900, url: 'https://search.danawa.com/dsearch.php?query=%EC%8A%A4%EC%99%84%EC%8A%A4+%EB%B0%9C%ED%82%A4%EB%A6%AC+%EC%88%98%EA%B2%BD' },
      { store: '뷰(VIEW) 블레이드제로 (물먹는오예 픽)', type: '눈자국 최소', badgeCls: 'neutral', note: '출근 전 눈자국 덜 남는 논패킹 대안', price: 45880, url: 'https://search.danawa.com/dsearch.php?query=%EB%B7%B0+%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%EC%A0%9C%EB%A1%9C' }
    ]
  },
  {
    id: 'suit',
    step: '결제 02 · 수영복',
    name: '센티 팔레트 싱글백 / 후그 단색 탄탄이',
    spec: '폴리에스터 100% 내염소 원단 · 끈 풀림 없는 V백/싱글백(여) 또는 5부 재머(남)',
    img: '../v3/assets/seed/ifrang-swim/61.webp',
    marketBase: 79200,
    newPrice: 39000,
    usedPrice: 39000,
    noUsedReason: '위생 품목 (신품 추천)',
    mentorNote: '예산형은 후그·토네이도 단색 탄탄이(3.9만 원대), 디자인·활동성까지 챙기면 센티 팔레트(6.8만) 또는 배럴 샌드 리플렉션 V백(7.9만).',
    offers: [
      { store: '후그·토네이도 단색 폴리100% 탄탄이 (다나와)', type: '가성비 1픽', badgeCls: 'neutral', note: '초보 5만 원대 컷 · 기본 블랙/네이비', price: 39000, url: 'https://search.danawa.com/dsearch.php?query=%ED%9B%84%EA%B7%B8+%ED%83%84%ED%83%84%EC%9D%B4+%EC%88%98%EC%98%81%EB%B3%B5' },
      { store: '센티 팔레트 싱글백 (이프랑 픽 · 다나와)', type: '활동성 픽', badgeCls: 'neutral', note: '한겹 탄탄이 · 끈 꼬임 없는 싱글백', price: 68000, url: 'https://search.danawa.com/dsearch.php?query=%EC%84%BC%ED%8B%B0+%ED%8C%94%EB%A0%88%ED%8A%B8+%EC%8B%B1%EA%B8%80%EB%B0%B1' },
      { store: '배럴 샌드 리플렉션 V백 (배럴 공식몰)', type: '물먹는오예 픽', badgeCls: 'neutral', note: '안정적인 V백 일체형 어깨끈', price: 79200, url: 'https://www.getbarrel.com/shop/goodsView/0000056432' }
    ]
  },
  {
    id: 'cap',
    step: '결제 03 · 수모',
    name: '헤이엄 실리콘 수모 / 아레나 기본 실리콘',
    spec: '공공 구민체육센터 100% 통과 · 이프랑 주 3회 픽(헤이엄 14,000원) · 미개봉 중고 6천 원대',
    img: '../v3/assets/seed/ifrang-swim/69.webp',
    marketBase: 21000,
    newPrice: 14000,
    usedPrice: 6000,
    mentorNote: '두통이 걱정되면 얇고 부드러운 헤이엄 실리콘 수모(14,000원) 또는 롱헤어 전용 실리콘 수모를 고르세요.',
    offers: [
      { store: '번개장터 미개봉 택 보유 실리콘 수모', type: '미개봉 중고', badgeCls: 'used', note: '사은품·미착용 새상품 매물', price: 6000, url: 'https://www.bunjang.co.kr/search/products?q=%EC%8B%A4%EB%A6%AC%EC%BD%98+%EC%88%98%EB%AA%A8+%EB%AF%B8%EA%B0%9C%EB%B4%89' },
      { store: '헤이엄 실리콘 수모 (공식몰)', type: '이프랑 픽', badgeCls: 'neutral', note: '얇고 조임 적은 주 3회 정착 수모', price: 14000, url: 'https://hey-um.com/products/sh-sksk' },
      { store: '배럴 젤리피쉬 실리콘 스윔캡 (공식몰)', type: '물먹는오예 픽', badgeCls: 'neutral', note: '디자인 포인트 실리콘 수모', price: 21000, url: 'https://www.getbarrel.com/shop/goodsView/0000056206' }
    ]
  },
  {
    id: 'pouch',
    step: '결제 04 · 샤워·건조',
    name: '피닉스 건식타올 + 이케아 렌사레 + 다이소 꿀통',
    spec: '피닉스 초극세사 타올(5,900) + 이케아 렌사레 2.5L(3,330) + 블럭마트 바구니(5,100) + 다이소 꿀통(1,000)',
    img: '../v3/assets/seed/ohye-swim/50.webp',
    marketBase: 55300,
    newPrice: 10230,
    usedPrice: 0,
    mentorNote: '첫 주는 집 지퍼백과 샘플 공병으로 0원에 시작하고, 2주 다녀 본 뒤 건식타올(5,900원)과 다이소 꿀통(1,000원)만 추가해도 완벽합니다.',
    offers: [
      { store: '집 지퍼백 + 보유 수건/공병 대체', type: '0원 집 대안', badgeCls: 'used', note: '첫 주 추가 지출 0원 시작', price: 0, url: '' },
      { store: '다이소 꿀통 소분용기 2개입 (다이소몰)', type: '1천 원 필수', badgeCls: 'neutral', note: '이프랑 추천 개당 500원 소분 공병', price: 1000, url: 'https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=96286' },
      { store: '이케아 렌사레 방수가방 2.5L (다나와)', type: '초록·오퐁 픽', badgeCls: 'neutral', note: '젖은 수영복 물샘 차단 기본 백', price: 3330, url: 'https://prod.danawa.com/info/?pcode=112251809' },
      { store: '피닉스 초극세사 건식 스포츠타올 (다나와)', type: '초록 Best 3', badgeCls: 'neutral', note: '면 수건 부피 1/3 · 굳지 않는 건식', price: 5900, url: 'https://prod.danawa.com/info/?pcode=101113046' }
    ]
  }
];
