/* 고수하우스 ERP v4.0 6대 기둥 통합 컨트롤러 (src/screens/studioApp.js · 15KB 이하) */
(function () {
  var R = window.GOSU_ROBOMD_DATA, H = window.GOSU_HANDYFIT_DATA, E = window.GOSU_STUDIO_ENGINE;
  var C = window.GOSU_CANVAS_RENDERER, V = window.GOSU_STUDIO_VIEWS, CS = window.GOSU_CS_HUB;

  var FLOW_META = {
    ops: { t: "1. 운영·직원 관제실", d: "AI 직원 12명 현황 · 대표 O/X 결재함 · 인수인계판 · 고객원장 실DB 동기화." },
    projects: { t: "2. 프로젝트 진행 관제", d: "고수템 · CEA 교육 · 블로그 · 마케팅 · 대학원 진행률과 할 일을 실시간 관리합니다." },
    exec: { t: "3. AI 솔루션 실행실", d: "랜딩·홈페이지 → 설문 폼 → 실DB 영구 UTM → 원고·릴스 대본 → ShopMy 카드뉴스." },
    artifacts: { t: "4. 클로드 · 에이전트 아티팩트 허브", d: "웹앱 시연, 사업계획서, IR 피치덱, 연구 결과물을 한 번에 찾아 엽니다." },
    archive: { t: "5. 통합 아카이브 (PPT · 이미지 · 프롬프트 · 드라이브)", d: "흩어져 있던 템플릿, 실사 이미지, 프롬프트 30종+, 드라이브 폴더를 한 곳에 모았습니다." },
    personas: { t: "6. 페르소나 시뮬레이션 랩 (엔비디아 · 비즈포지)", d: "137인 한국인 합성 패널 원장을 조회하고 실제 AI 시뮬레이션 결과를 DB에 저장합니다." }
  };

  var state = {
    bizUnit: "all", menu: "ops", execTab: "landing", archiveTab: "ppt",
    showGuideHelp: false,
    csItems: CS ? CS.loadCatalog() : [], csFolder: "ppt_all", csViewMode: "card", csTag: "", csQuery: "",
    csSelectedId: "real-02", csTreeOpen: true, csLeftWidthPct: 35, csCardMinPx: 185, csSlideRatio: "16:9", csDrawerCols: 2, csSlideIdx: 0,
    selectedTplId: "TPL-01", tplTheme: "dark-lime", selectedLandingId: "LND-01", selectedPersonaId: "PER-01", selectedPinId: "PIN-01", customCopyText: "", selectedQrUtmId: "UTM-01"
  };

  function $(id) { return document.getElementById(id); }
  function toast(msg) {
    var el = $("st-toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast((label || "내용") + " 복사 완료"); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
      toast((label || "내용") + " 복사 완료");
    }
  }
  function downloadCanvas(canvasId, filename) {
    var cv = $(canvasId); if (!cv) return;
    var a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = filename; a.click();
    toast(filename + " PNG 저장 완료");
  }

  function renderBizSwitcher() {
    var chips = document.querySelectorAll("[data-biz-unit]");
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle("active", chips[i].getAttribute("data-biz-unit") === state.bizUnit);
    var meta = FLOW_META[state.menu] || FLOW_META.ops;
    if ($("erp-active-flow-title")) $("erp-active-flow-title").textContent = meta.t;
    if ($("erp-biz-desc")) $("erp-biz-desc").textContent = meta.d;
  }

  function renderExecPanel() {
    var tabBtns = document.querySelectorAll("[data-exec-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      var act = tabBtns[i].getAttribute("data-exec-tab") === state.execTab;
      tabBtns[i].classList.toggle("active", act); tabBtns[i].classList.toggle("current", act);
    }
    var viewKey = state.execTab === "form" ? "landing" : state.execTab;
    var subPanels = document.querySelectorAll("[data-exec-view]");
    for (var j = 0; j < subPanels.length; j++) subPanels[j].hidden = subPanels[j].getAttribute("data-exec-view") !== viewKey;

    if (state.execTab === "landing" || state.execTab === "form") {
      V.renderLandingPanel(state, H, copyText, toast);
      if (state.hfEd) {
        var wantStep = state.execTab === "form" ? 3 : (state.hfEd.step === 3 ? 2 : state.hfEd.step);
        if (state.hfEd.step !== wantStep) { state.hfEd.step = wantStep; V.renderLandingPanel(state, H, copyText, toast); }
      }
    } else if (state.execTab === "utm") {
      V.renderUtmPanel(state, H, E);
    } else if (state.execTab === "content") {
      V.renderCopyPanel(state, H, E);
      if (window.GOSU_GUIDE_CONTENT) { state.gcMode = "content"; window.GOSU_GUIDE_CONTENT.render(state, H); }
    } else if (state.execTab === "shopmy") {
      if (window.GOSU_SHOPMY_CAROUSEL) window.GOSU_SHOPMY_CAROUSEL.render(state, copyText, toast);
      V.renderDesignStudio(state, R, C);
    }
  }

  function renderArchivePanel() {
    var tabBtns = document.querySelectorAll("[data-archive-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      var act = tabBtns[i].getAttribute("data-archive-tab") === state.archiveTab;
      tabBtns[i].classList.toggle("active", act); tabBtns[i].classList.toggle("current", act);
    }
    var subPanels = document.querySelectorAll("[data-archive-view]");
    for (var j = 0; j < subPanels.length; j++) subPanels[j].hidden = subPanels[j].getAttribute("data-archive-view") !== state.archiveTab;

    if (state.archiveTab === "ppt" && CS) CS.renderHub(state);
    else if (state.archiveTab === "images" && window.GOSU_IMG_LIB) window.GOSU_IMG_LIB.render(state);
    else if (state.archiveTab === "prompts" && window.GOSU_ARTIFACT_ARCHIVE) window.GOSU_ARTIFACT_ARCHIVE.renderPromptsTab(state, R);
    else if (state.archiveTab === "folders" && window.GOSU_FOLDER_TREE) window.GOSU_FOLDER_TREE.render(state, H);
  }

  function renderActivePanel() {
    renderBizSwitcher();
    if (state.menu === "ops" && window.GOSU_OPS_VIEW) window.GOSU_OPS_VIEW.renderOps(state, H);
    else if (state.menu === "projects" && window.GOSU_OPS_VIEW) window.GOSU_OPS_VIEW.renderProjects(state);
    else if (state.menu === "exec") renderExecPanel();
    else if (state.menu === "artifacts" && window.GOSU_ARTIFACT_ARCHIVE) window.GOSU_ARTIFACT_ARCHIVE.renderArtifacts(state);
    else if (state.menu === "archive") renderArchivePanel();
    else if (state.menu === "personas" && window.GOSU_PERSONA_LAB) window.GOSU_PERSONA_LAB.render(toast);
  }

  function resolveMenuRoute(m, subTab) {
    if (m === "home" || m === "report") return { m: "ops" };
    if (m === "landing") return { m: "exec", execTab: "landing" };
    if (m === "utm") return { m: "exec", execTab: "utm" };
    if (m === "copy" || m === "guide") return { m: "exec", execTab: "content" };
    if (m === "studio") return { m: "exec", execTab: (subTab === "shopmy" || subTab === "design") ? "shopmy" : "content" };
    if (m === "cshub") return { m: "archive", archiveTab: "ppt" };
    if (m === "images") return { m: "archive", archiveTab: "images" };
    if (m === "folders") return { m: "archive", archiveTab: "folders" };
    return { m: FLOW_META[m] ? m : "ops", execTab: subTab };
  }

  function setMenu(m, subTab) {
    var r = resolveMenuRoute(m, subTab);
    state.menu = r.m;
    if (r.execTab) state.execTab = r.execTab;
    if (r.archiveTab) state.archiveTab = r.archiveTab;
    if (window.GOSU_SIDE_NAV) window.GOSU_SIDE_NAV.sync(state.menu);
    var panels = document.querySelectorAll("[data-menu-panel]");
    for (var j = 0; j < panels.length; j++) panels[j].hidden = panels[j].getAttribute("data-menu-panel") !== state.menu;
    renderActivePanel();
  }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target, bizBtn = t.closest("[data-biz-unit]");
      if (bizBtn) {
        state.bizUnit = bizBtn.getAttribute("data-biz-unit");
        if (state.bizUnit === "cea") { state.selectedPersonaId = "PER-02"; state.selectedPinId = "PIN-02"; state.selectedTplId = "TPL-08"; state.hfActiveSiteId = "site-cea"; state.gcActiveBrandId = "BRD-CEA"; }
        else if (state.bizUnit === "blog") { state.selectedPersonaId = "PER-03"; state.selectedPinId = "PIN-03"; state.selectedTplId = "TPL-06"; state.hfActiveSiteId = "site-curator"; state.gcActiveBrandId = "BRD-CURATOR"; }
        else if (state.bizUnit === "gosutem") { state.selectedPersonaId = "PER-01"; state.selectedPinId = "PIN-01"; state.selectedTplId = "TPL-01"; state.hfActiveSiteId = "site-gosutem"; state.gcActiveBrandId = "BRD-GOSU"; }
        renderActivePanel(); toast("사업부 필터 전환 완료"); return;
      }
      var menuBtn = t.closest("[data-menu-btn]");
      if (menuBtn) { setMenu(menuBtn.getAttribute("data-menu-btn"), menuBtn.getAttribute("data-sub-tab")); return; }
      var exTab = t.closest("[data-exec-tab]");
      if (exTab) { state.execTab = exTab.getAttribute("data-exec-tab"); renderExecPanel(); return; }
      var arTab = t.closest("[data-archive-tab]");
      if (arTab) { state.archiveTab = arTab.getAttribute("data-archive-tab"); renderArchivePanel(); return; }

      if (window.GOSU_OPS_VIEW && window.GOSU_OPS_VIEW.handleClick(t, state, H, setMenu, copyText, toast, renderActivePanel)) return;
      if (window.GOSU_ARTIFACT_ARCHIVE && window.GOSU_ARTIFACT_ARCHIVE.handleClick(t, state, R, copyText, toast)) return;
      if (CS && CS.handleClick(t, state, R, C, V, setMenu, copyText, toast)) return;
      if (window.GOSU_GUIDE_CONTENT && window.GOSU_GUIDE_CONTENT.handleClick(t, state, R, H, E, setMenu, copyText, toast)) return;
      if (window.GOSU_LANDING_BUILDER && window.GOSU_LANDING_BUILDER.handleClick(t, state, H, copyText, toast)) return;
      if (window.GOSU_FOLDER_TREE && window.GOSU_FOLDER_TREE.handleClick(t, state, H, setMenu, copyText, toast)) return;
      if (window.GOSU_ERP_DB && window.GOSU_ERP_DB.handleAction(t, state, H, copyText, toast, renderActivePanel)) return;

      var pickDesign = t.closest("[data-pick-design]");
      if (pickDesign) { state.selectedTplId = pickDesign.getAttribute("data-pick-design"); V.renderDesignStudio(state, R, C); return; }
      var pickLanding = t.closest("[data-pick-landing]");
      if (pickLanding) { state.selectedLandingId = pickLanding.getAttribute("data-pick-landing"); V.renderLandingPanel(state, H, copyText, toast); return; }
      var copyUtm = t.closest("[data-copy-utm]");
      if (copyUtm) { copyText(copyUtm.getAttribute("data-copy-utm"), "단축 주소"); return; }
      var qrUtm = t.closest("[data-qr-utm]");
      if (qrUtm) { state.selectedQrUtmId = qrUtm.getAttribute("data-qr-utm"); V.renderUtmPanel(state, H, E); toast("QR 코드 선택 갱신 완료"); return; }
    });

    document.addEventListener("change", function (e) {
      var t = e.target, targetId = t.getAttribute("data-cs-edit-title") || t.getAttribute("data-cs-edit-tags") || t.getAttribute("data-cs-edit-note");
      if (targetId) {
        var found = state.csItems.find(function (x) { return x.id === targetId; });
        if (found) {
          if (t.getAttribute("data-cs-edit-title")) found.title = t.value.trim();
          if (t.getAttribute("data-cs-edit-tags")) found.tags = t.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (t.getAttribute("data-cs-edit-note")) found.note = t.value.trim();
          CS.saveCatalog(state.csItems); toast(targetId + " 저장 완료");
        }
      }
    });

    var bindChange = function (id, fn) { var el = $(id); if (el) el.addEventListener("input", fn); };
    bindChange("cs-search-in", function (e) { state.csQuery = e.target.value; CS.renderHub(state); });
    bindChange("design-theme-sel", function (e) { state.tplTheme = e.target.value; V.renderDesignStudio(state, R, C); });
    bindChange("design-headline-in", function () { V.renderDesignStudio(state, R, C); });
    bindChange("design-subhead-in", function () { V.renderDesignStudio(state, R, C); });
    bindChange("copy-persona-sel", function (e) { state.selectedPersonaId = e.target.value; V.renderCopyPanel(state, H, E); });
    bindChange("copy-pin-sel", function (e) { state.selectedPinId = e.target.value; V.renderCopyPanel(state, H, E); });
    bindChange("copy-custom-in", function (e) { state.customCopyText = e.target.value; V.renderCopyPanel(state, H, E); });

    var onBtn = function (id, fn) { var el = $(id); if (el) el.onclick = fn; };
    onBtn("btn-cs-add", function () {
      var titleEl = $("cs-new-title"), srcEl = $("cs-new-src"), title = (titleEl && titleEl.value.trim()) || "새 전사 템플릿", src = (srcEl && srcEl.value) || "baze", isPpt = src === "baze" || src === "local_pptx";
      var newItem = { id: src.slice(0, 3) + "-" + Date.now().toString(36).slice(-4), biz: state.bizUnit === "all" ? "gosutem" : state.bizUnit, source: src, type: isPpt ? "ppt_template" : "sns_template", title: title, ratio: isPpt ? "16:9" : "4:5", slideCount: isPpt ? 12 : 5, tags: ["사업계획서", "전사공용"], note: "직접 등록" };
      state.csItems.unshift(newItem); state.csSelectedId = newItem.id; if (titleEl) titleEl.value = "";
      CS.saveCatalog(state.csItems); CS.renderHub(state); toast("'" + title + "' 추가 완료");
    });
    onBtn("btn-dl-design", function () { downloadCanvas("cv-design-studio", "gosu-studio-banner-" + state.selectedTplId + "_v1.png"); });
    onBtn("btn-copy-clean-text", function () { copyText($("copy-result-box").value, "완성 원고"); });
    onBtn("btn-add-utm", function () {
      var ch = $("utm-new-ch").value, camp = $("utm-new-camp").value || "2612_erp", entry = E.createUtmEntry(ch, ch, "social", camp, "swim");
      entry.biz = state.bizUnit === "all" ? "gosutem" : state.bizUnit;
      if (window.GOSU_REALTIME_STORE) window.GOSU_REALTIME_STORE.saveUtm(entry, H, toast);
      else H.utmLinks.unshift(entry);
      state.selectedQrUtmId = entry.id; V.renderUtmPanel(state, H, E);
    });
  }

  function boot() {
    window.GOSU_APP = { state: state, setMenu: setMenu };
    bindEvents();
    setMenu("ops");
    if (window.GOSU_REALTIME_STORE && window.GOSU_REALTIME_STORE.isSbOn()) {
      window.GOSU_REALTIME_STORE.pullFromSupabase(H, null, renderActivePanel);
    }
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", boot); else boot();
})();
