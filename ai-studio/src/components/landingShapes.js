/* 핸디핏 랜딩 빌더 25종 배치 모양별 캔버스 렌더러 & 가변 액션바·CTA 툴바 (src/components/landingShapes.js · 15KB 이하) */
window.GOSU_LANDING_SHAPES = (function () {
  function ab(act, lbl, ex) { return '<button type="button" data-hf-act="' + act + '"' + (ex || "") + '>' + lbl + '</button>'; }
  function cTxt(s, c, ci) { return '<strong contenteditable="true" data-hf-card-t="' + ci + '" data-sec-id="' + s.id + '">' + c.t + '</strong><p contenteditable="true" data-hf-card-d="' + ci + '" data-sec-id="' + s.id + '">' + c.d + '</p>'; }

  function renderSectionShapeBody(s, idx, hSize, rCss, hasImg, isAct, ed) {
    var INSP = window.GOSU_LANDING_INSPECTOR, cards = Array.isArray(s.cards) ? s.cards : [];
    var isCenter = /숫자 강조 띠|한 문장 강조|신청 버튼 띠|밴드|버튼/.test(s.layout), topBar = "";
    if (isAct) {
      if (s.kind === "hero") topBar = '<div class="hf-sec-action-bar">' + ab("add-badge", "+ 머리글") + ab("add-cta", "+ 추가 버튼") + ab("open-img-modal", "🖼 사진 설정") + ab("inspect-sec", "설정") + '</div>';
      else if (s.kind === "footer") topBar = '<div class="hf-sec-action-bar">' + ab("edit-footer-field", "상호: " + (s.footerBizName || "고수하우스")) + ab("edit-footer-field", "대표자: " + (s.footerCeo || "차명진")) + ab("edit-footer-field", "사업자번호") + ab("edit-footer-field", "이메일") + ab("inspect-sec", "설정") + '</div>';
      else {
        var ix = ' data-idx="' + idx + '"';
        topBar = '<div class="hf-sec-action-bar">' + ab("move-sec", "↑", ix + ' data-dir="-1"') + ab("move-sec", "↓", ix + ' data-dir="1"') + ab("add-badge", "+ 머리글") + ab("toggle-desc", "+ 작은 글") + ab("add-cta", "+ 폼 버튼") + ab("add-card-col", "+ 칸") + ab("clone-sec", "복제", ix) + ab("toggle-sec-vis", "숨기기", ' data-val="' + s.id + '"') + ab("ask-del-sec", "삭제", ' class="danger"' + ix) + '</div>';
      }
    }

    var styleBar = isAct && ed.showFloatingBar && ed.floatMode !== "cta" ? (
      '<div class="hf-float-bar">' + ab("toggle-bold", "<b>B</b>", ' class="hf-fb-btn ' + (s.headBold ? "active" : "") + '"') + '<span class="hf-fb-sep"></span>' +
      ["#0C3C78", "#0284C7", "#F59E0B", "#141413", "#FFFFFF"].map(function (c) { return ab("head-color", "가", ' class="hf-color-dot" style="background:' + (c === "#FFFFFF" ? "#475569" : c) + ';color:#FFF" data-val="' + c + '"'); }).join("") + '<span class="hf-fb-sep"></span>' +
      ["작게", "보통", "크게", "아주 크게"].map(function (sz) { return ab("head-size", sz, ' class="hf-sz-btn ' + (s.headSize === sz ? "active" : "") + '" data-val="' + sz + '"'); }).join("") +
      ab("toggle-desc", s.showDesc ? "설명 삭제" : "설명 복원", ' class="hf-sz-btn"') + ab("hide-float", "편집 끝 ✓", ' class="hf-sz-btn active"') + '</div>'
    ) : "";

    var ctaBar = isAct && ed.floatMode === "cta" ? (
      '<div class="hf-float-bar" style="margin-top:8px">' + ab("cta-bold", "<b>B</b>", ' class="hf-fb-btn ' + (s.ctaBold !== false ? "active" : "") + '"') + ab("open-cta-link", "연결: 폼 ⌄", ' class="hf-sz-btn active"') + ab("cta-bg", "메인 색", ' class="hf-sz-btn" data-val="#0284C7"') + ab("cta-bg", "진한 색", ' class="hf-sz-btn" data-val="#0F172A"') + ab("cta-fg", "흰 글자", ' class="hf-sz-btn" data-val="#FFFFFF"') + ab("del-cta", "폼 버튼 삭제", ' class="hf-sz-btn" style="color:#E11D48"') + ab("hide-float", "편집 끝 ✓", ' class="hf-sz-btn active"') + '</div>'
    ) : "";

    var showCta = s.cta || s.usageMode === "전환 (버튼)" || s.layout === "버튼";
    var ctaBtnHtml = showCta ? ('<div style="margin-top:12px"><span class="hf-sec-cta" contenteditable="true" data-hf-edit="cta" data-sec-id="' + s.id + '" data-hf-act="focus-cta" style="background:' + (s.ctaBg || "#0284C7") + ';color:' + (s.ctaFg || "#FFFFFF") + ';font-weight:' + (s.ctaBold !== false ? "800" : "500") + ';border-radius:999px;white-space:nowrap">' + (s.cta || "무료 부품표 받기") + '</span>' + ctaBar + '</div>') : "";

    var headBlock = '<div class="hf-sec-text" style="text-align:' + (isCenter ? "center" : "left") + '">' +
      (s.badge ? '<div class="hf-sec-badge" contenteditable="true" data-hf-edit="badge" data-sec-id="' + s.id + '">' + s.badge + '</div>' : '') +
      '<h2 class="hf-sec-h2" contenteditable="true" data-hf-edit="headline" data-sec-id="' + s.id + '" style="font-size:' + hSize + ';color:' + s.headColor + ';font-weight:' + (s.headBold ? "900" : "500") + '">' + s.headline + '</h2>' + styleBar +
      (s.showDesc && s.desc ? '<p class="hf-sec-desc" contenteditable="true" data-hf-edit="desc" data-sec-id="' + s.id + '">' + s.desc + '</p>' : '') + ctaBtnHtml + '</div>';

    var cardsHtml = "";
    if (s.layout === "숫자 강조 띠" && cards.length) {
      cardsHtml = '<div class="hf-shape-numband">' + cards.map(function (c, ci) { return '<div class="hf-nb-col">' + cTxt(s, c, ci) + '</div>'; }).join("") + '</div>';
    } else if ((s.layout === "번호 스텝" || s.layout === "단계") && cards.length) {
      cardsHtml = '<div class="hf-shape-steps" style="' + (s.stepStyle === "세로선" ? "grid-template-columns:1fr;text-align:left" : "") + '">' + cards.map(function (c, ci) {
        return '<div class="hf-step-col"><div class="hf-step-num">0' + (ci + 1) + '</div>' + cTxt(s, c, ci) +
          (s.stepPhoto === "추가" ? '<div class="hf-sec-img-wrap" style="aspect-ratio:16/9;margin-top:6px" data-hf-act="open-img-modal"><img src="' + INSP.buildCatalogSvg("main") + '" alt="단계" /></div>' : '') + '</div>';
      }).join("") + '</div>';
    } else if (s.layout === "사진 슬라이드") {
      var list = s.slideShape === "한 장씩" ? [s.imgType && s.imgType !== "none" ? s.imgType : "main"] : ["main", "skip", "bag_ohye"];
      cardsHtml = '<div class="hf-slide-meta">🎞 사진 슬라이드 · ' + (s.slideShape || "한 장씩") + ' · 자동: ' + (s.slideAuto || "3초") + ' · 비율: ' + s.imgRatio + '</div><div style="display:grid;grid-template-columns:' + (s.slideShape === "한 장씩" ? "1fr" : "1.3fr 0.8fr 0.8fr") + ';gap:8px">' + list.map(function (m) { return '<div class="hf-sec-img-wrap" style="aspect-ratio:' + rCss + '" data-hf-act="open-img-modal"><img src="' + INSP.buildCatalogSvg(m) + '" onerror="this.onerror=null;this.src=\'thumbs/handyfit/hf-hero-skip3.png\'" alt="정물" /></div>'; }).join("") + '</div>';
    } else if (s.layout === "2열 비교") {
      var cmp = cards.length >= 2 ? cards.slice(0, 2) : [{ t: "❌ 일반 매장 풀세트", d: "협찬·광고 혼재 · 평균 138,400원 지출" }, { t: "✓ 고수템 5인 교차 조합", d: "사지 마 3종 제외 & 중고·0원 대안 69,000원" }];
      cardsHtml = '<div class="hf-shape-cards" style="grid-template-columns:repeat(2,1fr)">' + cmp.map(function (c, ci) { return '<div class="hf-card-box" style="background:' + (ci === 0 ? "#FFF1F2" : "#EFF6FF") + '">' + cTxt(s, c, ci) + '</div>'; }).join("") + '</div>';
    } else if (s.layout === "요금제 카드") {
      cardsHtml = '<div class="hf-shape-cards" style="grid-template-columns:repeat(2,1fr)"><div class="hf-card-box" style="border:2px solid #0284C7"><strong>입문자 무료 플랜</strong><div style="font-size:17px;font-weight:900;color:#0284C7">0원 / 평생</div><p>무가입 1탭 고수 5명 교차 판정</p></div><div class="hf-card-box" style="border:2px solid #0284C7"><strong>창립 고수 멤버십</strong><div style="font-size:17px;font-weight:900;color:#0284C7">무료 (#001~#100)</div><p>가방 사진 1장+음성 3문장 10분 제작</p></div></div>';
    } else if (s.layout === "후기 카드") {
      var rev = cards.length ? cards : [{ t: "수영 입문 1개월 차 직장인", d: "클리어 도수로 바꿔서 2.5만 원 아꼈어요!" }, { t: "새벽반 2년 차 동호회장", d: "신입 회원에게 링크 하나로 끝냈습니다." }];
      cardsHtml = '<div class="hf-shape-cards" style="grid-template-columns:repeat(2,1fr)">' + rev.map(function (c, ci) { return '<div class="hf-card-box"><div style="color:#F59E0B;font-size:12px">★★★★★ 검증 후기</div>' + cTxt(s, c, ci) + '</div>'; }).join("") + '</div>';
    } else if (s.layout === "영상") {
      var isSh = (s.videoRatio || "").indexOf("9:16") !== -1;
      cardsHtml = '<div style="margin-top:12px;display:flex;justify-content:center"><div style="width:' + (isSh ? "220px" : "100%") + ';aspect-ratio:' + (isSh ? "9/16" : "16/9") + ';background:#0F172A;color:#FFF;border-radius:12px;display:grid;place-items:center;padding:14px;text-align:center"><div>▶️ <strong>' + (isSh ? "9:16 쇼츠 영상" : "16:9 와이드 영상") + '</strong><p style="font-size:11px;color:#94A3B8">' + (s.videoUrl || "https://youtu.be/gosutem-swim-demo") + '</p></div></div></div>';
    } else if (cards.length && /카드|체크|말풍선|2열|스택|배지|목록/.test(s.layout)) {
      var cCols = (s.layout === "카드 3열" || s.layout === "카드") ? "repeat(" + (s.cardCols || 3) + ",1fr)" : /체크|스택|목록/.test(s.layout) ? "1fr" : "repeat(2,1fr)";
      cardsHtml = '<div class="hf-shape-cards" style="grid-template-columns:' + cCols + '">' + cards.map(function (c, ci) {
        var ic = c.ic || (s.layout === "말풍선" ? "💬" : "✓");
        return '<div class="hf-card-box">' +
          (s.showCardIcon !== false && ic !== "없음" ? ab("open-icon-modal", ic, ' class="hf-card-ic" style="border:0;cursor:pointer" data-card-idx="' + ci + '"') : '') +
          (s.showCardImg ? '<div class="hf-sec-img-wrap" style="aspect-ratio:16/9;margin:4px 0 8px" data-hf-act="open-img-modal"><img src="' + INSP.buildCatalogSvg("main") + '" alt="카드" /></div>' : '') + cTxt(s, c, ci) + '</div>';
      }).join("") + '</div>';
    }

    var imgBlock = (hasImg && s.layout !== "사진 슬라이드" && s.layout !== "영상") ? ('<div class="hf-sec-img-wrap" style="aspect-ratio:' + rCss + '" data-hf-act="open-img-modal"><img src="' + INSP.buildCatalogSvg(s.imgType) + '" onerror="this.onerror=null;this.src=\'thumbs/handyfit/hf-hero-skip3.png\'" alt="' + s.name + '" /></div>') : "";
    var isSplit = (hasImg && /비주얼|사진 \+ 글|지그재그/.test(s.layout)) && ed.viewport === "desktop";
    var splitCols = s.imgSize === "크게" ? (s.imgPos === "left" ? "1.35fr 0.85fr" : "0.85fr 1.35fr") : "1.05fr 0.95fr";
    return topBar + (isSplit ? ('<div class="hf-sec-split" style="grid-template-columns:' + splitCols + '">' + (s.imgPos === "left" ? imgBlock + headBlock : headBlock + imgBlock) + '</div>' + cardsHtml)
      : s.titlePos === "옆" ? ('<div class="hf-sec-split">' + headBlock + '<div>' + cardsHtml + imgBlock + '</div></div>')
      : (headBlock + cardsHtml + imgBlock));
  }

  return { renderSectionShapeBody: renderSectionShapeBody };
})();
