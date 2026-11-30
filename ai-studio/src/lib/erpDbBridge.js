/* 고수템 본체(#admin) ↔ 업무 스튜디오 단일 DB · Supabase 5테이블 하이브리드 직결 브리지 (15KB 이하) */
window.GOSU_ERP_DB = (function () {
  var DB_KEY = "gosutem_unified_db_v1", PRE_KEY = "gosutem-admin-preorders", SB_KEY = "gosutem_supabase_config_v1";
  function $(id) { return document.getElementById(id); }
  function valOf(id, fb) { var el = $(id); return (el && el.value ? el.value.trim() : "") || fb || ""; }
  function nowStr() { return new Date().toISOString().slice(0, 16).replace("T", " "); }
  function SB() { return window.GOSU_ERP_SUPABASE || null; }

  function syncAdmin(db) {
    try {
      var rows = (db.customers || []).map(function (c) {
        return {
          id: c.id, email: c.email || c.contact || "guest@gosutem.com",
          interest: c.interest || c.summary || "수영 첫 달 준비물", other: c.biz || "gosutem",
          openBag: c.openBag !== "아니오", at: c.createdAt || db.syncedAt,
          utm: { utm_source: c.utm_source || "instagram", utm_campaign: c.utm_campaign || "2611_erp" }
        };
      });
      localStorage.setItem(PRE_KEY, JSON.stringify(rows));
      localStorage.setItem("gosutem-preorders", JSON.stringify(rows));
      if (typeof BroadcastChannel !== "undefined") {
        var bc = new BroadcastChannel("gosutem_erp_sync_v1");
        bc.postMessage({ type: "gosutem_erp_sync", count: rows.length });
        bc.close();
      }
    } catch (e) {}
  }

  function getSbCfg() {
    var sb = SB();
    if (sb) {
      var c = sb.getConfig();
      c.adminEmail = sb.getSessionEmail();
      return c;
    }
    try { var r = JSON.parse(localStorage.getItem(SB_KEY) || "null"); if (r && r.url && r.anonKey) return r; } catch (e) {}
    return { url: "https://usirmfzwcetzfjjoogtt.supabase.co", anonKey: "", isConnected: false, adminEmail: "" };
  }

  function pushLeadToSb(row, slug) {
    var sb = SB();
    if (!sb || !sb.getConfig().isConnected) return;
    var exp = row.role === "비회원" ? new Date(Date.now() + 30 * 86400000).toISOString() : null;
    sb.insertLead({
      lead_code: row.id, biz: row.biz || "gosutem", form_id: row.formId || "FRM-GOSU-01",
      kind: row.kind || "사전신청", name: row.name || "", contact: row.contact || "", email: row.email || "",
      utm_source: row.utm_source || "instagram", utm_campaign: row.utm_campaign || "2611_erp",
      saved_amount: Number(row.savedAmount || 0), status: "new", expires_at: exp,
      payload: { interest: row.interest, openBag: row.openBag, summary: row.summary, role: row.role }
    });
    sb.recordMetric(row.biz || "gosutem", "event", "form_submit:" + (slug || "gosutem-swim-lnd-01"), { formId: row.formId });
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
    var init = pruneExpiredGuests({
      version: "3.5", syncedAt: "2026-12-01 05:30",
      customers: JSON.parse(JSON.stringify(SD.customers || [])),
      events: JSON.parse(JSON.stringify(SD.events || [])),
      hypotheses: JSON.parse(JSON.stringify(SD.hypotheses || []))
    });
    syncAdmin(init); return init;
  }

  function saveDb(db) { db.syncedAt = nowStr(); try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} syncAdmin(db); }
  function getCustomers() { return loadDb().customers; }

  function addCustomerResponse(entry, H) {
    var db = loadDb(), cStr = entry.contact || "010-8821-3100", isMail = cStr.indexOf("@") !== -1, ts = nowStr();
    var seq = db.customers.length + 69 + "-" + Date.now().toString(36).slice(-3);
    var row = {
      id: "CUS-" + seq, formId: entry.formId || "FRM-GOSU-01", biz: entry.biz || "gosutem",
      kind: entry.kind || (entry.biz === "cea" ? "문의" : "사전신청"),
      name: entry.name || (isMail ? cStr.split("@")[0] : "입문자_" + (db.customers.length + 69)),
      email: isMail ? cStr : (entry.email || cStr), contact: cStr,
      interest: entry.interest || (entry.biz === "cea" ? "현대차·EcoVadis ESG 12과정" : "수영 첫 달 준비물"),
      openBag: entry.openBag || "예", role: entry.role || "비회원", summary: entry.summary || "무가입 체크리스트 1초 저장",
      utm_source: entry.utm_source || "instagram", utm_campaign: entry.utm_campaign || "2611_swim_reels_01",
      src: (entry.utm_source || "instagram") + "/" + (entry.utm_campaign || "2611_swim_reels_01"),
      savedAmount: entry.savedAmount !== undefined ? entry.savedAmount : 31000, createdAt: ts
    };
    db.customers.unshift(row);
    db.events.unshift({ id: "EVT-" + (db.events.length + 501), type: "form_submit", slug: entry.slug || "gosutem-swim-lnd-01", fId: "F-104", hId: "H3", ts: ts });
    saveDb(db); pushLeadToSb(row, entry.slug);
    if (H && H.surveyDropoff) {
      H.surveyDropoff.submittedCount = (H.surveyDropoff.submittedCount || 72) + 1;
      H.surveyDropoff.openedCount = (H.surveyDropoff.openedCount || 173) + 1;
    }
    return row;
  }

  function trackEvent(type, slug, hId, biz) {
    var db = loadDb(), ev = { id: "EVT-" + (db.events.length + 501), type: type || "page_view", slug: slug || "gosutem-swim-lnd-01", fId: "F-101", hId: hId || "H1", ts: nowStr() };
    db.events.unshift(ev); saveDb(db);
    var sb = SB();
    if (sb && sb.getConfig().isConnected) sb.recordMetric(biz || "gosutem", "event", ev.type + ":" + ev.slug, { hId: ev.hId });
    return ev;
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
    dlBlob("\uFEFF" + lines.join("\n"), "text/csv;charset=utf-8", "gosutem_admin_customers_v3.5.csv", toast, "#admin/customers CSV 저장 완료");
  }

  function exportUnifiedDbJson(state, H, toast) {
    var db = loadDb(), payload = {
      schema: "gosutem_unified_erp_db_v3.5", exportedAt: new Date().toISOString(),
      gosutem_landings: (state && state.hfCards) || (H && H.landingPresets10) || [], gosutem_forms: (state && state.hfForms) || [],
      gosutem_form_responses: db.customers, gosutem_utm_links: (H && H.utmLinks) || [], gosutem_events: db.events, gosutem_verify_hypotheses: db.hypotheses
    };
    dlBlob(JSON.stringify(payload, null, 2), "application/json;charset=utf-8", "gosutem_unified_db_v3.5.json", toast, "단일 DB JSON 저장 완료");
    return payload;
  }

  function syncFromServer(toast, renderAll) {
    var sb = SB();
    if (!sb || !sb.getConfig().isConnected) { if (toast) toast("⚙️ Supabase URL/Key를 먼저 저장해 주세요."); return; }
    var jobs = [sb.fetchWorkspaces(), sb.fetchCampaigns("all"), sb.fetchMetrics("all"), sb.getSessionToken() ? sb.fetchLeads(100) : Promise.resolve({ ok: false, data: [] })];
    Promise.all(jobs).then(function (res) {
      var db = loadDb();
      if (res[3].ok && Array.isArray(res[3].data) && res[3].data.length) {
        var seen = {};
        var mapped = res[3].data.map(function (r) {
          seen[r.lead_code] = true;
          return {
            id: r.lead_code, formId: r.form_id, biz: r.biz, kind: r.kind, name: r.name,
            email: r.email, contact: r.contact || r.email, interest: (r.payload && r.payload.interest) || r.kind,
            openBag: (r.payload && r.payload.openBag) || "예", role: (r.payload && r.payload.role) || "사전",
            summary: (r.payload && r.payload.summary) || r.kind, utm_source: r.utm_source, utm_campaign: r.utm_campaign,
            src: (r.utm_source || "-") + "/" + (r.utm_campaign || "-"), savedAmount: r.saved_amount || 0,
            createdAt: String(r.created_at || "").slice(0, 16).replace("T", " ")
          };
        });
        db.customers = mapped.concat((db.customers || []).filter(function (c) { return !seen[c.id]; }));
      }
      saveDb(db);
      if (renderAll) renderAll();
      var wN = res[0].ok && Array.isArray(res[0].data) ? res[0].data.length : 0;
      var cN = res[1].ok && Array.isArray(res[1].data) ? res[1].data.length : 0;
      var mN = res[2].ok && Array.isArray(res[2].data) ? res[2].data.length : 0;
      var lN = res[3].ok && Array.isArray(res[3].data) ? res[3].data.length : "관리자 로그인 필요";
      if (toast) toast("🔄 서버 동기화: 사업부 " + wN + " · 캠페인 " + cN + " · 지표 " + mN + " · 리드 " + lN);
    });
  }

  function renderErpDbPanel(state, H) {
    var mount = $("erp-db-bridge-mount"); if (!mount) return;
    var db = loadDb(), FB = window.GOSU_FORM_BUILDER, sbCfg = getSbCfg(), sbOn = !!sbCfg.isConnected;
    if (FB && state) FB.ensureData(state, H);
    var lCnt = state && state.hfCards ? state.hfCards.length : 10, fCnt = state && state.hfForms ? state.hfForms.length : 2, uCnt = H && H.utmLinks ? H.utmLinks.length : 5;
    if (window.GOSU_STUDIO_VIEWS && window.GOSU_STUDIO_VIEWS.buildErpDbHtml) mount.innerHTML = window.GOSU_STUDIO_VIEWS.buildErpDbHtml(db, state, lCnt, fCnt, uCnt, sbCfg, sbOn);
  }

  function handleAction(t, state, H, copyText, toast, renderAll) {
    var dbBtn = t.closest("[data-db-act]");
    if (dbBtn) {
      var dAct = dbBtn.getAttribute("data-db-act"), sb = SB();
      if (dAct === "export-csv") exportCustomersCsv(toast);
      else if (dAct === "export-json") exportUnifiedDbJson(state, H, toast);
      else if (dAct === "toggle-sb-cfg") { state.showSbConfig = !state.showSbConfig; renderAll(); }
      else if (dAct === "save-sb-cfg") {
        var u = valOf("db-sb-url"), k = valOf("db-sb-key");
        if (sb) sb.saveConfig(u, k);
        state.showSbConfig = false; renderAll(); toast(u && k ? "Supabase 5테이블 실서버 저장 완료" : "이 기기 공유 모드 전환");
      } else if (dAct === "sync-pull") {
        syncFromServer(toast, renderAll);
      } else if (dAct === "sb-google-login") {
        if (!sb || !sb.getConfig().isConnected) { toast("⚙️ Supabase URL/Key를 먼저 저장해 주세요."); return true; }
        var authUrl = sb.getOAuthUrl("google");
        if (authUrl && typeof location !== "undefined") location.href = authUrl;
      } else if (dAct === "sb-logout") {
        if (sb) sb.clearSession();
        renderAll(); toast("관리자 세션 로그아웃 완료");
      } else if (dAct === "sim-track") {
        var ev = trackEvent("h3_pick", "gosutem-swim-lnd-01", "H3", state && state.bizUnit !== "all" ? state.bizUnit : "gosutem");
        if (H && H.utmLinks && H.utmLinks[0]) { H.utmLinks[0].visits += 1; H.utmLinks[0].clicks += 1; }
        renderErpDbPanel(state, H); renderAll(); toast("⚡ 일별 합산 지표 적재 완료 (" + ev.id + ")");
      }
      return true;
    }

    var fbBtn = t.closest("[data-fb-act]"); if (!fbBtn) return false;
    return window.GOSU_FORM_ACTIONS(fbBtn, state, H, copyText, toast, renderAll);
  }

  return {
    loadDb: loadDb, getCustomers: getCustomers, addCustomerResponse: addCustomerResponse, trackEvent: trackEvent,
    exportCustomersCsv: exportCustomersCsv, exportUnifiedDbJson: exportUnifiedDbJson, syncFromServer: syncFromServer,
    renderErpDbPanel: renderErpDbPanel, handleAction: handleAction
  };
})();
