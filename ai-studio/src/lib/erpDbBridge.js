/* 고수템 본체(#admin) ↔ 업무 스튜디오 단일 DB·Supabase 직결 브리지 (src/lib/erpDbBridge.js · 15KB 이하) */
window.GOSU_ERP_DB = (function () {
  var DB_KEY = "gosutem_unified_db_v1", PRE_KEY = "gosutem-admin-preorders", SB_KEY = "gosutem_supabase_config_v1";
  function $(id) { return document.getElementById(id); }
  function valOf(id, fb) { var el = $(id); return (el && el.value ? el.value.trim() : "") || fb || ""; }
  function nowStr() { return new Date().toISOString().slice(0, 16).replace("T", " "); }

  function syncAdmin(db) {
    try {
      var rows = (db.customers || []).map(function (c) {
        return { id: c.id, email: c.email || c.contact || "guest@gosutem.com", interest: c.interest || c.summary || "수영 첫 달 준비물", other: "", openBag: c.openBag !== "아니오", at: c.createdAt || db.syncedAt, utm: { utm_source: c.utm_source || "instagram", utm_campaign: c.utm_campaign || "2611_erp" } };
      });
      localStorage.setItem(PRE_KEY, JSON.stringify(rows)); localStorage.setItem("gosutem-preorders", JSON.stringify(rows));
      if (typeof BroadcastChannel !== "undefined") { var bc = new BroadcastChannel("gosutem_erp_sync_v1"); bc.postMessage({ type: "gosutem_erp_sync", count: rows.length }); bc.close(); }
    } catch (e) {}
  }

  function getSbCfg() {
    try { var r = JSON.parse(localStorage.getItem(SB_KEY) || "null"); if (r && r.url && r.anonKey) return r; } catch (e) {}
    return { url: "", anonKey: "" };
  }

  function pushSb(row) {
    var cfg = getSbCfg(); if (!cfg.url || !cfg.anonKey || typeof fetch === "undefined") return;
    fetch(cfg.url.replace(/\/+$/, "") + "/rest/v1/gosutem_preorders", {
      method: "POST", headers: { apikey: cfg.anonKey, Authorization: "Bearer " + cfg.anonKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ email: row.email || row.contact, interest: row.interest || row.summary, interest_other: row.biz || "gosutem", open_bag: row.openBag !== "아니오", privacy_agreed: true, utm: { utm_source: row.utm_source || "instagram", utm_campaign: row.utm_campaign || "2611_erp" } })
    }).catch(function () {});
  }

  function pruneExpiredGuests(db) {
    var cutoff = Date.now() - 30 * 86400000;
    db.customers = (db.customers || []).filter(function (c) {
      if (c.role !== "비회원" || !c.createdAt) return true;
      var ts = Date.parse(String(c.createdAt).replace(" ", "T"));
      return isNaN(ts) || ts >= cutoff;
    });
    return db;
  }

  function loadDb() {
    try { var raw = JSON.parse(localStorage.getItem(DB_KEY) || "null"); if (raw && Array.isArray(raw.customers)) return pruneExpiredGuests(raw); } catch (e) {}
    var SD = window.GOSU_FORMS_SEED || {};
    var init = pruneExpiredGuests({ version: "3.0", syncedAt: "2026-11-28 19:20", customers: JSON.parse(JSON.stringify(SD.customers || [])), events: JSON.parse(JSON.stringify(SD.events || [])), hypotheses: JSON.parse(JSON.stringify(SD.hypotheses || [])) });
    syncAdmin(init); return init;
  }

  function saveDb(db) { db.syncedAt = nowStr(); try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} syncAdmin(db); }
  function getCustomers() { return loadDb().customers; }

  function addCustomerResponse(entry, H) {
    var db = loadDb(), cStr = entry.contact || "010-8821-3100", isMail = cStr.indexOf("@") !== -1, ts = nowStr();
    var row = {
      id: "CUS-" + String(db.customers.length + 69).padStart(3, "0"), formId: entry.formId || "FRM-GOSU-01", biz: entry.biz || "gosutem",
      kind: entry.kind || (entry.biz === "cea" ? "문의" : "사전신청"), name: entry.name || (isMail ? cStr.split("@")[0] : "입문자_" + (db.customers.length + 69)),
      email: isMail ? cStr : (entry.email || cStr), contact: cStr, interest: entry.interest || (entry.biz === "cea" ? "현대차·EcoVadis ESG 12과정" : "수영 첫 달 준비물"),
      openBag: entry.openBag || "예", role: entry.role || "비회원", summary: entry.summary || "무가입 체크리스트 1초 저장",
      utm_source: entry.utm_source || "instagram", utm_campaign: entry.utm_campaign || "2611_swim_reels_01",
      src: (entry.utm_source || "instagram") + "/" + (entry.utm_campaign || "2611_swim_reels_01"),
      savedAmount: entry.savedAmount !== undefined ? entry.savedAmount : 31000, createdAt: ts
    };
    db.customers.unshift(row);
    db.events.unshift({ id: "EVT-" + (db.events.length + 501), type: "form_submit", slug: entry.slug || "gosutem-swim-lnd-01", fId: "F-104", hId: "H3", ts: ts });
    saveDb(db); pushSb(row);
    if (H && H.surveyDropoff) { H.surveyDropoff.submittedCount = (H.surveyDropoff.submittedCount || 72) + 1; H.surveyDropoff.openedCount = (H.surveyDropoff.openedCount || 173) + 1; }
    return row;
  }

  function trackEvent(type, slug, hId) {
    var db = loadDb(), ev = { id: "EVT-" + (db.events.length + 501), type: type || "page_view", slug: slug || "gosutem-swim-lnd-01", fId: "F-101", hId: hId || "H1", ts: nowStr() };
    db.events.unshift(ev); saveDb(db); return ev;
  }

  function dlBlob(content, mime, name, toast, msg) {
    if (typeof Blob !== "undefined" && typeof URL !== "undefined" && URL.createObjectURL) {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([content], { type: mime })); a.download = name; a.click();
    }
    if (toast) toast(msg);
  }

  function exportCustomersCsv(toast) {
    var list = getCustomers(), lines = ["id,kind,name,email,contact,interest,openBag,src,utm_source,utm_campaign,biz,role,savedAmount,createdAt,summary"];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      lines.push([r.id, r.kind || r.role, r.name || r.role, r.email || "", r.contact, '"' + String(r.interest || r.summary || "").replace(/"/g, '""') + '"', r.openBag || "예", r.src || "instagram/2611_erp", r.utm_source || "instagram", r.utm_campaign || "2611_erp", r.biz || "gosutem", r.role || "비회원", r.savedAmount || 31000, r.createdAt, '"' + String(r.summary || "").replace(/"/g, '""') + '"'].join(","));
    }
    dlBlob("\uFEFF" + lines.join("\n"), "text/csv;charset=utf-8", "gosutem_admin_customers_v3.0.csv", toast, "#admin/customers CSV 저장 완료");
  }

  function exportUnifiedDbJson(state, H, toast) {
    var db = loadDb(), payload = {
      schema: "gosutem_unified_erp_db_v3.0", exportedAt: new Date().toISOString(),
      gosutem_landings: (state && state.hfCards) || (H && H.landingPresets10) || [], gosutem_forms: (state && state.hfForms) || [],
      gosutem_form_responses: db.customers, gosutem_utm_links: (H && H.utmLinks) || [], gosutem_events: db.events, gosutem_verify_hypotheses: db.hypotheses
    };
    dlBlob(JSON.stringify(payload, null, 2), "application/json;charset=utf-8", "gosutem_unified_db_v3.0.json", toast, "단일 DB JSON 저장 완료");
    return payload;
  }

  function renderErpDbPanel(state, H) {
    var mount = $("erp-db-bridge-mount"); if (!mount) return;
    var db = loadDb(), FB = window.GOSU_FORM_BUILDER, sbCfg = getSbCfg(), sbOn = !!(sbCfg.url && sbCfg.anonKey);
    if (FB && state) FB.ensureData(state, H);
    var lCnt = state && state.hfCards ? state.hfCards.length : 10, fCnt = state && state.hfForms ? state.hfForms.length : 2, uCnt = H && H.utmLinks ? H.utmLinks.length : 5;
    if (window.GOSU_STUDIO_VIEWS && window.GOSU_STUDIO_VIEWS.buildErpDbHtml) mount.innerHTML = window.GOSU_STUDIO_VIEWS.buildErpDbHtml(db, state, lCnt, fCnt, uCnt, sbCfg, sbOn);
  }

  function handleAction(t, state, H, copyText, toast, renderAll) {
    var dbBtn = t.closest("[data-db-act]");
    if (dbBtn) {
      var dAct = dbBtn.getAttribute("data-db-act");
      if (dAct === "export-csv") exportCustomersCsv(toast);
      else if (dAct === "export-json") exportUnifiedDbJson(state, H, toast);
      else if (dAct === "toggle-sb-cfg") { state.showSbConfig = !state.showSbConfig; renderAll(); }
      else if (dAct === "save-sb-cfg") {
        var u = valOf("db-sb-url"), k = valOf("db-sb-key");
        try { if (!u || !k) localStorage.removeItem(SB_KEY); else localStorage.setItem(SB_KEY, JSON.stringify({ url: u, anonKey: k })); } catch (e) {}
        state.showSbConfig = false; renderAll(); toast(u && k ? "Supabase 실서버 저장 완료" : "이 기기 공유 모드 전환");
      } else if (dAct === "sim-track") {
        var ev = trackEvent("h3_pick", "gosutem-swim-lnd-01", "H3");
        if (H && H.utmLinks && H.utmLinks[0]) { H.utmLinks[0].visits += 1; H.utmLinks[0].clicks += 1; }
        renderErpDbPanel(state, H); renderAll(); toast("⚡ /api/track 적재 완료 (" + ev.id + ")");
      }
      return true;
    }

    var fbBtn = t.closest("[data-fb-act]"); if (!fbBtn) return false;
    return window.GOSU_FORM_ACTIONS(fbBtn, state, H, copyText, toast, renderAll);
  }

  return {
    loadDb: loadDb, getCustomers: getCustomers, addCustomerResponse: addCustomerResponse, trackEvent: trackEvent,
    exportCustomersCsv: exportCustomersCsv, exportUnifiedDbJson: exportUnifiedDbJson, renderErpDbPanel: renderErpDbPanel, handleAction: handleAction
  };
})();
