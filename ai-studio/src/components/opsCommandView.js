/* 고수하우스 ERP v4.0 1·2기둥: [1. 운영·직원 관제실] & [2. 프로젝트 진행 관제] (15KB 이하) */
window.GOSU_OPS_VIEW = (function () {
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function STORE() { return window.GOSU_REALTIME_STORE; }
  function SEED() { return window.GOSU_OPS_SEED || { employees: [], handoffs: [], projects: [], artifacts: [], approvals: [] }; }

  function renderOps(state, H) {
    var mount = document.getElementById("ops-command-mount");
    if (!mount) return;
    var store = STORE() ? STORE().loadAll() : SEED();
    var emps = SEED().employees || [];
    var handoffs = store.handoffs || SEED().handoffs || [];
    var approvals = store.approvals || [];
    var sb = window.GOSU_ERP_SUPABASE, sbCfg = sb ? sb.getConfig() : { url: "", isConnected: false };
    var adminEmail = sb ? sb.getSessionEmail() : "";
    var pendingCnt = approvals.filter(function (a) { return a.status === "대기"; }).length;
    var projList = store.projects || [];
    var avgPct = projList.length ? Math.round(projList.reduce(function (s, p) { return s + Number(p.progress || 0); }, 0) / projList.length) : 0;

    mount.innerHTML =
      '<div class="erp4-status-bar">' +
        '<div><strong>📡 고수하우스 ERP 실시간 관제</strong> · ' +
          '<span class="badge-accent">' + (sbCfg.isConnected ? (adminEmail ? "실DB 관리자 동기화 ON (" + esc(adminEmail) + ")" : "실DB 읽기 연결 ON (관리자 로그인 시 쓰기)") : "로컬 실시간 동기화 (설정에서 Supabase 연결 가능)") + '</span> ' +
          '<small>최근 반영: ' + esc(store.updatedAt || "지금") + '</small></div>' +
        '<div class="btn-row" style="margin:0">' +
          '<button type="button" class="btn-pri" data-ops-act="sync-all">🔄 전체 실DB 동기화</button>' +
          '<button type="button" class="btn-sec" data-ops-act="toggle-guide">' + (state.showGuideHelp ? "사용법 닫기" : "🧭 시작 가이드 보기") + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="erp4-kpi-grid">' +
        '<button type="button" class="erp4-kpi" data-menu-btn="projects"><span>진행 프로젝트</span><b>' + projList.length + '대 사업부</b><small>평균 진척률 ' + avgPct + '% · 눌러서 열기 →</small></button>' +
        '<button type="button" class="erp4-kpi" data-menu-btn="exec"><span>AI 솔루션 실행실</span><b>5대 도구</b><small>랜딩·설문·UTM·원고·ShopMy →</small></button>' +
        '<button type="button" class="erp4-kpi" data-menu-btn="artifacts"><span>클로드·아티팩트 허브</span><b>' + (store.artifacts || []).length + '종</b><small>웹앱·사업계획서·IR피치덱 열람 →</small></button>' +
        '<button type="button" class="erp4-kpi" data-menu-btn="personas"><span>엔비디아·비즈포지 페르소나</span><b>137명+</b><small>실전 AI 시뮬레이션 횟수 ' + (store.personaRuns || []).length + '건 →</small></button>' +
      '</div>' +

      (state.showGuideHelp ? '<div class="panel-card"><h3>🧭 고수하우스 ERP 사용법</h3><p style="font-size:13px;color:#475569;margin-top:4px">좌측 6개 방만 쓰시면 됩니다. ① 운영·직원 관제실에서 결재·직원 현황·DB를 보고, ② 프로젝트 관제에서 할 일과 진행률을 체크하면 실DB에 바로 저장됩니다. ③ 실행실에서 랜딩·UTM·원고·카드뉴스를 만들고, ④ 아티팩트 허브와 ⑤ 통합 아카이브에서 산출물·사진·프롬프트를 꺼내 씁니다.</p></div>' : '') +

      '<div class="studio-workspace">' +
        '<div class="panel-card">' +
          '<div class="panel-head"><h2>👑 대표이사 결재함 (대기 ' + pendingCnt + '건)</h2><small>승인/보류 클릭 시 실DB 즉시 저장</small></div>' +
          '<div class="erp4-add-row">' +
            '<input type="text" id="ops-apr-title" placeholder="새 결재 안건 제목 입력…" />' +
            '<input type="text" id="ops-apr-proj" placeholder="사업부 (예: 고수템)" style="max-width:130px" />' +
            '<button type="button" class="btn-pri" data-ops-act="add-approval">+ 안건 추가</button>' +
          '</div>' +
          '<div class="erp4-list">' +
            approvals.map(function (a) {
              var stCls = a.status === "승인(O)" ? "ok" : a.status === "보류(X)" ? "hold" : "wait";
              return '<div class="erp4-apr-card">' +
                '<div><span class="erp4-pill ' + stCls + '">' + esc(a.status) + '</span> <span class="badge-sub">' + esc(a.project) + ' · ' + esc(a.owner) + '</span>' +
                '<div style="font-weight:800;margin-top:4px">' + esc(a.title) + '</div>' +
                (a.note ? '<small style="color:#64748B">' + esc(a.note) + '</small>' : '') + '</div>' +
                '<div class="btn-row" style="margin:0;flex-shrink:0">' +
                  '<button type="button" class="btn-sm" data-ops-act="set-apr" data-id="' + a.id + '" data-val="승인(O)">O 승인</button>' +
                  '<button type="button" class="btn-sm" data-ops-act="set-apr" data-id="' + a.id + '" data-val="보류(X)">X 보류</button>' +
                '</div></div>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="panel-card">' +
          '<div class="panel-head"><h2>👥 AI 직원 12명 편제 (team/employees)</h2><small>전사 12명 호칭·역할 동기화</small></div>' +
          '<div class="erp4-emp-grid">' +
            emps.map(function (e) {
              return '<div class="erp4-emp-card">' +
                '<div class="erp4-emp-top"><b>' + e.id + '. ' + esc(e.role) + '</b><span class="badge-accent">' + esc(e.status) + '</span></div>' +
                '<small>호칭: <code>' + esc(e.call) + '</code></small>' +
                '<p>' + esc(e.duty) + '</p></div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="panel-card">' +
        '<div class="panel-head"><h2>📋 최근 전사 작업 인수인계판 (HANDOFF-BOARD)</h2><small>Antigravity · Claude · Codex 공동 기록</small></div>' +
        '<div class="table-wrap"><table><thead><tr><th>시각</th><th>담당</th><th>도구</th><th>작업 요약</th><th>상태</th><th>다음 단계</th></tr></thead><tbody>' +
          handoffs.map(function (h) {
            return '<tr><td style="white-space:nowrap">' + esc(h.at) + '</td><td style="white-space:nowrap">' + esc(h.who) + '</td><td>' + esc(h.tool) + '</td><td>' + esc(h.task) + '</td><td><span class="badge-accent">' + esc(h.status) + '</span></td><td>' + esc(h.next) + '</td></tr>';
          }).join("") +
        '</tbody></table></div>' +
      '</div>' +

      '<div id="erp-db-bridge-mount"></div>';

    if (window.GOSU_ERP_DB) window.GOSU_ERP_DB.renderErpDbPanel(state, H);
  }

  function renderProjects(state) {
    var mount = document.getElementById("projects-board-mount");
    if (!mount) return;
    var store = STORE() ? STORE().loadAll() : SEED();
    var list = (store.projects || []).filter(function (p) { return !state.bizUnit || state.bizUnit === "all" || p.biz === state.bizUnit; });
    if (!list.length) list = store.projects || [];

    mount.innerHTML =
      '<div class="panel-head" style="margin-bottom:14px"><div><h2>🗂️ 5대 프로젝트 진행 관제 보드</h2><small>체크·진행률·할 일 추가 시 Supabase 실DB에 즉시 기록됩니다.</small></div>' +
      '<button type="button" class="btn-pri" data-ops-act="sync-all">🔄 서버 동기화</button></div>' +
      '<div class="erp4-proj-grid">' +
        list.map(function (p) {
          var todos = p.todos || [];
          return '<div class="panel-card erp4-proj-card">' +
            '<div class="panel-head" style="margin-bottom:6px"><div><span class="badge-accent">' + esc(p.biz.toUpperCase()) + '</span> <span class="badge-sub">' + esc(p.stage) + '</span><h3 style="margin-top:6px">' + esc(p.name) + '</h3></div>' +
            '<div style="text-align:right"><b style="font-size:20px;color:#0F4C81">' + Number(p.progress || 0) + '%</b><div>' +
              '<button type="button" class="btn-sm" data-ops-act="prog-step" data-id="' + p.id + '" data-delta="-10">-10%</button> ' +
              '<button type="button" class="btn-sm" data-ops-act="prog-step" data-id="' + p.id + '" data-delta="10">+10%</button></div></div></div>' +
            '<div class="erp4-bar"><div style="width:' + Math.min(100, Math.max(0, Number(p.progress || 0))) + '%"></div></div>' +
            '<p style="font-size:12.5px;color:#334155;margin:8px 0">🎯 ' + esc(p.milestone) + '</p>' +
            '<div class="btn-row" style="margin:6px 0 10px">' +
              (p.liveUrl ? '<a class="btn-pri" style="padding:5px 10px;font-size:12px;text-decoration:none" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">↗ 대표 화면 열기</a>' : '') +
              (p.altUrl ? '<a class="btn-sec" style="padding:5px 10px;font-size:12px;text-decoration:none" href="' + esc(p.altUrl) + '" target="_blank" rel="noopener">↗ 보조 링크</a>' : '') +
              '<button type="button" class="btn-sm" data-ops-act="copy-text" data-val="' + esc(p.drivePath) + '">📁 드라이브 경로 복사</button>' +
            '</div>' +
            '<div class="erp4-todos">' +
              todos.map(function (td) {
                return '<label class="erp4-todo' + (td.done ? ' done' : '') + '">' +
                  '<input type="checkbox" data-ops-todo="' + p.id + '" data-tid="' + td.id + '" ' + (td.done ? 'checked' : '') + ' />' +
                  '<span>' + esc(td.text) + '</span></label>';
              }).join("") +
            '</div>' +
            '<div class="erp4-add-row" style="margin-top:8px"><input type="text" id="todo-in-' + p.id + '" placeholder="새 할 일 입력 후 추가…" />' +
              '<button type="button" class="btn-sm" data-ops-act="add-todo" data-id="' + p.id + '">+ 추가</button></div>' +
          '</div>';
        }).join("") +
      '</div>';
  }

  function handleClick(t, state, H, setMenu, copyText, toast, renderAll) {
    var todoChk = t.closest("[data-ops-todo]");
    if (todoChk && STORE()) {
      var pid = todoChk.getAttribute("data-ops-todo"), tid = todoChk.getAttribute("data-tid");
      var st = STORE().loadAll();
      st.projects.forEach(function (p) {
        if (p.id === pid) (p.todos || []).forEach(function (td) { if (td.id === tid) td.done = !td.done; });
      });
      STORE().saveBucket("projects", st.projects, toast);
      renderProjects(state);
      return true;
    }

    var btn = t.closest("[data-ops-act]");
    if (!btn) return false;
    var act = btn.getAttribute("data-ops-act");

    if (act === "toggle-guide") { state.showGuideHelp = !state.showGuideHelp; renderOps(state, H); return true; }
    if (act === "copy-text") { copyText(btn.getAttribute("data-val"), "경로"); return true; }
    if (act === "sync-all" && STORE()) {
      STORE().pullFromSupabase(H, toast, renderAll);
      if (window.GOSU_ERP_DB) window.GOSU_ERP_DB.renderErpDbPanel(state, H);
      return true;
    }
    if (act === "set-apr" && STORE()) {
      var id = btn.getAttribute("data-id"), val = btn.getAttribute("data-val");
      var stA = STORE().loadAll();
      stA.approvals.forEach(function (a) { if (a.id === id) a.status = val; });
      STORE().saveBucket("approvals", stA.approvals, toast);
      renderOps(state, H);
      if (toast) toast("결재 상태 '" + val + "' 반영 완료");
      return true;
    }
    if (act === "add-approval" && STORE()) {
      var ti = (document.getElementById("ops-apr-title") || {}).value || "";
      var pr = (document.getElementById("ops-apr-proj") || {}).value || "전사 공통";
      if (!ti.trim()) { if (toast) toast("안건 제목을 입력해 주세요."); return true; }
      var stB = STORE().loadAll();
      stB.approvals.unshift({ id: "APR-" + Date.now().toString(36).slice(-4).toUpperCase(), title: ti.trim(), project: pr.trim(), owner: "대표이사 등록", status: "대기", note: "ERP 관제실에서 등록됨" });
      STORE().saveBucket("approvals", stB.approvals, toast);
      renderOps(state, H);
      if (toast) toast("새 결재 안건 등록 완료");
      return true;
    }
    if (act === "prog-step" && STORE()) {
      var pid2 = btn.getAttribute("data-id"), delta = Number(btn.getAttribute("data-delta") || 0);
      var stP = STORE().loadAll();
      stP.projects.forEach(function (p) { if (p.id === pid2) p.progress = Math.min(100, Math.max(0, Number(p.progress || 0) + delta)); });
      STORE().saveBucket("projects", stP.projects, toast);
      renderProjects(state);
      if (toast) toast("프로젝트 진행률 업데이트 완료");
      return true;
    }
    if (act === "add-todo" && STORE()) {
      var pid3 = btn.getAttribute("data-id"), inp = document.getElementById("todo-in-" + pid3);
      var txt = inp ? inp.value.trim() : "";
      if (!txt) { if (toast) toast("할 일을 입력해 주세요."); return true; }
      var stT = STORE().loadAll();
      stT.projects.forEach(function (p) {
        if (p.id === pid3) { p.todos = p.todos || []; p.todos.push({ id: "T-" + Date.now().toString(36).slice(-4), text: txt, done: false }); }
      });
      STORE().saveBucket("projects", stT.projects, toast);
      renderProjects(state);
      if (toast) toast("할 일 추가 완료");
      return true;
    }
    return false;
  }

  return { renderOps: renderOps, renderProjects: renderProjects, handleClick: handleClick };
})();
