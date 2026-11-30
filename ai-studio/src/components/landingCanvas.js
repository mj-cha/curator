/* 핸디핏 2단계 3단 캔버스(좌측 순서·중앙 화면·우측 설정) & 단독 HTML 저장 (src/components/landingCanvas.js · 15KB 이하) */
(function () {
  var SH = window.GOSU_LANDING_SHAPES;
  function ab(act, lbl, ex) { return '<button type="button" data-hf-act="' + act + '"' + (ex || "") + '>' + lbl + '</button>'; }
  function renderStep2VisualCanvas(state, H, ed) {
    var INSP = window.GOSU_LANDING_INSPECTOR, MOD = window.GOSU_LANDING_MODALS;
    var vis = ed.sections.filter(function (s) { return s.enabled !== false; });
    var activeSec = ed.sections.find(function (s) { return s.id === ed.activeSecId; }) || vis[0] || ed.sections[0];
    ed.activeSecId = activeSec.id;
    var vpWidth = ed.viewport === "desktop" ? "100%" : ed.viewport === "tablet" ? "560px" : "375px";
    var mul = (ed.globalStyle && ed.globalStyle.fontScale === "크게") ? 1.12 : 1;
    var sizeMap = { "작게": Math.round(19 * mul) + "px", "보통": Math.round(23 * mul) + "px", "크게": Math.round(28 * mul) + "px", "아주 크게": Math.round(33 * mul) + "px" };
    var ratioMap = { "와이드": "16 / 9", "기본": "4 / 3", "정사각": "1 / 1", "세로": "3 / 4" };
    var navItems = ed.sections.filter(function (s) { return s.inTopNav && s.enabled !== false; });

    var leftCol = '<aside class="hf-left-order"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong style="font-size:13px">페이지 순서</strong><span style="font-size:11px;color:#64748B">끌어서 변경</span></div>' +
      '<div class="hf-order-item ' + (ed.inspectTarget === "topnav" ? "active" : "") + '" style="margin-bottom:6px;cursor:pointer" data-hf-act="inspect-topnav"><div><b>상단 메뉴</b><br><small>' + (ed.topNavOn !== false ? "켜짐" : "꺼짐") + ' · 메뉴 ' + navItems.length + '개</small></div><span>⚙️</span></div><div class="hf-order-list">' +
      ed.sections.map(function (s, idx) {
        var off = s.enabled === false, isAct = s.id === ed.activeSecId && ed.inspectTarget !== "topnav", hasMore = s.kind === "mid", menuOpen = ed.moreMenuSecId === s.id, ix = ' data-idx="' + idx + '"';
        return '<div class="hf-order-item ' + (isAct ? "active" : "") + '" style="position:relative;' + (off ? "opacity:0.48" : "") + '" draggable="true" data-hf-drag-idx="' + idx + '" data-hf-pick-sec="' + s.id + '">' +
          '<div style="display:flex;align-items:center;gap:7px"><span class="hf-drag-handle">⋮⋮</span><div><b>' + s.name + (off ? " (숨김)" : "") + '</b><br><small>' + s.layout + '</small></div></div>' +
          (hasMore ? ab("toggle-sec-more", "⋯", ' class="btn-sm" style="padding:2px 6px;border:0;background:transparent" data-val="' + s.id + '"') : '') +
          (menuOpen ? '<div style="position:absolute;right:8px;top:36px;background:#FFF;border:1px solid #CBD5E1;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,0.16);z-index:20;display:flex;flex-direction:column;min-width:88px;padding:4px">' +
            ab("clone-sec", "복제", ' class="btn-sm" style="border:0;text-align:left"' + ix) + ab("toggle-sec-vis", off ? "보이기" : "숨기기", ' class="btn-sm" style="border:0;text-align:left" data-val="' + s.id + '"') + ab("ask-del-sec", "삭제", ' class="btn-sm" style="border:0;text-align:left;color:#E11D48"' + ix) + '</div>' : '') + '</div>';
      }).join("") + '</div>' + ab("open-add-sec-modal", "+ 섹션 추가", ' class="hf-add-sec-btn"') + '</aside>';

    var secsHtml = ed.sections.map(function (s, idx) {
      if (s.enabled === false) return "";
      var isAct = s.id === ed.activeSecId, hSize = sizeMap[s.headSize] || "24px", rCss = ratioMap[s.imgRatio] || "4 / 3", hasImg = s.imgType && s.imgType !== "none";
      return '<section class="hf-canvas-sec ' + (isAct ? "active" : "") + '" data-hf-pick-sec="' + s.id + '" style="background:' + s.bg + ';color:' + s.fg + ';padding:' + s.padY + 'px 24px">' + SH.renderSectionShapeBody(s, idx, hSize, rCss, hasImg, isAct, ed) + '</section>';
    }).join("");

    var stickyHeader = ed.topNavOn !== false ? ('<header class="hf-page-sticky-nav" data-hf-act="inspect-topnav" style="cursor:pointer"><strong contenteditable="true">' + (ed.logoText || ed.title) + '</strong><div style="display:flex;align-items:center;gap:10px;font-size:11.5px;color:#475569;flex-wrap:wrap">' + navItems.map(function (n) { return '<span>' + n.name + '</span>'; }).join("") + '<span class="hf-nav-cta" style="white-space:nowrap">' + (ed.topNavCta || (ed.sections[0] ? ed.sections[0].cta : "무료 등록")) + '</span></div></header>') : "";

    var centerCol = '<div style="min-width:0"><div class="hf-sub-toolbar"><div style="display:flex;align-items:center;gap:6px">' + ab("undo", "↺", ' class="cs-icon-btn"') + ab("redo", "↻", ' class="cs-icon-btn"') + '<span class="hf-saved-pill">● 저장됨</span></div><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><div class="cs-seg">' +
      [["desktop", "🖥 데스크톱"], ["tablet", "📱 태블릿"], ["mobile", "📱 모바일"]].map(function (v) { return ab("viewport", v[1], ' class="' + (ed.viewport === v[0] ? "active" : "") + '" data-val="' + v[0] + '"'); }).join("") +
      '</div>' + ab("open-preview-modal", "미리보기 ↗", ' class="btn-sm"') + ab("open-img-modal", "🖼 사진 설정", ' class="btn-sm" style="background:#EEF2FF;color:#1D4ED8"') + '</div></div><div class="hf-canvas-viewport"><div class="hf-device-frame" style="width:' + vpWidth + ';max-width:100%">' + stickyHeader + secsHtml + '</div></div></div>';

    return '<div class="hf-3col-grid">' + leftCol + centerCol + INSP.renderInspector(activeSec, ed) + '</div><div class="hf-bottom-bar">' + ab("set-step", "← 아이디어 수정", ' class="btn-sec" data-val="1"') + ab("set-step", "폼 연결 →", ' class="hf-next-pill-btn" data-val="3"') + '</div>' + (MOD ? MOD.renderAllModals(ed, activeSec, state) : "");
  }

  function exportStandaloneHtml(state, ed, toast) {
    var htmlSecs = ed.sections.filter(function (s) { return s.enabled !== false; }).map(function (s) { return "<section style='background:" + s.bg + ";color:" + s.fg + ";padding:" + s.padY + "px 28px'><small>" + s.badge + "</small><h2>" + s.headline + "</h2>" + (s.showDesc ? "<p>" + s.desc + "</p>" : "") + "</section>"; }).join("");
    var doc = "<!doctype html><html lang='" + (ed.activeLang || "ko") + "'><head><meta charset='utf-8'><title>" + ed.title + "</title></head><body style='margin:0;font-family:sans-serif'><div style='max-width:720px;margin:0 auto'>" + htmlSecs + "</div></body></html>";
    if (typeof Blob !== "undefined" && typeof URL !== "undefined" && URL.createObjectURL) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([doc], { type: "text/html;charset=utf-8" })); a.download = "curator-p-" + (ed.slug || ed.presetId.toLowerCase()) + ".html"; a.click(); }
    if (toast) toast("단독 HTML 저장 완료");
    return doc;
  }

  SH.renderStep2VisualCanvas = renderStep2VisualCanvas;
  SH.exportStandaloneHtml = exportStandaloneHtml;
})();
