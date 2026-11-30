/* 핸디핏 5단계 시작 가이드(27세부단계) & 공통 정물 이미지 피커 카탈로그 (src/data/handyfitGuideSeed.js · 15KB 이하) */
window.GOSU_GUIDE_SEED = {
  guideSteps: [
    {
      id: "g-1", no: 1, title: "랜딩 만들기", countLabel: "11단계", targetMenu: "landing", targetStep: 1,
      items: [
        { sub: "1/11 · 시작 방법 고르기", head: "홈페이지 선택 & 시작 방법 고르기", tip: "클릭 1: 상단 홈페이지 스위처에서 [고수템 · CEA 교육 · 새 홈페이지]를 고르고 랜딩 이름을 적어요.", desc: "사업계획서(MD/텍스트)로 시작하거나 핵심 질문 4칸 입력으로 초안을 만듭니다." },
        { sub: "2/11 · 아이디어 정리", head: "핵심 질문 입력 또는 사업계획서 붙여넣기", tip: "클릭 2: 고객 고민(사지 마 3종)과 해결책(교차 판정·총비용)을 적으면 금지어 0건 초안이 나와요.", desc: "영구 금지어 18종은 Santa-Loop 엔진이 자동으로 표준 대체어로 정화합니다." },
        { sub: "3/11 · 페이지 만들기", head: "3단 시각 편집기(페이지 순서·캔버스·설정) 열기", tip: "클릭 3: [✨ 초안 생성 후 2단계 열기]를 누르면 핸디핏과 동일한 3단 시각 편집기가 열려요.", desc: "첫 화면(판매 링크 0개 + 강사 검수 배지)부터 FAQ까지 자동 배치됩니다." },
        { sub: "4/11 · AI가 다 못 만들었을 때", head: "✨ AI로 다시 쓰기 (4가지 방향 선택)", tip: "클릭 4: 우측 [✨ AI로 다시 쓰기]를 펼쳐 고객 장면·숫자·항목별·더 짧고 세게 중 하나를 골라요.", desc: "직접 지시문을 적어도 문구와 배치가 금지어 0건 단문으로 즉시 바뀝니다." },
        { sub: "5/11 · 페이지 꾸미기", head: "배치 모양 팝오버 · 여백 슬라이더 · 배경 컬러휠", tip: "클릭 5: 우측 [배치] 버튼을 눌러 말풍선·체크리스트·숫자 강조 띠·번호 스텝·사진 슬라이드로 바꿔요.", desc: "위아래 여백 슬라이더와 배경 스와치·컬러휠로 톤앤매너를 즉시 맞춥니다." },
        { sub: "6/11 · 글자 고치기", head: "화면 위에서 글자 눌러 바로 타이핑", tip: "클릭 6: 미리보기 화면의 제목·배지·카드 문구를 누르면 플로팅 툴바(굵기·색상·크기)가 떠요.", desc: "보이는 화면 위에서 직접 고치고 [● 저장됨] 상태로 자동 보존됩니다." },
        { sub: "7/11 · 버튼·블록 추가", head: "섹션 상단 액션바(+ 머리글 · + 작은 글 · + 폼 버튼 · + 칸)", tip: "클릭 7: 섹션을 클릭하면 뜨는 상단 흰색 바에서 [+ 칸]이나 [+ 폼 버튼]을 눌러 요소를 추가해요.", desc: "카드나 숫자 강조 띠의 칸 수를 코딩 없이 1초 만에 늘릴 수 있습니다." },
        { sub: "8/11 · 섹션 다듬기", head: "되돌리기(↺) · 다시실행(↻) · 복제 · 숨기기 · 삭제", tip: "클릭 8: 섹션 액션바의 [복제]·[숨기기]·[삭제]와 상단 [↺/↻]로 안전하게 편집해요.", desc: "상단 메뉴 [추가/제거] 토글로 헤더 네비게이션 바로가기도 제어합니다." },
        { sub: "9/11 · 사진 넣기 (공통 정물 피커)", head: "인물 0% 실물 정물 Flat-lay 사진함 & 슬라이드", tip: "클릭 9: 사진이나 [🖼 정물 사진함]을 누르면 유튜버 5인 실사 가방과 로보엠디 정물 캔버스가 열려요.", desc: "사진 슬라이드 배치 선택 시 [한 장씩/옆 사진 보이기/계속 흐르기]와 [3초/5초/7초] 자동넘김을 설정합니다." },
        { sub: "10/11 · 섹션 추가·순서", head: "좌측 페이지 순서 끌어서 바꾸기 & + 섹션 추가", tip: "클릭 10: 좌측 [페이지 순서]에서 ⋮⋮ 핸들을 마우스로 끌어 순서를 바꾸거나 하단 [+ 섹션 추가]를 눌러요.", desc: "모바일·데스크톱 어디서나 섹션 흐름이 즉시 반영됩니다." },
        { sub: "11/11 · 화면 확인", head: "데스크톱 · 태블릿 · 모바일(390px) 점검", tip: "클릭 11: 상단 뷰포트 버튼으로 모바일 390px 화면을 확인한 뒤 하단 [폼 연결 →]을 눌러요.", desc: "[미리보기 ↗]로 단독 HTML 파일을 바로 내려받아 확인할 수도 있습니다." }
      ]
    },
    {
      id: "g-2", no: 2, title: "폼 연결·게시", countLabel: "7단계", targetMenu: "landing", targetStep: 3,
      items: [
        { sub: "1/7 · 설문 폼 고르기", head: "홈페이지별 전용 설문 폼 선택 또는 + 새 폼", tip: "클릭 1: 고수템 사전신청 폼, CEA 기업교육 문의 폼 중 랜딩에 붙일 폼을 골라요.", desc: "선택 즉시 랜딩 하단에 설문 폼이 양방향으로 자동 연결됩니다." },
        { sub: "2/7 · 20문항 노코드 편집", head: "객관식·척도(1~5점)·연락처·음성메모 최대 20문항", tip: "클릭 2: 질문 유형을 고르고 [+ 문항 추가]와 [▲/▼]로 문항 순서를 조정해요.", desc: "고수템 인터뷰 폼과 사전예약 폼을 한곳에서 관리합니다." },
        { sub: "3/7 · 이탈 방어 블록 (L-B02)", head: "개인정보 동의 카드 & 무가입 1초 저장 블록", tip: "클릭 3: 연락처 문항(Q4) 이탈을 줄이도록 [무가입 1초 저장 블록 ON]을 켜 두세요.", desc: "이탈률이 20%를 넘는 병목 문항에는 주황색 개선 배지가 자동 표시됩니다." },
        { sub: "4/7 · 고객원장 적재 테스트", head: "고수템 #admin/customers 단일 원장 실시간 연동", tip: "클릭 4: [응답 제출 → 단일 원장 적재] 버튼으로 수집 데이터가 고객원장에 쌓이는지 시험해요.", desc: "Admin.jsx 호환 스키마(구분·연락처·관심상황·UTM·절감액)로 즉시 통합됩니다." },
        { sub: "5/7 · 슬러그(/p/) 설정", head: "4단계 게시 탭에서 고유 웹 주소 지정", tip: "클릭 5: /p/gosutem-swim-skip3 처럼 영문 슬러그를 입력해요.", desc: "선택한 홈페이지 도메인(gosutem.com, cea.co.kr 등) 하위로 주소가 발급됩니다." },
        { sub: "6/7 · 지금 게시 & UTM 발급", head: "원클릭 게시와 동시에 UTM·QR 레지스트리 등록", tip: "클릭 6: [🚀 지금 게시 & 단일 UTM·QR 발급]을 누르면 공개 상태가 켜지고 추적 링크가 생성돼요.", desc: "/api/track 단일 이벤트 파이프라인에 page_view 로그가 즉시 기록됩니다." },
        { sub: "7/7 · 단독 HTML 배포", head: "curator/p/<slug>/index.html 정적 파일 저장", tip: "클릭 7: [HTML 저장 ↗]을 누르면 설문 폼과 도달률 추적기가 내장된 완성 HTML이 내려받아져요.", desc: "GitHub Pages나 사내 서버 어디든 바로 올려 HTTP 200으로 서비스할 수 있습니다." }
      ]
    },
    {
      id: "g-3", no: 3, title: "유입 링크", countLabel: "2단계", targetMenu: "utm", targetStep: 1,
      items: [
        { sub: "1/2 · 채널별 UTM 단축링크", head: "인스타 릴스·스레드·블로그·단톡방·B2B 제안서 링크 발급", tip: "클릭 1: 배포 채널과 캠페인명을 적고 [+ 발급]을 누르면 단축 URL(/l/...)과 원본 UTM이 동시에 나와요.", desc: "고수템 #admin/cards 카드뉴스에서도 이 단일 레지스트리의 링크를 그대로 공유합니다." },
        { sub: "2/2 · 오프라인 QR & 전환 집계", head: "수영장 리플릿·B2B 제안서용 QR 코드 즉시 생성", tip: "클릭 2: 표에서 [QR] 버튼을 누르면 벡터 QR 코드가 오른쪽에 즉시 생성돼요.", desc: "채널별 방문·클릭·신청·전환율(%)이 한 표에서 실시간 비교됩니다." }
      ]
    },
    {
      id: "g-4", no: 4, title: "광고 콘텐츠", countLabel: "4단계", targetMenu: "guide", targetStep: 2,
      items: [
        { sub: "1/4 · 브랜드 등록", head: "전사 5대 사업부 공통 브랜드 프로필 DB 등록", tip: "클릭 1: 브랜드명·타깃·핵심 숫자(3.1만 절감/12과정)·말투·금지어를 한 번만 등록해요.", desc: "핸디핏 기획 탭과 로보엠디 제작 스튜디오가 같은 브랜드 카드를 공유합니다." },
        { sub: "2/4 · 기획 생성 (숏폼 4단 대본)", head: "후킹 → 공감 → 해결 → 행동유도 대본 & 말로 고치기", tip: "클릭 2: 하단 [말로 고치기] 창에 지시문을 적으면 금지어 0건으로 즉시 다듬어져요.", desc: "[🎬 로보엠디 9:16 릴스 캔버스로 전송] 버튼 하나로 영상 제작 탭에 바로 꽂힙니다." },
        { sub: "3/4 · 촬영가이드 (PDF)", head: "컷별 대사·촬영 위치·장면 체크리스트 & PDF 인쇄", tip: "클릭 3: [🖨️ 촬영가이드 PDF 인쇄]를 눌러 촬영 현장에 들고 갈 가이드를 출력해요.", desc: "인물 노출 없이 손 클로즈업과 실물 장비 탑뷰만으로 찍는 구도가 적혀 있습니다." },
        { sub: "4/4 · 메타광고 가이드북", head: "랜딩 헤드라인 + UTM 링크가 결합된 A/B 광고 카피 세트", tip: "클릭 4: A안(첫 달 사지 마 3종)과 B안(재검색 종결) 메타 광고 세트를 원클릭 복사해요.", desc: "공정위 제휴 고지문과 무가입 비교표 안내 푸터(PIN-01~04)가 자동 결합됩니다." }
      ]
    },
    {
      id: "g-5", no: 5, title: "성과·리포트", countLabel: "3단계", targetMenu: "report", targetStep: 1,
      items: [
        { sub: "1/3 · 전환 퍼널 & 섹션 도달률 (L-B03)", head: "1단~5단 스크롤 도달률 계측 및 최대 이탈 주황색 경고", tip: "클릭 1: 어느 섹션에서 방문자가 가장 많이 빠져나가는지 주황색 [최대 이탈 구간] 배지로 확인해요.", desc: "2단→3단 사이 이탈(22%p)을 줄이는 '표준 모델명 1초 복사' 처방이 제시됩니다." },
        { sub: "2/3 · 설문 문항별 이탈 분석 (L-B02)", head: "문항별 응답 유지 vs 포기(이탈률) 막대그래프 확인", tip: "클릭 2: 연락처 입력(Q4, 33.5% 이탈) 병목을 확인하고 무가입 1초 저장으로 전환율을 높여요.", desc: "고수템 #admin/verify의 H1~H3 정량 가설 판정표와 실시간 연동됩니다." },
        { sub: "3/3 · AI 시장검증 리포트 복사 (L-B04)", head: "사업계획서 제9장·활동보고서 복붙용 4단 요약문 생성", tip: "클릭 3: [요약 복사] 버튼을 누르면 심사위원 방어용 정량 성과 요약문이 복사돼요.", desc: "방문·전환율·채널 성과·병목 개선 조치·건당 3.1만 원 직접 절감 실증이 한 번에 정리됩니다." }
      ]
    }
  ],

  imagePickerCatalog: [
    { id: "YT-01", group: "gosutem", title: "[유튜버 01] 물먹는오예 왕초보 첫 강습 가방 8종", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt01_ohye_beginner_flatlay.png", tplId: "IMG-03" },
    { id: "YT-02", group: "gosutem", title: "[유튜버 02] 물먹는오예 퇴근 미니멀 가방 8종", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt02_ohye_swim_flatlay.png", tplId: "IMG-04" },
    { id: "YT-03", group: "gosutem", title: "[유튜버 03] 이프랑 직장인 목욕바구니·꿀통 8종", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt03_ifrang_swim_flatlay.png", tplId: "IMG-03" },
    { id: "YT-04", group: "gosutem", title: "[유튜버 04] 오퐁 주 4회 효율파 마른 수모 8종", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt04_opong_swim_flatlay.png", tplId: "IMG-03" },
    { id: "YT-05", group: "gosutem", title: "[유튜버 05] 워터스 2년 차 메쉬 백팩 8종", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt05_water_swim_flatlay.png", tplId: "IMG-03" },
    { id: "YT-06", group: "gosutem", title: "[유튜버 06] 워터존×오예 수경 4종 & 1분 수영존", badge: "누끼 플랫레이 8종", mode: "thumbs/youtubers/yt06_water_zone_flatlay.png", tplId: "IMG-03" },
    { id: "HF-01", group: "gosutem", title: "[핸디핏 01] 첫 달 사지 마 3가지 대표 히어로", badge: "실물 플랫레이 · 인물 0%", mode: "thumbs/handyfit/hf-hero-skip3.png", tplId: "IMG-01" },
    { id: "HF-02", group: "gosutem", title: "[핸디핏 02] 재검색 피로 종결 (AB-01)", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-hero-ab01.png", tplId: "IMG-02" },
    { id: "HF-03", group: "gosutem", title: "[핸디핏 03] 18만 풀세트 → 5.4만 예산 맞춤", badge: "특허 A 예산 최적화", mode: "thumbs/handyfit/hf-hero-budget5.png", tplId: "IMG-05" },
    { id: "HF-04", group: "gosutem", title: "[핸디핏 04] 짝눈·안경 초보 도수 수경 정착", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-04-glasses.webp", tplId: "IMG-03" },
    { id: "HF-05", group: "gosutem", title: "[핸디핏 05] 새벽반 50분 컷 메쉬백", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-05-dawn.webp", tplId: "IMG-04" },
    { id: "HF-06", group: "gosutem", title: "[핸디핏 06] 노출 부담 0 탄탄이 5부", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-06-fit.webp", tplId: "IMG-01" },
    { id: "HF-07", group: "gosutem", title: "[핸디핏 07] 락스 냄새 1분 샤워 파우치", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-07-chlorine.webp", tplId: "IMG-02" },
    { id: "HF-08", group: "blog", title: "[핸디핏 08] 1잔 862원 단백질 황금배합", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-08-protein.webp", tplId: "IMG-08" },
    { id: "HF-09", group: "cea", title: "[핸디핏 09] 삶의 4대 영역 다음 오픈 투표", badge: "실사 정물 (WebP)", mode: "thumbs/handyfit/hf-hero-09-4domains.webp", tplId: "IMG-10" },
    { id: "HF-10", group: "gosutem", title: "[핸디핏 10] 쇼핑 탭 10개 5분 종결 보드", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-hero-expert10.png", tplId: "IMG-11" },
    { id: "HF-SEC1", group: "gosutem", title: "[핸디핏 섹션] 1단 사지 마 3종 (-2.5만)", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-sec-nobuy3.png", tplId: "IMG-02" },
    { id: "HF-SEC2", group: "gosutem", title: "[핸디핏 섹션] 수경 4종 비교 정물", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-sec-goggles4.png", tplId: "IMG-03" },
    { id: "HF-SEC3", group: "gosutem", title: "[핸디핏 섹션] 54,550원 알뜰 조합 보드", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-sec-budget54k.png", tplId: "IMG-05" },
    { id: "HF-SEC4", group: "gosutem", title: "[핸디핏 섹션] 3개월 차 핀데이 확장컷", badge: "실물 플랫레이", mode: "thumbs/handyfit/hf-sec-pin10m.png", tplId: "IMG-01" }
  ]
};