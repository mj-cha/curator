/* 핸디핏 랜딩 7그룹·25배치·프리셋·다국어 시드 (src/data/handyfitSectionsSeed.js · 15KB 이하) */
window.GOSU_HF_SEED = (function () {
  var LAYOUT_GROUPS = [
    { group: "고객의 고민에 맞는 모양", items: [{ id: "말풍선", icon: "💬" }, { id: "체크 리스트", icon: "☑️" }, { id: "2열 (제목·본문)", icon: "◫" }, { id: "한 문장 강조", icon: "❝" }] },
    { group: "소개하기", items: [{ id: "기본 쌓기", icon: "☰" }, { id: "이미지 위 글", icon: "▣" }, { id: "사진 + 글", icon: "◧" }, { id: "비주얼 우측", icon: "◨" }] },
    { group: "강조하기", items: [{ id: "강조", icon: "⬛" }, { id: "밴드", icon: "▬" }, { id: "얇은 띠", icon: "─" }] },
    { group: "여러 항목 늘어놓기", items: [{ id: "배지 한 줄", icon: "⋯" }, { id: "카드 3열", icon: "▤" }, { id: "지그재그", icon: "⇄" }, { id: "세로 스택", icon: "▤" }, { id: "번호 스텝", icon: "①②③" }, { id: "목록", icon: "≡" }, { id: "사진 슬라이드", icon: "🖼️" }] },
    { group: "비교·가격", items: [{ id: "2열 비교", icon: "⚖️" }, { id: "요금제 카드", icon: "💳" }] },
    { group: "믿음 주기", items: [{ id: "숫자 강조 띠", icon: "123" }, { id: "후기 카드", icon: "★" }] },
    { group: "영상·버튼·신청", items: [{ id: "영상", icon: "▶️" }, { id: "버튼", icon: "🔘" }, { id: "신청 버튼 띠", icon: "📩" }] }
  ];

  var AI_DIRECTIONS = [
    { id: "scene", label: "고객 장면으로", sampleHead: "안경 벗으면 강사님 손도 안 보여 수영장 가기가 망설여졌죠", sampleDesc: "레인 끝에 서서 강사님 손짓을 놓칠까 봐 불안했던 첫 달의 실제 장면을 담았습니다.", layout: "한 문장 강조" },
    { id: "number", label: "숫자로 보여 주기", sampleHead: "초보 평균 탐색 145분 ➔ 7분 단축 · 첫 달 실패 지출 31,000원 방어", sampleDesc: "사지 마 3종 회피(25,000원) + 미개봉 중고·0원 대안(6,000원) 실측 데이터를 비교합니다.", layout: "숫자 강조 띠" },
    { id: "list", label: "항목별로 정리", sampleHead: "내 눈에 맞는 첫 달 준비물, 3가지 기준으로 7분 만에 확정해요", sampleDesc: "① 클리어 vs 미러 비교 ② 좌우 도수 분리 조립법 ③ 다이소·소분 공병 0원 관리", layout: "번호 스텝" },
    { id: "punch", label: "더 짧고 세게", sampleHead: "매장에서 산 18만 원 풀세트, 세 가지만 빼면 5만 원에 끝납니다", sampleDesc: "첫 화면 판매 링크 0개. 현직 강사 5명이 먼저 뺀 과잉 장비부터 확인하세요.", layout: "강조" }
  ];

  var STYLE_PRESETS_8 = [
    { id: "st-ocean", name: "모던 오션블루", btn: "#0284C7", bg: "#F8FAFC", fg: "#0F172A", acc: "#0C3C78" },
    { id: "st-gosu", name: "고수템 딥네이비", btn: "#0C3C78", bg: "#FFFFFF", fg: "#141413", acc: "#F59E0B" },
    { id: "st-cea", name: "CEA 에메랄드", btn: "#0F5132", bg: "#F0FDF4", fg: "#064E3B", acc: "#15803D" },
    { id: "st-dark", name: "다크 라임", btn: "#D4FF34", bg: "#141413", fg: "#F2F1EC", acc: "#D4FF34" },
    { id: "st-warm", name: "웜 에디토리얼", btn: "#141413", bg: "#FAF9F5", fg: "#141413", acc: "#B45309" },
    { id: "st-slate", name: "테크 슬레이트", btn: "#2563EB", bg: "#F1F5F9", fg: "#0F172A", acc: "#1D4ED8" },
    { id: "st-sky", name: "소프트 스카이", btn: "#0369A1", bg: "#E0F2FE", fg: "#0C4A6E", acc: "#0284C7" },
    { id: "st-mono", name: "미니멀 블랙", btn: "#111827", bg: "#FFFFFF", fg: "#111827", acc: "#4B5563" }
  ];

  var COLOR_PRESETS_12 = ["#0284C7", "#0C3C78", "#2563EB", "#0F5132", "#15803D", "#0D9488", "#141413", "#334155", "#B45309", "#D97706", "#DC2626", "#4F46E5"];

  var ADD_PURPOSES_8 = [
    { id: "pain", name: "고객의 고민", desc: "타깃이 겪는 문제와 시행착오 공감", rec: ["말풍선", "숫자 강조 띠", "체크 리스트", "한 문장 강조"], head: "왜 첫 달 준비물에서 실패할까요?", sub: "입문자가 가장 많이 후회하는 과잉 지출 3가지" },
    { id: "sol", name: "해결 방법", desc: "우리만의 3단 해결책과 핵심 기능", rec: ["카드 3열", "사진 + 글", "2열 비교", "지그재그"], head: "현직 강사 5인의 교차 판정으로 해결합니다", sub: "첫 화면 판매 링크 0개 · 조건별 찬반 비교" },
    { id: "trust", name: "믿을 이유", desc: "검증 수치·자격증·실제 사용자 후기", rec: ["숫자 강조 띠", "후기 카드", "배지 한 줄", "강조"], head: "생활스포츠지도사 2급 현직 강사 외 4명 검수", sub: "117개 실사 장비 교차 확인 · 비광고 신뢰도 88.9%" },
    { id: "step", name: "이용 순서", desc: "1-2-3 단계별 쉽고 빠른 진행 과정", rec: ["번호 스텝", "목록", "세로 스택", "사진 슬라이드"], head: "내 상황에 맞는 조합, 7분 만에 확정해요", sub: "① 사지 마 3종 제외 ➔ ② 고수 5인 찬반 ➔ ③ 총비용 비교" },
    { id: "price", name: "가격·혜택", desc: "요금제·총비용 절감액·창립 멤버 혜택", rec: ["요금제 카드", "2열 비교", "체크 리스트", "카드 3열"], head: "매장 풀세트 13.8만 원 ➔ 고수 조합 6.9만 원", sub: "건당 평균 31,000원 직접 현금 절감" },
    { id: "faq", name: "자주 묻는 질문", desc: "구매·신청 직전 망설임을 없애는 Q&A", rec: ["목록", "2열 (제목·본문)", "체크 리스트", "기본 쌓기"], head: "자주 묻는 질문 (FAQ)", sub: "Q. 특정 브랜드 협찬이나 광고 가중치가 있나요? A. 0%입니다." },
    { id: "cta", name: "신청 유도", desc: "설문 폼이나 체크리스트 저장 행동 촉구", rec: ["신청 버튼 띠", "버튼", "밴드", "강조"], head: "지금 1초 만에 무료 체크리스트를 저장하세요", sub: "회원가입 없이 첫 달 사지 마 3종을 바로 확인합니다." },
    { id: "all", name: "모든 모양에서 고르기", desc: "7개 카테고리 25개 배치 전체 보기", rec: ["카드 3열", "숫자 강조 띠", "번호 스텝", "사진 슬라이드", "2열 비교", "요금제 카드", "후기 카드", "영상"], head: "새 커스텀 섹션", sub: "원하는 배치 모양으로 자유롭게 편집하세요." }
  ];

  var ICONS_30 = ["✓", "★", "💬", "⚡", "🛡️", "🎯", "💡", "📌", "🔍", "📊", "💰", "🏆", "⏱️", "🏊", "🥽", "🎒", "📋", "🔒", "🤝", "🌱", "📈", "🎓", "🏅", "🔔", "❤️", "👍", "✨", "🚀", "💎", "없음"];

  var LANG_15 = [
    { code: "ko", name: "한국어", flag: "🇰🇷", hot: true }, { code: "en", name: "영어", flag: "🇺🇸", hot: true }, { code: "ja", name: "일본어", flag: "🇯🇵", hot: true },
    { code: "zh-CN", name: "중국어 간체", flag: "🇨🇳" }, { code: "zh-TW", name: "중국어 번체", flag: "🇹🇼" }, { code: "vi", name: "베트남어", flag: "🇻🇳" },
    { code: "th", name: "태국어", flag: "🇹🇭" }, { code: "es", name: "스페인어", flag: "🇪🇸" }, { code: "fr", name: "프랑스어", flag: "🇫🇷" },
    { code: "de", name: "독일어", flag: "🇩🇪" }, { code: "id", name: "인도네시아어", flag: "🇮🇩" }, { code: "ar", name: "아랍어", flag: "🇸🇦" },
    { code: "ru", name: "러시아어", flag: "🇷🇺" }, { code: "pt", name: "포르투갈어", flag: "🇧🇷" }, { code: "hi", name: "힌디어", flag: "🇮🇳" }
  ];

  function buildFlatlaySvg(mode) { return mode === "skip" ? "thumbs/handyfit/hf-sec-nobuy3.png" : "thumbs/handyfit/hf-hero-skip3.png"; }

  function mk(ov) {
    return Object.assign({
      kind: "mid", titlePos: "위", imgPos: "right", imgSize: "반반", imgRatio: "기본", slideShape: "한 장씩", slideAuto: "3초",
      padY: 36, bg: "#FFFFFF", fg: "#141413", headSize: "보통", headColor: "#0C3C78", headBold: true, showDesc: true,
      inTopNav: false, enabled: true, cta: "", ctaBg: "#0284C7", ctaFg: "#FFFFFF", ctaBold: true, ctaLink: "form", imgType: "none", cards: []
    }, ov);
  }

  function createSections(p) {
    var imp = window.GOSU_HF_IMPORTED && window.GOSU_HF_IMPORTED.toSections && window.GOSU_HF_IMPORTED.toSections(p, mk);
    if (imp) return imp;
    return [
      mk({ id: "sec-hero", kind: "hero", name: "첫 화면", layout: "비주얼 우측", padY: 44, bg: "#0C3C78", fg: "#FFFFFF", headSize: "크게", headColor: "#FFFFFF", badge: p.trustBadge || "김민정 현직 수영강사 외 4명 검수", headline: p.headline || "수영 첫 달 준비물, 세 가지만 빼도 2만 5천 원 아낍니다", desc: p.subcopy || "가장 많이 후회하는 과잉 장비부터 먼저 뺐습니다.", cta: p.cta || "내 준비물 체크리스트 1초 저장", imgType: "main", cards: [{ ic: "✓", t: "첫 화면 링크 0개", d: "비광고 신뢰 88.9%" }, { ic: "🛡️", t: "사지 마 3종 제외", d: "과잉장비 25,000원 방어" }, { ic: "💰", t: "중고·0원 대안", d: "건당 31,000원 절감" }] }),
      mk({ id: "sec-pain", name: "고객 고민", layout: "숫자 강조 띠", imgPos: "left", slideAuto: "끄기", padY: 38, bg: "#E0F2FE", fg: "#0F172A", inTopNav: true, badge: "PROBLEM · 입문자 시행착오", headline: "매장에서 산 수경, 10분 만에 두통이 왔나요", desc: p.sec1NoBuy || "안경·짝눈 수린이가 가장 많이 겪는 첫 달 실패 3가지예요.", imgType: "skip", cards: [{ ic: "🥽", t: "일체형 미러 도수 수경을 고릅니다", d: "좌우 시력이 다른 분은 어지럼증이 생겨요." }, { ic: "🏊", t: "실내수영장에서는 어둡습니다", d: "실내 강습장에서는 강사님 손짓과 레인이 흐릿해요." }, { ic: "💧", t: "김서림방지액까지 잘못 삽니다", d: "스프레이형을 샀다가 눈에 들어가 따가워요." }] }),
      mk({ id: "sec-empathy", name: "공감", layout: "한 문장 강조", usageMode: "선언", imgRatio: "와이드", padY: 34, headSize: "크게", headColor: "#141413", badge: "EMPATHY · 고수 5인 실측", headline: "나만 못 따라가는 것 같아서 수영장 가기가 망설여졌죠", desc: "레인 끝에서 강사님 손짓을 놓치고 눈치만 보던 그 시간, 충분히 속상하셨을 거예요." }),
      mk({ id: "sec-sol", name: "해결책", layout: "카드 3열", cardCols: 3, showCardIcon: true, showCardImg: false, padY: 38, bg: "#F1F5F9", inTopNav: true, badge: "SOLUTION · 3단 의사결정", headline: "내 눈에 맞는 수경 하나로 첫 달부터 달라집니다", desc: p.sec2Cross || "첫 화면 판매 링크 없이 고수 5인의 찬반 근거와 총비용만 대조합니다.", cards: [{ ic: "✓", t: "강사님 손이 또렷이 보여요", d: "투명 렌즈로 실내 형광등 아래서도 환하게 보여요." }, { ic: "❤️", t: "두통 없이 한 시간 수영해요", d: "좌우 도수를 각각 맞춘 부품 조립이라 편안해요." }, { ic: "💰", t: "55,000원만 쓰세요", d: "하드케이스까지 아껴 51,000원으로 끝내요." }] }),
      mk({ id: "sec-srv1", name: "서비스 소개", layout: "번호 스텝", stepStyle: "번호", stepPhoto: "없음", imgPos: "left", imgRatio: "정사각", padY: 38, inTopNav: true, badge: "PROCESS · 무가입 1탭 비교", headline: "내 시력에 맞는 조합, 7분 만에 확정해요", desc: "광고 순위가 아니라 실제로 써본 기준만 정리했어요.", cards: [{ ic: "01", t: "클리어 vs 미러 비교", d: "실내수영장 환경에 어떤 렌즈가 맞는지 먼저 비교해요." }, { ic: "02", t: "좌우 도수 분리 조립법", d: "양쪽 시력이 달라도 알맞게 맞추는 조합만 골라드려요." }, { ic: "03", t: "별도 지출 0원 관리", d: "다이소 안경집으로 대체해 55,000원을 아껴요." }] }),
      mk({ id: "sec-trust", name: "신뢰·후기", layout: "숫자 강조 띠", imgRatio: "와이드", bg: "#E0F2FE", fg: "#0F172A", badge: "VERIFIED · 실측 데이터", headline: "짝눈 고수가 직접 정착한 조합이에요", desc: "3년 차 고수의 정착 조합을 현직 수영강사가 한 번 더 점검했어요.", cards: [{ ic: "★", t: "-3.5/-5.0", d: "조합을 정리한 고수의 양안 시력" }, { ic: "🏆", t: "3년 차", d: "짝눈으로 수영해 온 기간" }, { ic: "💰", t: "55,000원", d: "이 조합으로 아낀 총 금액" }] }),
      mk({ id: "sec-target", name: "추천 대상", layout: "신청 버튼 띠", usageMode: "전환 (버튼)", padY: 34, headColor: "#141413", badge: "FOR WHOM · 핵심 타깃", headline: "나도 두통 없이 수영하고 싶다면", desc: "사전예약만 해두면 조립표를 바로 보내드려요.", cta: "무료 부품표 받기" }),
      mk({ id: "sec-benefit", name: "혜택·가격", layout: "체크 리스트", listStyle: "체크", padY: 32, bg: "#FAF9F5", headColor: "#0F5132", inTopNav: true, badge: "BENEFIT · 창립 멤버 혜택", headline: "첫 달 무료 · 내 가방 단축링크 & QR 즉시 발급", desc: "✓ 가방 사진 1장 + 음성 메모 3문장으로 10분 제작", cards: [{ ic: "✓", t: "무가입 체크리스트 1초 저장", d: "연락처 강요 없이 사지 마 3종을 바로 저장합니다." }, { ic: "🏅", t: "창립 고수 #001~#100 배지", d: "누적 절감 기여액으로 레벨이 올라갑니다." }] }),
      mk({ id: "sec-close", kind: "apply", name: "신청", layout: "신청 버튼 띠", usageMode: "전환 (버튼)", titlePos: "옆", imgRatio: "와이드", padY: 28, bg: "#0C3C78", fg: "#FFFFFF", headColor: "#D4FF34", badge: "APPLY NOW", headline: "지금 1초 만에 첫 달 체크리스트를 저장하세요", desc: "사전예약만 해두면 고수 5인 비교표를 무료로 보내드려요.", cta: "무료 부품표 받기" }),
      mk({ id: "sec-faq", kind: "footer", name: "맨 아래 정보", layout: "기본 쌓기", padY: 24, bg: "#F8FAFC", fg: "#475569", headSize: "작게", headColor: "#1E293B", badge: "FOOTER · 사업자 및 공정위 고지", headline: "고수템 (GOSUTEM) · 협찬 0건 · 추천 순위 제휴 가중치 0%", desc: "상호: 고수하우스 | 대표자: 차명진 | 사업자번호: 123-88-02026 | 이메일: mj.cha@cea.co.kr", footerBizName: "고수하우스", footerCeo: "차명진", footerBizNo: "123-88-02026", footerEmail: "mj.cha@cea.co.kr", snsType: "인스타그램", snsUrl: "https://instagram.com/ll.likelocal" })
    ];
  }

  return {
    LAYOUT_GROUPS: LAYOUT_GROUPS, AI_DIRECTIONS: AI_DIRECTIONS, STYLE_PRESETS_8: STYLE_PRESETS_8,
    COLOR_PRESETS_12: COLOR_PRESETS_12, ADD_PURPOSES_8: ADD_PURPOSES_8, ICONS_30: ICONS_30, LANG_15: LANG_15,
    buildFlatlaySvg: buildFlatlaySvg, createSections: createSections
  };
})();
