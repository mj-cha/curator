/* 핸디핏 멀티 홈페이지 CMS & 10유형 20문항 설문 빌더·이탈 분석 & 실게시 랜딩 4종 카드 관리 (src/components/formBuilder.js · 15KB 이하) */
window.GOSU_FORM_BUILDER = (function () {
  var SITES_KEY = "gosu-erp-sites-v2", FORMS_KEY = "gosu-erp-forms-v2", CARDS_KEY = "gosu-erp-landing-cards-v2";
  var Q_TYPES_10 = ["이름", "이메일", "연락처(이탈방어)", "주소", "단답형", "장문형", "객관식 (하나)", "객관식 (여러 개)", "척도 (1~5점)", "파일 첨부"];

  function loadJson(k, fb) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); if (Array.isArray(v) && v.length) return v; } catch (e) {} return JSON.parse(JSON.stringify(fb || [])); }
  function saveJson(k, val) { try { localStorage.setItem(k, JSON.stringify(val)); } catch (e) {} }
  function fbBtn(act, lbl, cls, val, ex) { return '<button type="button" class="' + (cls || "btn-sm") + '" data-fb-act="' + act + '"' + (val !== undefined ? ' data-val="' + val + '"' : '') + (ex || '') + '>' + lbl + '</button>'; }

  function buildSeedCards(H) {
    var order = ["LND-01", "LND-02", "LND-03", "LND-10", "LND-04", "LND-05", "LND-08", "LND-09"];
    var stats = [[168, 25], [124, 18], [119, 17], [92, 15], [64, 9], [58, 8], [74, 11], [61, 9]];
    var IMP = window.GOSU_HF_IMPORTED || { byPreset: {} };
    return order.map(function (id, i) {
      var p = (H.landingPresets10 || []).find(function (x) { return x.id === id; }) || {};
      var imp = IMP.byPreset[id] || {};
      var slug = imp.slug || p.slug || ("gosutem-swim-" + id.toLowerCase());
      return {
        id: "CRD-" + id, presetId: id, isCore4: i < 4,
        siteId: id === "LND-09" ? "site-cea" : id === "LND-08" ? "site-curator" : "site-gosutem",
        roleLabel: p.priority || "실게시 랜딩",
        title: imp.title || p.headline || p.name || slug,
        slug: slug,
        publicUrl: imp.publicUrl || p.publicUrl || ("https://www.handyfit.kr/p/" + slug),
        formId: id === "LND-09" ? "FRM-CEA-01" : "FRM-GOSU-01",
        formUrl: imp.formUrl || "https://www.handyfit.kr/f/c4771c9958e24cc4",
        heroImg: imp.heroImg || "",
        utms: imp.utms || [],
        published: true, visits: stats[i][0], applies: stats[i][1]
      };
    });
  }

  function ensureData(state, H) {
    var SD = window.GOSU_FORMS_SEED || {};
    if (!state.hfSites) state.hfSites = loadJson(SITES_KEY, SD.sites);
    if (!state.hfActiveSiteId) state.hfActiveSiteId = state.hfSites[0].id;
    if (!state.hfForms) state.hfForms = loadJson(FORMS_KEY, SD.forms);
    if (!state.hfActiveFormId) state.hfActiveFormId = state.hfForms[0].id;
    if (!state.hfFormTab) state.hfFormTab = "edit";
    if (!state.hfManageTab) state.hfManageTab = "pub";
    if (!state.hfTranslatedLangs) state.hfTranslatedLangs = ["ko"];
    if (!state.hfCards) state.hfCards = loadJson(CARDS_KEY, buildSeedCards(H));
  }

  function calcFormDropoff(form) {
    var opened = Math.max(1, Number(form.openedCount || 173));
    return (form.questions || []).map(function (q) {
      var dc = Number(q.dropCount || 0), pct = Number(((dc / opened) * 100).toFixed(1));
      return { id: q.id, type: q.type, req: q.req !== false, title: q.title, topAnswer: q.topAnswer, dropCount: dc, dropPct: pct, reachPct: Number((((opened - dc) / opened) * 100).toFixed(1)), warn: pct >= 20 };
    });
  }

  function renderSiteBar(state, H) {
    ensureData(state, H);
    var cur = state.hfSites.find(function (s) { return s.id === state.hfActiveSiteId; }) || state.hfSites[0];
    return '<div class="panel-head" style="padding:8px 12px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px"><div class="chip-row"><b>🌐 홈페이지:</b>' +
      state.hfSites.map(function (s) { return fbBtn("pick-site", s.name + " (" + s.domain + ")", "btn-sm", s.id, ' style="' + (s.id === cur.id ? "background:" + s.color + ";color:#FFF" : "background:#FFF") + '"'); }).join("") +
      fbBtn("toggle-new-site", "+ 새 홈페이지") + '</div><small>말투: <b>' + cur.tone + '</b></small>' +
      (state.hfShowNewSite ? '<div class="form-grid" style="width:100%"><input type="text" id="fb-new-site-name" placeholder="사이트명" /><input type="text" id="fb-new-site-domain" placeholder="도메인" /><input type="text" id="fb-new-site-color" value="#0C3C78" /><input type="text" id="fb-new-site-tone" value="단문·금지어0건" />' + fbBtn("create-site", "등록", "btn-pri") + '</div>' : '') + '</div>';
  }

  function renderStep1Idea(state, H, ed) {
    ensureData(state, H);
    var cur = state.hfSites.find(function (s) { return s.id === state.hfActiveSiteId; }) || state.hfSites[0];
    var cards = state.hfCards.filter(function (c) { return c.siteId === cur.id; });
    if (!cards.length) cards = state.hfCards;

    return '<div class="studio-workspace"><div class="panel-card"><div class="panel-head"><h2>1단계-A · 핸디핏 실게시 랜딩 4종 & 페이지 관리</h2><span class="badge-accent">설문 직결: /f/c4771c9958e24cc4</span></div><div class="hf-order-list">' +
      cards.map(function (c) {
        var conv = c.visits ? ((c.applies / c.visits) * 100).toFixed(1) : "0.0";
        var url = c.publicUrl || ("https://" + cur.domain + "/p/" + c.slug);
        var utmRow = (c.utms && c.utms.length) ? ('<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">' + c.utms.map(function (u) {
          return '<button type="button" class="btn-sm" style="font-size:11px;background:#EFF6FF;border-color:#BFDBFE;color:#1E40AF" data-fb-act="copy-url" data-val="' + u.url + '">🔗 ' + u.ch + ' (' + u.camp + '): ' + u.url.replace("https://www.", "") + ' 복사</button>';
        }).join("") + '</div>') : '';
        return '<div class="step-box" style="background:#FFF;border:' + (c.isCore4 ? '1.5px solid #93C5FD' : '1px solid #E2E8F0') + '">' +
          '<div style="display:flex;gap:10px;align-items:flex-start">' +
          (c.heroImg ? '<img src="' + c.heroImg + '" alt="' + c.slug + '" style="width:78px;height:58px;object-fit:cover;border-radius:6px;border:1px solid #E2E8F0;flex-shrink:0" />' : '') +
          '<div style="flex:1;min-width:0"><div class="panel-head" style="margin-bottom:2px"><div><span class="badge-accent">' + (c.published ? "● 공개(HTTP 200)" : "○ 비공개") + '</span> <span class="badge-sub">' + (c.roleLabel || c.slug) + '</span><br><strong>' + c.title + '</strong></div><span class="badge-sub">' + c.visits + '방문 · ' + c.applies + '신청 (' + conv + '%)</span></div>' +
          '<small>공개 주소: <code>' + url + '</code> · 연결 폼: <code>' + (c.formUrl || "FRM-GOSU-01") + '</code></small>' + utmRow +
          '<div class="btn-row" style="margin-top:6px">' +
          fbBtn("open-card-editor", "✏️ 섹션·카피 편집(2단계) →", "btn-sm cs-btn-green", c.presetId) +
          '<a class="btn-sm" href="' + url + '" target="_blank" rel="noopener">↗ 실제 공개 주소 열기</a>' +
          fbBtn("copy-url", "공개 URL 복사", "btn-sm", url) +
          fbBtn("toggle-card-pub", c.published ? "비공개" : "공개", "btn-sm", c.id) +
          fbBtn("clone-card", "1초 복제", "btn-sm", c.id) + '</div></div></div></div>';
      }).join("") + '</div></div>' +
      '<div class="panel-card"><h2>1단계-B · 핵심 문구 4칸으로 새 초안 만들기</h2>' +
      '<label class="field-label">페이지 제목<input type="text" id="fb-idea-title" value="' + ed.title.replace(/"/g, "&quot;") + '" /></label>' +
      '<label class="field-label">첫 화면 고객 고민<textarea id="fb-idea-pain" rows="2">첫 달 사지 말아야 할 오리발·진한 미러수경·대용량 워시 3종 회피(2.5만 방어)</textarea></label>' +
      '<label class="field-label">해결 방법 및 절감 근거<textarea id="fb-idea-sol" rows="2">김민정 현직 수영강사 외 4명 교차 판정 · 신품+중고·0원 대안 3.1만 절감</textarea></label>' +
      '<label class="field-label">신청 버튼 문구<input type="text" id="fb-idea-cta" value="내 준비물 체크리스트 1초 저장" /></label>' +
      '<div class="btn-row">' + fbBtn("generate-from-idea", "✨ 초안 만들고 2단계로 이동 →", "btn-pri") + '</div></div></div>' +
      '<div class="hf-bottom-bar"><span>랜딩 4종(skip3·ab01·budget5·expert10) 카드를 골라 2단계에서 섹션 카피와 사진을 바로 확인·편집하세요.</span><button type="button" class="hf-next-pill-btn" data-hf-act="set-step" data-val="2">다음: 2단계 화면 편집 →</button></div>';
  }

  function renderStep3Form(state, H) {
    ensureData(state, H);
    var cur = state.hfForms.find(function (f) { return f.id === state.hfActiveFormId; }) || state.hfForms[0];
    state.hfActiveFormId = cur.id;
    var tab = state.hfFormTab || "edit", E = window.GOSU_STUDIO_ENGINE, DB = window.GOSU_ERP_DB;
    var res = DB ? DB.getCustomers() : [], stats = calcFormDropoff(cur), tabBody = "";

    if (tab === "edit") {
      tabBody = '<div class="panel-head"><div class="chip-row"><strong>질문: ' + cur.questions.length + '/20 (10종)</strong>' +
        fbBtn("toggle-privacy", "개인정보 동의 " + (cur.privacyConsent !== false ? "ON" : "OFF")) +
        fbBtn("toggle-quicksave", "무가입 1초 저장 " + (cur.quickSaveBlock !== false ? "ON" : "OFF")) +
        fbBtn("toggle-form-preview", state.hfShowFormPreview ? "편집으로" : "👁️ 폼 미리보기") + '</div>' +
        '<div class="chip-row"><select id="fb-new-q-type">' + Q_TYPES_10.map(function (t) { return '<option value="' + t + '">' + t + '</option>'; }).join("") + '</select>' +
        '<input type="text" id="fb-new-q-title" placeholder="새 질문 (최대 20문항)" />' + fbBtn("add-question", "+ 추가", "btn-pri") + '</div></div>' +
        (state.hfShowFormPreview
          ? '<div class="step-box" style="background:#FFF;padding:16px"><h3>📋 ' + cur.title + '</h3>' + stats.map(function (q) { return '<label class="field-label"><span>' + q.id + '. ' + q.title + (q.req ? ' *필수' : '') + ' [' + q.type + ']</span><input type="text" placeholder="응답 입력" /></label>'; }).join("") + '</div>'
          : '<div class="hf-order-list">' + stats.map(function (q, idx) {
            var ix = ' data-idx="' + idx + '"';
            return '<div class="step-box"><div class="panel-head"><div><span class="badge-accent">' + q.id + ' · ' + q.type + '</span> <strong>' + q.title + '</strong></div><div>' +
              fbBtn("toggle-q-req", q.req ? "필수*" : "선택", "btn-sm", undefined, ix) + ' ' + fbBtn("move-q", "▲", "btn-sm", undefined, ix + ' data-dir="-1"') + ' ' + fbBtn("move-q", "▼", "btn-sm", undefined, ix + ' data-dir="1"') + ' ' + fbBtn("del-q", "삭제", "btn-sm cs-btn-del", undefined, ix) + '</div></div>' +
              '<small>최다 답: ' + q.topAnswer + ' · 중도 포기: <b>' + q.dropPct + '% (' + q.dropCount + '명)</b>' + (q.warn ? ' ⚡ 병목 경고: 무가입 1초 저장 권장' : '') + '</small></div>';
          }).join("") + '</div>') +
        '<div class="panel-head" style="margin-top:10px"><strong>🧪 설문 응답 시험 제출 (고수템 고객원장 실시간 연동)</strong><div><input type="text" id="fb-sim-contact" value="010-8821-3100" /> ' + fbBtn("simulate-submit", "시험 응답 제출", "btn-pri") + '</div></div>';
    } else if (tab === "results") {
      tabBody = '<div class="studio-workspace"><div><h3>📊 문항별 응답 유지 vs 중도 포기 실시간 막대그래프</h3><div class="hf-order-list">' +
        stats.map(function (q) {
          return '<div class="step-box"><div class="panel-head"><strong>' + q.id + ' · ' + q.title.slice(0, 26) + '</strong><b>유지 ' + q.reachPct + '% / 포기 ' + q.dropPct + '%</b></div><div style="display:flex;height:10px;border-radius:5px;overflow:hidden;background:#E2E8F0"><div style="width:' + q.reachPct + '%;background:#0F4C81"></div><div style="width:' + q.dropPct + '%;background:#D9381E"></div></div>' + (q.warn ? '<small style="color:#B45309;font-weight:800">⚡ 병목 경고(20%+): 무가입 1초 저장 선제 적용</small>' : '') + '</div>';
        }).join("") + '</div></div><div><div class="panel-head"><h3>고객 응답 원장 (' + res.length + '건)</h3>' + fbBtn("export-csv", "CSV 저장", "btn-sm cs-btn-green") + '</div>' +
        '<div class="table-wrap"><table><thead><tr><th>구분</th><th>연락처</th><th>응답</th><th class="num">절감</th></tr></thead><tbody>' +
        res.slice(0, 6).map(function (r) { return '<tr><td><b>' + (r.kind || r.role) + '</b></td><td>' + r.contact + '</td><td>' + r.summary + '</td><td class="num"><b>' + Number(r.savedAmount || 31000).toLocaleString() + '원</b></td></tr>'; }).join("") + '</tbody></table></div></div></div>';
    } else {
      var fUrl = cur.formUrl || ("https://www.handyfit.kr/f/" + cur.id.toLowerCase());
      tabBody = '<div class="studio-workspace"><div class="step-box"><strong>설문 단독 주소 (핸디핏 4종 랜딩 공통 연결)</strong><p><code>' + fUrl + '</code></p><div class="btn-row">' + fbBtn("copy-url", "설문 주소 복사", "btn-pri", fUrl) + '<a class="btn-sec" href="' + fUrl + '" target="_blank" rel="noopener">↗ 실제 설문 열기</a><button type="button" class="btn-sec" data-hf-act="set-step" data-val="4">4단계 게시 →</button></div></div><div class="qr-wrap">' + (E ? E.buildQrSvg(fUrl, 136) : '') + '<div><strong>설문 QR</strong><p>' + cur.title + '</p></div></div></div>';
    }

    return '<div class="panel-card"><div class="panel-head"><div class="chip-row"><h2>3단계 · 설문 폼 고르기</h2><select id="fb-form-sel">' +
      state.hfForms.map(function (f) { return '<option value="' + f.id + '" ' + (f.id === cur.id ? "selected" : "") + '>' + f.title + ' (' + f.questions.length + ')</option>'; }).join("") +
      '</select>' + fbBtn("new-form", "+ 새 폼") + '</div><div class="cs-seg">' +
      fbBtn("form-tab", "질문 편집 (" + cur.questions.length + "/20)", tab === "edit" ? "active" : "", "edit") +
      fbBtn("form-tab", "중도 포기 그래프 (" + cur.submittedCount + ")", tab === "results" ? "active" : "", "results") +
      fbBtn("form-tab", "단독 주소·QR", tab === "settings" ? "active" : "", "settings") + '</div></div>' + tabBody + '</div>' +
      '<div class="hf-bottom-bar"><button type="button" class="btn-sec" data-hf-act="set-step" data-val="2">← 2단계 화면 편집</button><button type="button" class="hf-next-pill-btn" data-hf-act="set-step" data-val="4">다음: 4단계 게시 & 다국어·도메인 →</button></div>';
  }

  return {
    Q_TYPES_10: Q_TYPES_10, ensureData: ensureData, calcFormDropoff: calcFormDropoff, renderSiteBar: renderSiteBar,
    renderStep1Idea: renderStep1Idea, renderStep3Form: renderStep3Form, renderStep4Publish: function (a, b, c) { return window.GOSU_FORM_PUBLISH(a, b, c); },
    saveSites: function (s) { saveJson(SITES_KEY, s); }, saveForms: function (f) { saveJson(FORMS_KEY, f); }, saveCards: function (c) { saveJson(CARDS_KEY, c); }
  };
})();
