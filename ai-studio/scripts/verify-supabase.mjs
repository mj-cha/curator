import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

export function verifySupabase(rootDir, ctx, store) {
  const schemaSql = fs.readFileSync(path.join(rootDir, "supabase", "schema.sql"), "utf8");
  for (const tok of [
    "is_erp_admin()", "auth.jwt()", "erp_workspaces", "erp_campaigns",
    "erp_leads", "erp_assets", "erp_metrics", "record_erp_metric",
    "prune_erp_storage", "gosutem_preorders"
  ]) {
    assert.ok(schemaSql.includes(tok), `schema.sql 필수 항목 누락: ${tok}`);
  }
  const policyPart = schemaSql.slice(schemaSql.indexOf("create table if not exists public.erp_workspaces"));
  assert.equal(
    /using\s*\(\s*auth\.role\(\)\s*=\s*'authenticated'\s*\)|with check\s*\(\s*auth\.role\(\)\s*=\s*'authenticated'\s*\)/i.test(policyPart),
    false,
    "schema.sql: erp_ 정책에 단순 authenticated 허용 금지"
  );
  const SB = ctx.window.GOSU_ERP_SUPABASE;
  const pubHdr = SB.buildHeaders({ url: "https://x.supabase.co", anonKey: "sb_publishable_test" });
  assert.equal("Authorization" in pubHdr, false, "sb_publishable_ 키에는 Authorization 미전송");
  assert.equal(pubHdr.apikey, "sb_publishable_test", "apikey 헤더 정상 설정");
  store["gosutem_supabase_auth_session_v1"] = JSON.stringify({ accessToken: "jwt.payload.sig", expiresAt: Date.now() + 60000 });
  assert.equal(SB.buildHeaders({ url: "https://x.supabase.co", anonKey: "sb_publishable_test" }).Authorization, "Bearer jwt.payload.sig", "세션 JWT 존재 시 Bearer 부착");
  delete store["gosutem_supabase_auth_session_v1"];

  const decks = ctx.window.GOSU_SHOPMY_DECKS || [];
  assert.equal(decks.length, 3, "ShopMy 덱 3종 로드 확인");
  for (const d of decks) {
    for (const it of d.items || []) {
      assert.ok(String(it.url || "").startsWith("https://mj-cha.github.io/gosutem-pages/"), `고수템 직결 URL 누락: ${d.id} ${it.no}`);
    }
  }
  const TM = ctx.window.GOSU_SHOPMY_MATCHER;
  assert.ok(TM && TM.matchByTag("#수영입문").length >= 3, "해시태그 AI 사진 매칭 3건 이상 추천 확인");
}
