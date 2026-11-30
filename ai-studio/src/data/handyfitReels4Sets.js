/* 핸디핏 v2.0 릴스·쇼츠 4세트(세트 1·2) 컷별 스토리보드 & 촬영가이드 (src/data/handyfitReels4Sets.js · 15KB 이하) */
(function () {
  var GS = window.GOSU_GUIDE_SEED = window.GOSU_GUIDE_SEED || {};

  GS.reelsCommonSpec = {
    ratio: "9:16 (1080×1920 · 30fps)",
    safeZone: "상단 130px · 하단 260px · 좌우 80px 비움 / 중앙 상단(Y: 380~520px) Pretendard ExtraBold 대자막",
    visualRule: "인물·비키니 모델 0% 고정 · 실제 수영 유튜버 6종 실물 합본 플랫레이(bag-ohye-beginner~bag-water-zone) 및 개별 실물 사진 사용",
    trustBar: "상단 진행 바 아래 '협찬 0건 · 제휴 순위 가중치 0% · 현직 강사 검수' 상시 노출"
  };

  GS.gosuReelSets = [
    {
      id: "REEL-SET-01",
      shortTab: "세트 1 · 사지 마 3가지 (대표)",
      title: "[세트 1] 대표 표준 — 첫 달 사지 마 3가지 (15초/30초 겸용 · 1변수 A/B 엔딩)",
      duration: "15초 / 30초 겸용 (25초 기준)",
      hook3s: "수영 첫 달, 이 3가지만 빼도 2만 5천 원 아낍니다",
      endingA: "[엔딩 A · 저장형] 결제 전 실수 막으려면 이 영상 지금 저장해 두세요 (지표: 저장 수)",
      endingB: "[엔딩 B · 클릭형] 현직 강사 검수 첫 달 준비물표, 프로필 링크에서 로그인 없이 바로 보세요 (지표: 랜딩 유입 클릭)",
      landingSlug: "gosutem-swim-skip3",
      landingUrl: "https://www.handyfit.kr/p/gosutem-swim-skip3",
      utmReels: "https://www.handyfit.kr/l/7744e6ee",
      utmMeta: "https://www.handyfit.kr/l/3b74f845",
      videoTplId: "VID-01",
      heroImgId: "IMG-B01",
      heroImg: "assets/images/bags/bag-ohye-beginner.webp",
      fullScript: "수영 첫 달 준비물, 이 세 가지만 빼도 2만 5천 원 아낍니다. 수영장 등록 직후 가장 많이 후회하는 과잉 장비부터 현직 강사님과 함께 먼저 뺐습니다. 첫째, 오리발과 패들. 초급반 첫 두 달은 자유형 발차기만 해서 사물함 짐만 됩니다. 강사님 공지 후에 사세요. 둘째, 실내 조명에서 어둡고 눈 아픈 선수용 노패킹 미러 수경 대신, 시야가 밝은 실리콘 패킹 수경으로 시작하세요. 셋째, 선반에서 떨어지는 큰 세정제 통 대신 집 샴푸를 소분하고, 수경은 마른 실리콘 수모에 감싸 넣으면 케이스값도 아낍니다. 신품·미개봉 중고·0원 대안까지 한 화면에서 비교해 평균 3만 1천 원을 아껴 드립니다. [엔딩 A] 결제 전 실수 막으려면 이 영상 지금 저장해 두세요. / [엔딩 B] 현직 강사가 검수한 첫 달 준비물표, 프로필 링크에서 로그인 없이 바로 보세요.",
      editRhythm: "9:16(1080×1920, 30fps) · 인물 0% 실물 합본 플랫레이 + 빨간 취소선(X) 모션 · 1변수 A/B 엔딩 분리 렌더링",
      cuts: [
        {
          no: "01", time: "0~3초", block: "후킹", type: "숫자+실물 X표시",
          loc: "bag-ohye-beginner.webp (IMG-B01)", imgSrc: "assets/images/bags/bag-ohye-beginner.webp",
          scene: "bag-ohye-beginner 합본 플랫레이 위에서 오리발·미러수경·대용량 샴푸통 3개에 빨간 취소선(X)이 탁탁탁 그어짐",
          sub: "수영 첫 달 준비물\n이 3가지만 빼도 2만 5천 원 아낍니다",
          narration: "수영 첫 달 준비물, 이 세 가지만 빼도 2만 5천 원 아낍니다.",
          intent: "3초 내 현금 절감 수치와 실물 장비로 스크롤 정지"
        },
        {
          no: "02", time: "3~6초", block: "공감", type: "비광고 권위",
          loc: "hf-hero-skip3.png (IMG-H01)", imgSrc: "assets/images/handyfit/hf-hero-skip3.png",
          scene: "184,000원 매장 풀세트 영수증 그래픽 옆에 '김민정 현직 수영강사(생체 2급·라이프가드) 외 4명 검수' 배지 클로즈업",
          sub: "강습 등록 직후 풀세트 결제?\n첫 화면 구매 링크 0개로 먼저 뺐습니다",
          narration: "수영장 등록 직후 가장 많이 후회하는 과잉 장비부터 현직 강사님과 함께 먼저 뺐습니다.",
          intent: "첫 화면 판매 링크 0개 선언으로 광고 경계심 즉시 해제"
        },
        {
          no: "03", time: "6~10초", block: "해결 1", type: "과소비 방어",
          loc: "water-swim/12.webp · hf-sec-nobuy3.png (IMG-S01)", imgSrc: "assets/images/handyfit/hf-sec-nobuy3.png",
          scene: "water-swim/12.webp(마레스 오리발) 실물 사진 + [초급 첫 달 사지 마 · 0원] 스탬프",
          sub: "① 오리발·패들 (지금 지출 0원)\n초급반 첫 두 달은 아예 못 씁니다",
          narration: "첫째, 오리발과 패들. 초급반 첫 두 달은 자유형 발차기만 해서 사물함 짐만 됩니다. 강사님 공지 후에 사세요.",
          intent: "가장 큰 과소비 품목(5.5만 원) 즉시 방어"
        },
        {
          no: "04", time: "10~14초", block: "해결 2", type: "좌우 대조",
          loc: "ifrang-swim/72.webp · ohye-beginner/116.webp (IMG-S02)", imgSrc: "assets/images/handyfit/hf-sec-goggles4.png",
          scene: "좌: 어두운 미러 수경(X) / 우: ifrang-swim/72.webp(스완스 발키리) & ohye-beginner/116.webp(뷰 블레이드제로 패킹 수경)",
          sub: "② 어두운 미러·노패킹 수경 대신\n투명 실리콘 패킹 수경으로 시작",
          narration: "둘째, 실내 조명에서 어둡고 눈 아픈 선수용 노패킹 미러 수경 대신, 시야가 밝은 실리콘 패킹 수경으로 시작하세요.",
          intent: "초보 이중지출 1위인 수경 실패 차단"
        },
        {
          no: "05", time: "14~18초", block: "해결 3", type: "0원·1천원 대안",
          loc: "ifrang-swim/68.webp · opong-swim/89.webp (IMG-B04)", imgSrc: "assets/images/bags/bag-opong-swim.webp",
          scene: "좌: 500ml 대용량 펌프통(X) / 우: ifrang-swim/68.webp(다이소 꿀통 2개 1,000원) & opong-swim/89.webp(실리콘 수모에 수경 감싸기)",
          sub: "③ 대용량 워시·하드케이스 대신\n다이소 1천 원 소분통 + 마른 수모 보관",
          narration: "셋째, 선반에서 떨어지는 큰 세정제 통 대신 집 샴푸를 소분하고, 수경은 마른 실리콘 수모에 감싸 넣으면 케이스값도 아낍니다.",
          intent: "유튜버(이프랑·오퐁·워터양) 실제 0원/1천 원 실전 팁 제시"
        },
        {
          no: "06", time: "18~22초", block: "해결 4", type: "3단 총비용",
          loc: "bag-ohye-swim.webp · hf-sec-budget54k.png (IMG-S03)", imgSrc: "assets/images/handyfit/hf-sec-budget54k.png",
          scene: "bag-ohye-swim 합본 & 고수템 3단 총비용 비교 화면(138,400원 → 69,000원, 직접 현금 31,000원 절감)",
          sub: "풀세트 13.8만 원 → 고수 조합 6.9만 원\n건당 직접 현금 3만 1천 원 절감",
          narration: "신품·미개봉 중고·0원 대안까지 한 화면에서 비교해 평균 3만 1천 원을 아껴 드립니다.",
          intent: "마스터 v2.0 공식 절감액(3.1만 원) 앵커링"
        },
        {
          no: "07-A", time: "22~25초", block: "행동유도 A", type: "저장형 엔딩",
          loc: "체크리스트 요약 카드 (IMG-H01)", imgSrc: "assets/images/handyfit/hf-hero-skip3.png",
          scene: "체크리스트 요약 카드 + 우하단 저장 아이콘 강조",
          sub: "[엔딩 A · 저장형]\n결제 전 실수 막으려면 지금 저장해 두세요",
          narration: "결제 전 실수 막으려면 이 영상 지금 저장해 두세요.",
          intent: "북극성 보조 지표: 저장 수 극대화"
        },
        {
          no: "07-B", time: "22~25초", block: "행동유도 B", type: "클릭형 엔딩",
          loc: "프로필 링크 (handyfit.kr/l/7744e6ee)", imgSrc: "assets/images/captures/cap-02.png",
          scene: "프로필 링크 클릭 애니메이션 (handyfit.kr/l/7744e6ee → 무가입 열람)",
          sub: "[엔딩 B · 클릭형]\n현직 강사 검수 준비물표, 프로필 링크 무가입 열람",
          narration: "현직 강사가 검수한 첫 달 준비물표, 프로필 링크에서 로그인 없이 바로 보세요.",
          intent: "북극성 주 지표: 랜딩 유입 클릭 극대화"
        }
      ]
    },
    {
      id: "REEL-SET-02",
      shortTab: "세트 2 · 재검색 종결 (AB-01)",
      title: "[세트 2] 재검색 피로 종결 — AI·카페 비교 (AB-01 대조군 · 20초)",
      duration: "20초",
      hook3s: "ChatGPT는 실내수영장에서 미러 수경이 얼마나 어두운지 모릅니다",
      endingA: "재검색 끝내는 5분 비교표, 회원가입 없이 바로 확인하세요 (지표: 2단 펼침 전환)",
      endingB: "프로필 링크(handyfit.kr/l/da33e42e) 무가입 1탭 열람",
      landingSlug: "gosutem-swim-ab01",
      landingUrl: "https://www.handyfit.kr/p/gosutem-swim-ab01",
      utmReels: "https://www.handyfit.kr/l/da33e42e",
      utmMeta: "https://www.handyfit.kr/l/80e711cc",
      videoTplId: "VID-02",
      heroImgId: "IMG-B06",
      heroImg: "assets/images/bags/bag-water-zone.webp",
      fullScript: "챗GPT는 실내수영장에서 미러 수경이 얼마나 어두운지 모릅니다. 카페 등업 기다리고 협찬 블로그 걸러내느라 수경 하나 고르는 데 두 시간 넘게 쓰고 계시진 않나요? 고수템은 현직 수영강사와 다년 차 고수 5명이 왜 추천하고 왜 말리는지, 실내 새벽반과 야외 조건별 반론을 한 화면에 모았습니다. 첫 달 안 살 3가지는 빼고, 꼭 살 4가지는 표준 모델명을 복사해 배송비 포함 진짜 최저가로 5분 만에 끝내세요. 재검색 끝내는 5분 비교표, 회원가입 없이 프로필 링크에서 바로 확인하세요.",
      editRhythm: "9:16(1080×1920, 30fps) · 브라우저 탭 20개 피로 연출 → 유튜버 수경 4대장 실사 비교 전환",
      cuts: [
        {
          no: "01", time: "0~3초", block: "후킹", type: "AI 한계 지목",
          loc: "bag-water-zone.webp (IMG-B06)", imgSrc: "assets/images/bags/bag-water-zone.webp",
          scene: "스마트폰 화면에 쇼핑 탭 20개와 ChatGPT 화면이 열려 있다가 bag-water-zone(인기 수경 4대장 실사 비교)로 전환",
          sub: "ChatGPT는 실내수영장에서\n미러 수경이 얼마나 어두운지 모릅니다",
          narration: "챗GPT는 실내수영장에서 미러 수경이 얼마나 어두운지 모릅니다.",
          intent: "AI 검색·블로그 탭 20개 피로층(P01·P08) 저격"
        },
        {
          no: "02", time: "3~7초", block: "공감", type: "탐색 145분 고통",
          loc: "hf-hero-ab01.png (IMG-H02)", imgSrc: "assets/images/handyfit/hf-hero-ab01.png",
          scene: "네이버 카페 '등업 후 열람 가능' 알림과 '소정의 원고료를 지원받아...' 블로그 문구 클로즈업 (탐색 145분 소모)",
          sub: "카페 등업 기다리고 협찬 블로그 거르느라\n수경 하나 고르는 데 145분",
          narration: "카페 등업 기다리고 협찬 블로그 걸러내느라 수경 하나 고르는 데 두 시간 넘게 쓰고 계시진 않나요?",
          intent: "입문자 평균 탐색 시간 145분 고통 시각화"
        },
        {
          no: "03", time: "7~13초", block: "해결 1", type: "조건별 교차판정",
          loc: "water-zone/23·27.webp · ifrang/72.webp (IMG-B06)", imgSrc: "assets/images/bags/bag-water-zone.webp",
          scene: "water-zone/23.webp(미즈노 엑셀아이) · 27.webp(아레나 코브라) · 72.webp(스완스 발키리) 실사 옆에 [새벽 실내반 비추 vs 야외 바다 추천] 찬반 막대",
          sub: "김민정 현직 강사 외 고수 4명의\n조건별 '의견 갈림' 찬반 비교표",
          narration: "고수템은 현직 수영강사와 다년 차 고수 5명이 왜 추천하고 왜 말리는지, 실내 새벽반과 야외 조건별 반론을 한 화면에 모았습니다.",
          intent: "생성형 AI가 못 주는 현장 조건별 교차 판정 제시"
        },
        {
          no: "04", time: "13~17초", block: "해결 2", type: "모델명 복사",
          loc: "hf-sec-goggles4.png (IMG-S02)", imgSrc: "assets/images/handyfit/hf-sec-goggles4.png",
          scene: "품목별 [표준 모델명 복사] 버튼 탭 → 다나와·쿠팡·번개장터 미개봉 시세 동시 대조 (145분 → 7분 단축)",
          sub: "탐색 시간 145분 → 7분 단축\n표준 모델명 복사해 최저가로 바로 비교",
          narration: "첫 달 안 살 3가지는 빼고, 꼭 살 4가지는 표준 모델명을 복사해 배송비 포함 진짜 최저가로 5분 만에 끝내세요.",
          intent: "반대 페르소나 P08(네이버페이 가격대조형) 이탈 방어"
        },
        {
          no: "05", time: "17~20초", block: "행동유도", type: "무가입 열람",
          loc: "프로필 링크 (handyfit.kr/l/da33e42e)", imgSrc: "assets/images/handyfit/hf-hero-ab01.png",
          scene: "무가입 1탭 블러 해제 화면 + 프로필 링크 안내 (handyfit.kr/l/da33e42e)",
          sub: "열어 둔 쇼핑 탭 열 개 닫아 드립니다\n회원가입 없이 5분 비교표 바로 열기",
          narration: "재검색 끝내는 5분 비교표, 회원가입 없이 프로필 링크에서 바로 확인하세요.",
          intent: "2단 무가입 리포트 펼침 전환 유도"
        }
      ]
    }
  ];
})();
