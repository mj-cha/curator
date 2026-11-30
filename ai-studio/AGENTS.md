# AGENTS.md — 고수템 AI 솔루션 스튜디오 (로보엠디 × 핸디핏 전 기능 내재화 & 단일 통합) 규칙 문서(SSOT)

- **목적**: 로보엠디(콘텐츠 엔진: AI 이미지·동영상·템플릿 디자인·카피라이터)와 핸디핏(시장검증 엔진: 멀티 홈페이지 4단계 시각 랜딩 빌더·20문항 폼 빌더·이탈 B-02·5단계 가이드/촬영가이드 PDF·단일 UTM/QR·섹션 도달률 B-03·사업계획서용 AI 검증 리포트 L-B04)을 통합 내재화한 사내 ERP 스튜디오.
- **작업 브랜치**: `dev` (`main` 직접 푸시·머지 금지, 1작업 = 1커밋).
- **디렉토리 구조**:
  - `src/screens/`: 화면 컨트롤러 및 뷰(`studioApp.js`, `studioViews.js`)
  - `src/components/`: 캔버스·컨텐츠허브·4단계 시각 랜딩빌더·20문항 폼빌더·5단계 가이드/촬영가이드(`canvasRenderer.js`, `contentStudioHub.js`, `csSlideDrawer.js`, `landingBuilder.js`, `formBuilder.js`, `guideAndContent.js`)
  - `src/data/`: 템플릿·랜딩·섹션·설문·가이드·지표 데이터(`contentStudioPpt.js`, `contentStudioMiri.js`, `contentStudioRobo.js`, `robomdImageTemplates.js`, `robomdVideoTemplates.js`, `robomdDesignTemplates.js`, `handyfitLandings.js`, `handyfitSectionsSeed.js`, `handyfitFormsSeed.js`, `handyfitGuideSeed.js`, `handyfitMetricsCopy.js`)
  - `src/lib/`: 금지어 정화·프롬프트 합성·PPTX 바이너리 조립·공식 이미지 API·고수템 `Admin.jsx`(`#admin`) 단일 DB 브리지(`studioEngine.js`, `pptxAndApiEngine.js`, `erpDbBridge.js`)
- **파일 크기 상한**: 전 소스 파일 **15KB(15,360 bytes) 이하** 엄수 (30KB 초과 절대 금지).
- **콘텐츠·비주얼 가드레일**:
  - 인물 모델 0% (매트 배경 실물 장비 탑뷰 정물 Flat-lay + 판정 라벨 UI 고정 · 공통 정물 이미지 피커 연결)
  - 1단 회피 절감 2만 5천 원 + 중고·0원 대안 6천 원 = 건당 직접 현금 3만 1천 원 절감 통일
  - 1단 최상단(판매 링크 0개 구간) `김민정 현직 수영강사(생활스포츠지도사 2급) 외 4명 검수` 배지 선노출
  - 영구 금지어(`고수템 앱 개발 중`, `호구 방지`, `실결제가`, `무조건`, `필수품`, `꿀템`, `반광고`, `함정`) 0건
