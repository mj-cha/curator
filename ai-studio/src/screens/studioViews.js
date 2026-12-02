/* 고수하우스 ERP v4.0 뷰 렌더링 모듈 (src/screens/studioViews.js · 15KB 이하) */
window.GOSU_STUDIO_VIEWS = (function () {
  function $(id) { return document.getElementById(id); }

  function matchBiz(item, bizUnit) {
    if (!bizUnit || bizUnit === "all") return true;
    if (!item.biz) return true;
    return item.biz === bizUnit;
  }

  function renderDesignStudio(state, R, C) {
    var list = R.designTemplates.filter(function (d) { return matchBiz(d, state.bizUnit); });
    if (!list.length) list = R.designTemplates;
    var cur = list.find(function (d) { return d.id === state.selectedTplId; }) || R.designTemplates.find(function (d) { return d.id === state.selectedTplId; }) || list[0];
    state.selectedTplId = cur.id;

    var listEl = $("design-tpl-list");
    if (listEl) {
      listEl.innerHTML = list.map(function (d) {
        var active = d.id === cur.id ? " active" : "";
        return '<button type="button" class="tpl-card' + active + '" data-pick-design="' + d.id + '">' +
          '<div class="tpl-card-top"><span class="badge-accent">' + d.id + ' · ' + (d.biz || "all").toUpperCase() + '</span><span class="badge-sub">' + d.width + '×' + d.height + '</span></div>' +
          '<strong>' + d.name + '</strong><small>' + d.tag + '</small></button>';
      }).join("");
    }

    var headIn = $("design-headline-in");
    var subIn = $("design-subhead-in");
    if (headIn && headIn.getAttribute("data-bound-id") !== cur.id) {
      headIn.value = cur.headline;
      headIn.setAttribute("data-bound-id", cur.id);
      state.tplTheme = cur.theme;
      var themeSel = $("design-theme-sel");
      if (themeSel) themeSel.value = cur.theme;
    }
    if (subIn && subIn.getAttribute("data-bound-id") !== cur.id) {
      subIn.value = cur.subhead;
      subIn.setAttribute("data-bound-id", cur.id);
    }

    C.renderDesignCard($("cv-design-studio"), cur, {
      theme: state.tplTheme,
      headline: headIn ? headIn.value : cur.headline,
      subhead: subIn ? subIn.value : cur.subhead
    });
  }

  function renderLandingPanel(state, H, copyText, toast) {
    if (window.GOSU_HANDYFIT_EDITOR) {
      window.GOSU_HANDYFIT_EDITOR.render(state, H, copyText, toast);
    }
  }

  function renderCopyPanel(state, H, E) {
    var per = H.copyPersonas.find(function (p) { return p.id === state.selectedPersonaId; }) || H.copyPersonas[0];
    var pin = H.pinnedFooters.find(function (f) { return f.id === state.selectedPinId; }) || H.pinnedFooters[0];

    var perSel = $("copy-persona-sel");
    if (perSel && !perSel.options.length) {
      perSel.innerHTML = H.copyPersonas.map(function (p) { return '<option value="' + p.id + '">' + p.name + '</option>'; }).join("");
    }
    var pinSel = $("copy-pin-sel");
    if (pinSel && !pinSel.options.length) {
      pinSel.innerHTML = H.pinnedFooters.map(function (f) { return '<option value="' + f.id + '">' + f.label + '</option>'; }).join("");
    }

    var res = E.composeCopy(per, pin, state.customCopyText);
    var outBox = $("copy-result-box");
    if (outBox) outBox.value = res.clean;

    var statusEl = $("copy-guard-status");
    if (statusEl) {
      statusEl.innerHTML = res.ok
        ? '<span class="guard-ok">✓ 금지어 0건 통과 (' + res.charCount + '자 · 유시민 단문 & 공정위/UTM 하단 고정 완료)</span>'
        : '<span class="guard-warn">⚡ 금지어 ' + res.hits.length + '건 감지 → 표준 대체어로 자동 교정 완료 (' +
          res.hits.map(function (h) { return '"' + h.bad + '"→"' + h.fix + '"'; }).join(", ") + ')</span>';
    }
  }

  function renderUtmPanel(state, H, E) {
    var listAll = window.GOSU_REALTIME_STORE ? window.GOSU_REALTIME_STORE.loadUtms(H.utmLinks) : H.utmLinks;
    H.utmLinks = listAll;
    var list = listAll.filter(function (u) { return matchBiz(u, state.bizUnit) || (state.bizUnit === "mkt" && u.isHf8); });
    if (!list.length) list = listAll;
    var tbody = $("utm-table-body");
    if (tbody) {
      tbody.innerHTML = list.map(function (u) {
        var lUrl = u.landingUrl || u.shortUrl;
        return '<tr><td><b>' + u.channel + '</b>' + (u.isHf8 ? ' <span class="badge-accent">v2.0 실발급</span>' : '') + '<br><small><code>' + u.campaign + '</code></small></td>' +
          '<td><code>' + u.shortUrl + '</code><br><small class="muted-url">연결 랜딩: ' + lUrl + (u.formUrl ? ' · 설문 연결됨' : '') + '</small></td>' +
          '<td class="num">' + u.visits + '</td><td class="num">' + u.applies + '</td><td class="num"><b>' + u.convPct + '%</b></td>' +
          '<td><button type="button" class="btn-sm" data-copy-utm="' + u.shortUrl + '">복사</button> ' +
          '<a class="btn-sm" href="' + u.shortUrl + '" target="_blank" rel="noopener">열기↗</a> ' +
          '<button type="button" class="btn-sm" data-qr-utm="' + u.id + '">QR</button></td></tr>';
      }).join("");
    }

    var qrTarget = list.find(function (u) { return u.id === state.selectedQrUtmId; }) || list[0];
    var qrBox = $("utm-qr-box");
    if (qrBox && qrTarget) {
      qrBox.innerHTML = E.buildQrSvg(qrTarget.shortUrl, 168) +
        '<div class="qr-meta"><strong>' + qrTarget.channel + ' (' + qrTarget.campaign + ')</strong><p>' + qrTarget.shortUrl + '<br><small>' + (qrTarget.landingUrl || "") + '</small></p></div>';
    }

    var dropBody = $("survey-dropoff-body");
    if (dropBody) {
      dropBody.innerHTML = H.surveyDropoff.questions.map(function (q) {
        return '<tr class="' + (q.warn ? "warn-row" : "") + '"><td><b>' + q.qNo + '</b></td>' +
          '<td>' + q.title + '<br><small class="top-ans">최다 응답: ' + q.topAnswer + '</small>' +
          (q.fixTip ? '<div class="fix-alert">💡 ' + q.fixTip + '</div>' : '') + '</td>' +
          '<td class="num">' + q.dropCount + '명</td>' +
          '<td class="num"><span class="drop-bar" style="width:' + Math.min(100, q.dropPct * 2.2) + 'px"></span> <b>' + q.dropPct + '%</b></td></tr>';
      }).join("");
    }
  }

  function buildErpDbHtml(db, state, lCnt, fCnt, uCnt, sbCfg, sbOn) {
    var adm = sbCfg && sbCfg.adminEmail ? '<button class="btn-sm" data-db-act="sb-logout">✅ ' + sbCfg.adminEmail + '</button>' : '<button class="btn-sm" data-db-act="sb-google-login">🔐 관리자 구글 로그인</button>';
    return '<div class="panel-card"><div class="panel-head"><div><h2>🔗 고수템 본체(#admin) ↔ ERP 실시간 고객원장 · 가설판정 DB</h2>' +
      '<small>최근 동기화: ' + db.syncedAt + ' · ' + (sbOn ? "Supabase 5테이블 직결" : "이 기기 실시간 공유") + '</small></div>' +
      '<div class="btn-row">' + adm + '<button class="btn-sm" data-db-act="sync-pull">🔄 서버 동기화</button><button class="btn-sm" data-db-act="toggle-sb-cfg">⚙️ DB 설정</button><button class="btn-sm" data-db-act="sim-track">⚡ 방문 기록 추가</button><button class="btn-sm cs-btn-green" data-db-act="export-csv">📥 고객원장 CSV</button><button class="btn-pri" data-db-act="export-json">📥 전체 DB JSON</button></div></div>' +
      (state && state.showSbConfig ? '<div class="form-grid"><label>Supabase URL<input type="text" id="db-sb-url" placeholder="https://usirmfzwcetzfjjoogtt.supabase.co" value="' + (sbCfg.url || "") + '" /></label><label>Publishable Key<input type="password" id="db-sb-key" value="' + (sbCfg.anonKey || "") + '" /></label><div style="display:flex;align-items:end"><button class="btn-pri" data-db-act="save-sb-cfg">저장</button></div></div>' : '') +
      '<div class="form-grid"><div class="step-box"><span>1. 랜딩</span><strong>' + lCnt + '종</strong></div><div class="step-box"><span>2. 설문 폼</span><strong>' + fCnt + '종</strong></div><div class="step-box"><span>3. 고객 응답</span><strong>' + db.customers.length + '건</strong></div><div class="step-box"><span>4. 영구 UTM</span><strong>' + uCnt + '종</strong></div><div class="step-box"><span>5. 행동 기록</span><strong>' + db.events.length + '건</strong></div></div>' +
      '<div class="studio-workspace"><div><h3>📊 가설 검증 현황 (#admin/verify)</h3><div class="table-wrap"><table><thead><tr><th>가설</th><th>항목</th><th>목표</th><th>실측치</th><th>판정</th></tr></thead><tbody>' +
      db.hypotheses.map(function (h) { return '<tr><td><b>' + h.id + '</b></td><td>' + h.title + '</td><td>' + h.target + '</td><td><b>' + h.actual + '</b></td><td><span class="badge-accent">' + h.status + '</span></td></tr>'; }).join("") +
      '</tbody></table></div></div><div><h3>👥 고객 응답 원장 (#admin/customers)</h3><div class="table-wrap"><table><thead><tr><th>ID·구분</th><th>연락처</th><th>응답 요약</th><th class="num">절감액</th></tr></thead><tbody>' +
      db.customers.slice(0, 5).map(function (c) { return '<tr><td><b>' + c.id + '</b> (' + (c.kind || c.role) + ')</td><td>' + c.contact + '</td><td>' + c.summary + '</td><td class="num"><b>' + Number(c.savedAmount || 0).toLocaleString() + '원</b></td></tr>'; }).join("") +
      '</tbody></table></div></div></div></div>';
  }

  return {
    renderDesignStudio: renderDesignStudio,
    renderLandingPanel: renderLandingPanel,
    renderCopyPanel: renderCopyPanel,
    renderUtmPanel: renderUtmPanel,
    buildErpDbHtml: buildErpDbHtml
  };
})();
