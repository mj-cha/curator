/* 핸디핏 4단계 게시·15개국어 번역·공유(OG)·도메인 관리 화면 (src/components/formPublish.js · 15KB 이하) */
window.GOSU_FORM_PUBLISH = (function () {
  function fbBtn(act, lbl, cls, val, ex) { return '<button type="button" class="' + (cls || "btn-sm") + '" data-fb-act="' + act + '"' + (val !== undefined ? ' data-val="' + val + '"' : '') + (ex || '') + '>' + lbl + '</button>'; }
  function renderStep4Publish(state, H, ed) {
    window.GOSU_FORM_BUILDER.ensureData(state, H);
    var S = window.GOSU_HF_SEED || {}, langs = S.LANG_15 || [], mTab = state.hfManageTab || "pub";
    var curSite = state.hfSites.find(function (s) { return s.id === state.hfActiveSiteId; }) || state.hfSites[0];
    var curForm = state.hfForms.find(function (f) { return f.id === state.hfActiveFormId; }) || state.hfForms[0];
    var IMP = window.GOSU_HF_IMPORTED || { byPreset: {}, bySlug: {} };
    var imp = IMP.byPreset[ed.presetId] || IMP.bySlug[ed.slug || ed.presetId] || {};
    var slug = ed.slug || imp.slug || ("gosutem-swim-" + ed.presetId.toLowerCase());
    var pubUrl = ed.publicUrl || imp.publicUrl || ("https://" + curSite.domain + "/p/" + slug);
    var formUrl = ed.formUrl || imp.formUrl || curForm.formUrl || "https://www.handyfit.kr/f/c4771c9958e24cc4";
    var utms = ed.utms || imp.utms || [], E = window.GOSU_STUDIO_ENGINE, subBody = "";

    if (mTab === "lang") {
      var curLg = ed.activeLang || "ko";
      subBody = '<div class="panel-card"><div class="panel-head"><h3>🌐 다국어 번역본 만들기 (15개 언어 · 외부 과금 0원 정적 시드팩)</h3><div style="display:flex;gap:6px;align-items:center"><span class="badge-accent">현재 편집 언어: ' + curLg.toUpperCase() + '</span><button type="button" class="btn-sm" data-hf-act="set-step" data-val="2">2단계에서 번역 확인 ↗</button></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">' +
        langs.map(function (lg) {
          var done = (state.hfTranslatedLangs || []).indexOf(lg.code) !== -1, isCur = curLg === lg.code;
          return '<div class="step-box" style="background:' + (isCur ? "#EFF6FF" : "#FFF") + ';border-color:' + (isCur ? "#2563EB" : "#E2E8F0") + ';flex-direction:row;justify-content:space-between;align-items:center"><div><b>' + lg.flag + ' ' + lg.name + '</b>' + (lg.hot ? ' <span class="badge-sub">인기</span>' : '') + '<br><small><code>/p/' + slug + '-' + lg.code + '</code></small></div>' + fbBtn("translate-lang", isCur ? "● 적용중" : done ? "✓ 적용" : "+ 번역 적용", "btn-sm " + (isCur || done ? "cs-btn-green" : ""), lg.code) + '</div>';
        }).join("") + '</div></div>';
    } else if (mTab === "og") {
      subBody = '<div class="studio-workspace"><div class="panel-card"><h3>🔗 공유 미리보기(OG 1200×630) & 파비콘(512×512)</h3>' +
        '<label class="field-label">공유 제목 (60자)<input type="text" id="fb-og-title" value="' + (ed.ogTitle || ed.title) + '" /></label>' +
        '<label class="field-label">공유 설명 (120자)<textarea id="fb-og-desc" rows="2">' + (ed.ogDesc || "첫 화면 판매 링크 0개 · 고수 5인 교차 판정으로 31,000원 절감") + '</textarea></label>' +
        fbBtn("save-og-domain", "공유 설정 저장", "btn-pri") + '</div>' +
        '<div class="panel-card"><h3>🌐 맞춤 도메인 연결</h3><label class="field-label">도메인<input type="text" id="fb-custom-domain" value="' + curSite.domain + '" /></label><p style="font-size:12px;color:#64748B;margin:6px 0">CNAME <code>cname.handyfit-cms.kr</code> 연결 시 SSL 자동 발급</p>' + fbBtn("save-og-domain", "✓ 도메인 연결 확인", "btn-sec cs-btn-green") + '</div></div>';
    } else {
      var utmBadges = utms.length ? ('<div style="margin:8px 0;display:grid;gap:4px"><small style="font-weight:700;color:#334155">연결된 채널별 UTM 단축 링크</small>' +
        utms.map(function (u) { return '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;font-size:12px"><span><b>' + u.ch + '</b> (<code>' + u.camp + '</code>) — <code>' + u.url + '</code></span>' + fbBtn("copy-url", "복사", "btn-sm", u.url) + '</div>'; }).join("") + '</div>') : '';
      subBody = '<div class="studio-workspace"><div class="panel-card"><div class="panel-head"><h3>🚀 홈페이지 게시 & 배포 주소·QR 발급</h3><span class="badge-accent">' + (ed.unpub ? "○ 공개 중지됨" : "● 공개 중 (HTTP 200)") + '</span></div>' +
        '<label class="field-label">실제 공개 URL<input type="text" value="' + pubUrl + '" readonly /></label>' +
        '<label class="field-label">영문 뒷주소(/p/)<input type="text" id="fb-pub-slug" value="' + slug + '" /></label>' +
        '<label class="field-label">연결된 설문 폼<input type="text" value="' + curForm.title + ' (' + formUrl + ')" readonly /></label>' + utmBadges +
        '<div class="btn-row">' + fbBtn("publish-now", "🚀 지금 게시 & 추적 링크 발급", "btn-pri") + '<a class="btn-sec" href="' + pubUrl + '" target="_blank" rel="noopener">↗ 실제 공개 페이지 열기</a>' + fbBtn("copy-url", "공개 URL 복사", "btn-sec", pubUrl) + fbBtn("toggle-page-pub", ed.unpub ? "다시 공개" : "공개 중지", "btn-sec") + '<button type="button" class="btn-sec cs-btn-green" data-hf-act="export-html">HTML 저장 ↗</button></div></div>' +
        '<div class="panel-card"><div class="panel-head"><h3>공유용 QR 코드</h3></div><div class="qr-wrap">' + (E ? E.buildQrSvg(pubUrl, 140) : '') + '<div><strong>' + ed.title + '</strong><p>' + pubUrl + '</p></div></div></div></div>';
    }

    return '<div class="panel-card"><div class="panel-head"><h2>4단계 · 게시 및 페이지 관리 (/manage)</h2><div class="cs-seg">' +
      fbBtn("manage-tab", "🚀 게시·QR·HTML", mTab === "pub" ? "active" : "", "pub") +
      fbBtn("manage-tab", "🌐 언어·다국어 번역 (15개)", mTab === "lang" ? "active" : "", "lang") +
      fbBtn("manage-tab", "🔗 공유(OG)·도메인 연결", mTab === "og" ? "active" : "", "og") + '</div></div>' + subBody + '</div>' +
      '<div class="hf-bottom-bar"><button type="button" class="btn-sec" data-hf-act="set-step" data-val="3">← 3단계 설문 폼</button><button type="button" class="hf-next-pill-btn" data-menu-btn="utm">완료: UTM 관리 8종 확인 →</button></div>';
  }

  return renderStep4Publish;
})();
