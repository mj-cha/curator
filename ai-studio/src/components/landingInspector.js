/* 핸디핏 랜딩 빌더 우측 인스펙터 (전체설정·상단메뉴·맨아래정보·7그룹25배치·배치별 동적옵션) (src/components/landingInspector.js · 15KB 이하) */
window.GOSU_LANDING_INSPECTOR = (function () {
  function buildCatalogSvg(mode) {
    var S = window.GOSU_HF_SEED || {};
    if (mode && (mode.indexOf("data:image/") === 0 || mode.indexOf("thumbs/") === 0 || mode.indexOf("assets/") === 0 || mode.indexOf("http") === 0)) return mode;
    var REAL = {
      main: "thumbs/handyfit/hf-hero-skip3.png",
      skip: "thumbs/handyfit/hf-sec-nobuy3.png",
      bag_ohye: "thumbs/youtubers/yt01_ohye_beginner_flatlay.png",
      bag_chorok: "thumbs/youtubers/yt02_ohye_swim_flatlay.png",
      budget: "thumbs/handyfit/hf-hero-budget5.png",
      glasses: "thumbs/handyfit/hf-sec-goggles4.png",
      expert10: "thumbs/handyfit/hf-hero-expert10.png",
      pin10m: "thumbs/handyfit/hf-sec-pin10m.png"
    };
    if (REAL[mode]) return REAL[mode];
    var m = {
      bag_ohye: ["#0F2942", "물먹는오예 실사 가방", "초보 강습 5종 알짜 플랫레이", "투명 수경 · 실리콘 수모 · 탄탄이 5부 · 습식타월"],
      bag_chorok: ["#1E293B", "초록 새벽반 가방", "출근 전 50분 컷 초경량 메쉬백", "배수 메쉬백 · 케이스 습식타월 · 약산성 워시"],
      budget: ["#141413", "특허 A 예산 최적화", "매장 18.4만 ➔ 고수 조합 5.4만", "사지 마 회피 -2.5만 + 중고·0원 대안 -0.6만"],
      cea: ["#0F5132", "CEA 공급망 ESG 교육", "현대차 협력사 · EcoVadis 12과정", "인권·안전·탄소·윤리 · 즉시 수료증 발급"],
      protein: ["#1F2937", "4중 검증 단백질", "1잔 862원 황금배합 (월 7.9만 절약)", "당류 0g · 단백질 24g · 식이섬유 5.1g"],
      rtx: ["#0F172A", "테크 5인 벤치마크", "RTX 5060Ti 16GB vs 5070 보드", "8GB 제외 · 배송비 포함 중립 총비용 비교"],
      ai_gen: ["#1E1B4B", "AI 정물 스튜디오 생성", "맞춤형 고해상도 장비 정물 렌더링", "인물 0% 매트 배경 위 실물 장비 탑뷰"]
    }[mode] || ["#0C3C78", "인물 0% 실물 정물", "고수 5명 교차 검증 정물 카드", "첫 화면 판매 링크 0개 · 총비용 비교"];
    return "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="' + m[0] + '"/><rect x="30" y="26" width="580" height="308" rx="14" fill="rgba(255,255,255,0.06)" stroke="#D4FF34" stroke-width="2"/><rect x="52" y="48" width="230" height="32" rx="6" fill="#D4FF34"/><text x="64" y="70" fill="#11110F" font-family="Pretendard,sans-serif" font-size="15" font-weight="900">' + m[1] + '</text><text x="52" y="138" fill="#FFF" font-family="Pretendard,sans-serif" font-size="24" font-weight="900">' + m[2] + '</text><text x="52" y="182" fill="#CBD5E1" font-family="Pretendard,sans-serif" font-size="15" font-weight="700">' + m[3] + '</text></svg>');
  }

  var P = function () { return window.GOSU_LANDING_PANELS; };
  function segRow(a, b, c, d) { return P().segRow(a, b, c, d); }

  function renderLayoutDynamicRows(s) {
    var ly = s.layout, ratioRow = segRow("사진 비율", ["와이드", "기본", "정사각", "세로"], s.imgRatio || "기본", "img-ratio"), titlePosRow = segRow("제목 위치", ["위", "옆"], s.titlePos || "위", "title-pos");
    if (ly === "사진 슬라이드") return segRow("모양", ["한 장씩", "옆 사진 보이기", "계속 흐르기"], s.slideShape || "한 장씩", "slide-shape") + segRow("자동으로 넘기기", ["끄기", "3초", "5초", "7초"], s.slideAuto || "3초", "slide-auto") + ratioRow;
    if (ly === "사진 + 글" || ly === "비주얼 우측") return segRow("사진 위치", [{ l: "왼쪽", v: "left" }, { l: "오른쪽", v: "right" }], s.imgPos === "left" ? "left" : "right", "img-pos") + segRow("사진 크기", ["반반", "크게"], s.imgSize || "반반", "img-size") + ratioRow;
    if (ly === "카드 3열" || ly === "카드") return segRow("열 수", [{ l: "2열", v: 2 }, { l: "3열", v: 3 }, { l: "4열", v: 4 }], s.cardCols || 3, "card-cols") + titlePosRow + segRow("아이콘", [{ l: "켜기", v: "on" }, { l: "끄기", v: "off" }], s.showCardIcon !== false ? "on" : "off", "card-icon-toggle") + segRow("카드 사진", [{ l: "없음", v: "off" }, { l: "추가", v: "on" }], s.showCardImg ? "on" : "off", "card-img-toggle");
    if (ly === "한 문장 강조" || ly === "밴드" || ly === "신청 버튼 띠") return segRow("쓰임", ["선언", "전환 (버튼)"], s.usageMode || "선언", "usage-mode");
    if (ly === "체크 리스트" || ly === "목록") return segRow("모양", ["구분선", "체크", "아이콘", "접기"], s.listStyle || "체크", "list-style") + titlePosRow;
    if (ly === "강조") return segRow("모양", ["박스", "숫자 카드", "인용구"], s.emphStyle || "박스", "emph-style");
    if (ly === "번호 스텝" || ly === "단계") return segRow("모양", ["번호", "세로선"], s.stepStyle || "번호", "step-style") + segRow("항목 사진", ["없음", "추가"], s.stepPhoto || "없음", "step-photo");
    if (ly === "말풍선" || ly === "숫자 강조 띠" || ly === "후기 카드") return titlePosRow;
    if (ly === "지그재그" || ly === "세로 스택") return ratioRow;
    if (ly === "영상") return '<label class="field-label">유튜브 영상 주소<input type="text" id="hf-video-url-in" value="' + (s.videoUrl || "https://youtu.be/gosutem-swim-demo") + '" /></label>' + segRow("영상 비율", ["가로 16:9", "세로 9:16 (쇼츠)"], s.videoRatio || "가로 16:9", "video-ratio");
    return "";
  }

  function renderInspector(activeSec, ed) {
    var S = window.GOSU_HF_SEED || {};
    if (ed.inspectTarget === "root") return P().renderRootPageSettings(ed);
    if (ed.inspectTarget === "topnav") return P().renderTopNavInspector(ed);
    if (activeSec.kind === "footer" || activeSec.id === "sec-faq") return P().renderFooterInspector(activeSec);

    var curDir = ed.aiRewriteDir || "scene", groups = S.LAYOUT_GROUPS || [], dirs = S.AI_DIRECTIONS || [];
    var layoutPopoverHtml = ed.showLayoutPopover ? ('<div class="hf-layout-popover">' + groups.map(function (grp) {
      return '<div class="hf-lp-group"><div class="hf-lp-gtitle">' + grp.group + '</div><div class="hf-lp-grid">' +
        grp.items.map(function (it) { return '<button type="button" class="hf-lp-item ' + (activeSec.layout === it.id ? "active" : "") + '" data-hf-act="pick-layout" data-val="' + it.id + '"><span class="hf-lp-wire">' + it.icon + '</span><span>' + it.id + '</span></button>'; }).join("") + '</div></div>';
    }).join("") + '</div>') : "";

    var aiDrawerHtml = ed.showAiRewriteDrawer ? ('<div class="hf-ai-drawer"><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px">어떤 방향으로 다시 쓸까요?</div><div style="display:grid;gap:6px;margin-bottom:8px">' +
      dirs.map(function (d) { return '<button type="button" class="hf-ai-dir-btn ' + (curDir === d.id ? "active" : "") + '" data-hf-act="pick-ai-dir" data-val="' + d.id + '"><span>' + d.label + '</span><span>' + (curDir === d.id ? "✓" : "") + '</span></button>'; }).join("") +
      '<input type="text" id="hf-ai-custom-dir" placeholder="또는 직접 적기 — 예: 가격 부담을 줄이는 쪽으로" value="' + (ed.aiCustomPrompt || "").replace(/"/g, "&quot;") + '" style="font-size:12px;padding:8px 10px;border-radius:8px;border:1px solid #E2E8F0" /></div><button type="button" class="hf-ai-run-btn" data-hf-act="run-ai-rewrite">다시 쓰기</button><div style="text-align:center;font-size:11px;color:#64748B;margin-top:6px">문구와 배치만 바뀌어요 · 사진·여백·배경은 그대로</div></div>') : "";

    var bgRowHtml = activeSec.layout === "이미지 위 글" ? "" : ('<div class="hf-insp-row"><span>배경 · ' + (activeSec.bgLabel || "자동") + '</span><div style="display:flex;align-items:center;gap:6px">' +
      [{ bg: "#FFFFFF", fg: "#141413", l: "자동" }, { bg: "#E0F2FE", fg: "#0F172A", l: "바탕색" }, { bg: "#0284C7", fg: "#FFFFFF", l: "메인 색" }, { bg: "#0C3C78", fg: "#FFFFFF", l: "딥 네이비" }, { bg: "#141413", fg: "#D4FF34", l: "다크" }].map(function (c, idx) {
        var hatch = idx === 0 ? "background:repeating-linear-gradient(45deg,#FFF,#FFF 4px,#E2E8F0 4px,#E2E8F0 8px)" : "background:" + c.bg;
        return '<button type="button" class="hf-bg-swatch ' + (activeSec.bg === c.bg ? "active" : "") + '" style="' + hatch + '" title="' + c.l + '" data-hf-act="sec-bg" data-bg="' + c.bg + '" data-fg="' + c.fg + '" data-label="' + c.l + '"></button>';
      }).join("") + '<label class="hf-color-wheel" title="직접 고르기"><input type="color" id="hf-custom-bg-color" value="' + (activeSec.bg.charAt(0) === "#" ? activeSec.bg : "#0C3C78") + '" /></label></div></div>');

    return '<aside class="hf-inspector"><div class="hf-insp-card">' +
      '<div class="hf-insp-title"><button type="button" style="border:0;background:transparent;cursor:pointer;font-weight:800;color:#2563EB" data-hf-act="inspect-root">&lt; 페이지 설정</button> / <b>' + activeSec.name + '</b></div>' +
      '<div class="hf-insp-row"><span>배치</span><button type="button" class="hf-layout-trigger ' + (ed.showLayoutPopover ? "open" : "") + '" data-hf-act="toggle-layout-popover"><span>▤ ' + activeSec.layout + '</span><span>' + (ed.showLayoutPopover ? "▲" : "▼") + '</span></button></div>' +
      layoutPopoverHtml + renderLayoutDynamicRows(activeSec) +
      segRow("위아래 여백", [{ l: "좁게", v: 22 }, { l: "보통", v: 38 }, { l: "넓게", v: 62 }], activeSec.padY, "pad-y") +
      '<div style="display:flex;align-items:center;gap:8px;padding:2px 0 4px"><input type="range" id="hf-pady-range" min="16" max="84" value="' + activeSec.padY + '" style="flex:1;accent-color:#2563EB;cursor:pointer" /><button type="button" class="btn-sm" data-hf-act="pad-y" data-val="38">기본</button></div>' +
      bgRowHtml + segRow("상단 메뉴", [{ l: "제거", v: "off" }, { l: "추가", v: "on" }], activeSec.inTopNav ? "on" : "off", "top-nav-toggle") +
      '<div class="hf-ai-box"><button type="button" class="hf-ai-rewrite-btn" data-hf-act="toggle-ai-drawer"><span>✨ AI로 다시 쓰기</span><span style="color:#64748B;font-weight:700">무료 ' + (ed.aiQuota !== undefined ? ed.aiQuota : 10) + '회 ' + (ed.showAiRewriteDrawer ? "⌃" : "⌄") + '</span></button>' + aiDrawerHtml + '</div></div>' +
      (ed.aiDoneBadge ? '<div class="hf-ai-done-toast"><span>✓ AI 작업이 끝났어요</span><button type="button" data-hf-act="close-ai-toast">⌃</button></div>' : '') + '</aside>';
  }

  if (window.GOSU_HF_SEED) window.GOSU_HF_SEED.renderInspector = renderInspector;
  return { buildCatalogSvg: buildCatalogSvg, renderInspector: renderInspector };
})();
