/* 핸디핏 인스펙터 보조 패널: 페이지 전체 설정·상단 메뉴·맨 아래 정보 (src/components/landingPanels.js · 15KB 이하) */
window.GOSU_LANDING_PANELS = (function () {
  function segRow(lbl, list, cur, act) {
    return '<div class="hf-insp-row"><span>' + lbl + '</span><div class="cs-seg">' +
      list.map(function (x) {
        var v = (x && x.v !== undefined) ? x.v : x, l = (x && x.l) ? x.l : x;
        return '<button type="button" class="' + (cur === v ? "active" : "") + '" data-hf-act="' + act + '" data-val="' + v + '">' + l + '</button>';
      }).join("") + '</div></div>';
  }

  function renderRootPageSettings(ed) {
    var S = window.GOSU_HF_SEED || {}, styles = S.STYLE_PRESETS_8 || [], cols = S.COLOR_PRESETS_12 || [];
    var g = ed.globalStyle || { presetId: "st-ocean", fontScale: "보통", btnHex: "#0284C7", bgHex: "#F8FAFC", fgHex: "#0F172A", accHex: "#0C3C78" };
    return '<aside class="hf-inspector"><div class="hf-insp-card">' +
      '<div class="hf-insp-title" style="display:flex;justify-content:space-between;align-items:center"><b>🎨 페이지 전체 설정</b><button type="button" class="btn-sm" data-hf-act="inspect-sec">섹션 설정 →</button></div>' +
      '<div style="font-size:12px;font-weight:800;color:#475569">스타일 프리셋 (8종)</div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">' +
      styles.map(function (st) {
        return '<button type="button" class="btn-sm" style="text-align:left;padding:7px 9px;border:1.5px solid ' + (g.presetId === st.id ? "#2563EB" : "#E2E8F0") + ';background:' + st.bg + ';color:' + st.fg + '" data-hf-act="apply-global-style" data-val="' + st.id + '"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + st.btn + ';margin-right:5px"></span><b>' + st.name + '</b></button>';
      }).join("") + '</div>' +
      '<div style="font-size:12px;font-weight:800;color:#475569">메인 컬러 프리셋 (12종)</div><div style="display:flex;flex-wrap:wrap;gap:6px">' +
      cols.map(function (hex) { return '<button type="button" class="hf-bg-swatch ' + (g.btnHex === hex ? "active" : "") + '" style="background:' + hex + '" data-hf-act="apply-global-color" data-val="' + hex + '"></button>'; }).join("") + '</div>' +
      '<div class="hf-ai-box"><div style="font-size:12px;font-weight:800;margin-bottom:6px">세부 조정 (글자 크기 · 4색 개별)</div>' +
      segRow("전체 글자 크기", ["보통", "크게"], g.fontScale || "보통", "global-font-scale") +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;font-size:11px">' +
      [["버튼 색", "btnHex"], ["배경 색", "bgHex"], ["글자 색", "fgHex"], ["포인트 색", "accHex"]].map(function (p) {
        return '<label>' + p[0] + '<input type="text" value="' + (g[p[1]] || "#0284C7") + '" data-hf-ghex="' + p[1] + '" style="padding:4px 6px;font-size:11.5px" /></label>';
      }).join("") + '</div></div></div></aside>';
  }

  function renderTopNavInspector(ed) {
    var topOn = ed.topNavOn !== false, logoType = ed.logoType || "글자", logoText = ed.logoText || ed.title;
    var navCta = ed.topNavCta || (ed.sections[0] && ed.sections[0].cta) || "창립 고수 무료 등록";
    return '<aside class="hf-inspector"><div class="hf-insp-card">' +
      '<div class="hf-insp-title"><button type="button" style="border:0;background:transparent;cursor:pointer;font-weight:800;color:#2563EB" data-hf-act="inspect-root">&lt; 페이지 설정</button> / <b>상단 메뉴</b></div>' +
      segRow("메뉴 막대", [{ l: "끄기", v: "off" }, { l: "켜기", v: "on" }], topOn ? "on" : "off", "topnav-bar") +
      segRow("로고", ["이미지", "글자"], logoType, "topnav-logo-type") +
      (logoType === "이미지" ? '<button type="button" class="btn-sec" data-hf-act="open-img-modal">📤 로고 이미지 올리기</button>' : '<label class="field-label">로고 글자<input type="text" id="hf-topnav-logo-in" value="' + logoText.replace(/"/g, "&quot;") + '" /></label>') +
      '<div><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:6px">메뉴 섹션 선택</div><div style="display:flex;flex-wrap:wrap;gap:5px">' +
      ed.sections.map(function (s) { return '<button type="button" class="btn-sm" style="' + (s.inTopNav ? "background:#EFF6FF;color:#1D4ED8;border-color:#2563EB" : "background:#FFF") + '" data-hf-act="toggle-sec-topnav" data-val="' + s.id + '">' + (s.inTopNav ? "✓ " : "+ ") + s.name + '</button>'; }).join("") + '</div></div>' +
      '<label class="field-label">메뉴 버튼 문구<input type="text" id="hf-topnav-cta-in" value="' + navCta.replace(/"/g, "&quot;") + '" /></label></div></aside>';
  }

  function renderFooterInspector(s) {
    var snsList = ["홈페이지", "네이버 블로그", "인스타그램", "스레드", "유튜브", "카카오톡 채널"];
    return '<aside class="hf-inspector"><div class="hf-insp-card">' +
      '<div class="hf-insp-title"><button type="button" style="border:0;background:transparent;cursor:pointer;font-weight:800;color:#2563EB" data-hf-act="inspect-root">&lt; 페이지 설정</button> / <b>맨 아래 정보</b></div>' +
      segRow("위아래 여백", [{ l: "좁게", v: 18 }, { l: "보통", v: 28 }, { l: "넓게", v: 46 }], s.padY, "pad-y") +
      '<div style="display:flex;align-items:center;gap:8px"><input type="range" id="hf-pady-range" min="14" max="64" value="' + s.padY + '" style="flex:1;accent-color:#2563EB" /><button type="button" class="btn-sm" data-hf-act="pad-y" data-val="24">기본</button></div>' +
      '<label class="field-label">SNS 연결<select id="hf-footer-sns-sel">' + snsList.map(function (sn) { return '<option value="' + sn + '" ' + (s.snsType === sn ? "selected" : "") + '>' + sn + '</option>'; }).join("") + '</select></label>' +
      '<label class="field-label">연결 주소<input type="text" id="hf-footer-sns-url" value="' + (s.snsUrl || "https://gosutem.com") + '" /></label>' +
      '<label class="field-label">상호 / 대표자<input type="text" id="hf-footer-biz-in" value="' + (s.footerBizName || "고수하우스") + ' | 대표: ' + (s.footerCeo || "차명진") + '" /></label>' +
      '<label class="field-label">사업자번호 / 이메일<input type="text" id="hf-footer-no-in" value="' + (s.footerBizNo || "123-88-02026") + ' | ' + (s.footerEmail || "mj.cha@cea.co.kr") + '" /></label></div></aside>';
  }

  return { segRow: segRow, renderRootPageSettings: renderRootPageSettings, renderTopNavInspector: renderTopNavInspector, renderFooterInspector: renderFooterInspector };
})();
