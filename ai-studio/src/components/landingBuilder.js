/* 핸디핏 4단계 시각 랜딩 빌더 · 3단 에디터 컨트롤러 (src/components/landingBuilder.js · 15KB 이하) */
window.GOSU_LANDING_BUILDER = window.GOSU_HANDYFIT_EDITOR = (function () {
  var LS_KEY = "gosu-handyfit-editor-v28";
  function createEdForPreset(p, S) {
    return {
      presetId: p.id, title: p.title || ((p.id === "LND-09" ? "CEA " : "고수템 ") + p.id.replace("LND-", "") + "_" + p.name.replace(/^방향\s*\d+\.\s*/, "")),
      step: 2, viewport: "desktop", activeSecId: "", inspectTarget: "sec",
      topNavOn: true, logoType: "글자", logoText: "", topNavCta: "무료 기준표 받기",
      globalStyle: { presetId: "st-ocean", fontScale: "보통", btnHex: "#0284C7", bgHex: "#F8FAFC", fgHex: "#0F172A", accHex: "#0C3C78" },
      showFloatingBar: false, floatMode: "text", showImgPicker: false, imgModalTab: "catalog", aiImgStyle: "실사 사진(정물)",
      showLayoutPopover: true, showAiRewriteDrawer: false, aiRewriteDir: "scene", aiCustomPrompt: "", aiQuota: 10, aiDoneBadge: true,
      showAddSecModal: false, addSecStep: 1, addSecPurposeId: "pain", confirmDeleteIdx: null, moreMenuSecId: null,
      showCtaLinkModal: false, showIconModal: false, editingCardIdx: 0, showPreviewModal: false,
      sections: S.createSections(p)
    };
  }

  function resolvePreset(state, H) {
    var id = state.selectedLandingId;
    var p = H.landingPresets10.find(function (l) { return l.id === id; });
    if (p) return p;
    var imp = window.GOSU_HF_IMPORTED && window.GOSU_HF_IMPORTED.bySlug[id];
    if (imp) return { id: imp.slug, slug: imp.slug, name: imp.title, title: imp.title, imported: true };
    return H.landingPresets10[0];
  }

  function ensureEditorState(state, H) {
    var S = window.GOSU_HF_SEED, p = resolvePreset(state, H);
    if (!state.hfEd || state.hfEd.presetId !== p.id) {
      var saved = null; try { saved = JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch (e) {}
      state.hfEd = (saved && saved.presetId === p.id && saved.sections && saved.sections[0] && saved.sections[0].kind) ? saved : createEdForPreset(p, S);
      if (!state.hfEd.activeSecId && state.hfEd.sections[1]) state.hfEd.activeSecId = state.hfEd.sections[1].id;
    }
    if (!state.hfHistory) state.hfHistory = { undo: [], redo: [] };
    return state.hfEd;
  }

  function pushH(state, ed) {
    if (!state.hfHistory) state.hfHistory = { undo: [], redo: [] };
    state.hfHistory.undo.push(JSON.stringify(ed.sections));
    if (state.hfHistory.undo.length > 25) state.hfHistory.undo.shift();
    state.hfHistory.redo = [];
  }

  function saveEd(ed) { try { localStorage.setItem(LS_KEY, JSON.stringify(ed)); } catch (e) {} }

  function render(state, H, copyText, toast) {
    var mount = document.getElementById("hf-editor-mount"); if (!mount) return;
    var FB = window.GOSU_FORM_BUILDER, SH = window.GOSU_LANDING_SHAPES, ed = ensureEditorState(state, H);
    if (FB) FB.ensureData(state, H);
    var body = (ed.step === 1 && FB) ? FB.renderStep1Idea(state, H, ed) : (ed.step === 3 && FB) ? FB.renderStep3Form(state, H) : (ed.step === 4 && FB) ? FB.renderStep4Publish(state, H, ed) : SH.renderStep2VisualCanvas(state, H, ed);

    mount.innerHTML = (FB ? FB.renderSiteBar(state, H) : '') +
      '<div class="hf-top-header"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<input type="text" id="hf-page-title-in" class="hf-title-input" value="' + ed.title.replace(/"/g, "&quot;") + '" />' +
      '<select id="hf-preset-sel" class="hf-preset-select">' +
      '<optgroup label="고수템 핵심 10선 (핸디핏 실데이터 연동)">' +
      H.landingPresets10.map(function (p) { return '<option value="' + p.id + '" ' + (p.id === ed.presetId ? "selected" : "") + '>[' + p.id + '] ' + p.name + '</option>'; }).join("") +
      '</optgroup>' +
      (window.GOSU_HF_IMPORTED ? '<optgroup label="실제 핸디핏 생성 원본 (추가 11종)">' + window.GOSU_HF_IMPORTED.list.filter(function (x) { return !x.presetId; }).map(function (x) { return '<option value="' + x.slug + '" ' + (x.slug === ed.presetId ? "selected" : "") + '>[실사] ' + x.title + '</option>'; }).join("") + '</optgroup>' : '') +
      '</select></div>' +
      '<div class="hf-stepper">' + [{ n: 1, l: "아이디어 정리" }, { n: 2, l: "페이지 만들기" }, { n: 3, l: "폼 연결" }, { n: 4, l: "게시" }].map(function (st) {
        var done = st.n < ed.step, cur = st.n === ed.step;
        return '<button type="button" class="hf-step-item ' + (cur ? "current" : "") + '" data-hf-act="set-step" data-val="' + st.n + '"><span class="hf-step-dot ' + (done || cur ? "done" : "") + '">' + (done ? "✓" : st.n) + '</span><span>' + st.l + '</span></button>';
      }).join('<span class="hf-step-line"></span>') + '</div></div>' + body;

    bindInlineEvents(mount, state, H, copyText, toast);
  }

  function bindInlineEvents(mount, state, H, copyText, toast) {
    var S = window.GOSU_HF_SEED, ed = state.hfEd, aSec = ed.sections.find(function (s) { return s.id === ed.activeSecId; }) || ed.sections[0];
    var eds = mount.querySelectorAll("[data-hf-edit]");
    for (var i = 0; i < eds.length; i++) {
      eds[i].onfocus = function (e) { ed.showFloatingBar = true; ed.floatMode = e.target.getAttribute("data-hf-edit") === "cta" ? "cta" : "text"; };
      eds[i].oninput = function (e) {
        var sec = ed.sections.find(function (s) { return s.id === e.target.getAttribute("data-sec-id"); });
        if (sec) { sec[e.target.getAttribute("data-hf-edit")] = e.target.innerText.trim(); saveEd(ed); }
      };
    }
    ["t", "d"].forEach(function (k) {
      var attr = "data-hf-card-" + k, els = mount.querySelectorAll("[" + attr + "]");
      for (var c = 0; c < els.length; c++) {
        els[c].oninput = function (e) {
          var sec = ed.sections.find(function (s) { return s.id === e.target.getAttribute("data-sec-id"); }), ci = Number(e.target.getAttribute(attr));
          if (sec && sec.cards && sec.cards[ci]) { sec.cards[ci][k] = e.target.innerText.trim(); saveEd(ed); }
        };
      }
    });
    var onEl = function (id, ev, fn) { var el = document.getElementById(id); if (el) el[ev] = fn; }, rr = function () { saveEd(ed); render(state, H, copyText, toast); };
    onEl("hf-page-title-in", "oninput", function (e) { ed.title = e.target.value; saveEd(ed); });
    onEl("hf-preset-sel", "onchange", function (e) {
      pushH(state, ed); state.selectedLandingId = e.target.value;
      var p = H.landingPresets10.find(function (l) { return l.id === state.selectedLandingId; }) || H.landingPresets10[0];
      state.hfEd = createEdForPreset(p, S); saveEd(state.hfEd); render(state, H, copyText, toast);
    });
    onEl("hf-pady-range", "oninput", function (e) { aSec.padY = Number(e.target.value); rr(); });
    onEl("hf-custom-bg-color", "oninput", function (e) { aSec.bg = e.target.value; aSec.bgLabel = "직접"; aSec.fg = "#FFFFFF"; aSec.headColor = "#FFFFFF"; rr(); });
    onEl("hf-ai-custom-dir", "oninput", function (e) { ed.aiCustomPrompt = e.target.value; saveEd(ed); });
    onEl("hf-topnav-logo-in", "oninput", function (e) { ed.logoText = e.target.value; rr(); });
    onEl("hf-topnav-cta-in", "oninput", function (e) { ed.topNavCta = e.target.value; rr(); });
    onEl("hf-footer-sns-sel", "onchange", function (e) { aSec.snsType = e.target.value; saveEd(ed); });
    onEl("hf-footer-sns-url", "oninput", function (e) { aSec.snsUrl = e.target.value; saveEd(ed); });
    onEl("hf-footer-biz-in", "oninput", function (e) { aSec.footerBizName = e.target.value; aSec.desc = e.target.value + " | " + (aSec.footerBizNo || "123-88-02026"); saveEd(ed); });
    onEl("hf-footer-no-in", "oninput", function (e) { aSec.footerBizNo = e.target.value; saveEd(ed); });
    onEl("hf-video-url-in", "oninput", function (e) { aSec.videoUrl = e.target.value; rr(); });
    onEl("hf-cta-custom-url", "oninput", function (e) { aSec.ctaUrl = e.target.value; saveEd(ed); });
    onEl("fb-form-sel", "onchange", function (e) { state.hfActiveFormId = e.target.value; render(state, H, copyText, toast); });
    onEl("hf-img-file-in", "onchange", function (e) {
      var f = e.target.files && e.target.files[0]; if (!f || typeof FileReader === "undefined") return;
      var r = new FileReader(); r.onload = function (ev) { pushH(state, ed); aSec.imgType = String(ev.target.result); ed.showImgPicker = false; rr(); toast("사진 업로드 완료"); };
      r.readAsDataURL(f);
    });

    var gHex = mount.querySelectorAll("[data-hf-ghex]");
    for (var g = 0; g < gHex.length; g++) {
      gHex[g].onchange = function (e) {
        var k = e.target.getAttribute("data-hf-ghex"), v = e.target.value.trim();
        if (!ed.globalStyle) ed.globalStyle = {}; ed.globalStyle[k] = v;
        if (k === "btnHex") ed.sections.forEach(function (s) { s.ctaBg = v; });
        if (k === "accHex") ed.sections.forEach(function (s) { if (s.kind !== "hero") s.headColor = v; });
        rr(); toast("색상 적용 완료");
      };
    }

    var dragIdx = null, items = mount.querySelectorAll("[data-hf-drag-idx]");
    for (var j = 0; j < items.length; j++) {
      items[j].ondragstart = function (e) { dragIdx = Number(e.currentTarget.getAttribute("data-hf-drag-idx")); };
      items[j].ondragover = function (e) { e.preventDefault(); };
      items[j].ondrop = function (e) {
        e.preventDefault(); var dropIdx = Number(e.currentTarget.getAttribute("data-hf-drag-idx"));
        if (dragIdx !== null && dragIdx !== dropIdx) { pushH(state, ed); ed.sections.splice(dropIdx, 0, ed.sections.splice(dragIdx, 1)[0]); rr(); toast("순서 변경 완료"); }
      };
    }
  }

  return { createEdForPreset: createEdForPreset, ensureEditorState: ensureEditorState, pushH: pushH, saveEd: saveEd, render: render,
    handleClick: function (t, st, H, c, to) { return window.GOSU_LANDING_ACTIONS.handleClick(t, st, H, c, to); } };
})();
