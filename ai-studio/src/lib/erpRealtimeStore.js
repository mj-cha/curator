/* 고수하우스 ERP v4.0 실시간 DB 동기화 스토어 (localStorage 즉시 반영 + Supabase 5테이블 양방향 직결 · 15KB 이하) */
window.GOSU_REALTIME_STORE = (function () {
  var STORE_KEY = "gosuhouse_erp_v4_store";
  var UTM_KEY = "gosuhouse_erp_v4_utm";

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function SB() { return window.GOSU_ERP_SUPABASE || null; }
  function isSbOn() { var sb = SB(); return !!(sb && sb.getConfig().isConnected); }
  function nowIso() { return new Date().toISOString(); }
  function nowDisp() { return nowIso().slice(0, 16).replace("T", " "); }

  function defaultStore() {
    var seed = window.GOSU_OPS_SEED || {};
    return {
      updatedAt: nowDisp(),
      approvals: clone(seed.approvals || []),
      projects: clone(seed.projects || []),
      artifacts: clone(seed.artifacts || []),
      handoffs: clone(seed.handoffs || []),
      personaRuns: []
    };
  }

  function loadAll() {
    var def = defaultStore();
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && typeof raw === "object") {
        return {
          updatedAt: raw.updatedAt || def.updatedAt,
          approvals: Array.isArray(raw.approvals) && raw.approvals.length ? raw.approvals : def.approvals,
          projects: Array.isArray(raw.projects) && raw.projects.length ? raw.projects : def.projects,
          artifacts: Array.isArray(raw.artifacts) && raw.artifacts.length ? raw.artifacts : def.artifacts,
          handoffs: Array.isArray(raw.handoffs) && raw.handoffs.length ? raw.handoffs : def.handoffs,
          personaRuns: Array.isArray(raw.personaRuns) ? raw.personaRuns : []
        };
      }
    } catch (e) {}
    return def;
  }

  function saveAll(store) {
    store.updatedAt = nowDisp();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
    return store;
  }

  function pushBucketToSb(key, list, toast) {
    var sb = SB();
    if (!sb || !sb.getConfig().isConnected) return Promise.resolve({ ok: false, local: true });
    return sb.upsertWorkspace({
      id: "_erp_" + key,
      name: "ERP_" + key,
      domain: "erp.gosuhouse",
      brand_rules: { items: list, updatedAt: nowIso() },
      updated_at: nowIso()
    }).then(function (res) {
      if (!res.ok && res.status === 401 && toast) toast("로컬 저장 완료 (실DB 쓰기는 관리자 구글 로그인 후 자동 반영)");
      return res;
    });
  }

  function saveBucket(key, data, toast) {
    var st = loadAll();
    st[key] = data;
    saveAll(st);
    pushBucketToSb(key, data, toast);
    return st;
  }

  function loadUtms(seedUtms) {
    var base = Array.isArray(seedUtms) ? seedUtms : [];
    try {
      var saved = JSON.parse(localStorage.getItem(UTM_KEY) || "null");
      if (Array.isArray(saved) && saved.length) {
        var seen = {};
        var merged = [];
        saved.concat(base).forEach(function (u) {
          if (u && u.id && !seen[u.id]) { seen[u.id] = 1; merged.push(u); }
        });
        return merged;
      }
    } catch (e) {}
    return base;
  }

  function saveUtm(entry, H, toast) {
    if (H && Array.isArray(H.utmLinks)) {
      var exists = H.utmLinks.some(function (u) { return u.id === entry.id; });
      if (!exists) H.utmLinks.unshift(entry);
    }
    try {
      var cur = JSON.parse(localStorage.getItem(UTM_KEY) || "[]");
      if (!Array.isArray(cur)) cur = [];
      cur = [entry].concat(cur.filter(function (u) { return u && u.id !== entry.id; }));
      localStorage.setItem(UTM_KEY, JSON.stringify(cur.slice(0, 60)));
    } catch (e) {}

    var sb = SB();
    if (sb && sb.getConfig().isConnected) {
      sb.upsertCampaign({
        id: entry.id,
        biz: entry.biz || "gosutem",
        kind: "utm",
        slug: String((entry.campaign || "utm") + "-" + entry.id).toLowerCase().replace(/[^a-z0-9-_]/g, "-").slice(0, 60),
        status: "live",
        visit_cnt: Number(entry.visits || 0),
        submit_cnt: Number(entry.applies || 0),
        payload: entry,
        updated_at: nowIso()
      }).then(function (r) {
        if (toast) toast(r.ok ? "UTM 실DB 영구 저장 완료" : "UTM 이 기기 영구 저장 완료 (실DB 쓰기는 관리자 로그인 필요)");
      });
    } else if (toast) {
      toast("UTM 영구 저장 완료 (새로고침해도 유지됩니다)");
    }
  }

  function saveArtifact(art, toast) {
    var st = loadAll();
    st.artifacts = [art].concat(st.artifacts.filter(function (x) { return x.id !== art.id; }));
    saveAll(st);
    pushBucketToSb("artifacts", st.artifacts, null);
    var sb = SB();
    if (sb && sb.getConfig().isConnected) {
      sb.upsertAsset({
        id: art.id, biz: art.biz || "gosutem", asset_type: "copy", title: art.title,
        thumb_url: art.webUrl || "", gdrive_path: art.drivePath || "",
        tags: ["artifact", art.kind || "문서"], payload: art, updated_at: nowIso()
      }).then(function (r) {
        if (toast) toast(r.ok ? "아티팩트 실DB 등록 완료" : "아티팩트 저장 완료 (로컬·관리자 로그인 시 실DB 동기화)");
      });
    } else if (toast) {
      toast("아티팩트 저장 완료");
    }
    return st;
  }

  function savePersonaRun(run, toast) {
    var st = loadAll();
    st.personaRuns = [run].concat(st.personaRuns || []).slice(0, 20);
    saveAll(st);
    pushBucketToSb("personaRuns", st.personaRuns, null);
    var sb = SB();
    if (sb && sb.getConfig().isConnected) {
      sb.recordMetric("gosutem", "funnel", "persona_sim:" + run.id, { cohort: run.cohort, n: run.count, q: String(run.question || "").slice(0, 80) });
    }
    if (toast) toast("시뮬레이션 결과 저장 완료 (" + run.id + ")");
    return st;
  }

  function pullFromSupabase(H, toast, onDone) {
    var sb = SB();
    if (!sb || !sb.getConfig().isConnected) {
      if (toast) toast("Supabase 설정이 아직 없습니다. 운영 관제실에서 URL/Key를 먼저 연결해 주세요.");
      return Promise.resolve(false);
    }
    return Promise.all([sb.fetchWorkspaces(), sb.fetchCampaigns("all"), sb.fetchAssets("all")]).then(function (res) {
      var st = loadAll();
      if (res[0].ok && Array.isArray(res[0].data)) {
        res[0].data.forEach(function (w) {
          if (w && String(w.id || "").indexOf("_erp_") === 0 && w.brand_rules && Array.isArray(w.brand_rules.items)) {
            var k = w.id.replace("_erp_", "");
            if (["approvals", "projects", "artifacts", "handoffs", "personaRuns"].indexOf(k) !== -1 && w.brand_rules.items.length) {
              st[k] = w.brand_rules.items;
            }
          }
        });
      }
      if (res[1].ok && Array.isArray(res[1].data) && H && Array.isArray(H.utmLinks)) {
        var utms = res[1].data.filter(function (c) { return c.kind === "utm" && c.payload; }).map(function (c) { return c.payload; });
        if (utms.length) {
          var merged = loadUtms(H.utmLinks);
          var seen = {};
          utms.concat(merged).forEach(function (u) {
            if (u && u.id && !seen[u.id]) seen[u.id] = u;
          });
          H.utmLinks = Object.keys(seen).map(function (k) { return seen[k]; });
        }
      }
      if (res[2].ok && Array.isArray(res[2].data)) {
        var arts = res[2].data.filter(function (a) { return a.tags && a.tags.indexOf("artifact") !== -1 && a.payload; }).map(function (a) { return a.payload; });
        if (arts.length) {
          var seenA = {};
          arts.concat(st.artifacts).forEach(function (a) { if (a && a.id && !seenA[a.id]) seenA[a.id] = a; });
          st.artifacts = Object.keys(seenA).map(function (k) { return seenA[k]; });
        }
      }
      saveAll(st);
      if (onDone) onDone();
      if (toast) toast("실DB 양방향 동기화 완료 (" + st.updatedAt + ")");
      return true;
    });
  }

  return {
    isSbOn: isSbOn, loadAll: loadAll, saveBucket: saveBucket,
    loadUtms: loadUtms, saveUtm: saveUtm, saveArtifact: saveArtifact,
    savePersonaRun: savePersonaRun, pullFromSupabase: pullFromSupabase
  };
})();
