/* 고수하우스(GOSU-HOUSE) 전사 AI 솔루션 ERP 스튜디오 v2.4 빌드·크기(15KB 상한)·핸디핏 3대 모듈 & 단일 DB 통합 검증 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { verifySupabase } from "./verify-supabase.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const MAX_BYTES = 15 * 1024;
let failCount = 0;

function checkDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "dist"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkDir(full);
    } else if (/\.(js|mjs|css|html|md|json|sql)$/.test(entry.name)) {
      const stat = fs.statSync(full);
      const rel = path.relative(rootDir, full);
      if (stat.size > MAX_BYTES) {
        console.error(`FAIL  [15KB 상한 초과] ${rel}: ${stat.size} bytes (${(stat.size / 1024).toFixed(2)} KB)`);
        failCount++;
      } else {
        console.log(`PASS  [크기 통과] ${rel}: ${stat.size} bytes (${(stat.size / 1024).toFixed(2)} KB)`);
      }
    }
  }
}

checkDir(rootDir);

const store = {};
const ctx = {
  window: {},
  document: { getElementById: () => null, addEventListener: () => {} },
  TextEncoder,
  Uint8Array,
  Uint32Array,
  DataView,
  localStorage: {
    getItem: (k) => store[k] || null,
    setItem: (k, v) => { store[k] = String(v); }
  },
  console
};
vm.createContext(ctx);
for (const rel of [
  "src/data/contentStudioPpt.js",
  "src/data/pptRealDecks.js",
  "src/data/contentStudioMiri.js",
  "src/data/contentStudioRobo.js",
  "src/data/robomdImageTemplates.js",
  "src/data/robomdPrompts30.js",
  "src/data/robomdPrompts30B.js",
  "src/data/robomdPrompts30C.js",
  "src/data/ceaCovers24.js",
  "src/data/ceaCovers24B.js",
  "src/data/shopmyDecksSeed.js",
  "src/data/robomdVideoTemplates.js",
  "src/data/robomdDesignTemplates.js",
  "src/data/handyfitLandings.js",
  "src/data/handyfitImported.js",
  "src/data/handyfitImportedB.js",
  "src/data/handyfitImportedC.js",
  "src/data/handyfitImportedD.js",
  "src/data/handyfitImportedE.js",
  "src/data/handyfitImportedF.js",
  "src/data/handyfitSectionsSeed.js",
  "src/data/handyfitFormsSeed.js",
  "src/data/handyfitGuideSeed.js",
  "src/data/handyfitReels4Sets.js",
  "src/data/handyfitReels4SetsB.js",
  "src/data/handyfitBrandScripts.js",
  "src/data/handyfitMetricsCopy.js",
  "src/data/erpFolderTreeSeed.js",
  "src/data/erpFolderTreeExtra.js",
  "src/lib/studioEngine.js",
  "src/lib/pptxAndApiEngine.js",
  "src/lib/erpSupabaseClient.js",
  "src/lib/erpDbBridge.js",
  "src/lib/formActions.js",
  "src/lib/shopmyTagMatcher.js",
  "src/components/shopmyCarousel.js",
  "src/components/csSlideDrawer.js",
  "src/components/contentStudioHub.js",
  "src/components/formBuilder.js",
  "src/components/formPublish.js",
  "src/components/landingInspector.js",
  "src/components/landingPanels.js",
  "src/components/landingModals.js",
  "src/components/landingShapes.js",
  "src/components/landingCanvas.js",
  "src/components/landingBuilder.js",
  "src/components/landingActions.js",
  "src/components/contentPlanView.js",
  "src/components/guideAndContent.js",
  "src/components/erpFolderTree.js",
  "src/data/imageLibrary.js",
  "src/components/imageLibrary.js",
  "src/components/sideNav.js"
]) {
  const code = fs.readFileSync(path.join(rootDir, rel), "utf8");
  vm.runInContext(code, ctx, { filename: rel });
}

const R = ctx.window.GOSU_ROBOMD_DATA;
const H = ctx.window.GOSU_HANDYFIT_DATA;
const S = ctx.window.GOSU_HF_SEED;
const CS = ctx.window.GOSU_CS_HUB;
const BIZ = ctx.window.GOSU_BIZ_UNITS;
const FB = ctx.window.GOSU_FORM_BUILDER;
const LB = ctx.window.GOSU_LANDING_BUILDER;
const GC = ctx.window.GOSU_GUIDE_CONTENT;
const GS = ctx.window.GOSU_GUIDE_SEED;
const PPTX = ctx.window.GOSU_PPTX_API;
const DB = ctx.window.GOSU_ERP_DB;

assert.equal(BIZ.length, 6, "고수하우스 전사 5대 사업부 + 전체 통합(6개 탭) 로드 확인");
assert.equal(ctx.window.GOSU_CS_PPT_REAL.length, 27, "실제 PPT/PPTX 27종 로드 확인");
assert.equal(ctx.window.GOSU_CS_PPT_REAL.every((x) => x.driveId && x.driveSlidesUrl), true, "실제 PPT 27종 구글 슬라이드·드라이브 공식 뷰어 직결 확인");
const drawerHtml = ctx.window.GOSU_CS_DRAWER.renderDrawer(ctx.window.GOSU_CS_PPT_REAL[0], {});
assert.ok(drawerHtml.includes("16 / 9") && drawerHtml.includes("docs.google.com/presentation/d/"), "PPT 뷰어: 16:9 비율 및 공식 벡터 뷰어 렌더링 확인");
assert.equal(ctx.window.GOSU_HF_IMPORTED.list.length, 21, "핸디핏 실제 생성 랜딩 21종 임포트 확인");
assert.equal(ctx.window.GOSU_HF_IMPORTED.images.length, 44, "핸디핏 실사 44장 임포트 확인");
assert.ok(ctx.window.GOSU_SIDE_NAV, "좌측 접이식 사이드바 모듈 로드 확인");
assert.ok(CS.loadCatalog().length >= 120, "컨텐츠 스튜디오 실제 PPT 포함 전체 카탈로그 로드 확인");
assert.equal(R.imageTemplates.length, 66, "전사 AI 이미지 12선 + 로보엠디 30종 + CEA 표지 24종(총 66종) 로드 확인");
assert.equal(H.landingPresets10.length, 10, "핸디핏 랜딩 10선 로드 확인");
assert.ok(LB && typeof LB.render === "function", "landingBuilder.js 로드 확인");
const BAN_RE = /\uC0DD\uC874|\uD544\uC218|\uAFC0\uD15C|\uAC15\uCD94|\uB300\uBC15|\uBB34\uC870\uAC74|\uB9D1\uC740 \uACE0\uB515/;
assert.equal(ctx.window.GOSU_SHOPMY_DECKS.length, 3, "ShopMy 카드뉴스 3대 덱 로드 확인");
assert.ok(ctx.window.GOSU_SHOPMY_CAROUSEL && typeof ctx.window.GOSU_SHOPMY_CAROUSEL.render === "function", "ShopMy 캐러셀 렌더러 로드 확인");
for (const df of ["src/data/handyfitImported.js","src/data/handyfitImportedB.js","src/data/handyfitImportedC.js","src/data/handyfitImportedD.js","src/data/handyfitImportedE.js","src/data/handyfitImportedF.js","src/data/handyfitLandings.js","src/data/handyfitGuideSeed.js","src/data/handyfitReels4Sets.js","src/data/handyfitReels4SetsB.js","src/data/handyfitBrandScripts.js","src/data/handyfitMetricsCopy.js","src/components/contentPlanView.js","src/data/robomdPrompts30.js","src/data/robomdPrompts30B.js","src/data/robomdPrompts30C.js","src/data/ceaCovers24.js","src/data/ceaCovers24B.js","src/data/shopmyDecksSeed.js","src/components/shopmyCarousel.js"]) {
  assert.equal(BAN_RE.test(fs.readFileSync(path.join(rootDir, df), "utf8")), false, `금지어 0건 확인: ${df}`);
}
for (const slug of ["gosutem-swim-skip3", "gosutem-swim-ab01", "gosutem-swim-budget5", "gosutem-swim-expert10"]) {
  const row = ctx.window.GOSU_HF_IMPORTED.bySlug[slug];
  assert.ok(row && row.publicUrl === `https://www.handyfit.kr/p/${slug}`, `실게시 랜딩 공개 주소 확인: ${slug}`);
  assert.equal(JSON.stringify(row).includes("…"), false, `실게시 랜딩 말줄임 잘림 0건 확인: ${slug}`);
}
const hf8Codes = ["7744e6ee", "3b74f845", "da33e42e", "80e711cc", "a4ae50d9", "3a0b374d", "77bf4bd2", "d206b915"];
for (const code of hf8Codes) {
  assert.ok(H.utmLinks.some((u) => u.shortUrl === `https://www.handyfit.kr/l/${code}`), `핸디핏 v2.0 UTM 8종 확인: ${code}`);
}
assert.equal(GS.gosuReelSets.length, 4, "릴스 4세트 대본·촬영가이드 로드 확인");
assert.equal(GS.gosuMetaAds4.length, 4, "메타 광고 카피 4세트 로드 확인");

/* 1. landingBuilder.js & landingInspector.js & landingModals.js (7그룹 25배치 · 6대 모달 · AI 다시쓰기) 검증 */
assert.equal(S.LAYOUT_GROUPS.length, 7, "랜딩 빌더: 배치 비주얼 팝오버 7대 카테고리(25개 배치) 로드 확인");
const totalLayouts = S.LAYOUT_GROUPS.reduce((acc, g) => acc + g.items.length, 0);
assert.equal(totalLayouts, 25, "랜딩 빌더: 핸디핏 25종 전체 배치 모양 로드 확인");
assert.equal(S.STYLE_PRESETS_8.length, 8, "랜딩 빌더: 페이지 전체 설정 스타일 프리셋 8종 로드 확인");
assert.equal(S.COLOR_PRESETS_12.length, 12, "랜딩 빌더: 페이지 전체 설정 컬러 프리셋 12종 로드 확인");
assert.equal(S.ADD_PURPOSES_8.length, 8, "랜딩 빌더: 섹션 추가 2단계 모달 8대 목적 로드 확인");
assert.equal(S.LANG_15.length, 15, "랜딩 빌더: 다국어 번역본 15개 언어 시드 로드 확인");
assert.equal(S.AI_DIRECTIONS.length, 4, "랜딩 빌더: AI로 다시 쓰기 4대 방향(고객 장면/숫자/항목별/더 짧고 세게) 로드 확인");
const secs = S.createSections(H.landingPresets10[0]);
assert.ok(secs.length >= 10, "랜딩 빌더: 기본/임포트 섹션 10개 이상 및 카드 구조 생성 확인");
const inspHtml = S.renderInspector(secs[1], { showLayoutPopover: true, showAiRewriteDrawer: true, aiRewriteDir: "scene", aiQuota: 10, aiDoneBadge: true });
assert.ok(inspHtml.includes("고객의 고민에 맞는 모양") && inspHtml.includes("어떤 방향으로 다시 쓸까요?"), "랜딩 빌더: 배치 비주얼 팝오버 및 AI 다시쓰기 드로어 렌더링 확인");
const slideInspHtml = S.renderInspector({ ...secs[1], layout: "사진 슬라이드", slideShape: "한 장씩", slideAuto: "3초" }, {});
assert.ok(slideInspHtml.includes("옆 사진 보이기") && slideInspHtml.includes("자동으로 넘기기"), "랜딩 빌더: 사진 슬라이드 선택 시 모양·자동넘김 동적 컨트롤 노출 확인");
const rootInspHtml = S.renderInspector(secs[1], { inspectTarget: "root" });
assert.ok(rootInspHtml.includes("스타일 프리셋 (8종)") && rootInspHtml.includes("메인 컬러 프리셋 (12종)"), "랜딩 빌더: 상위 < 페이지 설정 루트 패널 렌더링 확인");
const topNavInspHtml = S.renderInspector(secs[1], { inspectTarget: "topnav", sections: secs, title: "고수템" });
assert.ok(topNavInspHtml.includes("메뉴 막대") && topNavInspHtml.includes("로고"), "랜딩 빌더: 상단 메뉴 전용 설정 패널 렌더링 확인");
const MOD = ctx.window.GOSU_LANDING_MODALS;
assert.ok(MOD.renderAllModals({ showAddSecModal: true, addSecStep: 1 }, secs[1], {}).includes("8가지 목적"), "랜딩 빌더: + 섹션 추가 2단계 모달 렌더링 확인");

/* 2. formBuilder.js (20문항 노코드 폼 빌더 & 이탈 분석 L-B02) 검증 */
const mockState = { selectedLandingId: "LND-04" };
FB.ensureData(mockState, H);
assert.equal(mockState.hfSites.length, 3, "폼 빌더: 멀티 홈페이지 3종(고수템·CEA·큐레이터) 로드 확인");
const dropStats = FB.calcFormDropoff(mockState.hfForms[0]);
assert.equal(dropStats.length, 5, "폼 빌더: 문항별 이탈률(L-B02) 계산 확인");
assert.equal(dropStats[3].warn, true, "폼 빌더: Q4 연락처 문항(33.5% 이탈) 20% 초과 병목 경고(L-B02) 자동 감지 확인");
const step3Html = FB.renderStep3Form({ ...mockState, hfFormTab: "results" }, H);
assert.ok(step3Html.includes("실시간 막대그래프") && step3Html.includes("병목 경고"), "폼 빌더: 설문 결과 탭 실시간 이중 막대그래프 렌더링 확인");

/* 3. guideAndContent.js (5단계 시작 가이드 & 4탭 콘텐츠 기획·촬영가이드 PDF) 검증 */
GC.ensureGuideState(mockState);
assert.equal(GS.guideSteps.length, 5, "가이드 모듈: 핸디핏 5단계 접이식 시작 가이드(11+7+2+4+3=27세부단계) 로드 확인");
assert.equal(mockState.gcBrands.length, 4, "가이드 모듈: 전사 공통 브랜드 프로필 DB 4종 로드 확인");
assert.equal(GS.imagePickerCatalog.length, 20, "공통 정물 이미지 피커: 유튜버 6종 + 핸디핏 실사 14종 카탈로그 20종 로드 확인");
const shootPdfHtml = GC.exportShootingGuidePdf(mockState.gcBrands[0], mockState.gcScripts["BRD-GOSU"]);
assert.ok(shootPdfHtml.includes("CUT 01") && shootPdfHtml.includes("window.print"), "가이드 모듈: 컷별 촬영가이드 인쇄용 PDF/HTML 시트 생성 확인");
const cpHtml = ctx.window.GOSU_CONTENT_PLAN_VIEW.renderContent4Tabs({ ...mockState, gcContentTab: "meta" }, mockState.gcBrands[0], mockState.gcScripts["BRD-GOSU"]);
assert.ok(cpHtml.includes("3b74f845") && cpHtml.includes("80e711cc") && cpHtml.includes("3a0b374d"), "콘텐츠 기획: 메타 광고 4세트 실UTM 렌더링 확인");

/* 4. erpDbBridge.js (고수템 Admin.jsx #admin/customers 단일 고객원장 & PPTX) 검증 */
const beforeCnt = DB.getCustomers().length;
const addedRow = DB.addCustomerResponse({ formId: "FRM-GOSU-01", biz: "gosutem", contact: "010-1234-5678", summary: "단위 테스트 응답" }, H);
assert.equal(DB.getCustomers().length, beforeCnt + 1, "단일 DB 브리지: 설문 응답이 #admin/customers 원장에 즉시 적재됨 확인");
assert.equal(addedRow.kind, "사전신청", "단일 DB 브리지: Admin.jsx Customers 컴포넌트 호환 kind 필드 확인");
const sampleDeck = CS.loadCatalog()[0];
const slides = ctx.window.GOSU_CS_DRAWER.getSlides(sampleDeck);
const pptxBytes = PPTX.buildPptxUint8Array(sampleDeck, slides, "고수템 2R 발표안");
assert.equal(pptxBytes[0], 0x50, "PPTX 엔진: OpenXML ZIP 시그니처 확인");

/* 5. erpFolderTree.js (고수하우스 전사 내부 폴더 트리 & 고수템 핸디핏 사진 아카이빙 내부 접근) 검증 */
const FT = ctx.window.GOSU_FOLDER_TREE;
const FTS = ctx.window.GOSU_FOLDER_TREE_SEED;
assert.equal(FTS.TREE_NODES.length, 5, "폴더 트리: 고수하우스(회사) 산하 5대 내부 업무 루트(00.공통/01.고수템/02.CEA/03.콘텐츠정기발행/04.대학원·다운로드) 로드 확인");
assert.equal(FTS.TREE_NODES[1].children.length, 9, "폴더 트리: 고수템(@ GOSUTEM) 9대 표준 번호 트리(00~07, 99) 로드 확인");
const hfFolder = FT.findFolderById("gosu-06-handyfit");
assert.equal(hfFolder.isPhotoArchive, true, "사진 아카이빙: 고수템 06. 마케팅_채널_콘텐츠 > 01_핸디핏_랜딩_사진아카이빙 내부 직결 확인");
assert.equal(hfFolder.photoGallery.length, 8, "사진 아카이빙: 핸디핏 실물 플랫레이 생성 이미지 8종 내부 갤러리 로드 확인");
const archivedItem = FT.archiveCurrentHandyfitToGosu(mockState, H);
assert.ok(archivedItem.stdName.includes("v2.1(2026."), "네이밍 규칙: 핸디핏 실시간 아카이빙 시 v1.x(2026.xx.xx) 표준 네이밍 자동 부여 확인");

verifySupabase(rootDir, ctx, store);

console.log("PASS  [핸디핏 3대 빌더 + 좌측 네비게이션 내부 폴더 트리·사진 아카이빙 + #admin 단일 DB 통합 테스트] ALL PASS");

if (failCount > 0) {
  console.error(`검증 실패: ${failCount}건`);
  process.exit(1);
}
console.log("ALL ERP STUDIO v2.6 VERIFICATION PASSED (FAIL 0)");