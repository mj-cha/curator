/* 핸디핏형 이미지 관리 화면 (갤러리 · 분류 탭 · 검색 · 크게 보기 · 랜딩에 넣기 · 내 사진 올리기) (src/components/imageLibrary.js · 15KB 이하) */
window.GOSU_IMG_LIB = (function () {
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function ensure(state) {
    if (!state.ilCat) state.ilCat = "all";
    if (state.ilQuery === undefined) state.ilQuery = "";
  }
  function filtered(state, DB) {
    var q = (state.ilQuery || "").trim().toLowerCase();
    return DB.all().filter(function (it) {
      if (state.ilCat !== "all" && it.cat !== state.ilCat) return false;
      if (state.bizUnit && state.bizUnit !== "all" && it.biz && it.biz !== state.bizUnit) return false;
      if (q && (it.title + " " + it.desc + " " + it.file).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function card(it) {
    var catLbl = { hero: "대표 사진", section: "섹션 사진", bag: "실사 가방", capture: "작업 화면", user: "내 사진" }[it.cat] || "사진";
    return '<button type="button" class="il-card" data-il-open="' + it.id + '">' +
      '<div class="il-thumb"><img src="' + esc(it.src) + '" alt="' + esc(it.title) + '" loading="lazy" /><span class="il-chip">' + catLbl + '</span></div>' +
      '<div class="il-info"><strong>' + esc(it.title) + '</strong><small>' + esc(it.origin) + ' · ' + esc(it.date) + '</small></div></button>';
  }

  function gridHtml(list) {
    return list.length ? '<div class="il-grid">' + list.map(card).join("") + '</div>' : '<div class="il-empty">조건에 맞는 이미지가 없어요. 검색어나 분류를 바꿔 보세요.</div>';
  }

  function modal(it) {
    if (!it) return "";
    return '<div class="hf-modal-backdrop" data-il-close>' +
      '<div class="hf-modal-box il-modal" data-il-stop>' +
      '<div class="il-modal-img"><img src="' + esc(it.src) + '" alt="' + esc(it.title) + '" /></div>' +
      '<div class="il-modal-side"><div class="panel-head"><h2>' + esc(it.title) + '</h2><button type="button" class="btn-sm" data-il-close>닫기 ✕</button></div>' +
      '<p class="il-desc">' + esc(it.desc) + '</p>' +
      '<dl class="il-meta"><dt>파일명</dt><dd>' + esc(it.file) + '</dd><dt>출처</dt><dd>' + esc(it.origin) + '</dd><dt>만든 날</dt><dd>' + esc(it.date) + '</dd>' +
      (it.slug ? '<dt>연결 랜딩</dt><dd>' + esc(it.slug) + '</dd>' : '') +
      (it.gPath ? '<dt>G드라이브</dt><dd class="il-path">' + esc(it.gPath) + '</dd>' : '') + '</dl>' +
      '<div class="il-actions">' +
      '<button type="button" class="btn-pri" data-il-use="' + it.id + '">🖼 지금 랜딩 섹션에 넣기</button>' +
      '<a class="btn-sec" href="' + esc(it.src) + '" download="' + esc(it.file) + '">📥 내려받기</a>' +
      '<a class="btn-sec" href="' + esc(it.src) + '" target="_blank" rel="noopener">↗ 원본 크게 열기</a>' +
      (it.gPath ? '<button type="button" class="btn-sec" data-il-copy="' + esc(it.gPath) + '">G드라이브 경로 복사</button>' : '') +
      (it.cat === "user" ? '<button type="button" class="btn-sec cs-btn-del" data-il-del="' + it.id + '">삭제</button>' : '') +
      '</div></div></div></div>';
  }

  function render(state) {
    var mount = document.getElementById("img-lib-mount"), DB = window.GOSU_IMAGE_DB;
    if (!mount || !DB) return;
    ensure(state);
    var list = filtered(state, DB), every = DB.all();
    var title = document.getElementById("erp-active-flow-title"), desc = document.getElementById("erp-biz-desc");
    if (title) title.textContent = "이미지 관리";
    if (desc) desc.textContent = "핸디핏에서 만든 사진과 유튜버 실사 가방을 한곳에서 보고, 눌러서 크게 보거나 랜딩에 바로 넣습니다.";

    mount.innerHTML = '<div class="panel-card il-wrap">' +
      '<div class="il-head"><div><h2>이미지 관리</h2><small id="il-count">총 ' + every.length + '장 · 지금 ' + list.length + '장 표시</small></div>' +
      '<div class="il-tools"><input type="text" id="il-search" placeholder="이미지 이름·내용 검색" value="' + esc(state.ilQuery) + '" />' +
      '<label class="btn-pri il-upload">+ 내 사진 올리기<input type="file" id="il-file" accept="image/*" hidden /></label></div></div>' +
      '<div class="il-tabs">' + DB.CATS.concat(DB.loadUser().length ? [{ id: "user", label: "내가 올린 사진" }] : []).map(function (c) {
        var n = c.id === "all" ? every.length : every.filter(function (x) { return x.cat === c.id; }).length;
        return '<button type="button" class="il-tab ' + (state.ilCat === c.id ? "active" : "") + '" data-il-cat="' + c.id + '">' + c.label + ' <span>' + n + '</span></button>';
      }).join("") + '</div>' +
      '<div id="il-grid-box">' + gridHtml(list) + '</div>' +
      '</div>' + modal(state.ilOpenId ? DB.find(state.ilOpenId) : null);

    var s = document.getElementById("il-search");
    /* 검색창은 다시 그리지 않고 결과 칸만 바꿈 (한글 입력 끊김 방지) */
    if (s) s.oninput = function (e) {
      if (e.isComposing) return;
      state.ilQuery = e.target.value; var l2 = filtered(state, DB);
      document.getElementById("il-grid-box").innerHTML = gridHtml(l2);
      document.getElementById("il-count").textContent = "총 " + every.length + "장 · 지금 " + l2.length + "장 표시";
    };
    if (s) s.addEventListener("compositionend", function (e) { s.oninput({ target: e.target, isComposing: false }); });
    var f = document.getElementById("il-file");
    if (f) f.onchange = function (e) {
      var file = e.target.files && e.target.files[0]; if (!file) return;
      var r = new FileReader();
      r.onload = function (ev) {
        var user = DB.loadUser();
        user.unshift({ id: "IMG-U" + Date.now().toString(36), src: String(ev.target.result), file: file.name, cat: "user", biz: state.bizUnit === "all" ? "gosutem" : state.bizUnit, title: file.name.replace(/\.[^.]+$/, ""), desc: "직접 올린 사진", date: new Date().toISOString().slice(0, 10).replace(/-/g, "."), origin: "내 파일 업로드", gPath: "" });
        if (!DB.saveUser(user)) { if (window.GOSU_IMG_LIB._toast) window.GOSU_IMG_LIB._toast("사진 용량이 커서 저장하지 못했어요 (2MB 이하 권장)"); return; }
        state.ilCat = "user"; render(state);
      };
      r.readAsDataURL(file);
    };
  }

  function handleClick(t, state, setMenu, copyText, toast) {
    var DB = window.GOSU_IMAGE_DB; if (!DB || state.menu !== "images") return false;
    window.GOSU_IMG_LIB._toast = toast;
    var el;
    if ((el = t.closest("[data-il-cat]"))) { state.ilCat = el.getAttribute("data-il-cat"); render(state); return true; }
    if ((el = t.closest("[data-il-open]"))) { state.ilOpenId = el.getAttribute("data-il-open"); render(state); return true; }
    if ((el = t.closest("[data-il-copy]"))) { copyText(el.getAttribute("data-il-copy"), "G드라이브 경로"); return true; }
    if ((el = t.closest("[data-il-del]"))) {
      var id = el.getAttribute("data-il-del");
      DB.saveUser(DB.loadUser().filter(function (x) { return x.id !== id; })); state.ilOpenId = null; render(state); toast("사진 삭제 완료"); return true;
    }
    if ((el = t.closest("[data-il-use]"))) {
      var it = DB.find(el.getAttribute("data-il-use")); state.ilOpenId = null;
      setMenu("landing");
      var ed = state.hfEd;
      if (ed && it) {
        var sec = ed.sections.find(function (s) { return s.id === ed.activeSecId; }) || ed.sections[0];
        sec.imgType = it.src; ed.step = 2;
        try { localStorage.setItem("gosu-handyfit-editor-v26", JSON.stringify(ed)); } catch (e) {}
        setMenu("landing");
        toast("'" + sec.name + "' 섹션에 사진을 넣었어요");
      }
      return true;
    }
    if (t.closest("[data-il-stop]") && !t.closest("[data-il-close]")) return true;
    if (t.closest("[data-il-close]")) { state.ilOpenId = null; render(state); return true; }
    return false;
  }

  /* 스튜디오 본체(studioApp)를 크게 건드리지 않도록 스스로 클릭을 받아 그림 (본체는 GOSU_APP만 공개) */
  function toast(msg) {
    var el = document.getElementById("st-toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(label + " 복사 완료"); });
  }
  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      var APP = window.GOSU_APP; if (!APP) return;
      var t = e.target;
      if (t.closest('[data-menu-btn="images"]') || (APP.state.menu === "images" && t.closest("[data-biz-unit]"))) {
        setTimeout(function () { if (APP.state.menu === "images") render(APP.state); }, 0); return;
      }
      if (APP.state.menu === "images") handleClick(t, APP.state, APP.setMenu, copyText, toast);
    });
  }

  return { render: render, handleClick: handleClick };
})();
