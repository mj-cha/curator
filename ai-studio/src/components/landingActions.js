/* 핸디핏 랜딩 빌더 클릭 액션 처리기 (src/components/landingActions.js · 15KB 이하) */
window.GOSU_LANDING_ACTIONS = (function () {
  var SEC_MAP = {
    "slide-shape": "slideShape", "slide-auto": "slideAuto", "title-pos": "titlePos", "img-size": "imgSize",
    "img-ratio": "imgRatio", "list-style": "listStyle", "emph-style": "emphStyle", "step-style": "stepStyle",
    "step-photo": "stepPhoto", "video-ratio": "videoRatio", "head-color": "headColor", "head-size": "headSize",
    "cta-bg": "ctaBg", "cta-fg": "ctaFg", "set-cta-link": "ctaLink"
  };

  function handleClick(t, state, H, copyText, toast) {
    var LB = window.GOSU_LANDING_BUILDER;
    var S = window.GOSU_HF_SEED, E = window.GOSU_STUDIO_ENGINE, SH = window.GOSU_LANDING_SHAPES, ed = LB.ensureEditorState(state, H);
    var aSec = ed.sections.find(function (s) { return s.id === ed.activeSecId; }) || ed.sections[0];
    if (window.GOSU_ERP_DB && window.GOSU_ERP_DB.handleAction(t, state, H, copyText, toast, function () { LB.saveEd(state.hfEd || ed); LB.render(state, H, copyText, toast); })) return true;

    var actBtn = t.closest("[data-hf-act]");
    if (!actBtn) {
      var pickSec = t.closest("[data-hf-pick-sec]");
      if (pickSec) { ed.activeSecId = pickSec.getAttribute("data-hf-pick-sec"); ed.inspectTarget = "sec"; ed.moreMenuSecId = null; ed.showFloatingBar = true; ed.floatMode = "text"; LB.saveEd(ed); LB.render(state, H, copyText, toast); return true; }
      return false;
    }
    var act = actBtn.getAttribute("data-hf-act"), val = actBtn.getAttribute("data-val");

    if (SEC_MAP[act]) { LB.pushH(state, ed); aSec[SEC_MAP[act]] = val; }
    else if (act === "viewport") ed.viewport = val;
    else if (act === "set-step") { ed.step = Number(val); ed.showCtaLinkModal = false; toast(val + "단계 전환 완료"); }
    else if (act === "undo" && state.hfHistory && state.hfHistory.undo.length) { state.hfHistory.redo.push(JSON.stringify(ed.sections)); ed.sections = JSON.parse(state.hfHistory.undo.pop()); toast("↺ 되돌리기"); }
    else if (act === "redo" && state.hfHistory && state.hfHistory.redo.length) { state.hfHistory.undo.push(JSON.stringify(ed.sections)); ed.sections = JSON.parse(state.hfHistory.redo.pop()); toast("↻ 다시실행"); }
    else if (/^inspect-/.test(act)) ed.inspectTarget = act.replace("inspect-", "");
    else if (act === "apply-global-style") {
      LB.pushH(state, ed); var st = (S.STYLE_PRESETS_8 || []).find(function (x) { return x.id === val; }) || S.STYLE_PRESETS_8[0];
      ed.globalStyle = { presetId: st.id, fontScale: (ed.globalStyle && ed.globalStyle.fontScale) || "보통", btnHex: st.btn, bgHex: st.bg, fgHex: st.fg, accHex: st.acc };
      ed.sections.forEach(function (sec, idx) { sec.ctaBg = st.btn; if (sec.kind === "hero") { sec.bg = st.acc; sec.fg = "#FFFFFF"; sec.headColor = "#FFFFFF"; } else { sec.bg = idx % 2 === 1 ? st.bg : "#FFFFFF"; sec.fg = st.fg; sec.headColor = st.acc; } });
      toast("스타일 [" + st.name + "] 적용");
    } else if (act === "apply-global-color") {
      LB.pushH(state, ed); if (!ed.globalStyle) ed.globalStyle = {}; ed.globalStyle.btnHex = val; ed.globalStyle.accHex = val;
      ed.sections.forEach(function (sec) { sec.ctaBg = val; if (sec.kind !== "hero") sec.headColor = val; }); toast("컬러 [" + val + "] 적용");
    } else if (act === "global-font-scale") { if (!ed.globalStyle) ed.globalStyle = {}; ed.globalStyle.fontScale = val; }
    else if (act === "topnav-bar") ed.topNavOn = (val === "on");
    else if (act === "topnav-logo-type") ed.logoType = val;
    else if (act === "toggle-sec-topnav") { var ns0 = ed.sections.find(function (s) { return s.id === val; }); if (ns0) ns0.inTopNav = !ns0.inTopNav; }
    else if (act === "toggle-layout-popover") ed.showLayoutPopover = !ed.showLayoutPopover;
    else if (act === "pick-layout") {
      LB.pushH(state, ed); aSec.layout = val;
      if (!aSec.cards || !aSec.cards.length) aSec.cards = [{ ic: "✓", t: "핵심 기준 01", d: "현직 강사 5인 교차 검증" }, { ic: "🛡️", t: "핵심 기준 02", d: "실내 조도·소재 실측" }, { ic: "💰", t: "절감 효과 03", d: "건당 31,000원 절약" }];
      if (/사진|비주얼/.test(val) && aSec.imgType === "none") aSec.imgType = "main";
      toast("배치 [" + val + "] 적용");
    } else if (act === "img-pos") { LB.pushH(state, ed); aSec.imgPos = val; if (aSec.imgType === "none") aSec.imgType = "main"; }
    else if (act === "card-cols") { LB.pushH(state, ed); aSec.cardCols = Number(val); }
    else if (act === "card-icon-toggle") { LB.pushH(state, ed); aSec.showCardIcon = (val === "on"); }
    else if (act === "card-img-toggle") { LB.pushH(state, ed); aSec.showCardImg = (val === "on"); }
    else if (act === "usage-mode") { LB.pushH(state, ed); aSec.usageMode = val; if (val === "전환 (버튼)" && !aSec.cta) aSec.cta = "무료 부품표 받기"; }
    else if (act === "top-nav-toggle") { LB.pushH(state, ed); aSec.inTopNav = (val === "on"); }
    else if (act === "pad-y") { LB.pushH(state, ed); aSec.padY = Number(val); }
    else if (act === "sec-bg") { LB.pushH(state, ed); aSec.bg = actBtn.getAttribute("data-bg"); aSec.fg = actBtn.getAttribute("data-fg"); aSec.bgLabel = actBtn.getAttribute("data-label") || "직접"; aSec.headColor = aSec.fg; }
    else if (act === "toggle-ai-drawer") { ed.showAiRewriteDrawer = !ed.showAiRewriteDrawer; if (ed.showAiRewriteDrawer) ed.showLayoutPopover = false; }
    else if (act === "pick-ai-dir") ed.aiRewriteDir = val;
    else if (act === "run-ai-rewrite") {
      LB.pushH(state, ed); var dObj = (S.AI_DIRECTIONS || []).find(function (d) { return d.id === ed.aiRewriteDir; }) || S.AI_DIRECTIONS[0];
      aSec.headline = E ? E.inspectText((ed.aiCustomPrompt || "").trim() || dObj.sampleHead).purified : dObj.sampleHead;
      aSec.desc = E ? E.inspectText(dObj.sampleDesc).purified : dObj.sampleDesc;
      aSec.layout = dObj.layout; ed.aiQuota = Math.max(0, (ed.aiQuota || 10) - 1); ed.aiDoneBadge = true; ed.showAiRewriteDrawer = false; toast("✓ AI 다시 쓰기 완료");
    } else if (act === "close-ai-toast") ed.aiDoneBadge = false;
    else if (act === "add-badge") { LB.pushH(state, ed); aSec.badge = aSec.badge ? "" : "NEW · 핵심 포인트"; }
    else if (act === "add-cta") { LB.pushH(state, ed); aSec.cta = aSec.cta ? "" : "무료 체크리스트 받기"; ed.floatMode = aSec.cta ? "cta" : "text"; ed.showFloatingBar = true; }
    else if (act === "add-card-col") { LB.pushH(state, ed); if (!Array.isArray(aSec.cards)) aSec.cards = []; aSec.cards.push({ ic: "✓", t: "추가 항목 " + (aSec.cards.length + 1), d: "클릭하여 수정" }); toast("+ 칸 추가 완료"); }
    else if (act === "clone-sec") {
      LB.pushH(state, ed); var cIdx = Number(actBtn.getAttribute("data-idx")), cp = JSON.parse(JSON.stringify(ed.sections[cIdx] || aSec));
      cp.id = "sec-" + Date.now().toString(36); cp.name += " (복제)"; cp.kind = "mid"; ed.sections.splice(cIdx + 1, 0, cp); ed.activeSecId = cp.id; ed.moreMenuSecId = null; toast("섹션 복제 완료");
    } else if (act === "toggle-sec-more") ed.moreMenuSecId = (ed.moreMenuSecId === val ? null : val);
    else if (act === "ask-del-sec") { ed.confirmDeleteIdx = Number(actBtn.getAttribute("data-idx")); ed.moreMenuSecId = null; }
    else if (act === "confirm-del-sec") {
      if (ed.confirmDeleteIdx !== null && ed.sections.length > 1) { LB.pushH(state, ed); ed.sections.splice(ed.confirmDeleteIdx, 1); ed.activeSecId = ed.sections[0].id; toast("섹션 삭제 완료"); }
      ed.confirmDeleteIdx = null;
    } else if (act === "open-add-sec-modal") { ed.showAddSecModal = true; ed.addSecStep = 1; }
    else if (act === "pick-add-purpose") { ed.addSecPurposeId = val; ed.addSecStep = 2; }
    else if (act === "add-sec-back") ed.addSecStep = 1;
    else if (act === "confirm-add-sec") {
      LB.pushH(state, ed); var purp = (S.ADD_PURPOSES_8 || []).find(function (p) { return p.id === ed.addSecPurposeId; }) || S.ADD_PURPOSES_8[0];
      var ns = { id: "sec-" + Date.now().toString(36), kind: "mid", name: purp.name, layout: val || "카드 3열", cardCols: 3, showCardIcon: true, titlePos: "위", imgPos: "right", imgSize: "반반", imgRatio: "기본", slideShape: "한 장씩", slideAuto: "3초", padY: 36, bg: "#FFFFFF", fg: "#141413", headSize: "보통", headColor: "#0C3C78", headBold: true, showDesc: true, inTopNav: false, enabled: true, badge: purp.name.toUpperCase(), headline: purp.head, desc: purp.sub, cta: /신청|버튼/.test(val) ? "무료 체크리스트 받기" : "", ctaBg: "#0284C7", ctaFg: "#FFFFFF", ctaBold: true, ctaLink: "form", imgType: /사진|비주얼/.test(val) ? "main" : "none", cards: [{ ic: "✓", t: "핵심 항목 01", d: "현직 고수 5명 교차 검증" }, { ic: "🛡️", t: "핵심 항목 02", d: "과잉장비 25,000원 방어" }, { ic: "💰", t: "핵심 항목 03", d: "중고·0원 대안 31,000원 절감" }] };
      ed.sections.splice(Math.max(1, ed.sections.length - 2), 0, ns); ed.activeSecId = ns.id; ed.showAddSecModal = false; ed.inspectTarget = "sec"; toast("+ [" + purp.name + "] 섹션 추가");
    } else if (act === "focus-cta") { ed.showFloatingBar = true; ed.floatMode = "cta"; }
    else if (act === "cta-bold") { LB.pushH(state, ed); aSec.ctaBold = aSec.ctaBold === false; }
    else if (act === "del-cta") { LB.pushH(state, ed); aSec.cta = ""; aSec.usageMode = "선언"; ed.floatMode = "text"; toast("폼 버튼 삭제"); }
    else if (act === "open-cta-link") ed.showCtaLinkModal = true;
    else if (act === "open-icon-modal") { ed.showIconModal = true; ed.editingCardIdx = Number(actBtn.getAttribute("data-card-idx") || 0); }
    else if (act === "pick-card-icon") { LB.pushH(state, ed); if (aSec.cards && aSec.cards[ed.editingCardIdx || 0]) aSec.cards[ed.editingCardIdx || 0].ic = val; ed.showIconModal = false; toast("아이콘 변경 완료"); }
    else if (act === "open-img-modal") { ed.showImgPicker = true; ed.imgModalTab = ed.imgModalTab || "catalog"; }
    else if (act === "img-modal-tab") ed.imgModalTab = val;
    else if (act === "jump-img-sec") ed.activeSecId = val;
    else if (act === "pick-flatlay-img") { LB.pushH(state, ed); aSec.imgType = val; ed.showImgPicker = false; toast("정물 사진 적용"); }
    else if (act === "set-ai-img-style") ed.aiImgStyle = val;
    else if (act === "run-ai-img-gen") { LB.pushH(state, ed); aSec.imgType = "ai_gen"; ed.showImgPicker = false; toast("✨ AI 정물 생성 완료"); }
    else if (act === "open-preview-modal") ed.showPreviewModal = true;
    else if (act === "close-modals") { ed.showAddSecModal = false; ed.confirmDeleteIdx = null; ed.showCtaLinkModal = false; ed.showIconModal = false; ed.showImgPicker = false; ed.showPreviewModal = false; }
    else if (act === "edit-footer-field") { ed.inspectTarget = "sec"; ed.activeSecId = "sec-faq"; }
    else if (act === "toggle-sec-vis") { LB.pushH(state, ed); var tg = ed.sections.find(function (s) { return s.id === val; }) || aSec; tg.enabled = tg.enabled === false ? true : false; ed.moreMenuSecId = null; }
    else if (act === "toggle-bold") { LB.pushH(state, ed); aSec.headBold = !aSec.headBold; }
    else if (act === "toggle-desc") { LB.pushH(state, ed); aSec.showDesc = !aSec.showDesc; }
    else if (act === "hide-float") { ed.showFloatingBar = false; ed.floatMode = "text"; }
    else if (act === "move-sec") { LB.pushH(state, ed); var idx = Number(actBtn.getAttribute("data-idx")), to = idx + Number(actBtn.getAttribute("data-dir")); if (to >= 0 && to < ed.sections.length) { ed.sections.splice(to, 0, ed.sections.splice(idx, 1)[0]); } }
    else if (act === "export-html" || act === "download-html") { SH.exportStandaloneHtml(state, ed, toast); return true; }

    LB.saveEd(ed); LB.render(state, H, copyText, toast); return true;
  }

  return { handleClick: handleClick };
})();
