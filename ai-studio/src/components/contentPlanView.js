/* 핸디핏 4탭 콘텐츠 기획 뷰 — 브랜드·릴스 4세트 대본·컷별 촬영가이드·메타 광고 4세트 (src/components/contentPlanView.js · 15KB 이하) */
window.GOSU_CONTENT_PLAN_VIEW = (function () {
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function getActiveReelSet(state, sc) {
    if (sc && Array.isArray(sc.reelSets) && sc.reelSets.length) {
      var idx = Math.max(0, Math.min(sc.reelSets.length - 1, Number(state.gcReelSetIdx || 0)));
      state.gcReelSetIdx = idx;
      return sc.reelSets[idx];
    }
    return sc;
  }

  function renderReelSetBar(state, sc) {
    if (!sc || !Array.isArray(sc.reelSets) || !sc.reelSets.length) return "";
    var curIdx = Number(state.gcReelSetIdx || 0), sp = (window.GOSU_GUIDE_SEED || {}).reelsCommonSpec || {};
    var curSet = sc.reelSets[curIdx] || sc.reelSets[0];
    return '<div class="step-box" style="background:#F8FAFC;border:1.5px solid #BFDBFE;margin-bottom:10px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">' +
      '<div class="chip-row">' + sc.reelSets.map(function (rs, idx) {
        return '<button type="button" class="chip-btn ' + (idx === curIdx ? "active" : "") + '" data-gc-act="pick-reel-set" data-idx="' + idx + '">' + esc(rs.shortTab || rs.title) + '</button>';
      }).join("") + '</div>' +
      '<span class="badge-accent">' + esc(curSet.duration || "20초") + ' · 인물 0% 실물 정물</span></div>' +
      '<div style="font-size:12px;color:#334155;margin-top:4px">' +
      '<b>3초 첫 화면 훅:</b> "' + esc(curSet.hook3s || "") + '" · ' +
      '<b>연결 랜딩:</b> <a href="' + esc(curSet.landingUrl || "#") + '" target="_blank" rel="noopener"><code>' + esc(curSet.landingUrl || "") + '</code> ↗</a>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px">' +
      (curSet.utmReels ? '<button type="button" class="btn-sm" data-gc-act="copy-raw" data-val="' + esc(curSet.utmReels) + '">🔗 릴스 UTM 복사 (' + esc(curSet.utmReels.replace("https://www.", "")) + ')</button>' : '') +
      (curSet.utmMeta && curSet.utmMeta !== curSet.utmReels ? '<button type="button" class="btn-sm" data-gc-act="copy-raw" data-val="' + esc(curSet.utmMeta) + '">🔗 메타 UTM 복사 (' + esc(curSet.utmMeta.replace("https://www.", "")) + ')</button>' : '') +
      '<small style="color:#64748B">규격: ' + esc(sp.ratio || "9:16") + ' · ' + esc(sp.trustBar || "") + '</small></div></div>';
  }

  function renderContent4Tabs(state, curBrand, sc) {
    var cTab = state.gcContentTab || "brand";
    var rs = getActiveReelSet(state, sc);
    var metaCount = (sc.metaAds || []).length;
    var setCount = (sc.reelSets && sc.reelSets.length) ? sc.reelSets.length + "세트" : (rs.cuts || []).length + "컷";

    var navHtml = '<div class="panel-head"><div class="chip-row">' +
      [
        { id: "brand", l: "① 브랜드 등록 (" + state.gcBrands.length + ")" },
        { id: "script", l: "② 기획·대본 (" + setCount + ")" },
        { id: "shoot", l: "③ 촬영가이드 (컷별·PDF)" },
        { id: "meta", l: "④ 메타 광고 카피 (" + metaCount + "세트)" }
      ].map(function (t) {
        return '<button type="button" class="chip-btn ' + (cTab === t.id ? "active" : "") + '" data-gc-act="content-tab" data-val="' + t.id + '">' + t.l + '</button>';
      }).join("") + '</div><select id="gc-brand-sel">' + state.gcBrands.map(function (b) { return '<option value="' + b.id + '" ' + (b.id === curBrand.id ? "selected" : "") + '>' + esc(b.name) + '</option>'; }).join("") + '</select></div>';

    if (cTab === "brand") {
      return navHtml + '<div class="studio-workspace"><div style="display:grid;gap:8px">' +
        state.gcBrands.map(function (b) {
          return '<div class="step-box" style="border:2px solid ' + (b.id === curBrand.id ? "#2563EB" : "#E2E8F0") + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center"><strong>' + esc(b.name) + '</strong><span class="badge-accent">' + esc((b.biz || "gosutem").toUpperCase()) + '</span></div>' +
            '<small>' + esc(b.product) + '<br><b>' + esc(b.strength) + '</b><br>대표 UTM: <code>' + esc(b.utmShort) + '</code>' + (b.landingUrl ? ' · 랜딩: <code>' + esc(b.landingUrl) + '</code>' : '') + '</small>' +
            '<div class="btn-row"><button type="button" class="btn-pri" data-gc-act="pick-brand-go-script" data-val="' + b.id + '">릴스 대본·촬영표 →</button>' +
            '<button type="button" class="btn-sec" data-gc-act="pick-brand-go-meta" data-val="' + b.id + '">📘 메타 광고 4세트 →</button>' +
            '<button type="button" class="btn-sec" data-gc-act="send-to-copywriter" data-val="' + b.id + '">✍️ 카피</button>' +
            '<button type="button" class="btn-sec" data-gc-act="send-to-video" data-val="' + b.id + '">🎬 9:16 릴스</button></div></div>';
        }).join("") + '</div>' +
        '<div class="panel-card" style="margin-bottom:0"><h2>+ 새 브랜드 등록 (공통 DB)</h2>' +
        '<label class="field-label">브랜드명<input type="text" id="gc-new-b-name" /></label>' +
        '<label class="field-label">업종<input type="text" id="gc-new-b-cat" value="IT/커머스 큐레이션" /></label>' +
        '<label class="field-label">제품·강점<textarea id="gc-new-b-prod" rows="2">첫 달 사지 마 3종 제외 + 고수 5명 교차 판정</textarea></label>' +
        '<div class="btn-row"><button type="button" class="btn-pri" data-gc-act="add-brand">+ 등록</button></div></div></div>';
    }

    if (cTab === "script") {
      return navHtml + renderReelSetBar(state, sc) +
        '<div class="panel-card" style="margin-bottom:0"><div class="panel-head"><h2>' + esc(rs.title) + '</h2>' +
        '<div class="btn-row" style="margin-top:0"><button type="button" class="btn-sec" data-gc-act="copy-script">📋 나레이션 전문 복사</button>' +
        '<button type="button" class="btn-sec cs-btn-green" data-gc-act="send-to-video" data-val="' + curBrand.id + '">🎬 9:16 릴스 캔버스로 전송 ↗</button>' +
        '<button type="button" class="btn-pri" data-gc-act="content-tab" data-val="shoot">③ 촬영가이드 보기 →</button></div></div>' +
        '<div class="step-box" style="margin-bottom:8px"><strong>전체 나레이션 대본</strong><p style="margin:4px 0 0;line-height:1.55">' + esc(rs.fullScript) + '</p>' +
        (rs.endingA ? '<small style="color:#1E40AF;font-weight:700">· ' + esc(rs.endingA) + (rs.endingB ? ' / ' + esc(rs.endingB) : '') + '</small>' : '') + '</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:8px"><input type="text" id="gc-prompt-edit-in" placeholder="말로 고치기 — 예: 1번 컷 자막 더 짧게" style="flex:1" /><button type="button" class="btn-pri" data-gc-act="apply-prompt-edit">✨ 고치기</button></div>' +
        '<div class="table-wrap"><table><thead><tr><th>컷·시간</th><th>4단 블록</th><th>실물 소스 (이미지 DB) & 연출</th><th>화면 대자막 (Pretendard)</th><th>나레이션 대사</th><th>촬영·편집 의도</th></tr></thead><tbody>' +
        (rs.cuts || []).map(function (c) {
          return '<tr><td class="num"><b>' + esc(c.no) + '</b><br><small>' + esc(c.time || "") + '</small></td>' +
            '<td><b>' + esc(c.block) + '</b><br><span class="badge-sub">' + esc(c.type || "") + '</span></td>' +
            '<td><div style="display:flex;gap:8px;align-items:center">' +
            (c.imgSrc ? '<img src="' + esc(c.imgSrc) + '" alt="컷' + esc(c.no) + '" style="width:52px;height:52px;object-fit:cover;border-radius:6px;border:1px solid #CBD5E1;flex-shrink:0" />' : '') +
            '<div><small style="color:#475569;font-weight:700">' + esc(c.loc || "") + '</small><br>' + esc(c.scene) + '</div></div></td>' +
            '<td><b style="white-space:pre-line">' + esc(c.sub) + '</b></td>' +
            '<td>' + esc(c.narration || "") + '</td>' +
            '<td><small>' + esc(c.intent) + '</small></td></tr>';
        }).join("") + '</tbody></table></div></div>';
    }

    if (cTab === "shoot") {
      var sp2 = (window.GOSU_GUIDE_SEED || {}).reelsCommonSpec || {};
      return navHtml + renderReelSetBar(state, sc) +
        '<div class="panel-card" style="margin-bottom:0"><div class="panel-head"><div><h2>🎬 컷별 촬영가이드 — ' + esc(rs.title) + '</h2>' +
        '<small>' + esc(sp2.safeZone || "") + '</small></div>' +
        '<div class="btn-row" style="margin-top:0"><button type="button" class="btn-sec" data-gc-act="copy-shoot-guide">📋 촬영표 복사</button>' +
        '<button type="button" class="btn-pri cs-btn-green" data-gc-act="export-shoot-pdf">🖨️ 촬영가이드 PDF 인쇄/저장</button></div></div>' +
        '<div class="form-grid">' +
        (rs.cuts || []).map(function (c) {
          return '<div class="step-box" style="background:#FFF">' +
            '<div style="display:flex;justify-content:space-between;align-items:center"><span class="badge-accent">CUT ' + esc(c.no) + (c.time ? " · " + esc(c.time) : "") + '</span><span class="badge-sub">' + esc(c.block) + '</span></div>' +
            (c.imgSrc ? '<img src="' + esc(c.imgSrc) + '" alt="CUT ' + esc(c.no) + '" style="width:100%;height:110px;object-fit:cover;border-radius:6px;border:1px solid #E2E8F0;margin:4px 0" />' : '') +
            '<strong style="white-space:pre-line">"' + esc(c.sub) + '"</strong>' +
            (c.narration ? '<p style="margin:4px 0;font-size:12.5px;color:#1E293B">🎙️ "' + esc(c.narration) + '"</p>' : '') +
            '<small>📍 소스: <b>' + esc(c.loc || "") + '</b><br>🎥 연출: ' + esc(c.scene) + '<br>🎯 의도: ' + esc(c.intent) + '</small></div>';
        }).join("") + '</div></div>';
    }

    return navHtml + '<div class="studio-workspace"><div class="panel-card" style="margin-bottom:0"><div class="panel-head"><h2>📘 메타(인스타·페북) 광고 카피 ' + metaCount + '세트 완본</h2>' +
      '<span class="badge-accent">핸디핏 v2.0 실발급 UTM 직결</span></div>' +
      '<div style="display:grid;gap:10px">' +
      (sc.metaAds || []).map(function (ad, idx) {
        return '<div class="step-box" style="background:#FFF;border:1.5px solid #CBD5E1">' +
          '<div style="display:flex;gap:10px;align-items:flex-start">' +
          (ad.imgSrc ? '<img src="' + esc(ad.imgSrc) + '" alt="' + esc(ad.set) + '" style="width:84px;height:84px;object-fit:cover;border-radius:8px;border:1px solid #E2E8F0;flex-shrink:0" />' : '') +
          '<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><strong>' + esc(ad.set) + '</strong>' +
          '<div style="display:flex;gap:4px">' +
          (ad.utmMeta ? '<button type="button" class="btn-sm" data-gc-act="copy-raw" data-val="' + esc(ad.utmMeta) + '">메타 UTM 복사</button>' : '') +
          (ad.utmReels && ad.utmReels !== ad.utmMeta ? '<button type="button" class="btn-sm" data-gc-act="copy-raw" data-val="' + esc(ad.utmReels) + '">릴스 UTM 복사</button>' : '') +
          '<button type="button" class="btn-sm cs-btn-green" data-gc-act="copy-meta-ad" data-idx="' + idx + '">📋 세트 전체 복사</button></div></div>' +
          '<div style="margin-top:4px;font-size:14px;font-weight:800;color:#0F4C81">헤드라인: ' + esc(ad.headline) + '</div>' +
          '<p style="margin:4px 0;font-size:13px;line-height:1.5"><b>메인 문구:</b> ' + esc(ad.primaryText) + '</p>' +
          (ad.desc ? '<small style="display:block;color:#334155"><b>설명:</b> ' + esc(ad.desc) + '</small>' : '') +
          '<small style="color:#475569">🔗 메타: <code>' + esc(ad.utmMeta || curBrand.utmShort) + '</code>' +
          (ad.utmReels ? ' · 릴스: <code>' + esc(ad.utmReels) + '</code>' : '') +
          (ad.landingUrl ? ' · 랜딩: <a href="' + esc(ad.landingUrl) + '" target="_blank" rel="noopener"><code>' + esc(ad.landingUrl) + '</code> ↗</a>' : '') +
          ' · CTA: [' + esc(ad.cta) + ']</small></div></div></div>';
      }).join("") + '</div></div>' +
      '<div class="panel-card" style="margin-bottom:0"><h2>메타 광고 & 릴스 집행 4대 검증 기준</h2>' +
      '<div class="step-box" style="margin-top:8px"><span>기준 1 · 금지어 0건</span><strong>광고가 있어도 속지 않고 잘 살 수 있는 쇼핑 결정 플랫폼 (협찬 0건 · 제휴 가중치 0% · 광고 분리)</strong></div>' +
      '<div class="step-box" style="margin-top:6px"><span>기준 2 · 절감 수치 단일화</span><strong>사지 마 3종 회피 2만 5천 원 + 중고·0원 대안 6천 원 = 건당 직접 현금 평균 3만 1천 원 절감</strong></div>' +
      '<div class="step-box" style="margin-top:6px"><span>기준 3 · 강사 배지 선노출</span><strong>김민정 현직 수영강사(생활스포츠지도사 2급·라이프가드) 외 4명 검수 배지 1단 고정</strong></div>' +
      '<div class="step-box" style="margin-top:6px"><span>기준 4 · 인물 모델 0%</span><strong>유튜버 6종 실물 합본 플랫레이 및 핸디핏 탑뷰 정물 사진만 사용</strong></div></div></div>';
  }

  return { getActiveReelSet: getActiveReelSet, renderContent4Tabs: renderContent4Tabs };
})();
