/* 고수템 미니 웹앱 메인 컨트롤러 (4개 가방 + 전체 타일 보기 · DEC-65 2단 분리 고지 적용) */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var qa = function (s) { return document.querySelectorAll(s); };
  var won = window.CURATOR_HELPERS.won;
  var DECKS = window.CURATOR_DECKS;

  var FTC_NOTICE = '<div class="ob-ftc"><b>[쿠팡 파트너스 안내]</b> 이 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다. (추천·가격 비교는 수수료·광고비와 무관하게 배송비 포함 신품·중고·0원 대안을 함께 비교합니다)</div>';

  var BAG_META = {
    skin: { short: "아현동 피부짱 5종", order: 1 },
    pet: { short: "16살 노령견 사료", order: 2 },
    rtx: { short: "선물용 RTX 5000", order: 3 },
    daily: { short: "일상생활", order: 4 }
  };

  var h = location.hash.slice(1);
  var mode = DECKS[h] ? "bag" : h === "all" ? "all" : "bag";
  var cur = DECKS[h] ? h : "skin";
  var q = "";
  var dailyCat = "all";
  var src = function (u) { return u.indexOf("http") === 0 ? u : "img/" + u; };

  var picks = {
    rtx: { item: "r3", opt: 0 },
    skin: { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 },
    pet: { p1: 0, p2: 0, p3: 0 },
    daily: { d1: 0, d4: 0, d5: 0, d6: 3, d3: 2, d2: 2 }
  };

  /* 상단 최상단 대가성 배너 상시 노출 + 카드별 가격비교 시트는 클릭 시 열림 */
  var openMap = {};

  function calcBar(d) {
    if (d.singlePick) {
      var st = picks[cur], it = d.items.find(function (x) { return x.id === st.item; }) || d.items[0], o = it.offers[st.opt] || it.offers[0];
      var diff = Math.max(0, (it.refPrice || o.p) - o.p);
      return {
        firstId: it.id,
        tot: o.p,
        save: (it.shortName || it.name) + " · " + o.k + (diff > 0 ? " (기준가 대비 -" + won(diff) + ")" : ""),
        url: o.u || it.offers[0].u,
        cta: o.u ? o.cta + " 열기 ↗" : "다나와 시세 열기 ↗"
      };
    }
    var tot = 0, firstUrl = "", firstId = d.items[0].id;
    d.items.forEach(function (it) {
      var idx = picks[cur][it.id] !== undefined ? picks[cur][it.id] : it.defOpt;
      var o = it.offers[idx] || it.offers[0];
      tot += o.p || 0;
      if (!firstUrl && o.u && o.p > 0) { firstUrl = o.u; firstId = it.id; }
    });
    var sv = Math.max(0, (d.baseTotal || tot) - tot);
    return {
      firstId: firstId,
      tot: tot,
      save: d.baseLabel + " 대비 " + (sv > 0 ? won(sv) + " 절약" : "최저가 경로 선택 중"),
      url: firstUrl || d.items[0].offers[0].u,
      cta: "선택 판매처 열기 ↗"
    };
  }

  function renderAll() {
    document.title = "[쿠팡 파트너스] 고수템 전체 큐레이션 (18종) · 가격비교";
    $("p-title").textContent = "고수템 전체 큐레이션 · 2열 실물 사진 타일 (18종)";
    $("p-sub").textContent = "피부짱 5종 · 16살 노령견 3종 · 선물용 RTX 5000 4종 · 일상생활(휴지·누룽지·식단) 6종까지, 타일을 누르면 다채널 최저가·중고 가격비교 시트가 열립니다.";
    $("p-pills").innerHTML = '<span class="mpill hi">첫 화면 제휴 링크 0개</span><span class="mpill">전체 4개 가방 · 18종 실물</span><span class="mpill">0원 대안·중고 시세 포함</span>';
    $("anchor-box").innerHTML = "";
    $("nobuy-box").innerHTML = "";
    $("cat-box").innerHTML = "";
    $("notes-box").innerHTML = "";
    var orderKeys = ["daily", "skin", "pet", "rtx"], tiles = [];
    orderKeys.forEach(function (k) {
      var d = DECKS[k];
      d.items.forEach(function (it) {
        var hay = (it.name + it.spec + it.tip + BAG_META[k].short + it.offers.map(function (o) { return o.k + o.sub; }).join("")).toLowerCase();
        if (q && hay.indexOf(q.toLowerCase()) === -1) return;
        var primary = it.offers.find(function (o) { return o.u; }) || it.offers[0];
        tiles.push(
          '<article class="atile"><div class="at-img" data-goto="' + k + ":" + it.id + '"><span class="at-bag">' + BAG_META[k].short + '</span><img src="' + src(it.img) + '" alt="' + it.name + '" width="200" height="200"><span class="at-lbl' + (it.lblCls ? " " + it.lblCls : "") + '">' + it.lbl.split("·")[0].trim() + '</span></div>' +
          '<div class="at-body"><h3 class="at-title" data-goto="' + k + ":" + it.id + '">' + it.name + '</h3>' +
          '<div class="at-price"><span class="num">' + primary.pTxt + '</span><span class="obadge">' + (primary.p === 0 ? "0원 대안" : it.offers.length + "곳 비교") + "</span></div>" +
          '<div class="at-actions" style="grid-template-columns:1fr"><button type="button" class="at-btn pri" data-goto="' + k + ":" + it.id + '">최저가·중고 비교 열기 (' + it.offers.length + "곳) ▾</button></div></div></article>"
        );
      });
    });
    $("secs-box").className = "all-grid";
    $("secs-box").innerHTML = tiles.join("");
    $("cb-tot").textContent = "전체 4개 가방 · 18개 검증 품목";
    $("cb-save").textContent = "타일의 [최저가·중고 비교 열기]를 눌러 판매처를 확인하세요";
    $("cb-go").href = "#bag";
    $("cb-go").removeAttribute("target");
    $("cb-go").textContent = "가방별 보기 →";
    $("cb-go").onclick = function (e) { e.preventDefault(); mode = "bag"; render(); };
    qa("[data-goto]").forEach(function (el) {
      el.onclick = function () {
        var pts = el.getAttribute("data-goto").split(":"), k = pts[0], id = pts[1];
        mode = "bag"; cur = k; dailyCat = "all"; openMap[id] = true;
        if (history.replaceState) history.replaceState(null, "", "#" + cur);
        render();
        setTimeout(function () {
          var card = document.querySelector('[data-tog="' + id + '"]');
          if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      };
    });
  }

  function render() {
    qa("[data-mode]").forEach(function (x) { x.setAttribute("aria-selected", String(x.dataset.mode === mode)); });
    qa("[data-d]").forEach(function (x) { x.setAttribute("aria-selected", String(mode === "bag" && x.dataset.d === cur)); });
    if (mode === "all") { renderAll(); return; }
    $("secs-box").className = "plist";
    var d = DECKS[cur] || DECKS.skin;
    document.title = "[쿠팡 파트너스] " + d.title + " · 고수템";
    $("p-title").textContent = d.title;
    $("p-sub").textContent = d.sub;
    $("p-pills").innerHTML = d.pills.map(function (p, i) { return '<span class="mpill' + (i === 0 ? " hi" : "") + '">' + p + "</span>"; }).join("");
    var cb = calcBar(d);
    if (d.singlePick) {
      var st = picks[cur], it0 = d.items.find(function (x) { return x.id === st.item; }) || d.items[0], o0 = it0.offers[st.opt] || it0.offers[0];
      $("anchor-box").innerHTML = '<div class="anchor"><div class="ac-col"><span>선택 모델 신품 기준가</span><s class="num">' + won(it0.refPrice) + "</s><small>" + (it0.shortName || it0.name) + '</small></div><div class="ac-col"><span>내가 고른 경로 기준·예상가</span><b class="num">' + o0.pTxt + "</b><small>" + o0.k + "</small></div></div>";
    } else {
      var sv = Math.max(0, (d.baseTotal || cb.tot) - cb.tot);
      $("anchor-box").innerHTML = '<div class="anchor"><div class="ac-col"><span>' + d.baseLabel + '</span><s class="num">' + won(d.baseTotal) + '</s><small>무작정 단품 풀세트 구매 시</small></div><div class="ac-col"><span>지금 내 고수 조합 총비용</span><b class="num">' + won(cb.tot) + "</b><small>" + (sv > 0 ? "불필요 지출 -" + won(sv) + " 절약" : "최저가 경로 선택 중") + "</small></div></div>";
    }
    $("nobuy-box").innerHTML = '<div class="nobuy"><div class="nb-head"><b>먼저 빼고 시작할 것 (비추천 · 0원 대안)</b><span class="nb-step">제휴 링크 0개</span></div><div class="nb-list">' + d.nobuy.map(function (n) { return '<div class="nb-item"><b>' + n[0] + "</b>" + n[1] + "<em>→ " + n[2] + "</em></div>"; }).join("") + "</div></div>";

    if (d.cats) {
      $("cat-box").innerHTML = '<div class="cat-chips" role="group" aria-label="품목 분류 필터">' + d.cats.map(function (c) {
        return '<button type="button" class="cchip" data-cat="' + c.id + '" aria-pressed="' + (dailyCat === c.id) + '">' + c.label + "</button>";
      }).join("") + "</div>";
      qa("[data-cat]").forEach(function (btn) {
        btn.onclick = function () { dailyCat = btn.getAttribute("data-cat"); render(); };
      });
    } else {
      $("cat-box").innerHTML = "";
    }

    var list = d.items.filter(function (it) {
      if (d.cats && dailyCat !== "all" && it.cat !== dailyCat) return false;
      if (!q) return true;
      return (it.name + it.spec + it.tip + it.offers.map(function (o) { return o.k + o.sub; }).join("")).toLowerCase().indexOf(q.toLowerCase()) > -1;
    });

    var anyOpen = list.some(function (it) { return !!openMap[it.id]; });

    $("secs-box").innerHTML = list.map(function (it) {
      var isItemOn = d.singlePick ? picks[cur].item === it.id : true;
      var selIdx = d.singlePick ? (isItemOn ? picks[cur].opt : -1) : (picks[cur][it.id] !== undefined ? picks[cur][it.id] : it.defOpt);
      var isOpen = !!openMap[it.id];
      var bodyHtml = "";
      if (isOpen) {
        var qbar = it.qlinks ? '<div class="qbar"><span>실시간 시세 직통:</span>' + it.qlinks.map(function (ql) { return '<a class="qlink" href="' + ql[1] + '" target="_blank" rel="noopener">' + ql[0] + " ↗</a>"; }).join("") + "</div>" : "";
        bodyHtml = '<div class="ob-body is-open">' + FTC_NOTICE + '<div class="olist">' + it.offers.map(function (o, idx) {
          var on = selIdx === idx;
          return '<div class="orow' + (on ? " on" : "") + '"><div class="or-left" data-pick="' + it.id + ":" + idx + '"><span class="or-rad"></span><div class="or-txt"><div class="or-title"><span>' + o.k + '</span><span class="obadge' + (o.bCls ? " " + o.bCls : "") + '">' + o.b + '</span></div><span class="or-sub">' + o.sub + '</span></div></div><div class="or-right"><span class="or-price num">' + o.pTxt + "</span>" + (o.u ? '<a class="or-go' + (o.bCls === "aff" ? "" : " sub") + '" href="' + o.u + '" target="_blank" rel="' + (o.bCls === "aff" || o.u.indexOf("link.coupang.com") > -1 ? "sponsored noopener" : "noopener") + '">' + o.cta + " ↗</a>" : "") + "</div></div>";
        }).join("") + "</div>" + qbar + "</div>";
      }
      return '<article class="pcard' + (isItemOn ? " is-picked" : "") + '"><div class="ptop"><div class="pi"><img src="' + src(it.img) + '" alt="' + it.name + '" width="96" height="96"></div><div class="pinfo"><div class="badges"><span class="lbl' + (it.lblCls ? " " + it.lblCls : "") + '">' + it.lbl + '</span><span class="src-b">' + it.src + "</span></div><h3>" + it.name + '</h3><p class="pspec">' + it.spec + '</p></div></div><div class="ptip"><span class="ptip-who">' + (it.who || "고수 검증 의견") + '</span><p class="ptip-ctx">' + it.tip + '</p><em class="ptip-warn">' + it.warn + '</em></div><button type="button" class="ob-toggle' + (isOpen ? " is-open" : "") + '" data-tog="' + it.id + '" aria-expanded="' + isOpen + '"><div class="ob-tl"><b>어디서 살까요? · 최저가 구매처 비교 (' + it.offers.length + "곳)</b><span>" + (it.sum || "") + '</span></div><span class="ob-tr">' + (isOpen ? "가격비교 접기 ▴" : "가격비교 열기 ▾") + "</span></button>" + bodyHtml + "</article>";
    }).join("");

    $("notes-box").innerHTML = '<div class="notes">' + d.notes.map(function (n) { return '<div class="note"><b>' + n[0] + "</b>" + n[1] + "</div>"; }).join("") + "</div>";
    $("cb-tot").textContent = "내 선택 총비용 " + won(cb.tot);
    $("cb-save").textContent = cb.save;

    if (anyOpen) {
      $("cb-go").href = cb.url;
      $("cb-go").setAttribute("target", "_blank");
      $("cb-go").textContent = cb.cta;
      $("cb-go").onclick = null;
    } else {
      $("cb-go").href = "#secs-box";
      $("cb-go").removeAttribute("target");
      $("cb-go").textContent = "최저가 구매처 비교 열기 ▾";
      $("cb-go").onclick = function (e) {
        e.preventDefault();
        openMap[cb.firstId] = true;
        render();
        setTimeout(function () {
          var card = document.querySelector('[data-tog="' + cb.firstId + '"]');
          if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 50);
      };
    }

    qa("[data-tog]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-tog");
        openMap[id] = !openMap[id];
        render();
      };
    });
    qa("[data-pick]").forEach(function (el) {
      el.onclick = function () {
        var pts = el.getAttribute("data-pick").split(":"), id = pts[0], idx = +pts[1];
        if (d.singlePick) { picks[cur] = { item: id, opt: idx }; } else { picks[cur][id] = idx; }
        openMap[id] = true;
        render();
      };
    });
  }

  fetch("prices.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (p) {
    if (p && p.updatedAt) $("sync-stamp").textContent = p.updatedAt;
  }).catch(function () {});

  qa("[data-mode]").forEach(function (b) {
    b.onclick = function () {
      mode = b.dataset.mode;
      if (history.replaceState) history.replaceState(null, "", mode === "all" ? "#all" : "#" + cur);
      render();
    };
  });
  qa("[data-d]").forEach(function (b) {
    b.onclick = function () {
      mode = "bag"; cur = b.dataset.d; dailyCat = "all";
      if (history.replaceState) history.replaceState(null, "", "#" + cur);
      render();
    };
  });
  window.addEventListener("hashchange", function () {
    var nh = location.hash.slice(1);
    if (nh === "all") { mode = "all"; render(); }
    else if (DECKS[nh]) { mode = "bag"; cur = nh; dailyCat = "all"; render(); }
  });
  $("qi").oninput = function (e) { q = e.target.value.trim(); render(); };
  $("sh").onclick = function (e) {
    var b = e.currentTarget;
    if (navigator.clipboard) navigator.clipboard.writeText(location.origin + location.pathname + "#" + (mode === "all" ? "all" : cur));
    b.textContent = "복사 완료";
    setTimeout(function () { b.textContent = "가방 링크 복사"; }, 1400);
  };
  render();
})();
