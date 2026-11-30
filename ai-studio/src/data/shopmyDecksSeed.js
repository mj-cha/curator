/* 인스타그램 ShopMy 벤치마킹 5장 캐러셀 · 고수템(gosutem-pages) 제품직결 덱 시드 (15KB 이하) */
window.GOSU_SHOPMY_DECKS = (function () {
  var BASE = "https://mj-cha.github.io/gosutem-pages/";
  function link(deckId, no, hash) {
    return BASE + "?utm_source=instagram&utm_medium=shopmy&utm_campaign=" + encodeURIComponent(deckId) + "&item=" + no + "#" + hash;
  }
  return [
    {
      id: "SWIM-01",
      biz: "gosutem",
      title: "고수템 01 · 수영 첫 달 5종 + 사지 마 3종 (ShopMy 스타일)",
      coverImg: "thumbs/shopmy/mj_gosutem_swim_cover.png",
      coverLabel: "SWIM CLASSICS",
      coverSub: "현직 강사·고수 5인 교차 판정 · 첫 달 3.1만 원 절감",
      hashtags: ["#수영입문", "#고수템", "#수영가방", "#SWIM01", "#대표모델표지"],
      commentKey: "수영가방",
      endingNote: "프로필 링크(고수템)에서 01~05 교차판정·최저가 확인",
      caption: "수영 첫 달, 매장 풀세트 사기 전에 고수 5인이 겹쳐 고른 5가지만 먼저 보세요.\n\n01 BARREL 하프문 스윔 토트백 10L · 55,300원\n02 VIEW 블레이드제로 투명 수경 · 45,880원\n03 BARREL 샌드 리플렉션 V백 탄탄이 · 79,200원\n04 BARREL 젤리피쉬 실리콘 수모 · 21,000원\n05 BARREL 메쉬 스윔 백 4L · 19,000원\n\n[X] 첫 달 미사용 오리발·패들(-2.5만) & 500ml 샴푸 본통은 뺐습니다.\n프로필 링크(고수템) 또는 댓글 '수영가방'으로 01~05 제품별 고수 판정과 최저가를 바로 확인하세요!\n#고수템 #수영입문 #수영준비물 #수영가방 #수영장템",
      items: [
        { no: "01", brand: "BARREL", name: "하프문 스윔 토트백 10L", proof: "입문자 가방 추천 빈도 1위", price: "55,300원", img: "thumbs/shopmy/items/swim_01_bag.png", url: link("SWIM-01", "01", "role/수영가방"), mallUrl: "https://www.getbarrel.com/shop/goodsView/0000056355" },
        { no: "02", brand: "VIEW", name: "블레이드제로 투명 수경", proof: "실내 조도 시야 교차 통과", price: "45,880원", img: "thumbs/shopmy/items/swim_02_goggles.png", url: link("SWIM-01", "02", "role/수경"), mallUrl: "https://www.coupang.com/vp/products/5385549648" },
        { no: "03", brand: "BARREL", name: "샌드 리플렉션 V백 수영복", proof: "폴리에스터 내염소성 검수", price: "79,200원", img: "thumbs/shopmy/items/swim_03_suit.png", url: link("SWIM-01", "03", "role/수영복"), mallUrl: "https://www.getbarrel.com/shop/goodsView/0000056432" },
        { no: "04", brand: "BARREL", name: "젤리피쉬 실리콘 스윔 캡", proof: "구민체육센터 규정 통과 1위", price: "21,000원", img: "thumbs/shopmy/items/swim_04_cap.png", url: link("SWIM-01", "04", "role/수모"), mallUrl: "https://www.getbarrel.com/shop/goodsView/0000056206" },
        { no: "05", brand: "BARREL", name: "메쉬 스윔 백 4L", proof: "샤워장 물빠짐 만족도 1위", price: "19,000원", img: "thumbs/shopmy/items/swim_05_mesh.png", url: link("SWIM-01", "05", "start/swim"), mallUrl: "https://www.getbarrel.com/shop/goodsView/0000056369" }
      ]
    },
    {
      id: "DAWN-02",
      biz: "gosutem",
      title: "고수템 02 · 새벽반 50분 컷 출근 메쉬백 (ShopMy 스타일)",
      coverImg: "thumbs/shopmy/shopmy_cover_dawn_diverse.png",
      coverLabel: "DAWN COMMUTE",
      coverSub: "06시 강습 후 07:40 지하철 · 노트북 방수 44,000원 조합",
      hashtags: ["#새벽반", "#고수템", "#새벽수영", "#DAWN02", "#출근가방"],
      commentKey: "새벽반가방",
      endingNote: "프로필 링크(고수템)에서 새벽반 5종 교차판정 확인",
      caption: "06시 수영 끝나고 바로 출근해야 할 때, 면 수건 대신 무게를 줄여 주는 5가지 조합입니다.\n\n01 NAHE 초경량 수영가방 · 29,600원\n02 ARENA 코브라 울트라 패킹 수경 · 61,400원\n03 PHOENIX 초극세사 건식 타올 · 5,900원\n04 DOICO 고리형 실리콘 소분공병 · 14,160원\n05 MENOKIN 30초 퀵 버블 마스크 · 18,400원\n\n프로필 링크(고수템) 또는 댓글 '새벽반가방'으로 01~05 제품 보드로 바로 들어오세요.\n#고수템 #새벽반 #새벽수영 #수영출근 #메쉬백",
      items: [
        { no: "01", brand: "NAHE", name: "초경량 방수 수영가방", proof: "새벽반 2년 차 정착 가방 1위", price: "29,600원", img: "thumbs/shopmy/items/dawn_01_nahe.png", url: link("DAWN-02", "01", "role/수영가방"), mallUrl: "https://link.coupang.com/a/eEHEKL" },
        { no: "02", brand: "ARENA", name: "코브라 울트라 패킹 수경", proof: "물샘 방지 장거리 교차 추천", price: "61,400원", img: "thumbs/shopmy/items/dawn_02_cobra.png", url: link("DAWN-02", "02", "role/수경"), mallUrl: "https://prod.danawa.com/info/?pcode=112261843" },
        { no: "03", brand: "PHOENIX", name: "초극세사 건식 스포츠타올", proof: "면 수건 대비 부피 1/3 압축", price: "5,900원", img: "thumbs/shopmy/items/dawn_03_towel.png", url: link("DAWN-02", "03", "role/스포츠타올"), mallUrl: "https://link.coupang.com/a/eEJrYD" },
        { no: "04", brand: "DOICO", name: "고리형 실리콘 소분공병", proof: "2년 무누수 출근백 방어템", price: "14,160원", img: "thumbs/shopmy/items/dawn_04_bottle.png", url: link("DAWN-02", "04", "role/소분공병"), mallUrl: "https://link.coupang.com/a/eEKnVA" },
        { no: "05", brand: "MENOKIN", name: "30초 퀵 버블 마스크 모이스트", proof: "환복 시간 3분 단축 보습템", price: "18,400원", img: "thumbs/shopmy/items/dawn_05_bubble.png", url: link("DAWN-02", "05", "swim"), mallUrl: "https://link.coupang.com/a/eEH67o" }
      ]
    },
    {
      id: "SKIN-03",
      biz: "gosutem",
      title: "고수템 03 · 락스 냄새 제거 & 1분 샤워 루틴 (ShopMy 스타일)",
      coverImg: "thumbs/shopmy/shopmy_cover_vanity_diverse.png",
      coverLabel: "SHOWER CLASSICS",
      coverSub: "주 4회 수영러 실측 · 펌프 본통 버린 1분 샤워 파우치",
      hashtags: ["#샤워루틴", "#고수템", "#락스제거", "#SKIN03", "#샤워파우치"],
      commentKey: "샤워파우치",
      endingNote: "프로필 링크(고수템)에서 샤워 루틴 5종 교차판정 확인",
      caption: "퇴근길에도 머릿결에 남은 수영장 락스 잔향을 줄이는 실전 샤워 루틴 5종.\n\n01 SOOO 염소제거 샴푸 220ml · 18,500원\n02 DAISO 포인트 라이스 찰떡폼 · 3,000원\n03 TANGLE TEEZER 웻 브러쉬 · 13,590원\n04 MOREMO 미라클10 트리트먼트 · 15,900원\n05 CHEFTOPE 실리콘 방수 파우치 · 4,620원\n\n프로필 링크(고수템) 또는 댓글 '샤워파우치'로 01~05 교차판정·최저가를 바로 확인하세요.\n#고수템 #샤워루틴 #염소제거샴푸 #수영샤워파우치",
      items: [
        { no: "01", brand: "SOOO", name: "수영장 염소제거 샴푸 220ml", proof: "락스 잔향 중화 교차 추천 1위", price: "18,500원", img: "thumbs/shopmy/items/skin_01_shampoo.png", url: link("SKIN-03", "01", "role/염소제거샴푸"), mallUrl: "https://naver.me/FoXDsyF8" },
        { no: "02", brand: "DAISO", name: "포인트 라이스 찰떡 클렌징폼", proof: "3천 원 가성비 순한 세안 추천", price: "3,000원", img: "thumbs/shopmy/items/skin_02_foam.png", url: link("SKIN-03", "02", "role/클렌징"), mallUrl: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1073318" },
        { no: "03", brand: "TANGLE TEEZER", name: "웻 디탱글러 브러쉬", proof: "젖은 머리 엉킴 10초 정돈", price: "13,590원", img: "thumbs/shopmy/items/skin_03_brush.png", url: link("SKIN-03", "03", "role/브러쉬"), mallUrl: "https://link.coupang.com/a/egwM1l" },
        { no: "04", brand: "MOREMO", name: "워터 트리트먼트 미라클10", proof: "10초 컷 머릿결 케어 정착템", price: "15,900원", img: "thumbs/shopmy/items/skin_04_miracle.png", url: link("SKIN-03", "04", "role/트리트먼트"), mallUrl: "https://link.coupang.com/a/c1TGbn" },
        { no: "05", brand: "CHEFTOPE", name: "실리콘 미니 방수 파우치", proof: "소분 공병 완전 밀폐 휴대용", price: "4,620원", img: "thumbs/shopmy/items/skin_05_pouch.png", url: link("SKIN-03", "05", "role/방수파우치"), mallUrl: "https://link.coupang.com/a/c1TItF" }
      ]
    }
  ];
})();
