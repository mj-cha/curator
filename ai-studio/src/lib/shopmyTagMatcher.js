/* ShopMy 카드뉴스 해시태그 AI 사진 매칭 · 고수템(gosutem-pages) 제품 직결 유틸 (src/lib/shopmyTagMatcher.js · 15KB 이하) */
window.GOSU_SHOPMY_MATCHER = (function () {
  var BASE = "https://mj-cha.github.io/gosutem-pages/";
  var TAGS = [
    { id: "#수영입문", kw: ["수영", "swim", "입문", "토트", "수경", "수모", "skip3", "ohye", "bag"] },
    { id: "#새벽반", kw: ["새벽", "dawn", "출근", "나헤", "코브라", "타올", "메쉬"] },
    { id: "#샤워루틴", kw: ["샤워", "락스", "염소", "chlorine", "skin", "샴푸", "파우치", "vanity"] },
    { id: "#대표모델표지", kw: ["mj_", "표지", "cover", "모델", "에디토리얼"] },
    { id: "#고수실물컷", kw: ["bag-", "ohye", "ifrang", "opong", "water", "실사", "누끼"] },
    { id: "#컨설짠트CEA", kw: ["cea", "consulzzant", "강사", "프로필", "esg"] }
  ];

  var EXTRA_COVERS = [
    { src: "thumbs/shopmy/mj_gosutem_swim_cover.png", title: "대표님 모델 · 수영장 데크 표지", keys: "mj_ 수영 입문 swim cover 대표모델표지 고수템" },
    { src: "thumbs/shopmy/shopmy_cover_swim_diverse.png", title: "다인종 에디토리얼 · 수영장 표지", keys: "수영 swim cover 입문 고수템" },
    { src: "thumbs/shopmy/shopmy_cover_dawn_diverse.png", title: "새벽반 50분 컷 · 데크 표지", keys: "새벽 dawn 출근 cover 고수템" },
    { src: "thumbs/shopmy/shopmy_cover_vanity_diverse.png", title: "락스 케어 · 샤워 파우치 표지", keys: "샤워 락스 염소 vanity skin cover" },
    { src: "thumbs/shopmy/mj_consulzzant_cea_editorial.png", title: "컨설짠트/CEA · 강사 에디토리얼", keys: "mj_ cea consulzzant 강사 프로필 대표모델표지" },
    { src: "thumbs/shopmy/mj_consulzzant_profile_square.png", title: "컨설짠트/CEA · 1:1 프로필", keys: "mj_ cea consulzzant 프로필 대표모델표지" }
  ];

  function buildGosutemLink(deckId, itemNo, roleHash) {
    var hash = String(roleHash || "start/swim").replace(/^#/, "");
    return BASE + "?utm_source=instagram&utm_medium=shopmy&utm_campaign=" +
      encodeURIComponent(deckId || "SWIM-01") + "&item=" + encodeURIComponent(itemNo || "01") + "#" + hash;
  }

  function matchByTag(tagId) {
    var tag = TAGS.find(function (t) { return t.id === tagId; }) || TAGS[0];
    var dbItems = (window.GOSU_IMAGE_DB && window.GOSU_IMAGE_DB.all ? window.GOSU_IMAGE_DB.all() : []).map(function (x) {
      return { src: x.src, title: x.title || x.file, keys: [x.src, x.cat, x.biz, x.title, x.desc, x.slug].join(" ") };
    });
    var pool = EXTRA_COVERS.concat(dbItems);
    var scored = pool.map(function (p) {
      var hay = String(p.keys || "").toLowerCase(), sc = 0;
      for (var i = 0; i < tag.kw.length; i++) {
        if (hay.indexOf(tag.kw[i].toLowerCase()) !== -1) sc += (i === 0 ? 3 : 1);
      }
      if (p.src.indexOf("mj_") !== -1 && tag.id === "#대표모델표지") sc += 5;
      return { src: p.src, title: p.title, score: sc };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var top = scored.filter(function (x) { return x.score > 0; });
    return (top.length >= 3 ? top : scored).slice(0, 6);
  }

  function applyPickedImage(deck, slot, src) {
    if (!deck || !src) return false;
    if (!slot || slot === "cover") { deck.coverImg = src; return true; }
    var idx = Number(slot);
    if (!isNaN(idx) && deck.items && deck.items[idx]) { deck.items[idx].img = src; return true; }
    return false;
  }

  function renderTagPickerHtml(deck, activeTag, activeSlot) {
    var curTag = activeTag || (deck && deck.hashtags && deck.hashtags[0]) || "#수영입문";
    var curSlot = activeSlot || "cover";
    var recs = matchByTag(curTag);
    var slots = [{ id: "cover", nm: "표지" }].concat((deck.items || []).map(function (it, i) { return { id: String(i), nm: it.no }; }));
    return '<div style="margin-top:10px;padding:10px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
      '<strong style="font-size:12px;color:#0F172A">🏷️ 해시태그 AI 사진 매칭 → 고수템 직결</strong>' +
      '<span style="font-size:11px;color:#0F4C81">대상: ' + slots.map(function (s) {
        return '<button type="button" class="chip-btn ' + (curSlot === s.id ? "active" : "") + '" style="padding:2px 7px;font-size:11px" data-sm-slot="' + s.id + '">' + s.nm + '</button>';
      }).join(" ") + '</span></div>' +
      '<div class="chip-row" style="margin-bottom:8px">' + TAGS.map(function (t) {
        return '<button type="button" class="chip-btn ' + (curTag === t.id ? "active" : "") + '" data-sm-tag="' + t.id + '">' + t.id + '</button>';
      }).join("") + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">' + recs.map(function (r) {
        return '<button type="button" class="btn-sm" data-sm-apply="' + r.src + '" style="display:flex;align-items:center;gap:6px;padding:4px 6px;text-align:left;overflow:hidden">' +
          '<img src="' + r.src + '" alt="" style="width:32px;height:32px;object-fit:cover;border-radius:4px;flex-shrink:0" />' +
          '<span style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + r.title + '</span></button>';
      }).join("") + '</div></div>';
  }

  function exportProductDirectHtml(deck, toast) {
    var cards = (deck.items || []).map(function (it) {
      return '<a href="' + it.url + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#FFF;border:1px solid #E2E8F0;border-radius:10px;text-decoration:none;color:#141413;margin-bottom:8px"><div><b>' + it.no + '. ' + it.brand + ' ' + it.name + '</b><div style="font-size:12px;color:#64748B">' + it.proof + ' · ' + it.price + '</div></div><span style="background:#0F4C81;color:#FFF;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700">고수템 보기↗</span></a>';
    }).join("");
    var doc = "<!doctype html><html lang='ko'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>" + deck.title + "</title></head><body style='margin:0;background:#F8F8F6;font-family:sans-serif;padding:24px'><div style='max-width:520px;margin:0 auto'><h1 style='font-size:20px'>" + deck.title + "</h1><p style='color:#475569;font-size:13px'>고수템 공식 교차판정 보드 (gosutem-pages 직결)</p>" + cards + "</div></body></html>";
    if (typeof Blob !== "undefined" && URL.createObjectURL) {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([doc], { type: "text/html;charset=utf-8" }));
      a.download = "gosutem-shopmy-" + deck.id.toLowerCase() + ".html"; a.click();
    }
    if (toast) toast("고수템 직결 HTML 저장 완료");
  }

  return { TAGS: TAGS, buildGosutemLink: buildGosutemLink, matchByTag: matchByTag, applyPickedImage: applyPickedImage, renderTagPickerHtml: renderTagPickerHtml, exportProductDirectHtml: exportProductDirectHtml };
})();
