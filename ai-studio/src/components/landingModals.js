/* 핸디핏 랜딩 빌더 6대 전용 모달 (섹션추가 2단계·삭제확인·버튼연결·아이콘30종·사진업로드/AI생성·방문자미리보기) (src/components/landingModals.js · 15KB 이하) */
window.GOSU_LANDING_MODALS = (function () {
  function renderAddSectionModal(ed) {
    if (!ed.showAddSecModal) return "";
    var S = window.GOSU_HF_SEED || {}, purposes = S.ADD_PURPOSES_8 || [], groups = S.LAYOUT_GROUPS || [];
    var curP = purposes.find(function (p) { return p.id === (ed.addSecPurposeId || "pain"); }) || purposes[0];
    var step = ed.addSecStep || 1;

    var bodyHtml = step === 1 ? (
      '<div style="font-size:13px;font-weight:800;color:#475569;margin-bottom:10px">1단계 · 어떤 내용을 넣을까요? (8가지 목적)</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">' +
      purposes.map(function (p) {
        return '<button type="button" class="tpl-card ' + (curP.id === p.id ? "active" : "") + '" data-hf-act="pick-add-purpose" data-val="' + p.id + '">' +
          '<strong>' + p.name + '</strong><small>' + p.desc + '</small></button>';
      }).join("") + '</div>'
    ) : (
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
      '<button type="button" class="btn-sm" data-hf-act="add-sec-back">← 목적 다시 고르기 (' + curP.name + ')</button>' +
      '<label style="font-size:12px;font-weight:800;color:#1D4ED8;display:flex;align-items:center;gap:5px"><input type="checkbox" id="hf-add-ai-fill" ' + (ed.addSecAiFill !== false ? "checked" : "") + ' /> ✨ AI로 바로 채우기</label></div>' +
      '<div style="font-size:12.5px;font-weight:800;margin-bottom:6px">추천 모양 (' + curP.rec.length + '종)</div>' +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">' +
      curP.rec.map(function (ly) {
        return '<button type="button" class="hf-lp-item" style="padding:10px" data-hf-act="confirm-add-sec" data-val="' + ly + '"><strong>' + ly + '</strong><small>선택 추가</small></button>';
      }).join("") + '</div>' +
      '<div style="font-size:12px;font-weight:800;color:#64748B;margin-bottom:6px">모든 모양에서 고르기 (7개 그룹 · 25종)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;max-height:170px;overflow-y:auto">' +
      groups.map(function (g) {
        return g.items.map(function (it) {
          return '<button type="button" class="btn-sm" data-hf-act="confirm-add-sec" data-val="' + it.id + '">' + it.icon + ' ' + it.id + '</button>';
        }).join("");
      }).join("") + '</div>'
    );

    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:560px">' +
      '<div class="panel-head"><h2>+ 섹션 추가 — 어떤 내용을 넣을까요?</h2><button type="button" class="btn-sm" data-hf-act="close-modals">닫기 ✕</button></div>' +
      bodyHtml + '</div></div>';
  }

  function renderDeleteConfirmModal(ed) {
    if (ed.confirmDeleteIdx === undefined || ed.confirmDeleteIdx === null) return "";
    var target = ed.sections[ed.confirmDeleteIdx];
    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:380px;text-align:center">' +
      '<h3 style="font-size:16px;margin-bottom:8px">섹션을 지울까요?</h3>' +
      '<p style="font-size:12.5px;color:#64748B;margin-bottom:14px"><b>[' + (target ? target.name : "선택 섹션") + ']</b> 섹션을 삭제하면 화면에서 사라집니다. (상단 ↺ 되돌리기로 복구 가능)</p>' +
      '<div style="display:flex;justify-content:center;gap:8px">' +
      '<button type="button" class="btn-sec" data-hf-act="close-modals">취소</button>' +
      '<button type="button" class="btn-pri" style="background:#E11D48" data-hf-act="confirm-del-sec">삭제</button></div></div></div>';
  }

  function renderCtaLinkModal(ed, activeSec, state) {
    if (!ed.showCtaLinkModal) return "";
    var curForm = (state.hfForms || [])[0] || { id: "FRM-GOSU-01", title: "사전신청 설문 폼" };
    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:420px">' +
      '<div class="panel-head"><h2>🔗 버튼 연결 동작 설정</h2><button type="button" class="btn-sm" data-hf-act="close-modals">닫기 ✕</button></div>' +
      '<div style="display:grid;gap:8px;margin-bottom:12px">' +
      '<button type="button" class="hf-ai-dir-btn ' + ((activeSec.ctaLink || "form") === "form" ? "active" : "") + '" data-hf-act="set-cta-link" data-val="form"><span>📋 연결된 신청 폼으로 스크롤 (' + curForm.title.slice(0, 22) + ')</span><span>✓</span></button>' +
      '<button type="button" class="hf-ai-dir-btn ' + (activeSec.ctaLink === "url" ? "active" : "") + '" data-hf-act="set-cta-link" data-val="url"><span>🌐 외부 링크 / 카카오톡 오픈채팅 주소 열기</span><span></span></button>' +
      '<input type="text" id="hf-cta-custom-url" placeholder="https://gosutem.com/#swim" value="' + (activeSec.ctaUrl || "https://gosutem.com/#swim") + '" /></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
      '<button type="button" class="btn-sm" data-hf-act="set-step" data-val="3">연결된 폼 보기 →</button>' +
      '<button type="button" class="btn-pri" data-hf-act="close-modals">완료</button></div></div></div>';
  }

  function renderIconPickerModal(ed) {
    if (!ed.showIconModal) return "";
    var S = window.GOSU_HF_SEED || {}, icons = S.ICONS_30 || [];
    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:440px">' +
      '<div class="panel-head"><h2>✨ 아이콘 고르기 (선 아이콘·이모지 30종)</h2><button type="button" class="btn-sm" data-hf-act="close-modals">완료 ✓</button></div>' +
      '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">' +
      icons.map(function (ic) {
        return '<button type="button" class="btn-sec" style="padding:8px;font-size:15px" data-hf-act="pick-card-icon" data-val="' + ic + '">' + ic + '</button>';
      }).join("") + '</div></div></div>';
  }

  function renderImageModal(ed, activeSec) {
    if (!ed.showImgPicker) return "";
    var GS = window.GOSU_GUIDE_SEED || {}, cat = GS.imagePickerCatalog || [], tab = ed.imgModalTab || "catalog";
    var tabContent = "";
    if (tab === "catalog") {
      tabContent = '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-height:330px;overflow-y:auto">' +
        cat.map(function (item) {
          var th = item.thumb || (item.mode && item.mode.indexOf("thumbs/") === 0 ? item.mode : "");
          return '<button type="button" class="tpl-card ' + (activeSec.imgType === item.mode ? "active" : "") + '" data-hf-act="pick-flatlay-img" data-val="' + item.mode + '">' +
            (th ? '<img src="' + th + '" onerror="this.onerror=null;this.src=\'thumbs/handyfit/hf-hero-skip3.png\'" alt="' + item.title + '" style="width:100%;height:78px;object-fit:cover;border-radius:6px;margin-bottom:6px;background:#F1F5F9" />' : '') +
            '<div class="tpl-card-top"><span class="badge-accent">' + item.badge + '</span><span class="badge-sub">' + item.id + '</span></div>' +
            '<strong style="font-size:11.5px;display:block;text-align:left">' + item.title + '</strong></button>';
        }).join("") + '</div>';
    } else if (tab === "upload") {
      tabContent = '<div class="step-box" style="text-align:center;padding:24px;background:#F8FAFC">' +
        '<strong>📤 내 파일에서 올리기 (JPG · PNG · WebP · 최대 10MB)</strong>' +
        '<p style="font-size:12px;color:#64748B;margin:6px 0 12px">로컬 PC의 실물 가방·제품 사진을 선택하면 현재 섹션에 즉시 반영됩니다.</p>' +
        '<input type="file" id="hf-img-file-in" accept="image/*" style="margin:0 auto" /></div>';
    } else {
      tabContent = '<div style="display:grid;gap:8px">' +
        '<div style="font-size:12px;font-weight:800">스타일 4종 선택 (인물 0% 가드 자동 적용)</div>' +
        '<div class="cs-seg">' +
        ["실사 사진(정물)", "미니멀 그래픽", "손그림 일러스트", "3D 렌더"].map(function (st) {
          return '<button type="button" class="' + ((ed.aiImgStyle || "실사 사진(정물)") === st ? "active" : "") + '" data-hf-act="set-ai-img-style" data-val="' + st + '">' + st + '</button>';
        }).join("") + '</div>' +
        '<label class="field-label">무엇을 보여 줄까요? (최대 500자 · 섹션 문구 기반 자동 채움)<textarea id="hf-ai-img-prompt" rows="3">[인물 0% 실물 정물 Flat-lay] ' + activeSec.headline + ' — 매트한 배경 위 실물 장비와 판정 라벨 구도</textarea></label>' +
        '<button type="button" class="btn-pri" data-hf-act="run-ai-img-gen">✨ AI로 정물 사진 만들기 (즉시 렌더링)</button></div>';
    }

    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:620px">' +
      '<div class="panel-head"><div><h2>🖼 사진 설정 — ' + activeSec.name + '</h2><small>정물 사진함 · 내 파일 업로드 · AI 정물 생성</small></div>' +
      '<button type="button" class="btn-sm" data-hf-act="close-modals">닫기 ✕</button></div>' +
      '<div style="display:grid;grid-template-columns:150px 1fr;gap:12px">' +
      '<div style="border-right:1px solid #E2E8F0;padding-right:10px;display:flex;flex-direction:column;gap:4px">' +
      '<div style="font-size:11px;font-weight:800;color:#64748B;margin-bottom:4px">섹션 사진 슬롯</div>' +
      ed.sections.slice(0, 6).map(function (s) {
        return '<button type="button" class="btn-sm" style="text-align:left;' + (s.id === activeSec.id ? "background:#EFF6FF;color:#1D4ED8;border-color:#2563EB" : "") + '" data-hf-act="jump-img-sec" data-val="' + s.id + '">' + (s.imgType && s.imgType !== "none" ? "🖼 " : "+ ") + s.name + '</button>';
      }).join("") + '</div>' +
      '<div><div class="cs-seg" style="margin-bottom:10px;width:100%">' +
      '<button type="button" style="flex:1" class="' + (tab === "catalog" ? "active" : "") + '" data-hf-act="img-modal-tab" data-val="catalog">실물 정물함(20종)</button>' +
      '<button type="button" style="flex:1" class="' + (tab === "upload" ? "active" : "") + '" data-hf-act="img-modal-tab" data-val="upload">내 파일 올리기</button>' +
      '<button type="button" style="flex:1" class="' + (tab === "ai" ? "active" : "") + '" data-hf-act="img-modal-tab" data-val="ai">✨ AI로 만들기</button></div>' +
      tabContent + '</div></div></div></div>';
  }

  function renderVisitorPreviewModal(ed, state) {
    if (!ed.showPreviewModal) return "";
    var curForm = (state.hfForms || [])[0];
    var secsHtml = ed.sections.filter(function (s) { return s.enabled !== false; }).map(function (s) {
      return '<section style="background:' + s.bg + ';color:' + s.fg + ';padding:' + s.padY + 'px 24px;border-bottom:1px solid rgba(0,0,0,0.06)">' +
        (s.badge ? '<div style="font-size:11px;font-weight:800;color:#0284C7">' + s.badge + '</div>' : '') +
        '<h2 style="font-size:22px;margin:6px 0">' + s.headline + '</h2>' +
        (s.showDesc && s.desc ? '<p style="font-size:13.5px;opacity:0.9">' + s.desc + '</p>' : '') +
        (s.cta ? '<button type="button" style="margin-top:10px;padding:9px 18px;border:0;border-radius:999px;background:' + (s.ctaBg || "#0284C7") + ';color:' + (s.ctaFg || "#FFF") + ';font-weight:800">' + s.cta + '</button>' : '') + '</section>';
    }).join("");
    var formHtml = curForm ? '<section style="padding:24px;background:#F8FAFC;color:#141413"><h3>📋 ' + curForm.title + '</h3>' +
      curForm.questions.map(function (q) { return '<div style="margin:8px 0;padding:8px 10px;background:#FFF;border:1px solid #CBD5E1;border-radius:6px;font-size:12.5px"><b>' + q.id + ' (' + q.type + ')</b> ' + q.title + '</div>'; }).join("") + '</section>' : '';

    return '<div class="hf-modal-backdrop"><div class="hf-modal-box" style="max-width:760px;max-height:88vh;overflow-y:auto;padding:0">' +
      '<div style="position:sticky;top:0;background:#0F172A;color:#FFF;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;z-index:5">' +
      '<strong>👁️ 실제 방문자 화면 미리보기 — ' + ed.title + '</strong>' +
      '<div style="display:flex;gap:6px"><button type="button" class="btn-sm cs-btn-green" data-hf-act="download-html">단독 HTML 파일 저장 ↗</button><button type="button" class="btn-sm" data-hf-act="close-modals">닫기 ✕</button></div></div>' +
      '<div>' + secsHtml + formHtml + '</div></div></div>';
  }

  function renderAllModals(ed, activeSec, state) {
    return renderAddSectionModal(ed) + renderDeleteConfirmModal(ed) + renderCtaLinkModal(ed, activeSec, state) + renderIconPickerModal(ed) + renderImageModal(ed, activeSec) + renderVisitorPreviewModal(ed, state);
  }

  return { renderAllModals: renderAllModals };
})();