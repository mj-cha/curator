/* 고수하우스 ERP ↔ Supabase 5테이블 하이브리드 직결 클라이언트 (sb_publishable_ 키 호환 · 15KB 이하) */
window.GOSU_ERP_SUPABASE = (function () {
  var CFG_KEY = "gosutem_supabase_config_v1";
  var SESS_KEY = "gosutem_supabase_auth_session_v1";
  var DEFAULT_URL = "https://usirmfzwcetzfjjoogtt.supabase.co";
  var TIMEOUT_MS = 8000;

  function normUrl(raw) {
    return String(raw || "").trim().replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "");
  }

  function consumeOAuthHash() {
    if (typeof location === "undefined" || !location.hash || location.hash.indexOf("access_token=") === -1) return;
    try {
      var hp = new URLSearchParams(location.hash.replace(/^#/, ""));
      var tok = hp.get("access_token") || "";
      if (!tok) return;
      var ref = hp.get("refresh_token") || "";
      var exp = Number(hp.get("expires_in") || 3600);
      localStorage.setItem(SESS_KEY, JSON.stringify({ accessToken: tok, refreshToken: ref, expiresAt: Date.now() + exp * 1000 }));
      var sp = new URLSearchParams(location.search);
      var back = sp.get("sb_back") || "";
      sp.delete("sb_back");
      var qs = sp.toString();
      if (typeof history !== "undefined" && history.replaceState) {
        history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + (back ? "#" + back.replace(/^#/, "") : ""));
      }
    } catch (e) {}
  }
  consumeOAuthHash();

  function getConfig() {
    try {
      var p = JSON.parse(localStorage.getItem(CFG_KEY) || "null");
      if (p && p.url && p.anonKey) return { url: normUrl(p.url), anonKey: String(p.anonKey).trim(), isConnected: true };
    } catch (e) {}
    return { url: DEFAULT_URL, anonKey: "", isConnected: false };
  }

  function saveConfig(url, anonKey) {
    var u = normUrl(url), k = String(anonKey || "").trim();
    try {
      if (!u || !k) localStorage.removeItem(CFG_KEY);
      else localStorage.setItem(CFG_KEY, JSON.stringify({ url: u, anonKey: k }));
    } catch (e) {}
  }

  function getSessionToken() {
    try {
      var p = JSON.parse(localStorage.getItem(SESS_KEY) || "null");
      if (p && p.accessToken && (!p.expiresAt || p.expiresAt > Date.now())) return String(p.accessToken);
    } catch (e) {}
    return "";
  }

  function clearSession() {
    try { localStorage.removeItem(SESS_KEY); } catch (e) {}
  }

  function getSessionEmail() {
    var tok = getSessionToken();
    if (!tok || tok.split(".").length < 2) return "";
    try {
      var b64 = tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var jsonStr = typeof atob === "function" ? atob(b64) : (typeof Buffer !== "undefined" ? Buffer.from(b64, "base64").toString("utf8") : "");
      var claims = JSON.parse(jsonStr || "{}");
      return String(claims.email || "");
    } catch (e) { return ""; }
  }

  /* 신규 sb_publishable_ 키에는 Bearer를 붙이지 않고, 로그인 JWT 또는 구형 eyJ 키일 때만 Authorization 전송 */
  function buildHeaders(cfg, extra) {
    var key = String((cfg && cfg.anonKey) || "").trim();
    var h = { apikey: key, "Content-Type": "application/json" };
    var jwt = getSessionToken();
    if (jwt) h.Authorization = "Bearer " + jwt;
    else if (key.indexOf("eyJ") === 0) h.Authorization = "Bearer " + key;
    if (extra) {
      var keys = Object.keys(extra);
      for (var i = 0; i < keys.length; i++) h[keys[i]] = extra[keys[i]];
    }
    return h;
  }

  function req(path, opt) {
    var cfg = getConfig();
    if (!cfg.isConnected || typeof fetch === "undefined") {
      return Promise.resolve({ ok: false, status: 0, data: null, error: "Supabase 미연결" });
    }
    var o = opt || {};
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
    return fetch(cfg.url + path, {
      method: o.method || "GET",
      headers: buildHeaders(cfg, o.headers),
      body: o.body !== undefined ? JSON.stringify(o.body) : undefined,
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (tm) clearTimeout(tm);
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        return { ok: r.ok, status: r.status, data: data, error: r.ok ? "" : ((data && data.message) || ("HTTP " + r.status)) };
      });
    }).catch(function (err) {
      if (tm) clearTimeout(tm);
      return { ok: false, status: 0, data: null, error: String(err && err.message ? err.message : err) };
    });
  }

  function fetchWorkspaces() { return req("/rest/v1/erp_workspaces?select=*&order=id.asc"); }
  function upsertWorkspace(row) {
    return req("/rest/v1/erp_workspaces?on_conflict=id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: row });
  }
  function fetchCampaigns(biz) {
    var q = biz && biz !== "all" ? "&biz=eq." + encodeURIComponent(biz) : "";
    return req("/rest/v1/erp_campaigns?select=*" + q + "&order=updated_at.desc");
  }
  function upsertCampaign(row) {
    return req("/rest/v1/erp_campaigns?on_conflict=id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: row });
  }
  function insertLead(row) {
    return req("/rest/v1/erp_leads", { method: "POST", headers: { Prefer: "return=minimal" }, body: row });
  }
  function fetchLeads(limit) {
    return req("/rest/v1/erp_leads?select=*&order=created_at.desc&limit=" + (limit || 100));
  }
  function fetchAssets(biz) {
    var q = biz && biz !== "all" ? "&biz=eq." + encodeURIComponent(biz) : "";
    return req("/rest/v1/erp_assets?select=*" + q + "&order=updated_at.desc&limit=150");
  }
  function upsertAsset(row) {
    return req("/rest/v1/erp_assets?on_conflict=id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: row });
  }
  function recordMetric(biz, metricType, refId, payload) {
    return req("/rest/v1/rpc/record_erp_metric", {
      method: "POST",
      body: { p_biz: biz || "gosutem", p_metric_type: metricType || "event", p_ref_id: refId || "page_view", p_payload: payload || {} }
    });
  }
  function fetchMetrics(biz) {
    var q = biz && biz !== "all" ? "&biz=eq." + encodeURIComponent(biz) : "";
    return req("/rest/v1/erp_metrics?select=*" + q + "&order=day.desc&limit=200");
  }
  function upsertHypothesis(h) {
    var today = new Date().toISOString().slice(0, 10);
    return req("/rest/v1/erp_metrics?on_conflict=biz,metric_type,ref_id,day", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: { biz: h.biz || "gosutem", metric_type: "hypothesis", ref_id: h.id, day: today, hit_count: 1, payload: h }
    });
  }
  function getOAuthUrl(provider) {
    var cfg = getConfig();
    if (!cfg.url) return "";
    var redir = typeof location !== "undefined" ? (location.origin + location.pathname) : "";
    return cfg.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider || "google") + "&redirect_to=" + encodeURIComponent(redir);
  }

  return {
    DEFAULT_URL: DEFAULT_URL, getConfig: getConfig, saveConfig: saveConfig, getSessionToken: getSessionToken,
    clearSession: clearSession, getSessionEmail: getSessionEmail, buildHeaders: buildHeaders, req: req,
    fetchWorkspaces: fetchWorkspaces, upsertWorkspace: upsertWorkspace, fetchCampaigns: fetchCampaigns,
    upsertCampaign: upsertCampaign, insertLead: insertLead, fetchLeads: fetchLeads,
    fetchAssets: fetchAssets, upsertAsset: upsertAsset, recordMetric: recordMetric,
    fetchMetrics: fetchMetrics, upsertHypothesis: upsertHypothesis, getOAuthUrl: getOAuthUrl
  };
})();
