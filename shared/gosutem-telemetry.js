/* 고수템 공통 UTM 추적 · 고수하우스 Supabase(erp_leads / erp_metrics) 직결 클라이언트 (15KB 이하 · 비밀키 미포함) */
window.GOSUTEM_TELEMETRY = (function () {
  var CFG_KEY = 'gosutem_supabase_config_v1';
  var UTM_KEY = 'gosutem_utm_session_v1';
  var SID_KEY = 'gosutem_anon_sid_v1';
  var UNIFIED_DB_KEY = 'gosutem_unified_db_v1';
  var DEFAULT_URL = 'https://usirmfzwcetzfjjoogtt.supabase.co';
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];

  function rid(prefix) {
    return (prefix || 'ID-') + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function getSid() {
    try {
      var v = localStorage.getItem(SID_KEY);
      if (!v) { v = rid('sid-'); localStorage.setItem(SID_KEY, v); }
      return v;
    } catch (e) { return rid('sid-'); }
  }

  function captureUtm() {
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') || {}; } catch (e) {}
    var sp = new URLSearchParams(window.location.search || '');
    var changed = false;
    for (var i = 0; i < UTM_KEYS.length; i++) {
      var k = UTM_KEYS[i], val = sp.get(k);
      if (val) { saved[k] = val.slice(0, 80); changed = true; }
    }
    if (!saved.utm_source) {
      var ref = document.referrer || '';
      if (ref.indexOf('blog.naver.com') !== -1 || ref.indexOf('m.blog.naver.com') !== -1) saved.utm_source = 'naver_blog';
      else if (ref.indexOf('instagram.com') !== -1) saved.utm_source = 'instagram';
      else if (ref.indexOf('youtube.com') !== -1) saved.utm_source = 'youtube';
      else saved.utm_source = 'direct';
    }
    if (!saved.utm_medium) saved.utm_medium = 'organic';
    if (!saved.utm_campaign) saved.utm_campaign = 'swim_onramp';
    if (changed || !sessionStorage.getItem(UTM_KEY)) {
      try { sessionStorage.setItem(UTM_KEY, JSON.stringify(saved)); } catch (e) {}
    }
    return saved;
  }

  function getUtm() { return captureUtm(); }

  function appendUtm(rawUrl, extraContent) {
    try {
      var u = new URL(rawUrl, window.location.href);
      var cur = getUtm();
      for (var i = 0; i < UTM_KEYS.length; i++) {
        var k = UTM_KEYS[i];
        if (cur[k] && !u.searchParams.get(k)) u.searchParams.set(k, cur[k]);
      }
      if (extraContent) u.searchParams.set('utm_content', extraContent);
      return u.toString();
    } catch (e) { return rawUrl; }
  }

  function getSbConfig() {
    var pub = window.GOSUTEM_PUBLIC_SB || null;
    if (pub && pub.url && pub.anonKey) {
      return { url: String(pub.url).replace(/\/+$/, ''), anonKey: String(pub.anonKey).trim(), isConnected: true };
    }
    try {
      var raw = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
      if (raw && raw.url && raw.anonKey) {
        return { url: String(raw.url).replace(/\/+$/, ''), anonKey: String(raw.anonKey).trim(), isConnected: true };
      }
    } catch (e) {}
    return { url: DEFAULT_URL, anonKey: '', isConnected: false };
  }

  function buildHeaders(cfg, extra) {
    var h = { apikey: cfg.anonKey, 'Content-Type': 'application/json' };
    if (cfg.anonKey.indexOf('eyJ') === 0) h.Authorization = 'Bearer ' + cfg.anonKey;
    if (extra) {
      Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    }
    return h;
  }

  function sbPost(path, body, extraHeaders) {
    var cfg = getSbConfig();
    if (!cfg.isConnected || typeof fetch === 'undefined') {
      return Promise.resolve({ ok: false, queued: true, reason: 'no_public_key' });
    }
    return fetch(cfg.url + path, {
      method: 'POST',
      headers: buildHeaders(cfg, extraHeaders),
      body: JSON.stringify(body),
      keepalive: true
    }).then(function (r) {
      return { ok: r.ok, status: r.status };
    }).catch(function (err) {
      return { ok: false, error: String(err) };
    });
  }

  function track(eventName, detail) {
    var u = getUtm();
    var payload = Object.assign({
      sid: getSid(),
      page: window.location.pathname,
      utm_source: u.utm_source,
      utm_medium: u.utm_medium,
      utm_campaign: u.utm_campaign,
      utm_content: u.utm_content || '',
      w: window.innerWidth || 0
    }, detail || {});
    var refId = eventName + ':' + (u.utm_campaign || 'swim') + ':' + (u.utm_source || 'direct');
    return sbPost('/rest/v1/rpc/record_erp_metric', {
      p_biz: 'gosutem',
      p_metric_type: 'event',
      p_ref_id: refId.slice(0, 120),
      p_payload: payload
    });
  }

  function saveLocalLead(leadRow) {
    try {
      var raw = JSON.parse(localStorage.getItem(UNIFIED_DB_KEY) || 'null');
      var db = (raw && Array.isArray(raw.customers)) ? raw : { version: '3.6', syncedAt: '', customers: [], events: [], hypotheses: [] };
      db.customers.unshift({
        id: leadRow.lead_code,
        formId: leadRow.form_id,
        biz: leadRow.biz,
        kind: leadRow.kind,
        name: leadRow.name || '수영입문자',
        contact: leadRow.contact || '',
        email: leadRow.email || '',
        interest: leadRow.payload && leadRow.payload.situation ? leadRow.payload.situation : '수영 첫 달 준비물',
        savedAmount: leadRow.saved_amount || 0,
        utm_source: leadRow.utm_source,
        utm_campaign: leadRow.utm_campaign,
        summary: leadRow.payload && leadRow.payload.q1_blocker ? leadRow.payload.q1_blocker : '수영 설문 완료',
        role: '비회원',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
      });
      db.syncedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
      localStorage.setItem(UNIFIED_DB_KEY, JSON.stringify(db));
      if (typeof BroadcastChannel !== 'undefined') {
        var bc = new BroadcastChannel('gosutem_erp_sync_v1');
        bc.postMessage({ type: 'gosutem_erp_sync', count: db.customers.length });
        bc.close();
      }
    } catch (e) {}
  }

  function submitLead(input) {
    var u = getUtm();
    var contact = String(input.contact || '').trim();
    var isEmail = contact.indexOf('@') !== -1;
    var row = {
      lead_code: rid('SWIM-'),
      biz: 'gosutem',
      form_id: input.formId || 'FRM-SWIM-V2',
      kind: input.kind || '수영입문설문',
      name: input.name || '수영입문자',
      contact: isEmail ? '' : contact,
      email: isEmail ? contact : '',
      utm_source: u.utm_source,
      utm_campaign: u.utm_campaign,
      saved_amount: Number(input.savedAmount || 0),
      status: 'new',
      expires_at: new Date(Date.now() + 90 * 86400000).toISOString(),
      payload: Object.assign({
        sid: getSid(),
        page: window.location.pathname,
        utm_medium: u.utm_medium,
        utm_content: u.utm_content || '',
        utm_term: u.utm_term || '',
        ref: u.ref || ''
      }, input.payload || {})
    };
    saveLocalLead(row);
    track('survey_submit', { q1: row.payload.q1_blocker || '', q3: row.payload.q3_bestFeature || '' });
    return sbPost('/rest/v1/erp_leads', row, { Prefer: 'return=minimal' }).then(function (res) {
      return Object.assign({ leadCode: row.lead_code, utm: u }, res);
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    try {
      var host = new URL(a.href, window.location.href).host;
      if (host && host !== window.location.host) {
        track('outbound_click', { host: host, label: (a.textContent || '').trim().slice(0, 40) });
      }
    } catch (err) {}
  }, true);

  captureUtm();
  track('page_view', { title: (document.title || '').slice(0, 60) });

  return { getUtm: getUtm, appendUtm: appendUtm, track: track, submitLead: submitLead, getSbConfig: getSbConfig };
})();
