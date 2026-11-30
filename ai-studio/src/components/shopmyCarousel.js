/* 인스타그램 ShopMy 5장 카드뉴스(4:5 1080×1350) & 제품직결 인터랙티브 빌더 (src/components/shopmyCarousel.js · 15KB 이하) */
window.GOSU_SHOPMY_CAROUSEL = (function () {
  var SF = 'Georgia, "Noto Serif KR", serif';
  var SN = '"Pretendard Variable", Pretendard, "Noto Sans KR", sans-serif';
  var cache = {}, bound = false, ctxState = null, ctxCopy = null, ctxToast = null;

  function loadImg(src, cb) {
    if (!src) return cb(null);
    if (cache[src]) return cb(cache[src]);
    var im = new Image();
    im.onload = function () { cache[src] = im; cb(im); };
    im.onerror = function () { cb(null); };
    im.src = src;
  }
  function preloadAll(deck, cb) {
    var srcs = [deck.coverImg].concat((deck.items || []).map(function (i) { return i.img; })).filter(Boolean);
    var left = srcs.length;
    if (!left) return cb();
    srcs.forEach(function (s) { loadImg(s, function () { if (--left <= 0) cb(); }); });
  }
  function fitDraw(ctx, im, cx, cy, mw, mh, alpha) {
    if (!im || !im.width) return;
    var s = Math.min(mw / im.width, mh / im.height), w = im.width * s, h = im.height * s;
    ctx.save();
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
  }
  function wrap(ctx, txt, x, y, maxW, lh, maxL) {
    var str = String(txt || ""), line = "", cy = y, cnt = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (ctx.measureText(line + ch).width > maxW && line) {
        ctx.fillText(line, x, cy); cy += lh; cnt++; line = ch.trimStart();
        if (maxL && cnt >= maxL) return;
      } else line += ch;
    }
    if (line && (!maxL || cnt < maxL)) ctx.fillText(line, x, cy);
  }

  function renderSlideToCanvas(cv, deck, slideIdx) {
    if (!cv || !deck) return;
    var W = 1080, H = 1350, ctx = cv.getContext("2d"), items = deck.items || [];
    cv.width = W; cv.height = H;
    ctx.fillStyle = "#F8F8F6";
    ctx.fillRect(0, 0, W, H);

    if (slideIdx === 0) {
      var cov = cache[deck.coverImg];
      if (cov && cov.width) {
        var sc = Math.max(W / cov.width, H / cov.height), dw = cov.width * sc, dh = cov.height * sc;
        ctx.drawImage(cov, (W - dw) / 2, (H - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
      }
      var grd = ctx.createLinearGradient(0, 0, 0, H);
      grd.addColorStop(0, "rgba(15,23,42,0.36)");
      grd.addColorStop(0.35, "rgba(15,23,42,0.08)");
      grd.addColorStop(1, "rgba(15,23,42,0.48)");
      ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);

      var yBox = 185;
      ctx.fillStyle = "#FFFFFF"; ctx.font = "400 72px " + SF; ctx.textAlign = "right";
      ctx.fillText("gosutem", 460, yBox + 58);
      ctx.textAlign = "left";
      ctx.font = "500 26px " + SN;
      var lbl = (deck.coverLabel || "SWIM CLASSICS").toUpperCase();
      var bw = Math.max(300, ctx.measureText(lbl).width + 64);
      ctx.strokeStyle = "rgba(255,255,255,0.88)"; ctx.lineWidth = 2;
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      ctx.fillRect(486, yBox, bw, 76); ctx.strokeRect(486, yBox, bw, 76);
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center";
      ctx.fillText(lbl, 486 + bw / 2, yBox + 47);

      ctx.font = "600 26px " + SN; ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.fillText(deck.coverSub || "", W / 2, H - 108);
      ctx.font = "400 18px " + SN; ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.textAlign = "left";
      ctx.fillText("Product-Direct Curation · @gosutem", 44, H - 46);
    } else if (slideIdx === 1) {
      var slots = [
        [240, 260, 260, 290, 115, 155],
        [555, 465, 330, 270, 385, 355],
        [845, 255, 270, 270, 955, 410],
        [250, 825, 295, 310, 415, 965],
        [805, 795, 305, 300, 610, 770]
      ];
      items.slice(0, 5).forEach(function (it, i) {
        var s = slots[i];
        fitDraw(ctx, cache[it.img], s[0], s[1], s[2], s[3]);
        ctx.fillStyle = "#141413"; ctx.font = "400 32px " + SF; ctx.textAlign = "left";
        ctx.fillText(it.no, s[4], s[5]);
      });
      ctx.strokeStyle = "#D8D6D0"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(64, 1110); ctx.lineTo(W - 64, 1110); ctx.stroke();
      items.slice(0, 5).forEach(function (it, i) {
        var col = i < 3 ? 64 : 550, row = i < 3 ? i : (i - 3), ry = 1158 + row * 46;
        ctx.fillStyle = "#141413"; ctx.font = "700 20px " + SN; ctx.textAlign = "left";
        ctx.fillText(it.no + "  " + it.brand, col, ry);
        var bw = ctx.measureText(it.no + "  " + it.brand + " ").width;
        ctx.font = "400 20px " + SN; ctx.fillStyle = "#2A2A27";
        ctx.fillText(it.name, col + bw + 6, ry);
      });
    } else if (slideIdx === 2 || slideIdx === 3) {
      var a = slideIdx === 2 ? items[0] : items[3];
      var b = slideIdx === 2 ? items[1] : items[4];
      var c = slideIdx === 2 ? items[2] : items[0];
      var echoL = slideIdx === 2 ? items[4] : items[1];
      var echoR = slideIdx === 2 ? items[3] : items[2];
      if (echoL) fitDraw(ctx, cache[echoL.img], -20, 920, 220, 220, 0.13);
      if (echoR) fitDraw(ctx, cache[echoR.img], W + 20, 620, 220, 220, 0.13);

      var rows = [
        { it: a, imgX: 730, imgY: 225, tx: 100, ty: 175, align: "left" },
        { it: b, imgX: 300, imgY: 660, tx: 600, ty: 610, align: "left" },
        { it: c, imgX: 730, imgY: 1085, tx: 100, ty: 1040, align: "left" }
      ];
      rows.forEach(function (r) {
        if (!r.it) return;
        fitDraw(ctx, cache[r.it.img], r.imgX, r.imgY, 390, 320);
        ctx.textAlign = r.align;
        ctx.fillStyle = "#141413"; ctx.font = "800 22px " + SN;
        ctx.fillText(r.it.no + "  " + r.it.brand, r.tx, r.ty);
        ctx.font = "500 24px " + SN;
        wrap(ctx, r.it.name + " · " + r.it.price, r.tx, r.ty + 36, 410, 32, 2);
        ctx.fillStyle = "#6B6B68"; ctx.font = "italic 20px " + SN;
        wrap(ctx, r.it.proof, r.tx, r.ty + 104, 350, 28, 2);
      });
    } else {
      if (items[0]) fitDraw(ctx, cache[items[0].img], 540, 285, 580, 360);
      if (items[1]) fitDraw(ctx, cache[items[1].img], 540, 1020, 620, 360);
      if (items[2]) fitDraw(ctx, cache[items[2].img], -15, 675, 220, 220, 0.12);
      if (items[3]) fitDraw(ctx, cache[items[3].img], W + 15, 675, 220, 220, 0.12);

      ctx.fillStyle = "#141413"; ctx.textAlign = "right"; ctx.font = "500 32px " + SN;
      ctx.fillText("DISCOVER MORE ON", 615, 682);
      ctx.textAlign = "left"; ctx.font = "700 44px " + SF;
      ctx.fillText("gosutem", 635, 684);
      ctx.textAlign = "center"; ctx.fillStyle = "#52524E"; ctx.font = "500 22px " + SN;
      ctx.fillText(deck.endingNote || "댓글에 '수영가방' 남기면 제품별 최저가 직결 링크 발송", W / 2, 742);
    }
    ctx.textAlign = "center";
    for (var d = 0; d < 5; d++) {
      ctx.beginPath();
      ctx.arc(W / 2 - 44 + d * 22, H - 36, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = d === slideIdx ? "#141413" : "#D4D4CE";
      ctx.fill();
    }
  }

  function exportAllSlides(deck, toast) {
    preloadAll(deck, function () {
      var tmp = document.createElement("canvas");
      for (var i = 0; i < 5; i++) {
        renderSlideToCanvas(tmp, deck, i);
        var a = document.createElement("a");
        a.href = tmp.toDataURL("image/png");
        a.download = "gosutem_shopmy_" + deck.id.toLowerCase() + "_0" + (i + 1) + ".png";
        a.click();
      }
      if (toast) toast("ShopMy 5장 카드뉴스 PNG 전체 저장 완료");
    });
  }

  function exportProductDirectHtml(deck, toast) {
    var cards = (deck.items || []).map(function (it) {
      return '<a href="' + it.url + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#FFF;border:1px solid #E2E8F0;border-radius:10px;text-decoration:none;color:#141413;margin-bottom:8px"><div><b>' + it.no + '. ' + it.brand + ' ' + it.name + '</b><div style="font-size:12px;color:#64748B">' + it.proof + ' · ' + it.price + '</div></div><span style="background:#0F4C81;color:#FFF;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700">바로가기↗</span></a>';
    }).join("");
    var doc = "<!doctype html><html lang='ko'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>" + deck.title + "</title></head><body style='margin:0;background:#F8F8F6;font-family:sans-serif;padding:24px'><div style='max-width:520px;margin:0 auto'><h1 style='font-size:20px'>" + deck.title + "</h1><p style='color:#475569;font-size:13px'>제품 최저가 직결 보드</p>" + cards + "</div></body></html>";
    if (typeof Blob !== "undefined" && URL.createObjectURL) {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([doc], { type: "text/html;charset=utf-8" }));
      a.download = "gosutem-shopmy-" + deck.id.toLowerCase() + ".html"; a.click();
    }
    if (toast) toast("제품직결 HTML 저장 완료");
  }

  function getDeck(state) {
    var list = window.GOSU_SHOPMY_DECKS || [];
    return list.find(function (d) { return d.id === state.shopmyDeckId; }) || list[0];
  }

  function render(state, copyText, toast) {
    ctxState = state; ctxCopy = copyText; ctxToast = toast;
    var mount = document.getElementById("shopmy-carousel-mount"), decks = window.GOSU_SHOPMY_DECKS || [], deck = getDeck(state);
    if (!mount || !deck) return;
    state.shopmyDeckId = deck.id;
    if (typeof state.shopmySlideIdx !== "number") state.shopmySlideIdx = 0;

    var slideNames = ["1·AI 다인종 표지", "2·01~05 플랫레이", "3·근거 스캐터 A", "4·근거 스캐터 B", "5·제품직결 엔딩"];
    var pinHtml = (state.shopmySlideIdx >= 1 && state.shopmySlideIdx <= 3) ? (
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><span style="font-size:11.5px;color:#64748B;font-weight:700">제품 직결:</span>' +
      deck.items.map(function (it) {
        return '<button type="button" class="btn-sm" data-sm-copy-url="' + it.no + '" title="' + it.url + '">🔗 ' + it.no + ' ' + it.brand + '</button>';
      }).join("") + '</div>'
    ) : "";

    mount.innerHTML =
      '<div class="studio-workspace"><div><div class="panel-card"><div class="panel-head"><h2>ShopMy 5장 카드뉴스</h2><span class="badge-accent">내장 엔진 · 제품직결</span></div>' +
      '<div class="chip-row" style="margin-bottom:8px">' + decks.map(function (d) {
        return '<button type="button" class="chip-btn ' + (d.id === deck.id ? "active" : "") + '" data-sm-deck="' + d.id + '">' + d.id + ' · ' + d.coverLabel + '</button>';
      }).join("") + '</div><div class="cs-seg" style="margin-bottom:10px">' + slideNames.map(function (nm, idx) {
        return '<button type="button" class="' + (state.shopmySlideIdx === idx ? "active" : "") + '" data-sm-slide="' + idx + '">' + nm + '</button>';
      }).join("") + '</div><label class="field-label">표지 영문 배지<input type="text" id="sm-cover-label" value="' + deck.coverLabel + '" /></label>' +
      '<label class="field-label">표지 부제<input type="text" id="sm-cover-sub" value="' + deck.coverSub + '" /></label>' +
      '<label class="field-label">인스타 제품직결 캡션<textarea id="sm-caption-in" rows="4">' + deck.caption + '</textarea></label><div class="btn-row">' +
      '<button type="button" class="btn-pri" data-sm-act="dl-one">📥 현재 장 PNG</button>' +
      '<button type="button" class="btn-sec cs-btn-green" data-sm-act="dl-all">📦 5장 전체 PNG</button>' +
      '<button type="button" class="btn-sec" data-sm-act="copy-cap">📋 캡션 복사</button>' +
      '<button type="button" class="btn-sec" data-sm-act="dl-html">🔗 직결 HTML</button></div>' + pinHtml + '</div>' +
      '<div class="panel-card"><div class="panel-head"><h3>01~05 제품 직결 링크</h3></div><div class="table-wrap"><table><thead><tr><th>#</th><th>브랜드·품목</th><th>고수 근거</th><th>가격</th><th>링크</th></tr></thead><tbody>' +
      deck.items.map(function (it) {
        return '<tr><td><b>' + it.no + '</b></td><td><b>' + it.brand + '</b> ' + it.name + '</td><td><i>' + it.proof + '</i></td><td>' + it.price + '</td><td><a href="' + it.url + '" target="_blank" rel="noopener">열기↗</a></td></tr>';
      }).join("") + '</tbody></table></div></div></div>' +
      '<div class="panel-card"><div class="panel-head"><h2>미리보기 (1080×1350)</h2><span class="badge-sub">' + slideNames[state.shopmySlideIdx] + '</span></div>' +
      '<div class="canvas-box"><canvas id="cv-shopmy-studio" class="preview-cv" width="1080" height="1350"></canvas></div></div></div>';

    preloadAll(deck, function () {
      renderSlideToCanvas(document.getElementById("cv-shopmy-studio"), deck, state.shopmySlideIdx);
    });

    if (!bound && typeof document !== "undefined") {
      bound = true;
      document.addEventListener("click", function (e) {
        if (!ctxState) return;
        var dk = e.target.closest("[data-sm-deck]");
        if (dk) { ctxState.shopmyDeckId = dk.getAttribute("data-sm-deck"); render(ctxState, ctxCopy, ctxToast); return; }
        var sl = e.target.closest("[data-sm-slide]");
        if (sl) { ctxState.shopmySlideIdx = Number(sl.getAttribute("data-sm-slide")); render(ctxState, ctxCopy, ctxToast); return; }
        var cp = e.target.closest("[data-sm-copy-url]");
        if (cp) {
          var no = cp.getAttribute("data-sm-copy-url"), d = getDeck(ctxState);
          var it = (d.items || []).find(function (x) { return x.no === no; });
          if (it && ctxCopy) ctxCopy(it.url, it.no + " " + it.name + " 제품 링크");
          return;
        }
        var actEl = e.target.closest("[data-sm-act]");
        if (actEl) {
          var act = actEl.getAttribute("data-sm-act"), cur = getDeck(ctxState);
          if (act === "dl-one") {
            var cv = document.getElementById("cv-shopmy-studio");
            if (cv) { var a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = "gosutem_shopmy_" + cur.id.toLowerCase() + "_0" + (ctxState.shopmySlideIdx + 1) + ".png"; a.click(); }
            if (ctxToast) ctxToast("슬라이드 #" + (ctxState.shopmySlideIdx + 1) + " PNG 저장");
          } else if (act === "dl-all") exportAllSlides(cur, ctxToast);
          else if (act === "copy-cap" && ctxCopy) ctxCopy(cur.caption, "인스타 캡션");
          else if (act === "dl-html") exportProductDirectHtml(cur, ctxToast);
        }
      });
      document.addEventListener("input", function (e) {
        if (!ctxState) return;
        var cur = getDeck(ctxState); if (!cur) return;
        if (e.target.id === "sm-cover-label") { cur.coverLabel = e.target.value; renderSlideToCanvas(document.getElementById("cv-shopmy-studio"), cur, ctxState.shopmySlideIdx); }
        else if (e.target.id === "sm-cover-sub") { cur.coverSub = e.target.value; renderSlideToCanvas(document.getElementById("cv-shopmy-studio"), cur, ctxState.shopmySlideIdx); }
        else if (e.target.id === "sm-caption-in") { cur.caption = e.target.value; }
      });
    }
  }

  return { render: render, renderSlideToCanvas: renderSlideToCanvas, exportAllSlides: exportAllSlides };
})();
