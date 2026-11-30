/* 전사 5대 사업부 공통 브랜드 프로필 DB & 핸디핏 v2.0 릴스 4세트·메타 광고 4세트 바인딩 (src/data/handyfitBrandScripts.js · 15KB 이하) */
(function () {
  var GS = window.GOSU_GUIDE_SEED = window.GOSU_GUIDE_SEED || {};
  var sets4 = GS.gosuReelSets || [];
  var meta4 = GS.gosuMetaAds4 || [];
  var s1 = sets4[0] || { title: "수영 첫 달 사지 마 3가지", fullScript: "", editRhythm: "", cuts: [] };

  GS.brands = [
    {
      id: "BRD-GOSU", biz: "gosutem", name: "고수템 (GOSUTEM · 입문 수영 4종 랜딩 & 릴스 4세트)",
      category: "광고가 있어도 속지 않고 잘 살 수 있는 쇼핑 결정 플랫폼 (협찬 0건 · 제휴 가중치 0%)",
      product: "수영 첫 달 '안 살 3가지' 선제 제외(2.5만) + 미개봉 중고·0원 대안(0.6만) = 건당 직접 현금 평균 3만 1천 원 절감",
      target: "매월 20~말일 수영장 신규 강습 등록 직후 과잉구매·재검색 피로를 겪는 입문자 (P01~P10)",
      strength: "첫 화면 구매 링크 0개 · 김민정 현직 수영강사(생활스포츠지도사 2급·라이프가드) 외 4명 검수 · 실게시 랜딩 4종 & UTM 8종",
      tone: "단정하고 신뢰감 있는 전문가 단문체 (인물 0% · 실물 합본 정물 Flat-lay 고정)",
      forbidden: "영구 금지어 18종 자동 정화 (과장 단정·클릭베이트 어휘 배제)",
      utmShort: "https://www.handyfit.kr/l/7744e6ee", landingUrl: "https://www.handyfit.kr/p/gosutem-swim-skip3",
      landingId: "LND-01", videoTplId: "VID-01", personaId: "PER-01", pinId: "PIN-01"
    },
    {
      id: "BRD-GOSU-H2", biz: "mkt", name: "고수템 창립 고수 섭외 (#001~#100 · 랜딩4 expert10)",
      category: "수영강사·동호회 모임장용 10분 고유 가방 링크 제작 도구",
      product: "가방 사진 1장 + 음성 3문항으로 10분 만에 매달 반복되는 신입 장비 질문을 링크 1개로 해결",
      target: "수영 동호회 모임장, 현직 강사, 2년 차 이상 상급반 숙련자 (창립 고수 #001~#100)",
      strength: "말하지 않은 과장 숫자 서버 자동 삭제(특허 B) · 입문자 절감 기여액 기반 배지(특허 C)",
      tone: "동호회 모임장·현직 강사 공감 제안체",
      forbidden: "영구 금지어 자동 정화 (과장 추천 어휘 배제)",
      utmShort: "https://www.handyfit.kr/l/d206b915", landingUrl: "https://www.handyfit.kr/p/gosutem-swim-expert10",
      landingId: "LND-10", videoTplId: "VID-05", personaId: "PER-05", pinId: "PIN-04"
    },
    {
      id: "BRD-CEA", biz: "cea", name: "CEA 교육 (B2B 공급망 ESG)",
      category: "B2B 기업교육 · 공급망 ESG 실사 대응 온라인 교육원 (cea.co.kr)",
      product: "현대차(HMC) 협력사 평가 및 EcoVadis 2026 공급망 실사 대응 ESG 온라인 교육 12과정 & 즉시 수료증 발급",
      target: "글로벌 원청사 및 현대차 공급망 ESG 평가를 앞둔 협력사 ESG·인사·교육 담당자",
      strength: "인권·노동, 안전보건, 탄소중립, 윤리경영 4대 영역 12과정 완비 · 수강 즉시 평가 증빙용 공식 수료증(PDF) 발급",
      tone: "B2B 규제·평가 전문위원 논증체",
      forbidden: "과장 보장·할인 단정 어휘 배제",
      utmShort: "https://www.handyfit.kr/l/8a88af7a", landingUrl: "https://cea.co.kr/",
      landingId: "LND-09", videoTplId: "VID-06", personaId: "PER-02", pinId: "PIN-02"
    },
    {
      id: "BRD-CURATOR", biz: "blog", name: "명진단 · 큐레이터 (다채널 최저가 보드)",
      category: "성분·스펙·단가 교차 검증 콘텐츠 & 다채널 총비용 비교 웹앱",
      product: "1잔 862원 황금배합 단백질 · 피부장벽 보습 · RTX 5000 그래픽카드 다채널 최저가 비교",
      target: "편의점 단백질 음료·광고 화장품·과장 그래픽카드 견적에 지쳐 1회 단가와 실물 성분표를 따지는 소비자",
      strength: "의사·약사·트레이너·실물 성분표 4중 검증(월 7.9만 원·75% 절약) + 배송비 포함 총비용 중립 비교",
      tone: "성분·단가 논증 컨설턴트체 (추천 순위 제휴 가중치 0%)",
      forbidden: "의학적 과장·특가 단정 어휘 배제",
      utmShort: "https://www.handyfit.kr/l/23486f09", landingUrl: "https://mj-cha.github.io/curator/",
      landingId: "LND-08", videoTplId: "VID-07", personaId: "PER-03", pinId: "PIN-03"
    }
  ];

  GS.scriptsByBrand = {
    "BRD-GOSU": {
      title: s1.title,
      fullScript: s1.fullScript,
      editRhythm: s1.editRhythm,
      cuts: s1.cuts,
      reelSets: sets4,
      metaAds: meta4
    },
    "BRD-GOSU-H2": {
      title: "[랜딩4 expert10] 매달 같은 장비 질문, 링크 1개로 끝내는 10분 고수 가방 (15초)",
      fullScript: "매달 신입 회원이 들어올 때마다 단톡방에 수영복·수경 추천과 오리발 사지 마세요를 또 타이핑하고 계신가요? 평소 들고 다니는 가방 사진 1장과 음성 3문항이면 10분 만에 내 기준 고유 링크가 완성됩니다. 말하지 않은 과장 숫자는 서버가 자동 삭제해 내 명예를 지켜 드리고, 팔로워 수가 아니라 입문자가 아낀 금액으로 창립 고수 배지(#001~#100)가 올라갑니다. 지금 무료로 내 수영 가방 링크를 만들어 단톡방 공지에 붙여 보세요.",
      editRhythm: "9:16(1080×1920) · 가방 사진 위 ①~⑥ 자동 번호 핀 팝업 모션 · 인물 노출 0%",
      cuts: [
        { no: "01", time: "0~4초", block: "후킹", type: "모임장 공감", loc: "hf-hero-expert10.png (IMG-H04)", imgSrc: "assets/images/handyfit/hf-hero-expert10.png", scene: "단톡방 '수경 뭐 사요?' 반복 질문 → 고유 가방 링크 1개 전송", sub: "매달 같은 신입 회원 장비 질문,\n이제 링크 1개로 끝냅니다", narration: "매달 신입 회원이 들어올 때마다 같은 장비 설명을 또 타이핑하고 계신가요?", intent: "강사·모임장 반복 설명 피로 직격" },
        { no: "02", time: "4~10초", block: "해결", type: "특허 B 시연", loc: "hf-sec-pin10m.png (IMG-S04)", imgSrc: "assets/images/handyfit/hf-sec-pin10m.png", scene: "가방 사진 1장 ①~⑥ 번호 핀 + 음성 3문항 입력 및 과장 숫자 자동 삭제", sub: "가방 사진 1장 + 음성 3문항이면 10분 완성\n말하지 않은 과장 숫자는 서버가 자동 삭제", narration: "가방 사진 1장과 음성 3문항이면 10분 만에 내 기준 고유 링크가 완성됩니다.", intent: "10분 간편 등록 및 할루시네이션 차단 강조" },
        { no: "03", time: "10~15초", block: "행동유도", type: "특허 C 배지", loc: "handyfit.kr/l/d206b915", imgSrc: "assets/images/bags/bag-ohye-beginner.webp", scene: "'42명이 130만 원 아낌' 감사 리포트 + 창립 고수 #001~#100 배지", sub: "입문자가 아낀 금액으로 인정받는\n창립 고수(#001~#100) 무료 등록", narration: "창립 고수 100분께 드리는 고유 배지, 링크에서 무료로 신청하세요.", intent: "H2 공급 확보 전환 유도" }
      ],
      metaAds: [
        {
          set: "[고수 공급 확보 · 랜딩4 expert10] 강사·동호회 모임장 섭외 세트",
          headline: "매달 들어오는 신입 회원의 '수영복·수경 뭐 사요?' 질문, 이제 링크 하나로 답하세요",
          primaryText: "가방 사진 1장과 음성 3문항이면 10분 만에 내 기준 가방이 완성됩니다. 팔로워 수가 아니라 내 가방 덕분에 초보자가 아낀 금액으로 올라가는 창립 고수(#001~#100)가 되어 주세요.",
          desc: "창립 고수 등록·고유 링크 발급 전액 무료 · 할루시네이션 자동 차단(특허 B)",
          cta: "10분 만에 내 수영 가방 등록하고 창립 배지 받기",
          landingUrl: "https://www.handyfit.kr/p/gosutem-swim-expert10",
          utmMeta: "https://www.handyfit.kr/l/d206b915",
          utmReels: "https://www.handyfit.kr/l/77bf4bd2",
          imgSrc: "assets/images/handyfit/hf-hero-expert10.png"
        }
      ]
    },
    "BRD-CEA": {
      title: "기획 초안 · 현대차 협력사·EcoVadis 공급망 ESG 12과정 온라인 수료",
      fullScript: "2026년 현대자동차 협력사 평가와 에코바디스 공급망 실사에서 가장 먼저 요구하는 증빙이 임직원 ESG 교육 수료증입니다. CEA 교육 온라인 강의실에서는 인권·노동, 안전보건, 탄소중립, 윤리경영 4대 영역 12개 과정을 직무별로 즉시 수강하고, 평가 제출용 공식 수료증 PDF를 바로 발급받습니다.",
      editRhythm: "컷당 1.5~2.0초 전환 · B2B 다크네이비 & 그린 인포그래픽 시연",
      cuts: [
        { no: "01", time: "0~4초", block: "후킹", type: "규제 시급성", loc: "데스크 위 ESG 평가서 정물", scene: "2026 현대차 협력사·EcoVadis 공급망 ESG 실사 체크리스트 클로즈업", sub: "2026 공급망 ESG 평가,\n임직원 교육 증빙 준비되셨나요?", narration: "2026년 공급망 ESG 실사에서 가장 먼저 확인하는 항목은 교육 수료증입니다.", intent: "B2B 담당자 당면 과제 직격" },
        { no: "02", time: "4~8초", block: "공감", type: "집체교육 한계", loc: "일정표 & 엑셀 화면", scene: "교대근무자 집체교육 일정 조율과 수료증 취합 병목 화면", sub: "복잡한 집체교육과 증빙 취합,\n온라인 12과정으로 한 번에 해결", narration: "집체교육 일정을 잡느라 몇 달씩 미루지 마세요.", intent: "인사·ESG 담당자 고충 공감" },
        { no: "03", time: "8~12초", block: "해결", type: "12과정·수료증", loc: "CEA 12과정 커리큘럼 보드", scene: "인권·안전·탄소·윤리 12개 과정 매핑표 및 공식 수료증 PDF 발급", sub: "4대 영역 12개 과정 온라인 수강 즉시\n평가 제출용 수료증 발급", narration: "4대 영역 12개 과정을 수강하는 즉시 평가 제출용 수료증이 발급됩니다.", intent: "즉시 증빙 가치 제시" },
        { no: "04", time: "12~15초", block: "행동유도", type: "커리큘럼 다운로드", loc: "CEA 문의 폼 (/l/8a88af7a)", scene: "[12과정 커리큘럼 PDF 다운로드 & 견적 문의] 클릭", sub: "지금 링크에서 12과정 매핑표와\n수료증 샘플을 받아보세요", narration: "지금 링크에서 12과정 커리큘럼 표와 기업 견적을 받아보세요.", intent: "B2B 리드 폼 전환" }
      ],
      metaAds: [
        { set: "광고 세트 A (현대차·EcoVadis 실사 대응)", headline: "2026 현대차 협력사·EcoVadis ESG 교육 12과정 한 번에 해결", primaryText: "인권·노동, 안전보건, 탄소중립, 윤리경영 4대 영역 12개 과정을 온라인으로 즉시 수강하고 평가 제출용 공식 수료증(PDF)을 바로 발급받으세요.", desc: "온라인 즉시 수강 · 평가 증빙용 공식 수료증 PDF 발급", cta: "12과정 커리큘럼 PDF 받기", landingUrl: "https://cea.co.kr/", utmMeta: "https://www.handyfit.kr/l/8a88af7a", utmReels: "https://www.handyfit.kr/l/8a88af7a" }
      ]
    }
  };
})();
