/* 고수하우스 ERP v4.0 4·5기둥: [4. 클로드 아티팩트 허브] & [5. 통합 아카이브 프롬프트 탭] (15KB 이하) */
window.GOSU_ARTIFACT_ARCHIVE = (function () {
  var CATS = ["전체", "웹앱·시연", "클로드", "사업계획·IR", "블로그·마케팅", "연구·교육"];
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function STORE() { return window.GOSU_REALTIME_STORE; }
  function SEED() { return window.GOSU_OPS_SEED || { artifacts: [] }; }

  function renderArtifacts(state) {
    var mount = document.getElementById("artifacts-hub-mount");
    if (!mount) return;
    if (!state.artCat) state.artCat = "전체";
    if (state.artQuery === undefined) state.artQuery = "";
    var store = STORE() ? STORE().loadAll() : SEED();
    var all = store.artifacts || [];
    var q = state.artQuery.trim().toLowerCase();
    var filtered = all.filter(function (a) {
      if (state.bizUnit && state.bizUnit !== "all" && a.biz && a.biz !== state.bizUnit) return false;
      if (state.artCat !== "전체" && a.kind !== state.artCat) return false;
      if (q && (a.title + " " + a.note + " " + a.drivePath).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    mount.innerHTML =
      '<div class="panel-card">' +
        '<div class="panel-head"><div><h2>🏛️ 클로드 · 에이전트 아티팩트 허브 (' + all.length + '종)</h2>' +
          '<small>만렙탐구 · 고수템 사업계획서 · IR 피치덱 · 시연 웹앱 · 클로드 아티팩트를 한 곳에서 바로 엽니다.</small></div>' +
          '<div class="chip-row">' +
            '<input type="text" id="art-search-in" value="' + esc(state.artQuery) + '" placeholder="아티팩트 이름·키워드 검색…" />' +
          '</div>' +
        '</div>' +
        '<div class="chip-row" style="margin-bottom:12px">' +
          CATS.map(function (c) {
            return '<button type="button" class="chip-btn' + (state.artCat === c ? ' active' : '') + '" data-art-cat="' + c + '">' + c + '</button>';
          }).join("") +
        '</div>' +
        '<div class="erp4-add-box">' +
          '<strong>+ 새 클로드 아티팩트 / 결과물 등록 (실DB 즉시 저장)</strong>' +
          '<div class="form-grid" style="margin-top:8px">' +
            '<label>제목<input type="text" id="art-new-title" placeholder="예: 고수템 최종 IR 덱" /></label>' +
            '<label>분류<select id="art-new-kind"><option value="클로드">클로드</option><option value="웹앱·시연">웹앱·시연</option><option value="사업계획·IR">사업계획·IR</option><option value="블로그·마케팅">블로그·마케팅</option><option value="연구·교육">연구·교육</option></select></label>' +
            '<label>웹 링크(선택)<input type="text" id="art-new-url" placeholder="https://claude.ai/artifact/..." /></label>' +
            '<label>드라이브/로컬 경로<input type="text" id="art-new-path" placeholder="G:\\내 드라이브\\..." /></label>' +
            '<label>메모<input type="text" id="art-new-note" placeholder="용도 한 줄 요약" /></label>' +
            '<div style="display:flex;align-items:end"><button type="button" class="btn-pri" data-art-act="add">+ 허브에 등록</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="erp4-art-grid">' +
          (filtered.length ? filtered.map(function (a) {
            return '<div class="tpl-card erp4-art-card">' +
              '<div class="tpl-card-top"><span class="badge-accent">' + esc(a.kind) + '</span><span class="badge-sub">' + esc((a.biz || "all").toUpperCase()) + ' · ' + esc(a.date || "") + '</span></div>' +
              '<strong>' + esc(a.title) + '</strong>' +
              '<small>' + esc(a.note || "") + '</small>' +
              '<div class="btn-row" style="margin-top:auto">' +
                (a.webUrl ? '<a class="btn-pri" style="padding:5px 10px;font-size:12px;text-decoration:none" href="' + esc(a.webUrl) + '" target="_blank" rel="noopener">↗ 바로 열기</a>' : '') +
                (a.drivePath ? '<button type="button" class="btn-sec" style="padding:5px 10px;font-size:12px" data-art-copy="' + esc(a.drivePath) + '">📁 경로 복사</button>' : '') +
              '</div></div>';
          }).join("") : '<p style="color:#64748B">조건에 맞는 아티팩트가 없습니다.</p>') +
        '</div>' +
      '</div>';

    var sIn = document.getElementById("art-search-in");
    if (sIn) {
      sIn.oninput = function (e) {
        if (e.isComposing) return;
        state.artQuery = e.target.value;
        renderArtifacts(state);
      };
      sIn.addEventListener("compositionend", function (e) { state.artQuery = e.target.value; renderArtifacts(state); });
    }
  }

  function renderPromptsTab(state, R) {
    var mount = document.getElementById("archive-prompts-mount");
    if (!mount) return;
    if (state.prmQuery === undefined) state.prmQuery = "";
    if (!state.prmCat) state.prmCat = "all";
    var list = (R && R.imageTemplates ? R.imageTemplates : []).filter(function (it) {
      if (state.prmCat === "robomd30" && it.group !== "robomd30") return false;
      if (state.prmCat === "cea" && it.group !== "cea") return false;
      if (state.prmCat === "gosutem" && it.group !== "gosutem") return false;
      var q = state.prmQuery.trim().toLowerCase();
      if (q && (it.title + " " + it.prompt + " " + (it.badge || "")).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    mount.innerHTML =
      '<div class="panel-card">' +
        '<div class="panel-head"><div><h2>🧠 실전 AI 이미지 · 정물 · 카드뉴스 프롬프트 통합 창고 (' + list.length + '종)</h2>' +
          '<small>로보엠디 30종 공식 프롬프트 · CEA 표지 24종 · 고수템 정물 프롬프트를 한 번에 검색·복사합니다.</small></div>' +
          '<input type="text" id="prm-search-in" value="' + esc(state.prmQuery) + '" placeholder="예: 카드뉴스, 손 연출, 물방울, 표지…" />' +
        '</div>' +
        '<div class="chip-row" style="margin-bottom:12px">' +
          '<button type="button" class="chip-btn' + (state.prmCat === "all" ? " active" : "") + '" data-prm-cat="all">전체</button>' +
          '<button type="button" class="chip-btn' + (state.prmCat === "robomd30" ? " active" : "") + '" data-prm-cat="robomd30">로보엠디 공식 30종</button>' +
          '<button type="button" class="chip-btn' + (state.prmCat === "gosutem" ? " active" : "") + '" data-prm-cat="gosutem">고수템 정물</button>' +
          '<button type="button" class="chip-btn' + (state.prmCat === "cea" ? " active" : "") + '" data-prm-cat="cea">CEA 표지 24종</button>' +
        '</div>' +
        '<div class="erp4-art-grid">' +
          list.slice(0, 40).map(function (it) {
            return '<div class="tpl-card">' +
              '<div class="tpl-card-top"><span class="badge-accent">' + esc(it.badge || it.id) + '</span><span class="badge-sub">' + esc(it.ratio || "4:5") + '</span></div>' +
              '<strong>' + esc(it.title) + '</strong>' +
              '<small style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">' + esc(it.prompt || "") + '</small>' +
              '<div class="btn-row"><button type="button" class="btn-pri" style="padding:5px 10px;font-size:12px" data-prm-copy="' + esc(it.id) + '">📋 프롬프트 복사</button></div>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>';

    var pIn = document.getElementById("prm-search-in");
    if (pIn) {
      pIn.oninput = function (e) {
        if (e.isComposing) return;
        state.prmQuery = e.target.value;
        renderPromptsTab(state, R);
      };
      pIn.addEventListener("compositionend", function (e) { state.prmQuery = e.target.value; renderPromptsTab(state, R); });
    }
  }

  function handleClick(t, state, R, copyText, toast) {
    var catBtn = t.closest("[data-art-cat]");
    if (catBtn) { state.artCat = catBtn.getAttribute("data-art-cat"); renderArtifacts(state); return true; }
    var copyBtn = t.closest("[data-art-copy]");
    if (copyBtn) { copyText(copyBtn.getAttribute("data-art-copy"), "아티팩트 경로"); return true; }
    var addBtn = t.closest('[data-art-act="add"]');
    if (addBtn && STORE()) {
      var ti = (document.getElementById("art-new-title") || {}).value || "";
      if (!ti.trim()) { if (toast) toast("아티팩트 제목을 입력해 주세요."); return true; }
      var art = {
        id: "ART-" + Date.now().toString(36).slice(-4).toUpperCase(),
        kind: (document.getElementById("art-new-kind") || {}).value || "클로드",
        biz: state.bizUnit === "all" ? "gosutem" : state.bizUnit,
        title: ti.trim(),
        date: new Date().toISOString().slice(0, 10),
        webUrl: ((document.getElementById("art-new-url") || {}).value || "").trim(),
        drivePath: ((document.getElementById("art-new-path") || {}).value || "").trim(),
        note: ((document.getElementById("art-new-note") || {}).value || "").trim() || "대표이사 등록 산출물"
      };
      STORE().saveArtifact(art, toast);
      renderArtifacts(state);
      return true;
    }
    var pCat = t.closest("[data-prm-cat]");
    if (pCat) { state.prmCat = pCat.getAttribute("data-prm-cat"); renderPromptsTab(state, R); return true; }
    var pCopy = t.closest("[data-prm-copy]");
    if (pCopy && R && R.imageTemplates) {
      var id = pCopy.getAttribute("data-prm-copy");
      var found = R.imageTemplates.find(function (x) { return x.id === id; });
      if (found) copyText(found.prompt + (found.chainStep ? "\n\n[주의·가드] " + found.chainStep : ""), found.title + " 프롬프트");
      return true;
    }
    return false;
  }

  return { renderArtifacts: renderArtifacts, renderPromptsTab: renderPromptsTab, handleClick: handleClick };
})();
