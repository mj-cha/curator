/* 고수하우스 ERP v4.0 운영·직원(12명)·프로젝트(5대 사업부)·클로드/에이전트 아티팩트·결재함 실데이터 (15KB 이하) */
window.GOSU_OPS_SEED = (function () {
  var employees = [
    { id: "01", role: "기획 CTO·수행비서", call: "비서, CTO", duty: "전사 아키텍처·총괄 순서 조율·대표 보고", status: "가동", card: "01-cto.md" },
    { id: "02", role: "디자이너 CDO", call: "CDO", duty: "카드뉴스·PPT 발표장표·마케팅 그래픽", status: "가동", card: "02-designer.md" },
    { id: "03", role: "수석 에디터", call: "에디터", duty: "03-A 재무·논문 / 03-B 사업계획·IR / 03-C 마케팅", status: "가동", card: "03-editor.md" },
    { id: "04", role: "쇼츠 PD", call: "쇼츠 PD", duty: "릴스·쇼츠 컷 구성·촬영표·자막 설계", status: "대기", card: "04-shorts-pd.md" },
    { id: "05", role: "SEO·논문 리서처", call: "리서처", duty: "네이버 실측 검색·학술 SLR·경쟁사 분석", status: "가동", card: "05-researcher.md" },
    { id: "06", role: "감사관", call: "감사관", duty: "15KB 상한·금지어·교차검증·QA 0건 게이트", status: "가동", card: "06-auditor.md" },
    { id: "07", role: "프로덕트 UI/UX", call: "디자이너, UX", duty: "고수템·ERP 화면 설계·매니패스트 동선", status: "가동", card: "07-uiux-designer.md" },
    { id: "08", role: "닥터 (만렙탐구)", call: "닥터", duty: "심리·건강·습관교정·만렙탐구 전담", status: "가동", card: "08-psych-care.md" },
    { id: "09", role: "크리에이티브 CD", call: "아인, CD", duty: "캠페인 컨셉·매거진·PT 승부수 기획", status: "가동", card: "09-cd.md" },
    { id: "10", role: "경영지원·SOP", call: "행정실장", duty: "절차서·폴더 위생·온보딩·정산 대조", status: "가동", card: "10-ops-admin.md" },
    { id: "11", role: "고객경험 파트너", call: "파트너", duty: "고객 문제 비판 검증·사지 마세요 11/25 기준", status: "가동", card: "11-cx-strategy-partner.md" },
    { id: "12", role: "사업·IR 컨설턴트", call: "컨설턴트", duty: "마스터 풀보고서↔8쪽 양식 격리 게이트키퍼", status: "가동", card: "12-bizplan-consultant.md" }
  ];

  var handoffs = [
    { at: "2026-12-03 00:51", who: "01·06 합동", tool: "Antigravity", status: "완료", task: "2R 개발지시서 v1.1·Full 마스터 v3.6·시안C v5.0·웹앱 시연(curator/v3) 배포 완료", next: "12/3 본선 발표 후 Q70~Q72 착수" },
    { at: "2026-12-03 00:41", who: "전직원 합동", tool: "Antigravity", status: "완료", task: "고수템 가치·안목 프레이밍 전직원 검토 의견서 v1.0 작성(3건 수정 대기)", next: "대표님 결재 후 v3.7·시안C 반영" },
    { at: "2026-12-02 23:59", who: "02·03·06", tool: "Antigravity", status: "완료", task: "프로틴원 7종 및 PC 본체·노트북 비교 카드뉴스·유튜브 브리핑 16장 완결", next: "업로드 채널 발행" },
    { at: "2026-12-02 23:12", who: "03-A·06", tool: "Antigravity", status: "완료", task: "연세대 녹색금융연구 v10·ESG v7 카피킬러 학술 방어 스킬·가드 완결", next: "12/4(금) 18:00 제출" },
    { at: "2026-12-02 21:13", who: "01·03-C·08", tool: "Antigravity", status: "완료", task: "컨설짱트 블로그 3편 모바일 가독성·1클릭 AI 자동입력 v6.0 라이브 반영", next: "레딧 로그인 후 영문 글 게시" },
    { at: "2026-12-02 13:17", who: "01 기획 CTO", tool: "Antigravity", status: "완료", task: "고수하우스 ERP 브랜드 파비콘(gh)·실시간 DB 5테이블(Supabase) 구축 완료", next: "ERP v4.0 6대 기둥 라이브 배포" }
  ];

  var projects = [
    {
      id: "PRJ-GOSU", biz: "gosutem", name: "고수템 (입문자 안목 플랫폼)", stage: "모두의창업 2R · 12/3 IR 발표", progress: 84,
      liveUrl: "https://mj-cha.github.io/curator/v3/",
      altUrl: "https://www.handyfit.kr/p/gosutem-swim-skip3",
      drivePath: "G:\\내 드라이브\\@ GOSUTEM\\00. 마스터_기획_ADR",
      milestone: "12/3 스타캐스팅 발표 완료 → Q70~Q72 착수",
      todos: [
        { id: "T1", text: "12/3 스타캐스팅 본선 발표 (시안C v5.0)", done: false },
        { id: "T2", text: "매니패스트 고수템 수수료 3.3%·절감액 정합", done: true },
        { id: "T3", text: "네이버 쇼핑 API 참고가 일괄 갱신 (Q72)", done: false }
      ]
    },
    {
      id: "PRJ-CEA", biz: "cea", name: "CEA 기업교육 (ESG · EcoVadis)", stage: "B2B 12과정·제안 리드 수집", progress: 72,
      liveUrl: "https://www.handyfit.kr/p/cea-esg-12",
      altUrl: "https://mj-cha.github.io/curator/ai-studio/",
      drivePath: "G:\\내 드라이브\\03. 업무\\2026. CEA",
      milestone: "현대차·협력사 EcoVadis 실무 과정 수주 파이프라인",
      todos: [
        { id: "T4", text: "표지 24종 실DB 카탈로그 동기화", done: true },
        { id: "T5", text: "기업 담당자 사전 진단 설문 UTM 배포", done: false }
      ]
    },
    {
      id: "PRJ-BLOG", biz: "blog", name: "컨설짱트 블로그 · 쿠팡파트너스", stage: "모바일 v6.0 · 유튜브 3분 브리핑", progress: 78,
      liveUrl: "https://m.blog.naver.com/consulzzant/224499183705",
      altUrl: "https://www.instagram.com/consulzzant/",
      drivePath: "G:\\내 드라이브\\03. 업무\\2026 쿠팡파트너스",
      milestone: "모바일 빈줄 22개·1클릭 AI 자동입력 링크 정착",
      todos: [
        { id: "T6", text: "프로틴원·경량노트북 4K 슬라이드 업로드", done: false },
        { id: "T7", text: "ShopMy 5장 카드뉴스 @gosutem 연동", done: true }
      ]
    },
    {
      id: "PRJ-MKT", biz: "mkt", name: "마케팅·SNS (ShopMy · 릴스 · 얼굴고정)", stage: "MJ 얼굴고정 마스터팩 5종 가동", progress: 80,
      liveUrl: "https://mj-cha.github.io/gosutem-pages/",
      altUrl: "https://chatgpt.com/settings/personalization",
      drivePath: "G:\\내 드라이브\\@ GOSUTEM\\06. 마케팅_채널_콘텐츠",
      milestone: "5각도 얼굴고정 + 15개 품목 직결 랜딩 전환",
      todos: [
        { id: "T8", text: "SWIM-01 / DAWN-02 / SKIN-03 캡션 발행", done: true },
        { id: "T9", text: "9:16 릴스 3컷 테스트 시트 실촬영", done: false }
      ]
    },
    {
      id: "PRJ-LAB", biz: "lab", name: "연세대 대학원 · 만렙탐구 연구", stage: "기말 논문 마감 · 카피킬러 방어", progress: 68,
      liveUrl: "https://scholar.google.com",
      altUrl: "https://mj-cha.github.io/curator/ai-studio/",
      drivePath: "G:\\내 드라이브\\02. Study_Yonsei\\4. 종합시험_및_참고준비_20261123",
      milestone: "12/4 녹색금융연구 v10 → 12/10 ESG v7 제출",
      todos: [
        { id: "T10", text: "12/4(금) 18:00 녹색금융연구 v10 최종 제출", done: false },
        { id: "T11", text: "12/5(토) 09:00 공동연구 발표 & 교수 면담", done: false },
        { id: "T12", text: "12/10(목) 18:00 ESG통합지속가능투자 v7 제출", done: false }
      ]
    }
  ];

  var artifacts = [
    { id: "ART-01", kind: "웹앱·시연", biz: "gosutem", title: "고수템 시연 웹앱 v3 (라이브)", date: "2026-12-03", webUrl: "https://mj-cha.github.io/curator/v3/", drivePath: "C:\\Users\\aweth\\Documents\\curator\\v3\\index.html", note: "물어보고 고수템 얻고 · 대표 시연용" },
    { id: "ART-02", kind: "클로드", biz: "gosutem", title: "고수템 사업화 맵 (Claude 아티팩트)", date: "2026-11-30", webUrl: "https://claude.ai/artifact/9KQ7bje3a9EXoxYqtPGvA1", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\00. 마스터_기획_ADR", note: "기존 클로드 대화에서 제작한 전체 사업화 지도" },
    { id: "ART-03", kind: "사업계획·IR", biz: "gosutem", title: "고수템 Full 마스터 사업계획서 v3.6", date: "2026-12-03", webUrl: "https://app.notion.com/p/4298cc954a0a817b9ae1f52cc1229d7c", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\00. 마스터_기획_ADR\\고수템_Full_마스터_사업계획서_v3.6(2026.12.03).md", note: "비즈포지 3차·특허 임시출원 정합 반영 정본" },
    { id: "ART-04", kind: "사업계획·IR", biz: "gosutem", title: "스타캐스팅 12/3 발표자료 시안C v5.0", date: "2026-12-03", webUrl: "https://app.notion.com/p/4298cc954a0a817b9ae1f52cc1229d7c", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\06. 마케팅_채널_콘텐츠\\03_PPT_발표장표_산출물\\고수템_발표PPT_시안C_스크린샷노출_글자완본_v5.0(2026.12.02).pptx", note: "13장 완결(본편 10 + 부록 3) · 12/3 본선용" },
    { id: "ART-05", kind: "사업계획·IR", biz: "gosutem", title: "가치·안목 프레이밍 전직원 의견서 v1.0", date: "2026-12-03", webUrl: "", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\00. 마스터_기획_ADR\\고수템_가치안목프레이밍_전직원검토의견서_v1.0(2026.12.03).md", note: "할인 프레임 → 가치·안목 프레임 전환 5대 수정안" },
    { id: "ART-06", kind: "웹앱·시연", biz: "gosutem", title: "핸디핏 대표 표준 랜딩 (gosutem-swim-skip3)", date: "2026-11-28", webUrl: "https://www.handyfit.kr/p/gosutem-swim-skip3", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\06. 마케팅_채널_콘텐츠\\01_핸디핏_랜딩_사진아카이빙", note: "실게시 10종 중 대표 표준 랜딩 (영구 88크레딧)" },
    { id: "ART-07", kind: "블로그·마케팅", biz: "mkt", title: "MJ 얼굴고정 마스터팩 5종 (에디토리얼·릴스)", date: "2026-12-01", webUrl: "https://chatgpt.com/settings/personalization", drivePath: "G:\\내 드라이브\\@ GOSUTEM\\06. 마케팅_채널_콘텐츠\\06_MJ_얼굴고정_마스터팩(2026.12.01)", note: "5각도 원본·참고사진 2장·Gemini/Nano Banana 프롬프트" },
    { id: "ART-08", kind: "블로그·마케팅", biz: "blog", title: "컨설짱트 모바일 블로그 v6.0 (최신 3편)", date: "2026-12-02", webUrl: "https://m.blog.naver.com/consulzzant/224499183705", drivePath: "G:\\내 드라이브\\03. 업무\\2026 쿠팡파트너스", note: "1클릭 AI 자동입력 링크 14개 실측 검증 완료" },
    { id: "ART-09", kind: "블로그·마케팅", biz: "blog", title: "프로틴원 7종 · 노트북비교 4K 카드·슬라이드", date: "2026-12-02", webUrl: "", drivePath: "G:\\내 드라이브\\03. 업무\\2026 쿠팡파트너스\\프로틴원\\카드_유튜브_에셋_v1", note: "4:5 카드 2장 + 16:9 브리핑 6장 각 8종" },
    { id: "ART-10", kind: "연구·교육", biz: "lab", title: "만렙탐구 습관교정 · 김주환 이면소통 로드맵", date: "2026-12-02", webUrl: "", drivePath: "G:\\내 드라이브\\03. 업무\\2026. CEA\\2026 쿠팡파트너스\\만렙탐구_습관교정", note: "08 닥터 전담 · 12편 독파 로드맵" },
    { id: "ART-11", kind: "연구·교육", biz: "lab", title: "신기업금융 3대 분야 × 12모듈 격파 스터디팩", date: "2026-12-02", webUrl: "", drivePath: "G:\\내 드라이브\\99. 알씨원본\\@ 커리어관리\\0. 지원이력\\202612_PwC컨설팅\\01_신기업금융_완전격파_기획스터디", note: "4주 로드맵(.md/.docx) + Gemini 프롬프트 7종" },
    { id: "ART-12", kind: "연구·교육", biz: "lab", title: "연세대 기말논문 v10/v7 · 카피킬러 방어 가드", date: "2026-12-02", webUrl: "", drivePath: "G:\\내 드라이브\\02. Study_Yonsei\\4. 종합시험_및_참고준비_20261123", note: "녹색금융연구 v10(12/4) · ESG투자 v7(12/10)" }
  ];

  var approvals = [
    { id: "APR-01", title: "고수템 가치·안목 프레이밍(3건 수정) 발표자료·마스터 v3.7 반영", project: "고수템", owner: "01·12 합동", status: "대기", note: "할인 중심에서 가치·안목 기준으로 메시지 통일" },
    { id: "APR-02", title: "12/3 발표 종료 후 고수템 Q70~Q72 (네이버 참고가 Script B안 포함) 착수", project: "고수템", owner: "01·06 합동", status: "대기", note: "개발지시서 v1.1 기준 순차 진행" },
    { id: "APR-03", title: "매니패스트 웹 에디터 PRD 확장 제안(v3.6·v4.0·고수템 v2.0) 최종 승인 클릭", project: "전사 공통", owner: "대표이사", status: "대기", note: "https://app.manyfast.co 무료 에디터에서 승인 버튼만 누르면 버전 저장" }
  ];

  return { employees: employees, handoffs: handoffs, projects: projects, artifacts: artifacts, approvals: approvals };
})();
