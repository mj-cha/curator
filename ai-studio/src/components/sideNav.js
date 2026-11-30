/* 핸디핏형 접이식 좌측 메뉴 (선 아이콘 · 접기/펼치기 · 상태 기억) (src/components/sideNav.js · 15KB 이하) */
window.GOSU_SIDE_NAV = (function () {
  var LS_KEY = "gosu-side-nav-collapsed-v1", lastId = null;
  var P = {
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.13 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z"/>',
    images: '<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.3-1.3a2.41 2.41 0 0 0-3.4 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>',
    chart: '<path d="M3 21h18"/><path d="M7 17v-3"/><path d="M12 17V9"/><path d="M17 17V5"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    slides: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    chevrons: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>'
  };
  /* 메뉴 구성 — 핸디핏 메뉴 순서 그대로 + 고수하우스 제작 도구 */
  var GROUPS = [
    { g: "메뉴", items: [
      { id: "guide", l: "시작 가이드", ic: "compass", m: "guide", a: ' data-guide-mode="guide"' },
      { id: "landing", l: "랜딩페이지 관리", ic: "grid", m: "landing", a: ' data-landing-step="1"' },
      { id: "form", l: "폼 관리", ic: "clipboard", m: "landing", a: ' data-landing-step="3"' },
      { id: "utm", l: "UTM 관리", ic: "link", m: "utm" },
      { id: "content", l: "콘텐츠 기획", ic: "sparkles", m: "guide", a: ' data-guide-mode="content"' },
      { id: "image", l: "이미지 관리", ic: "images", m: "folders" },
      { id: "stats", l: "통계", ic: "chart", m: "home" }
    ] },
    { g: "제작 도구", items: [
      { id: "studio", l: "블로그·릴스·사진", ic: "file", m: "studio", a: ' data-sub-tab="copy"' },
      { id: "ppt", l: "PPT 발표자료", ic: "slides", m: "cshub" }
    ] }
  ];
  var ACCOUNT = [{ id: "settings", l: "설정 (고객원장 연결)", ic: "settings", m: "home" }];

  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || "") + '</svg>'; }
  function item(it) {
    return '<button type="button" class="sn-item" title="' + it.l + '" data-sn-id="' + it.id + '" data-sn-menu="' + it.m + '" data-menu-btn="' + it.m + '"' + (it.a || "") + '>' + svg(it.ic) + '<span class="sn-label">' + it.l + '</span></button>';
  }
  function isCollapsed() { try { return localStorage.getItem(LS_KEY) === "1"; } catch (e) { return false; } }
  function applyCollapsed(on) {
    var shell = document.querySelector(".app-shell"); if (shell) shell.classList.toggle("sn-collapsed", on);
    var t = document.querySelector("[data-sn-toggle]"); if (t) t.setAttribute("title", on ? "메뉴 펼치기" : "메뉴 접기");
    try { localStorage.setItem(LS_KEY, on ? "1" : "0"); } catch (e) {}
  }

  function render() {
    var mount = document.getElementById("side-nav-mount"); if (!mount) return;
    mount.innerHTML = '<div class="sn-head"><div class="sn-logo"><span class="sn-mark">gh</span><span class="sn-logo-text">고수하우스</span></div>' +
      '<button type="button" class="sn-toggle" data-sn-toggle title="메뉴 접기">' + svg("chevrons") + '</button></div>' +
      '<nav class="sn-nav">' + GROUPS.map(function (grp, gi) {
        return '<div class="sn-group' + (gi === 0 ? " sn-group-first" : "") + '">' + grp.g + '</div>' + grp.items.map(item).join("");
      }).join("") + '</nav>' +
      '<div class="sn-foot"><div class="sn-group">계정</div>' + ACCOUNT.map(item).join("") + '<div class="sn-user">mj-cha@naver.com</div></div>';
    applyCollapsed(isCollapsed());
  }

  /* 현재 화면(menu)에 맞는 메뉴 하나만 파란 강조 */
  function sync(menu) {
    var btns = document.querySelectorAll("[data-sn-id]"), pick = null, i;
    for (i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-sn-id") === lastId && btns[i].getAttribute("data-sn-menu") === menu) pick = btns[i];
    if (!pick) for (i = 0; i < btns.length; i++) if (!pick && btns[i].getAttribute("data-sn-menu") === menu) pick = btns[i];
    for (i = 0; i < btns.length; i++) btns[i].classList.toggle("active", btns[i] === pick);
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
