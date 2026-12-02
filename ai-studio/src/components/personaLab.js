/* 고수하우스 ERP v4.0 — 엔비디아(Nemotron-Personas-Korea)·비즈포지(137인) 실전 페르소나 시뮬레이션 랩 (15KB 이하) */
window.GOSU_PERSONA_LAB = (function () {
  var LS_KEY_API = "gosu_erp_gemini_api_session";
  var st = { cohort: "all", ageGrp: "all", gender: "all", q: "", sampleN: 10, selectedIdx: 0, busy: false, lastOut: "" };

  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function STORE() { return window.GOSU_REALTIME_STORE; }
  function allList() {
    return [].concat(window.GOSU_PERSONAS_A || [], window.GOSU_PERSONAS_B || [], window.GOSU_PERSONAS_C || [], window.GOSU_PERSONAS_D || []);
  }

  function filtered() {
    return allList().filter(function (p) {
      if (st.cohort !== "all" && p.c !== st.cohort) return false;
      if (st.gender !== "all" && p.g !== st.gender) return false;
      if (st.ageGrp !== "all") {
        var d = Math.floor(p.a / 10) * 10;
        if (st.ageGrp === "50+" ? p.a < 50 : String(d) !== st.ageGrp) return false;
      }
      if (st.q) {
        var hay = (p.n + " " + p.j + " " + p.loc + " " + p.bio).toLowerCase();
        if (hay.indexOf(st.q.toLowerCase()) === -1) return false;
      }
      return true;
    });
  }

  function buildPromptPack(list, n, question) {
    var picks = list.slice(0, n);
    var roster = picks.map(function (p, i) {
      return (i + 1) + ". " + p.n + " (" + p.a + "세·" + p.g + "·" + (p.c === "ins" ? "현직 강사" : "입문자") + " / " + p.j + " / " + p.loc + "): " + p.bio;
    }).join("\n");
    return "[엔비디아 Nemotron-Personas-Korea · 비즈포지 실제 코호트 " + picks.length + "인 시뮬레이션]\n\n" +
      "검증 질문/가설:\n" + question + "\n\n" +
      "대상 페르소나 원장:\n" + roster + "\n\n" +
      "출력 지침:\n1) 찬성·유보·반대 비율과 핵심 이유 3가지\n2) 페르소나별 1줄 실제 발화 반응\n3) 카피·가격·화면에서 고쳐야 할 실행 권고 3가지 (한국어 단문)";
  }

  function runGeminiSim(list, n, question, apiKey, toast) {
    if (!apiKey) { if (toast) toast("Gemini 키를 입력하거나 [0원 시뮬레이션 프롬프트 복사]를 쓰세요."); return; }
    try { sessionStorage.setItem(LS_KEY_API, apiKey); } catch (e) {}
    st.busy = true; st.lastOut = ""; render(toast);
    var prompt = buildPromptPack(list, n, question);
    fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var txt = (j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text) || (j && j.error && j.error.message) || "응답을 받지 못했습니다.";
      st.busy = false; st.lastOut = txt;
      if (STORE()) {
        STORE().savePersonaRun({
          id: "SIM-" + Date.now().toString(36).slice(-4).toUpperCase(),
          at: new Date().toISOString().slice(0, 16).replace("T", " "),
          engine: "Gemini 2.5 Flash × 엔비디아·비즈포지",
          cohort: st.cohort, count: Math.min(list.length, n), question: question, summary: txt
        }, toast);
      }
      render(toast);
    }).catch(function (err) {
      st.busy = false; st.lastOut = "오류: " + (err && err.message ? err.message : err);
      render(toast);
    });
  }

  function exportJson(toast) {
    var blob = new Blob([JSON.stringify(filtered(), null, 2)], { type: "application/json;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "gosuhouse_nvidia_bizforge_personas.json"; a.click();
    if (toast) toast("페르소나 JSON 파일 내보내기 완료");
  }

  function render(toast) {
    var mount = document.getElementById("persona-lab-mount");
    if (!mount) return;
    var sig = window.GOSU_PERSONA_SIGNALS || {}, list = filtered(), cur = list[st.selectedIdx] || list[0] || null;
    var runs = STORE() ? (STORE().loadAll().personaRuns || []) : [];
    var savedKey = "";
    try { savedKey = sessionStorage.getItem(LS_KEY_API) || ""; } catch (e) {}

    mount.innerHTML =
      '<div class="panel-card" style="margin-bottom:14px">' +
        '<div class="panel-head"><div><h2>🧬 엔비디아(Nemotron) · 비즈포지 137인 실전 시뮬레이션 랩</h2>' +
          '<small>한국 성인 분포 기반 실제 합성 패널(137명)에 가설을 던져 실전 AI 시뮬레이션과 결과 DB 저장을 수행합니다.</small></div>' +
          '<div class="btn-row" style="margin:0">' +
            '<a class="btn-sec" style="text-decoration:none" href="https://entology.net" target="_blank" rel="noopener">↗ 비즈포지 열기</a>' +
            '<button type="button" class="btn-pri" id="btn-pl-export">📥 필터 JSON 저장 (' + list.length + '명)</button>' +
          '</div></div>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px">' +
          '<div class="tpl-card"><strong>입문자 100인 3개월 시장규모</strong><div style="font-size:18px;font-weight:800;margin:4px 0">878.5만 원</div><small>1인 평균 87,850원 · 연간 소모품 1,214.5만 원</small></div>' +
          '<div class="tpl-card"><strong>입문자 전환 · 가격 수용도</strong><div style="font-size:15px;font-weight:800;margin:4px 0">' + esc(sig.beg_switch || "") + '</div><small>원데이 ' + esc(sig.beg_price || "") + ' / ' + esc(sig.beg_escrow || "") + '</small></div>' +
          '<div class="tpl-card"><strong>현직 강사·고수 공급 신호</strong><div style="font-size:15px;font-weight:800;margin:4px 0">' + esc(sig.ins_concierge || "") + '</div><small>' + esc(sig.ins_fee15 || "") + ' · ' + esc(sig.ins_motive || "") + '</small></div>' +
        '</div>' +

        '<div class="erp4-sim-box">' +
          '<div class="panel-head" style="margin-bottom:6px"><strong>🚀 실제 페르소나 시뮬레이션 실행기 (표본 ' + Math.min(list.length, st.sampleN) + '명 선택)</strong><small>무작위 조합 제거 · 실제 패널 원장 기반</small></div>' +
          '<div class="form-grid">' +
            '<label>표본 수<select id="pl-sim-n"><option value="5"' + (st.sampleN === 5 ? " selected" : "") + '>상위 5명</option><option value="10"' + (st.sampleN === 10 ? " selected" : "") + '>상위 10명</option><option value="15"' + (st.sampleN === 15 ? " selected" : "") + '>상위 15명</option></select></label>' +
            '<label>Gemini API 키 (선택·세션만 보관)<input type="password" id="pl-sim-key" value="' + esc(savedKey) + '" placeholder="키가 없으면 오른쪽 0원 복사 버튼 사용" /></label>' +
          '</div>' +
          '<label class="field-label">검증할 질문 · 가설<textarea id="pl-sim-q" rows="2">입문자용 고수 가방을 열어볼 때 첫 화면에 가격보다 "첫 달 안 사도 될 3가지"를 먼저 보여주면 결제 부담이 줄고 사전신청 의향이 높아질까요?</textarea></label>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-pri" id="btn-pl-run-sim"' + (st.busy ? " disabled" : "") + '>' + (st.busy ? "⏳ 시뮬레이션 실행 중…" : "🚀 Gemini 실전 시뮬레이션 실행") + '</button>' +
            '<button type="button" class="btn-sec" id="btn-pl-copy-pack">📋 0원 시뮬레이션 프롬프트 복사 (제미나이·GPT·비즈포지 투입용)</button>' +
            '<button type="button" class="btn-sec" id="btn-pl-save-manual">💾 외부 시뮬레이션 결과 수동 기록</button>' +
          '</div>' +
          (st.lastOut ? '<div class="erp4-sim-res">' + esc(st.lastOut) + '</div>' : '') +
        '</div>' +

        '<div class="chip-row" style="margin-bottom:10px">' +
          '<button type="button" class="chip-btn' + (st.cohort === "all" ? " active" : "") + '" data-pl-cohort="all">전체(' + allList().length + ')</button>' +
          '<button type="button" class="chip-btn' + (st.cohort === "beg" ? " active" : "") + '" data-pl-cohort="beg">입문자 수요층(100+)</button>' +
          '<button type="button" class="chip-btn' + (st.cohort === "ins" ? " active" : "") + '" data-pl-cohort="ins">현직 강사·고수</button>' +
          '<select id="pl-age-sel" style="padding:5px 8px;border-radius:6px;border:1px solid #CBD5E1"><option value="all"' + (st.ageGrp === "all" ? " selected" : "") + '>전 연령</option><option value="20"' + (st.ageGrp === "20" ? " selected" : "") + '>20대</option><option value="30"' + (st.ageGrp === "30" ? " selected" : "") + '>30대</option><option value="40"' + (st.ageGrp === "40" ? " selected" : "") + '>40대</option><option value="50+"' + (st.ageGrp === "50+" ? " selected" : "") + '>50대+</option></select>' +
          '<input type="text" id="pl-q-in" value="' + esc(st.q) + '" placeholder="직업·지역·수영 검색…" style="padding:5px 10px;border-radius:6px;border:1px solid #CBD5E1;min-width:190px" />' +
        '</div>' +

        '<div class="studio-workspace">' +
          '<div class="table-wrap" style="max-height:390px;overflow:auto"><table><thead><tr><th>구분</th><th>이름·연령</th><th>직업</th><th>지역</th></tr></thead><tbody>' +
            list.map(function (p, idx) {
              var on = cur === p ? ' style="background:#EFF6FF;font-weight:700;cursor:pointer"' : ' style="cursor:pointer"';
              return '<tr data-pl-idx="' + idx + '"' + on + '><td><span class="badge-sub">' + (p.c === "ins" ? "강사·고수" : "입문자 #" + p.r) + '</span></td><td>' + esc(p.n) + ' (' + p.a + '세)</td><td>' + esc(p.j) + '</td><td>' + esc(p.loc) + '</td></tr>';
            }).join("") +
          '</tbody></table></div>' +
          '<div>' +
            '<div class="panel-card">' +
              (cur ? '<h3>' + esc(cur.n) + ' · ' + cur.a + '세 ' + esc(cur.g) + '</h3><p style="font-size:12.5px;color:#475569;margin:4px 0">' + esc(cur.j) + ' · ' + esc(cur.loc) + '</p><p style="font-size:13px;line-height:1.55;background:#F8FAFC;padding:10px;border-radius:8px">' + esc(cur.bio) + '</p>' : '<p>조건에 맞는 페르소나가 없습니다.</p>') +
              '<small style="display:block;margin-top:6px;color:#64748B">출처: NVIDIA Nemotron-Personas-Korea · 비즈포지 코호트 137인</small>' +
            '</div>' +
            '<div class="panel-card"><h3>📊 저장된 시뮬레이션 이력 (' + runs.length + '건)</h3>' +
              (runs.length ? runs.slice(0, 4).map(function (r) {
                return '<div class="step-box" style="margin-top:6px;padding:8px"><b>' + esc(r.id) + ' · ' + esc(r.at) + '</b><div style="font-size:12px">' + esc(r.question) + '</div><small>' + esc(String(r.summary || "").slice(0, 140)) + '…</small></div>';
              }).join("") : '<small style="color:#64748B">실행 후 자동 기록됩니다.</small>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var expBtn = document.getElementById("btn-pl-export");
    if (expBtn) expBtn.onclick = function () { exportJson(toast); };
    var nSel = document.getElementById("pl-sim-n");
    if (nSel) nSel.onchange = function (e) { st.sampleN = Number(e.target.value) || 10; render(toast); };
    var runBtn = document.getElementById("btn-pl-run-sim");
    if (runBtn) runBtn.onclick = function () {
      var key = (document.getElementById("pl-sim-key") || {}).value || "";
      var qTxt = (document.getElementById("pl-sim-q") || {}).value || "";
      runGeminiSim(list, st.sampleN, qTxt.trim(), key.trim(), toast);
    };
    var copyBtn = document.getElementById("btn-pl-copy-pack");
    if (copyBtn) copyBtn.onclick = function () {
      var qTxt = ((document.getElementById("pl-sim-q") || {}).value || "").trim();
      var pack = buildPromptPack(list, st.sampleN, qTxt);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pack).then(function () { if (toast) toast("페르소나 " + Math.min(list.length, st.sampleN) + "명 + 질문 패키지 복사 완료!"); });
    };
    var manBtn = document.getElementById("btn-pl-save-manual");
    if (manBtn) manBtn.onclick = function () {
      var qTxt = ((document.getElementById("pl-sim-q") || {}).value || "").trim();
      var resTxt = window.prompt("외부(제미나이·GPT·비즈포지) 시뮬레이션 결과 요약을 붙여넣으세요:");
      if (!resTxt || !resTxt.trim()) return;
      st.lastOut = resTxt.trim();
      if (STORE()) STORE().savePersonaRun({ id: "MAN-" + Date.now().toString(36).slice(-4).toUpperCase(), at: new Date().toISOString().slice(0, 16).replace("T", " "), engine: "외부 시뮬레이션 기록", cohort: st.cohort, count: Math.min(list.length, st.sampleN), question: qTxt, summary: resTxt.trim() }, toast);
      render(toast);
    };
    var ageSel = document.getElementById("pl-age-sel");
    if (ageSel) ageSel.onchange = function (e) { st.ageGrp = e.target.value; st.selectedIdx = 0; render(toast); };
    var qIn = document.getElementById("pl-q-in");
    if (qIn) qIn.onchange = function (e) { st.q = e.target.value; st.selectedIdx = 0; render(toast); };
    var cohBtns = mount.querySelectorAll("[data-pl-cohort]");
    for (var i = 0; i < cohBtns.length; i++) cohBtns[i].onclick = function () { st.cohort = this.getAttribute("data-pl-cohort"); st.selectedIdx = 0; render(toast); };
    var rows = mount.querySelectorAll("[data-pl-idx]");
    for (var j = 0; j < rows.length; j++) rows[j].onclick = function () { st.selectedIdx = Number(this.getAttribute("data-pl-idx")); render(toast); };
  }

  return { render: render };
})();
