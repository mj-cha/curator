# 고수하우스(GOSU-HOUSE) 전사 AI 업무 스튜디오 ERP DB 설계서 및 작업 지시서 v1.0

- 작성일: 2026-12-01
- 작성: 01 기획 CTO · 06 감사관 합동
- 대상 저장소: `C:\AI_Studio\ai-solution-studio` (라이브: `https://mj-cha.github.io/curator/ai-studio/`)
- 연동 저장소: 고수템 본체(`C:\Users\aweth\Documents\gosutem`) · CEA 교육(`cea-site`) · 단일 Supabase(`usirmfzwcetzfjjoogtt.supabase.co`)
- 상태: **1안 승인 · 3대 조건(관리자 이메일 화이트리스트 · 일별 합산 90일 정리 · 기존 리드 이관) 실서버 구축 및 PostgREST 실측 통과** (`dev` 반영 완료 · 라이브 배포 결재 대기)

---

## 1. 현행 ERP(`ai-solution-studio`) DB 미설계 진단 (실코드 전수 점검 결과)

현재 업무 스튜디오(`src/lib/erpDbBridge.js` 외 7개 모듈)를 점검한 결과 아래 4가지 구조적 공백이 확인되었습니다.

1. **전사 ERP 전용 서버 테이블 0개 (기기 내 `localStorage` 7종 분산 고립)**
   - 랜딩 편집본(`hfCards`), 20문항 설문(`hfForms`), 공통 브랜드·금지어(`gcBrands`), 102종 템플릿 허브(`contentStudioHub`), 정물 아카이브(`gosu_erp_photo_archive_v25`), 가설 판정표(`hypotheses`)가 모두 브라우저 기기 저장소에만 머물러 다른 PC·휴대폰에서 열면 작업 내역이 보이지 않습니다.
2. **신규 공개키(`sb_publishable_`) 인증 헤더 충돌 버그 (`erpDbBridge.js` 26줄)**
   - `Authorization: "Bearer " + cfg.anonKey`가 고정 전송되어, 현재 운영 중인 신규 공개키(`sb_publishable_...`) 입력 시 Supabase 서버가 잘못된 토큰으로 인식해 저장을 거부합니다 (`apikey` 단독 전송 + 로그인 세션 토큰 분기로 교정 필요).
3. **5대 사업부 리드가 고수템 사전신청 테이블 1곳에 혼재**
   - 고수템 사전신청, 창립 고수 지원, CEA 기업교육 문의, 블로그 최저가 알림이 모두 `gosutem_preorders` 테이블 하나에 섞이도록 임시 연결되어 사업부별 영업 파이프라인·상태 관리가 불가능합니다.
4. **UTM 단축주소·QR 전환율 및 설문 문항별 이탈률(`B-02`·`B-03`) 영구 적재 부재**
   - 새로고침이나 기기 변경 시 캠페인별 방문·클릭·제출 누적치와 가설(`H1~H3`) 실측 원장이 초기화됩니다.

---

## 2. 설계안 3종 비교 (선 합의 후 1안 코딩 원칙)

1. **1안 (추천 · 핵심 5테이블 하이브리드형 · 추가 과금 0원)**: 기존 Supabase(`usirmfzwcetzfjjoogtt`) 안에 `erp_` 접두사 5개 핵심 테이블만 신설해 `cea_*`(2개)·`gosutem_*`(5개)와 한 지붕으로 묶고, 검색·집계 기둥(`biz`, `status`, `slug`)은 정식 컬럼으로, 가변 블록은 `jsonb`로 담아 30초 안에 통제합니다.
2. **2안 (초경량 2테이블 통짜 문서형)**: `erp_store`(전체 설정 단일 JSON)와 `erp_leads`(고객 응답) 딱 2개 테이블만 두는 방식으로 구현은 가장 빠르나, 캠페인·템플릿이 늘어날 때 사업부별 조건 검색과 동시 편집에 취약합니다.
3. **3안 (정통 정규화 12테이블 분리형)**: 사업부·브랜드·랜딩·섹션·설문·문항·응답·UTM·이벤트·가설·템플릿·사진을 12개 외래키 테이블로 완전 분해하는 방식으로, 1인 창업 단계에서는 관리 복잡도가 과도합니다.

---

## 3. 추천 1안(`erp_` 핵심 5테이블) 상세 스키마 설계

기존 Supabase 프로젝트(`usirmfzwcetzfjjoogtt`) 내 `public` 스키마에 아래 5개 테이블을 추가합니다 (기존 `cea_*` 2개 + `gosutem_*` 5개와 이름 충돌 0건).

| 순번 | 테이블명 | 저장 대상 (역할) | 핵심 기둥 컬럼 + 가변 `jsonb` | 비로그인(`anon`) 보안(RLS) 규칙 |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `erp_workspaces` | 5대 사업부(`gosutem`·`cea`·`blog`·`mkt`·`lab`) 공통 브랜드 프로필·말투·영구 금지어·고정 고지문 | `id` (PK, 예: `gosutem`), `name`, `domain`, `brand_rules jsonb`, `updated_at` | 읽기 허용 (`select`), 쓰기·삭제는 로그인 관리자(`authenticated`) 전용 |
| **2** | `erp_campaigns` | 핸디핏 4단계 랜딩 페이지(21종+신규), 20문항 설문 폼 정의, UTM·QR 단축주소 | `id` (PK), `biz`, `kind` (`landing` / `form` / `utm`), `slug` (고유주소), `status`, `visit_cnt`, `submit_cnt`, `payload jsonb`, `updated_at` | 공개 캠페인(`status='live'`) 읽기 허용, 편집·삭제는 `authenticated` 전용 |
| **3** | `erp_leads` | 5대 사업부 통합 고객 응답·사전신청·창립고수·CEA 기업문의 원장 (`PL-WLSJNW` 준수) | `id` (PK), `lead_code` (`CUS-073`), `biz`, `form_id`, `kind`, `name`, `contact`, `email`, `utm_source`, `utm_campaign`, `saved_amount`, `status`, `payload jsonb`, `expires_at` (비회원 30일), `created_at` | **접수(`insert`)만 전체 허용**, 조회·수정·삭제는 **`authenticated` 전용** (개인정보 외부 열람 원천 차단) |
| **4** | `erp_assets` | 컨텐츠 스튜디오 102종+(PPT·미리캔버스·로보엠디·CEA 표지·ShopMy 카드뉴스·정물 사진·교정 원고) 메타 카탈로그 | `id` (PK), `biz`, `asset_type` (`ppt` / `image` / `video` / `banner` / `copy`), `title`, `thumb_url`, `gdrive_path`, `tags text[]`, `payload jsonb`, `updated_at` | 카탈로그 읽기 허용, 등록·수정·삭제는 `authenticated` 전용 |
| **5** | `erp_metrics` | 랜딩 구간별 도달률(`B-03`), 설문 문항별 이탈률(`B-02`), 가설 검증 판정표(`H1~H3`, `H-A~H-D`) 및 행동 이벤트 | `id` (PK), `biz`, `metric_type` (`event` / `hypothesis` / `funnel`), `ref_id` (`slug` 또는 `H1`), `day`, `payload jsonb`, `created_at` | 익명 이벤트 적재(`insert`) 허용, 가설 수정·삭제는 `authenticated` 전용 |

### 기존 시스템과의 자동 양방향 브리지 규칙
- `erp_leads`에 `biz = 'gosutem'` 사전신청이 들어오면 고수템 `#admin/customers`에서도 즉시 함께 조회되며, `biz = 'cea'` 기업문의는 CEA 상담 원장과 구분 코드(`biz`)로 분리 집계됩니다.
- Supabase 미연결 또는 오프라인 상태에서도 기존 브라우저 `localStorage`(`gosutem_unified_db_v1`) 폴백이 그대로 동작해 화면 멈춤이 0건입니다.

---

## 4. 작업 지시서 (결재 직후 실행 기준)

### 범위 (Scope)
1. `C:\AI_Studio\ai-solution-studio\supabase\schema.sql` 신설 (위 `erp_` 5대 테이블 + 인덱스 + RLS 보안 정책, 15KB 이하) 및 Supabase(`usirmfzwcetzfjjoogtt`) 실서버 즉시 생성·검증
2. `src/lib/erpDbBridge.js` 보강 (① `sb_publishable_` 키 호환 헤더 교정 ② 5대 테이블 실시간 동기화 함수 연결, 15KB 상한 초과 시 `src/lib/erpSupabaseClient.js`로 분리)
3. `src/boot.js` 로더 연결(분리 모듈 신설 시 1줄 추가) 및 `scripts/verify-studio.mjs` 통과 확인

### 하지 말 것 (Out of Scope)
- 다른 에이전트가 현재 미커밋 수정 중인 UI·에셋 파일(`src/components/sideNav.js`, `src/components/landingInspector.js`, `src/components/imageLibrary.js`, `src/components/shopmyCarousel.js` 등)은 절대 건드리지 않는다.
- 새 외부 npm 패키지(`@supabase/supabase-js` 등) 추가 금지 (표준 `fetch` + PostgREST 직결 유지).
- API 키·비밀번호를 코드·문서·커밋 어디에도 적지 않는다.
- `main` 브랜치 직접 푸시·머지 금지 (`dev` 브랜치 검증 후 대표님 승인 시에만 배포).

### 완료 조건 (Definition of Done)
1. Supabase 실서버에 `erp_workspaces`, `erp_campaigns`, `erp_leads`, `erp_assets`, `erp_metrics` 5개 테이블 생성 및 PostgREST HTTP `200`/`201` + 비로그인 `erp_leads` 무단 조회 차단(`[]`) 실측 통과
2. `ai-solution-studio` 전 파일 **15,360 bytes 이하** 유지 (`node scripts/verify-studio.mjs` FAIL 0건 · `cto-audit.mjs` FAIL 0건)
3. 업무 스튜디오 관제판(`#home` 단일 DB 패널)에서 Supabase 연결 상태 표시, 캠페인·고객 리드·가설 판정 실서버 저장·복원 및 CSV/JSON 내보내기 정상 작동 확인

---

## 5. [교차 검증 결과] (`cto-audit.mjs`)

- 실행 명령: `node C:/Users/aweth/.agents/scripts/cto-audit.mjs --dir C:/AI_Studio/ai-solution-studio --codex --timeout-ms 60000`
- 정량 감사 결과: **조건부 통과 (FAIL 0건 / WARN 2건 / PASS 5건)**
  - PASS 5건: 규칙 문서 경제성(2.2KB ≤ 12KB), 로그·큐 문서 20KB 이내, 전 소스 파일 15KB 상한 이내, 자동 검수 스크립트(`verify-studio.mjs`) 존재, 의존성 무결성 통과
  - WARN 2건 확인 및 설계 반영:
    1. 미커밋 변경 파일 13개 존재 → 본 작업 지시서의 '하지 말 것'에 명시해 타 작업 미커밋 UI·이미지 파일 수정 금지 및 DB 브리지(`src/lib/`) 단독 분리 적용
    2. `src/screens/` 내 JS 뷰 파일 존재 → 신규 DB 연동 로직은 반드시 `src/lib/`(`erpSupabaseClient.js` · `erpDbBridge.js`)와 `supabase/schema.sql`에만 배치
- Codex CLI 실행 상태 보고: 종료코드 `1` 오류 발생(경과 `7942ms` / 제한 `60000ms`, 원인: 로컬 Codex 설정 모델 `gpt-6.2-sol`이 ChatGPT 계정 모드에서 미지원됨). 규칙에 따라 숨기지 않고 오류 원인을 명시하며, 정량 감사 FAIL 0건 및 실코드 대조 검증을 완료함.
