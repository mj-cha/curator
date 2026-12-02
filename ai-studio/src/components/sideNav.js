/* 고수하우스 ERP v4.0 6대 기둥 접이식 좌측 메뉴 (src/components/sideNav.js · 15KB 이하) */
window.GOSU_SIDE_NAV = (function () {
  var LS_KEY = "gosu-side-nav-collapsed-v1", lastId = null;
  var P = {
    ops: '<path d="M3 21h18"/><path d="M7 17v-3"/><path d="M12 17V9"/><path d="M17 17V5"/>',
    projects: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    exec: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    artifacts: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    archive: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    personas: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.13 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z"/>',
    chevrons: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>'
  };

  var GROUPS = [
    { g: "경영 관제", items: [
      { id: "ops", l: "운영·직원 관제실", ic: "ops", m: "ops" },
      { id: "projects", l: "프로젝트 진행 관제", ic: "projects", m: "projects" }
    ] },
    { g: "실행 · 산출물", items: [
      { id: "exec", l: "AI 솔루션 실행실", ic: "exec", m: "exec" },
      { id: "artifacts", l: "클로드 아티팩트 허브", ic: "artifacts", m: "artifacts" }
    ] },
    { g: "자산 · 검증", items: [
      { id: "archive", l: "통합 아카이브", ic: "archive", m: "archive" },
      { id: "personas", l: "페르소나 시뮬레이션", ic: "personas", m: "personas" }
    ] }
  ];

  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || "") + '</svg>'; }
  function item(it) {
    return '<button type="button" class="sn-item" title="' + it.l + '" data-sn-id="' + it.id + '" data-sn-menu="' + it.m + '" data-menu-btn="' + it.m + '">' + svg(it.ic) + '<span class="sn-label">' + it.l + '</span></button>';
  }
  function isCollapsed() { try { return localStorage.getItem(LS_KEY) === "1"; } catch (e) { return false; } }
  function applyCollapsed(on) {
    var shell = document.querySelector(".app-shell"); if (shell) shell.classList.toggle("sn-collapsed", on);
    var t = document.querySelector("[data-sn-toggle]"); if (t) t.setAttribute("title", on ? "메뉴 펼치기" : "메뉴 접기");
    try { localStorage.setItem(LS_KEY, on ? "1" : "0"); } catch (e) {}
  }

  function currentUserLabel() {
    var sb = window.GOSU_ERP_SUPABASE;
    var mail = sb && sb.getSessionEmail ? sb.getSessionEmail() : "";
    return mail || "대표이사 (로그인 전)";
  }

  function render() {
    var mount = document.getElementById("side-nav-mount"); if (!mount) return;
    mount.innerHTML = '<div class="sn-head"><div class="sn-logo"><span class="sn-mark">gh</span><span class="sn-logo-text">고수하우스 ERP</span></div>' +
      '<button type="button" class="sn-toggle" data-sn-toggle title="메뉴 접기">' + svg("chevrons") + '</button></div>' +
      '<nav class="sn-nav">' + GROUPS.map(function (grp, gi) {
        return '<div class="sn-group' + (gi === 0 ? " sn-group-first" : "") + '">' + grp.g + '</div>' + grp.items.map(item).join("");
      }).join("") + '</nav>' +
      '<div class="sn-foot"><div class="sn-user" id="sn-user-email">' + currentUserLabel() + '</div></div>';
    applyCollapsed(isCollapsed());
  }

  function sync(menu) {
    var btns = document.querySelectorAll("[data-sn-id]"), pick = null, i;
    for (i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-sn-id") === lastId && btns[i].getAttribute("data-sn-menu") === menu) pick = btns[i];
    if (!pick) for (i = 0; i < btns.length; i++) if (!pick && btns[i].getAttribute("data-sn-menu") === menu) pick = btns[i];
    for (i = 0; i < btns.length; i++) btns[i].classList.toggle("active", btns[i] === pick);
    var uEl = document.getElementById("sn-user-email");
    if (uEl) uEl.textContent = currentUserLabel();
  }

  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      var tg = e.target.closest("[data-sn-toggle]");
      if (tg) { applyCollapsed(!document.querySelector(".app-shell").classList.contains("sn-collapsed")); return; }
      var it = e.target.closest("[data-sn-id]"); if (it) lastId = it.getAttribute("data-sn-id");
    });
    render();
  }

  return { render: render, sync: sync, GROUPS: GROUPS };
})();
