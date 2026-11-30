-- 고수하우스(GOSU-HOUSE) 전사 AI 업무 스튜디오 ERP 핵심 5테이블 하이브리드 스키마 (1안 승인본)
-- 반영 조건: ① 관리자 이메일 화이트리스트(is_erp_admin) 격리 ② erp_metrics 일별 합산·90일 보존 ③ gosutem_preorders 사업부별 무손실 이관

-- 0. 관리자 이메일 화이트리스트 판별 함수 (일반 구글 로그인 회원 authenticated와 관리자 분리)
create or replace function public.is_erp_admin()
returns boolean
language sql
stable
as $$
  select auth.role() = 'authenticated'
    and coalesce(lower(auth.jwt() ->> 'email'), '') in (
      'awethings.cha@gmail.com'
    )
    and coalesce((auth.jwt() ->> 'email_verified')::boolean, true) = true;
$$;

-- 1. 사업부 워크스페이스 (5대 사업부 공통 브랜드 규칙 · 금지어 · 고정 고지문)
create table if not exists public.erp_workspaces (
  id text primary key,
  name text not null,
  domain text not null default '',
  brand_rules jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.erp_workspaces enable row level security;

drop policy if exists "erp_workspaces_select" on public.erp_workspaces;
create policy "erp_workspaces_select"
  on public.erp_workspaces for select
  using (true);

drop policy if exists "erp_workspaces_admin_write" on public.erp_workspaces;
create policy "erp_workspaces_admin_write"
  on public.erp_workspaces for all
  using (public.is_erp_admin())
  with check (public.is_erp_admin());

insert into public.erp_workspaces (id, name, domain, brand_rules) values
  ('gosutem', '고수템', 'gosutem.com', '{"tone":"단문·교차판정","forbidden":["생존","필수","꿀템","강추","대박","무조건"]}'::jsonb),
  ('cea', 'CEA 기업교육', 'cea.co.kr', '{"tone":"B2B ESG·감사","forbidden":["생존","꿀템","대박"]}'::jsonb),
  ('blog', '블로그·최저가', 'blog.gosutem.com', '{"tone":"비교표·실측","forbidden":["강추","무조건","대박"]}'::jsonb),
  ('mkt', '마케팅·SNS', 'instagram.com/gosutem', '{"tone":"Product-Direct 5장","forbidden":["꿀템","대박","필수품"]}'::jsonb),
  ('lab', '라이프핏·연구', 'lab.gosutem.com', '{"tone":"가설·만렙탐구","forbidden":["대박","무조건"]}'::jsonb)
on conflict (id) do nothing;

-- 2. 통합 캠페인 (핸디핏 4단계 랜딩 · 20문항 설문 폼 · UTM 단축주소)
create table if not exists public.erp_campaigns (
  id text primary key,
  biz text not null default 'gosutem',
  kind text not null default 'landing' check (kind in ('landing', 'form', 'utm')),
  slug text not null unique,
  status text not null default 'draft' check (status in ('draft', 'live', 'archived')),
  visit_cnt bigint not null default 0,
  submit_cnt bigint not null default 0,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_erp_campaigns_biz_kind on public.erp_campaigns (biz, kind, status);

alter table public.erp_campaigns enable row level security;

drop policy if exists "erp_campaigns_select" on public.erp_campaigns;
create policy "erp_campaigns_select"
  on public.erp_campaigns for select
  using (status = 'live' or public.is_erp_admin());

drop policy if exists "erp_campaigns_admin_write" on public.erp_campaigns;
create policy "erp_campaigns_admin_write"
  on public.erp_campaigns for all
  using (public.is_erp_admin())
  with check (public.is_erp_admin());

-- 3. 5대 사업부 통합 고객 응답 · 리드 원장 (비로그인/일반회원 열람 차단 · 관리자 화이트리스트 전용 조회)
create table if not exists public.erp_leads (
  id bigint generated always as identity primary key,
  lead_code text not null unique,
  biz text not null default 'gosutem',
  form_id text not null default '',
  kind text not null default '사전신청',
  name text not null default '',
  contact text not null default '',
  email text not null default '',
  utm_source text not null default '',
  utm_campaign text not null default '',
  saved_amount integer not null default 0,
  status text not null default 'new',
  payload jsonb not null default '{}'::jsonb,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_erp_leads_biz_created on public.erp_leads (biz, created_at desc);
create index if not exists idx_erp_leads_expires on public.erp_leads (expires_at) where expires_at is not null;

alter table public.erp_leads enable row level security;

drop policy if exists "erp_leads_anon_insert" on public.erp_leads;
create policy "erp_leads_anon_insert"
  on public.erp_leads for insert
  with check (true);

drop policy if exists "erp_leads_admin_select" on public.erp_leads;
create policy "erp_leads_admin_select"
  on public.erp_leads for select
  using (public.is_erp_admin());

drop policy if exists "erp_leads_admin_update" on public.erp_leads;
create policy "erp_leads_admin_update"
  on public.erp_leads for update
  using (public.is_erp_admin())
  with check (public.is_erp_admin());

drop policy if exists "erp_leads_admin_delete" on public.erp_leads;
create policy "erp_leads_admin_delete"
  on public.erp_leads for delete
  using (public.is_erp_admin());

-- 4. 컨텐츠 자산 카탈로그 (PPT · 미리캔버스 · 로보엠디 · CEA 표지 · ShopMy 카드뉴스 · 정물 사진)
create table if not exists public.erp_assets (
  id text primary key,
  biz text not null default 'gosutem',
  asset_type text not null default 'image' check (asset_type in ('ppt', 'image', 'video', 'banner', 'copy')),
  title text not null,
  thumb_url text not null default '',
  gdrive_path text not null default '',
  tags text[] not null default '{}',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_erp_assets_biz_type on public.erp_assets (biz, asset_type);

alter table public.erp_assets enable row level security;

drop policy if exists "erp_assets_select" on public.erp_assets;
create policy "erp_assets_select"
  on public.erp_assets for select
  using (true);

drop policy if exists "erp_assets_admin_write" on public.erp_assets;
create policy "erp_assets_admin_write"
  on public.erp_assets for all
  using (public.is_erp_admin())
  with check (public.is_erp_admin());

-- 5. 일별 합산 지표 · 퍼널 · 가설 검증 원장 (500MB 무료 용량 보호: 일별 합산 1행 + 90일 자동 정리)
create table if not exists public.erp_metrics (
  id bigint generated always as identity primary key,
  biz text not null default 'gosutem',
  metric_type text not null check (metric_type in ('event', 'hypothesis', 'funnel')),
  ref_id text not null,
  day date not null default (now() at time zone 'Asia/Seoul')::date,
  hit_count bigint not null default 1,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint uq_erp_metrics_daily unique (biz, metric_type, ref_id, day)
);

create index if not exists idx_erp_metrics_day_type on public.erp_metrics (metric_type, day);

alter table public.erp_metrics enable row level security;

drop policy if exists "erp_metrics_select" on public.erp_metrics;
create policy "erp_metrics_select"
  on public.erp_metrics for select
  using (true);

drop policy if exists "erp_metrics_admin_write" on public.erp_metrics;
create policy "erp_metrics_admin_write"
  on public.erp_metrics for all
  using (public.is_erp_admin())
  with check (public.is_erp_admin());

-- 익명 행동 지표 일별 합산 RPC (봇·새로고침에도 하루·지표당 최대 1행만 유지 + 90일 경과 이벤트 자동 정리)
create or replace function public.record_erp_metric(
  p_biz text,
  p_metric_type text,
  p_ref_id text,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_biz text := case when lower(trim(coalesce(p_biz, ''))) in ('gosutem', 'cea', 'blog', 'mkt', 'lab') then lower(trim(p_biz)) else 'gosutem' end;
  v_type text := case when lower(trim(coalesce(p_metric_type, ''))) in ('event', 'funnel') then lower(trim(p_metric_type)) else 'event' end;
  v_ref text := coalesce(nullif(left(trim(coalesce(p_ref_id, '')), 80), ''), 'unknown');
  v_day date := (now() at time zone 'Asia/Seoul')::date;
  v_pay jsonb := case when octet_length(coalesce(p_payload, '{}'::jsonb)::text) <= 2048 then coalesce(p_payload, '{}'::jsonb) else '{}'::jsonb end;
  v_id bigint;
  v_cnt bigint;
begin
  insert into public.erp_metrics (biz, metric_type, ref_id, day, hit_count, payload)
  values (v_biz, v_type, v_ref, v_day, 1, v_pay)
  on conflict (biz, metric_type, ref_id, day)
  do update set
    hit_count = public.erp_metrics.hit_count + 1,
    updated_at = now()
  returning id, hit_count into v_id, v_cnt;

  if v_cnt = 1 then
    delete from public.erp_metrics where metric_type = 'event' and day < (v_day - 90);
  end if;

  return jsonb_build_object('id', v_id, 'biz', v_biz, 'metric_type', v_type, 'ref_id', v_ref, 'day', v_day, 'hit_count', v_cnt);
end;
$$;

-- 관리자 수동 용량 정리 함수 (90일 초과 이벤트 + 만료 비회원 리드 삭제)
create or replace function public.prune_erp_storage()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_m integer := 0;
  v_l integer := 0;
begin
  if not public.is_erp_admin() then
    raise exception 'admin only';
  end if;

  delete from public.erp_metrics
   where metric_type = 'event'
     and day < ((now() at time zone 'Asia/Seoul')::date - 90);
  get diagnostics v_m = row_count;

  delete from public.erp_leads
   where expires_at is not null
     and expires_at < now();
  get diagnostics v_l = row_count;

  return jsonb_build_object('deleted_metrics', v_m, 'deleted_leads', v_l);
end;
$$;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.erp_workspaces to anon, authenticated;
grant select, insert, update, delete on public.erp_campaigns to anon, authenticated;
grant select, insert, update, delete on public.erp_leads to anon, authenticated;
grant select, insert, update, delete on public.erp_assets to anon, authenticated;
grant select, insert, update, delete on public.erp_metrics to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
grant execute on function public.record_erp_metric(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.prune_erp_storage() to authenticated;

-- 6. 기존 gosutem_preorders 리드 사업부(biz)별 무손실 멱등 이관 (원본 테이블 유지)
do $$
begin
  if to_regclass('public.gosutem_preorders') is not null then
    insert into public.erp_leads (
      lead_code, biz, form_id, kind, name, contact, email,
      utm_source, utm_campaign, saved_amount, status, payload, expires_at, created_at
    )
    select
      'PRE-' || lpad(p.id::text, 5, '0'),
      case
        when lower(trim(coalesce(p.interest_other, ''))) in ('gosutem', 'cea', 'blog', 'mkt', 'lab')
          then lower(trim(p.interest_other))
        when concat_ws(' ', p.interest_other, p.interest, p.utm::text) ~* '(cea|esg|ecovadis|기업교육|현대차|iso)'
          then 'cea'
        when concat_ws(' ', p.interest_other, p.interest, p.utm::text) ~* '(blog|블로그|쿠팡|최저가)'
          then 'blog'
        when concat_ws(' ', p.interest_other, p.interest, p.utm::text) ~* '(mkt|마케팅|인스타|릴스|shopmy|광고)'
          then 'mkt'
        when concat_ws(' ', p.interest_other, p.interest, p.utm::text) ~* '(lab|라이프핏|만렙|연구)'
          then 'lab'
        else 'gosutem'
      end,
      'FRM-PREORDER-MIG',
      case
        when concat_ws(' ', p.interest_other, p.interest, p.utm::text) ~* '(cea|esg|ecovadis|기업교육|현대차|iso)'
          then '기업문의'
        when p.open_bag then '창립고수지원'
        else '사전신청'
      end,
      coalesce(nullif(split_part(p.email, '@', 1), ''), 'pre_' || p.id::text),
      p.email,
      p.email,
      coalesce(p.utm ->> 'utm_source', ''),
      coalesce(p.utm ->> 'utm_campaign', ''),
      0,
      'migrated',
      jsonb_build_object(
        'source_table', 'gosutem_preorders',
        'orig_id', p.id,
        'open_bag', p.open_bag,
        'interest', p.interest,
        'interest_other', p.interest_other,
        'utm', p.utm
      ),
      null,
      coalesce(p.created_at, now())
    from public.gosutem_preorders p
    on conflict (lead_code) do nothing;
  end if;
end $$;
