# 고수하우스 AI 업무 스튜디오 v3.0 — 매니패스트(Manyfast) ERP 감리 및 핸드오프 명세

- 기준 프로젝트: Manyfast `c7f85ba4-f6b1-438a-b1a4-11c1e94500f6` (`고수하우스 AI 업무 스튜디오 v3.0`)
- 작성일: 2026-11-30
- 상태: PRD 미결 검토 3건(`target`, `success`, `attribute`) 승인 완료 · 신규 상세 스펙 4건(`S-POSCBI`, `S-BVIAPU`, `S-YQBQYO`, `S-KANYTQ`) 승인 완료 · 전사 정책 3건(`PL-SLOEPF`, `PL-ATZRJH`, `PL-WLSJNW`) 등록 완료

---

## 1. 매니패스트 구조 진단으로 적발·수정 완료한 ERP 결함 5건

1. **사이드바 메뉴 미표시 결함 (`boot.js` 누락)**
   - 원인: `src/boot.js` 순차 로더에 `components/sideNav.js`가 빠져 좌측 `<aside id="side-nav-mount">`가 빈 화면으로 출력됨.
   - 조치: `src/boot.js?v=28`에 `components/sideNav.js`를 `screens/studioApp.js` 직전에 추가해 좌측 접이식 내비게이션과 활성 동기화 복원 (`S-KANYTQ`).
2. **상단 사업부 바 톤 불일치 (다크 라임 vs 핸디핏 라이트)**
   - 원인: `src/styles/studio.css` `.erp-biz-bar`가 어두운 `--dark` / `--lime` 색상으로 남아 핸디핏 화이트/블루 톤과 충돌함.
   - 조치: `#FFFFFF` 배경, `#E2E8F0` 테두리, `#2563EB` 활성 칩(화이트·블루)으로 전면 통일 (`S-KANYTQ`).
3. **Baze PPT / 로컬 PPTX 실제 파일 미리보기 미작동**
   - 원인: `thumbs/ppt/decks.json`에서 `src/data/pptRealDecks.js`가 생성되지 않았고, 전부 `local_pptx`로만 잡혀 Baze PPT 탭에 실물 슬라이드가 안 보임.
   - 조치: PowerPoint COM으로 추출한 27개 덱 JPG(`thumbs/ppt/real-01~real-27`)를 `pptRealDecks.js`(Baze 5종 + 로컬 PPTX 22종, 6,125B)로 연결하고, 원본 `decks.json`은 저장소 외부 `scratch/`로 분리해 15KB 상한 충족 (`S-YQBQYO`).
4. **핸디핏 실데이터·실사 이미지 44장 & 유튜버 누끼 6종 미탑재**
   - 원인: 핸디핏 실제 랜딩 21종과 이미지 44장이 브라우저 추출 JSON에만 머물러 있고, `landingInspector.js`가 `thumbs/` 경로를 SVG 대용품으로 덮어쓰고 있었음.
   - 조치: 핸디핏 21종(`handyfitImported.js`~`F.js`, 각 14.5KB 이하) + 44장 실사(`thumbs/handyfit/`) + 0바이트 `hf-hero-04-glasses.webp` 복구 + 유튜버 무테두리 누끼 플랫레이 6종(`thumbs/youtubers/yt01~yt06`, 흰 용기 보존·깨진 기호·금지어 제거)을 스튜디오 정물함 20선과 캔버스에 직결 (`S-POSCBI`, `PL-ATZRJH`).
5. **15KB 파일 크기 상한 위반 위험 차단**
   - 조치: 모든 `.js/.mjs/.css/.html/.md/.json` 파일을 15,360B 이하로 유지하며, 임포트 데이터·변환 헬퍼를 청크 분할(`verify-studio.mjs` 및 `cto-audit.mjs` 자동 검증) (`PL-SLOEPF`).

---

## 2. 매니패스트 등록 스펙 & 정책 요약 (개발·QA 기준)

| 구분 | ID | 항목명 | 상위 | 주요 내용 |
| :--- | :--- | :--- | :--- | :--- |
| PRD | `overview`~`success` | PRD 4대 영역 전체 승인 | - | `target`, `success`, `attribute` 승인 완료 |
| Spec | `S-POSCBI` | 실사 정물함(유튜버 6종·핸디핏 8종) 이미지 선택 및 실시간 캔버스 교체 | `F-UDBOIL` | 20종 정물 썸네일 그리드 선택·로컬 저장 |
| Spec | `S-BVIAPU` | 다국어 15개 언어 번역본 선택 및 단독 HTML 내보내기 | `F-KZADZD` | 15개 국어 전환 및 `curator-p-<slug>.html` 다운로드 |
| Spec | `S-YQBQYO` | 실제 PPT/PPTX 27종 장표 JPG 미리보기 및 로컬 파일 열기 연결 | `F-DIZCHJ` | Baze 5종 + 로컬 22종 실제 JPG 슬라이드 드로어 |
| Spec | `S-KANYTQ` | 사이드바 접이식 메뉴(sideNav) 및 화이트·블루 사업부 바 연동 | `F-BNPQKM` | 212px/60px 접이식 좌측 바 + 화이트/블루 칩 |
| Policy | `PL-SLOEPF` | [PL-01] 전사 소스코드·데이터 파일 15KB 상한 및 분할 규칙 | 전사 | 전 파일 15,360B 초과 금지 및 초과 시 빌드 FAIL |
| Policy | `PL-ATZRJH` | [PL-02] 인물 0% 정물 가이드 및 영구 금지어 6종 자동 정화 정책 | 전사 | 6대 금지어·특정 폰트 0건 자동 정제 |
| Policy | `PL-WLSJNW` | [PL-03] 무가입 1초 저장 블록 및 단일 고객원장 동기화 정책 | 전사 | `#admin/customers` 단일 원장 즉시 적재·이탈 20% 경고 |

---

## 3. 대표이사(MJ) 결재 완료된 5대 의사결정 사항 (v2.9 구현 완료)

매니패스트 미결 5건이 모두 **1번 추천안으로 확정 및 스튜디오 코드·Manyfast에 반영 완료**되었습니다:

1. **[이미지 오류 처리 · `S-POSCBI` 확정]** 로컬 실사 이미지 404/0바이트 시 `대표 정물 이미지(hf-hero-skip3.png)로 자동 대체` (`landingShapes.js`·`landingModals.js`·`erpFolderTree.js`)
2. **[15개 언어 번역 방식 · `S-BVIAPU` 확정]** `무료 정적 다국어 시드팩(15개국어, 외부 API 과금 0원)`으로 히어로·CTA 즉시 전환 및 `<html lang>` 내보내기 (`formActions.js`·`formPublish.js`·`landingCanvas.js`)
3. **[로컬 PPTX 원본 열기 · `S-YQBQYO` 확정]** `JS 재생성 .pptx 다운로드 + 원본 G드라이브 파일 경로 1초 복사 버튼` 병행 제공 (`csSlideDrawer.js`·`contentStudioHub.js`)
4. **[첫 진입 사이드바 · `S-KANYTQ` 확정]** `기본 212px 펼침 상태` 유지 및 사용자 접기 상태 기억 (`sideNav.js`)
5. **[비회원 1초 저장 데이터 보존 · `PL-WLSJNW` 확정]** `브라우저 로컬 30일 보존 후 자동 정리(pruneExpiredGuests)` 구현 완료 (`erpDbBridge.js`)
