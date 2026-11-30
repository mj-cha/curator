/* 핸디핏 5단계 가이드 & 4탭 기획·촬영표 컨트롤러 (src/components/guideAndContent.js · 15KB 이하) */
window.GOSU_GUIDE_CONTENT = (function () {
  var BRANDS_KEY = "gosu-erp-common-brands-v2";
  function ensureGuideState(state) {
    var GS = window.GOSU_GUIDE_SEED || {};
    if (!state.gcMode) state.gcMode = "guide";
    if (!state.gcGuideGroupIdx) state.gcGuideGroupIdx = 0;
    if (!state.gcGuideItemIdx) state.gcGuideItemIdx = 0;
    if (!state.gcContentTab) state.gcContentTab = "brand";
    if (state.gcReelSetIdx === undefined) state.gcReelSetIdx = 0;
    if (!state.gcBrands) {
      try { var s = JSON.parse(localStorage.getItem(BRANDS_KEY) || "null"); if (Array.isArray(s) && s.length) state.gcBrands = s; } catch (e) {}
      if (!state.gcBrands) state.gcBrands = JSON.parse(JSON.stringify(GS.brands || []));
    }
    if (!state.gcActiveBrandId) state.gcActiveBrandId = state.gcBrands[0].id;
    if (!state.gcScripts) state.gcScripts = JSON.parse(JSON.stringify(GS.scriptsByBrand || {}));
  }
  function saveBrands(b) { try { localStorage.setItem(BRANDS_KEY, JSON.stringify(b)); } catch (e) {} }
  function getActiveScript(state, brand) {
    var map = state.gcScripts || {};
    if (!map[brand.id]) {
      map[brand.id] = JSON.parse(JSON.stringify(map["BRD-GOSU"] || window.GOSU_GUIDE_SEED.scriptsByBrand["BRD-GOSU"]));
      map[brand.id].title = "기획 초안 · " + brand.name;
    }
    return map[brand.id];
  }

  function renderStartGuide(state) {
    var GS = window.GOSU_GUIDE_SEED || { guideSteps: [] }, groups = GS.guideSteps;
    var gIdx = Math.max(0, Math.min(groups.length - 1, state.gcGuideGroupIdx || 0)), curGrp = groups[gIdx];
    var iIdx = Math.max(0, Math.min(curGrp.items.length - 1, state.gcGuideItemIdx || 0)), curItem = curGrp.items[iIdx];
    var pct = Math.round(((iIdx + 1) / curGrp.items.length) * 100);

    var accHtml = groups.map(function (g, idx) {
      var open = idx === gIdx;
      return '<div class="step-box" style="padding:0">' +
        '<button type="button" class="nav-btn" style="color:#141413;background:' + (open ? "#EEF6FF" : "#FFF") + '" data-gc-act="pick-guide-grp" data-idx="' + idx + '">' +
        '<span><b>' + g.no + '. ' + g.title + '</b> (' + g.countLabel + ')</span><span>' + (open ? "⌄" : "›") + '</span></button>' +
        (open ? '<div style="padding:6px;display:grid;gap:2px;background:#F8FAFC">' +
          g.items.map(function (it, k) {
            return '<button type="button" class="btn-sm" style="text-align:left;background:' + (k === iIdx ? "#DBEAFE" : "transparent") + '" data-gc-act="pick-guide-item" data-idx="' + k + '">' + it.sub + '</button>';
          }).join("") + '</div>' : '') + '</div>';
    }).join("");

    return '<div class="studio-workspace"><div>' + accHtml + '</div>' +
      '<div class="panel-card" style="margin-bottom:0">' +
      '<div class="panel-head"><span class="badge-accent">' + curGrp.no + '단계 ' + curGrp.title + ' · ' + curItem.sub + '</span>' +
      '<button type="button" class="btn-pri" data-gc-act="jump-target" data-menu="' + curGrp.targetMenu + '" data-step="' + curGrp.targetStep + '">🚀 바로 열기 →</button></div>' +
      '<h2>' + curItem.head + '</h2>' +
      '<div class="step-box" style="background:#1E293B;color:#FFF;margin:10px 0">' +
      '<b style="color:#D4FF34">' + curItem.tip + '</b><p>' + curItem.desc + '</p></div>' +
      '<div style="display:flex;align-items:center;gap:10px">' +
      '<button type="button" class="btn-sec" data-gc-act="guide-prev">← 이전</button>' +
      '<div style="flex:1;height:8px;background:#E2E8F0;border-radius:4px"><div style="width:' + pct + '%;height:100%;background:#2563EB"></div></div>' +
      '<button type="button" class="btn-pri" data-gc-act="guide-next">다음 →</button></div></div></div>';
  }

  function exportShootingGuidePdf(curBrand, sc, toast) {
    return window.GOSU_STUDIO_ENGINE.exportShootingGuidePdf(curBrand, sc, toast);
  }

  function render(state, H) {
    var mount = document.getElementById("hf-guide-content-mount");
    if (!mount) return;
    ensureGuideState(state);
    var curBrand = state.gcBrands.find(function (b) { return b.id === state.gcActiveBrandId; }) || state.gcBrands[0];
    state.gcActiveBrandId = curBrand.id;
    var sc = getActiveScript(state, curBrand), CPV = window.GOSU_CONTENT_PLAN_VIEW;

    mount.innerHTML =
      '<div class="panel-head"><h2>🧭 핸디핏 5단계 시작 가이드 & 콘텐츠 기획(릴스 4세트·촬영가이드·메타 광고 4세트)</h2><div class="cs-seg">' +
      '<button type="button" class="' + (state.gcMode === "guide" ? "active" : "") + '" data-gc-act="set-mode" data-val="guide">① 시작 가이드 (5단계)</button>' +
      '<button type="button" class="' + (state.gcMode === "content" ? "active" : "") + '" data-gc-act="set-mode" data-val="content">⑤ 콘텐츠 기획 4탭 · 촬영가이드 PDF</button></div></div>' +
      (state.gcMode === "guide" ? renderStartGuide(state) : (CPV ? CPV.renderContent4Tabs(state, curBrand, sc) : ""));
    var bSel = document.getElementById("gc-brand-sel");
    if (bSel) bSel.onchange = function (e) { state.gcActiveBrandId = e.target.value; state.gcReelSetIdx = 0; render(state, H); };
  }

  function handleClick(t, state, R, H, E, setMenu, copyText, toast) {
    var btn = t.closest("[data-gc-act]");
    if (!btn) return false;
    ensureGuideState(state);
    var act = btn.getAttribute("data-gc-act"), val = btn.getAttribute("data-val"), GS = window.GOSU_GUIDE_SEED || { guideSteps: [] };
    var curBrand = state.gcBrands.find(function (b) { return b.id === state.gcActiveBrandId; }) || state.gcBrands[0], sc = getActiveScript(state, curBrand);
    var CPV = window.GOSU_CONTENT_PLAN_VIEW, activeRs = CPV ? CPV.getActiveReelSet(state, sc) : sc;

    if (act === "set-mode") state.gcMode = val;
    else if (act === "pick-guide-grp") { state.gcGuideGroupIdx = Number(btn.getAttribute("data-idx")); state.gcGuideItemIdx = 0; }
    else if (act === "pick-guide-item") state.gcGuideItemIdx = Number(btn.getAttribute("data-idx"));
    else if (act === "guide-prev") {
      if (state.gcGuideItemIdx > 0) state.gcGuideItemIdx--;
      else if (state.gcGuideGroupIdx > 0) { state.gcGuideGroupIdx--; state.gcGuideItemIdx = GS.guideSteps[state.gcGuideGroupIdx].items.length - 1; }
    } else if (act === "guide-next") {
      var grp = GS.guideSteps[state.gcGuideGroupIdx];
      if (state.gcGuideItemIdx < grp.items.length - 1) state.gcGuideItemIdx++;
      else if (state.gcGuideGroupIdx < GS.guideSteps.length - 1) { state.gcGuideGroupIdx++; state.gcGuideItemIdx = 0; }
    } else if (act === "jump-target") {
      var tm = btn.getAttribute("data-menu"), ts = Number(btn.getAttribute("data-step") || 1);
      if (tm === "guide") { state.gcMode = "content"; state.gcContentTab = "script"; render(state, H); return true; }
      if (tm === "landing" && state.hfEd) state.hfEd.step = ts;
      if (setMenu) setMenu(tm);
      return true;
    } else if (act === "content-tab") state.gcContentTab = val;
    else if (act === "pick-reel-set") state.gcReelSetIdx = Number(btn.getAttribute("data-idx") || 0);
    else if (act === "pick-brand-go-script") { state.gcActiveBrandId = val; state.gcReelSetIdx = 0; state.gcContentTab = "script"; }
    else if (act === "pick-brand-go-meta") { state.gcActiveBrandId = val; state.gcContentTab = "meta"; }
    else if (act === "copy-raw") { copyText(val, "UTM 단축 링크"); return true; }
    else if (act === "add-brand") {
      var bName = ((document.getElementById("gc-new-b-name") || {}).value || "").trim() || "신규 브랜드";
      var nb = { id: "BRD-" + Date.now().toString(36).toUpperCase().slice(-4), biz: state.bizUnit === "all" ? "gosutem" : state.bizUnit, name: bName, category: (document.getElementById("gc-new-b-cat") || {}).value || "신사업", product: E.inspectText((document.getElementById("gc-new-b-prod") || {}).value || "").purified, target: "2030 입문자", strength: "건당 3.1만 절감", tone: "단문 논증체", forbidden: "과장 단정 어휘 배제", utmShort: "https://www.handyfit.kr/l/7744e6ee", videoTplId: "VID-01", personaId: "PER-01", pinId: "PIN-01" };
      state.gcBrands.unshift(nb); state.gcActiveBrandId = nb.id; saveBrands(state.gcBrands); toast("브랜드 등록 완료");
    } else if (act === "apply-prompt-edit") {
      var cleanTxt = E.inspectText(((document.getElementById("gc-prompt-edit-in") || {}).value || "").trim() || "1번 컷 자막 압축").purified;
      if (activeRs.cuts && activeRs.cuts[0]) activeRs.cuts[0].sub = cleanTxt;
      activeRs.fullScript = E.inspectText("[" + cleanTxt + "] " + activeRs.fullScript).purified; toast("말로 고치기 완료");
    } else if (act === "send-to-video") {
      var bVid = state.gcBrands.find(function (b) { return b.id === val; }) || curBrand;
      state.selectedVidId = (bVid.id === curBrand.id && activeRs && activeRs.videoTplId) ? activeRs.videoTplId : (bVid.videoTplId || "VID-01");
      state.vidCutIdx = 0;
      if (setMenu) setMenu("studio", "video");
      toast("9:16 릴스 캔버스로 전송 완료!"); return true;
    } else if (act === "send-to-copywriter") {
      var bCp = state.gcBrands.find(function (b) { return b.id === val; }) || curBrand;
      state.selectedPersonaId = bCp.personaId || "PER-01"; state.selectedPinId = bCp.pinId || "PIN-01"; state.customCopyText = (bCp.id === curBrand.id ? activeRs.fullScript : getActiveScript(state, bCp).fullScript);
      if (setMenu) setMenu("copy");
      toast("AI 카피라이터 전송 완료!"); return true;
    } else if (act === "copy-script") { copyText(activeRs.title + "\n\n" + activeRs.fullScript, "릴스 대본"); return true; }
    else if (act === "copy-shoot-guide") {
      copyText((activeRs.cuts || []).map(function (c) { return "CUT " + c.no + (c.time ? " (" + c.time + ")" : "") + " [" + c.block + "]\n자막: " + c.sub.replace(/\n/g, " / ") + (c.narration ? "\n대사: " + c.narration : "") + "\n소스·연출: " + c.scene; }).join("\n\n"), "컷별 촬영가이드");
      return true;
    }
    else if (act === "export-shoot-pdf") { exportShootingGuidePdf(curBrand, activeRs, toast); return true; }
    else if (act === "copy-meta-ad") {
      var ad = (sc.metaAds || [])[Number(btn.getAttribute("data-idx"))] || (sc.metaAds || [])[0];
      if (ad) copyText("[" + ad.set + "]\n헤드라인: " + ad.headline + "\n메인 문구: " + ad.primaryText + (ad.desc ? "\n설명: " + ad.desc : "") + "\n메타 UTM: " + (ad.utmMeta || curBrand.utmShort) + (ad.utmReels ? "\n릴스 UTM: " + ad.utmReels : ""), ad.set);
      return true;
    }
    render(state, H); return true;
  }

  return { ensureGuideState: ensureGuideState, render: render, handleClick: handleClick, exportShootingGuidePdf: exportShootingGuidePdf };
})();
