/* 이미지 관리 DB — 핸디핏 생성 사진 · 유튜버 실사 가방 · 핸디핏 작업 캡처 (src/data/imageLibrary.js · 15KB 이하)
   원본 위치: G:\내 드라이브\@ GOSUTEM\06. 마케팅_채널_콘텐츠\01_핸디핏_랜딩_사진아카이빙 / 05. 상품_시드가방_에셋\02_실제유튜버_수영가방_실사패키지 */
window.GOSU_IMAGE_DB = (function () {
  var HF = "assets/images/handyfit/", BG = "assets/images/bags/", CP = "assets/images/captures/";
  var G_HF = "G:\\내 드라이브\\@ GOSUTEM\\06. 마케팅_채널_콘텐츠\\01_핸디핏_랜딩_사진아카이빙\\";
  var G_BG = "G:\\내 드라이브\\@ GOSUTEM\\05. 상품_시드가방_에셋\\02_실제유튜버_수영가방_실사패키지\\";

  var CATS = [
    { id: "all", label: "전체" },
    { id: "hero", label: "랜딩 대표 사진" },
    { id: "section", label: "랜딩 섹션 사진" },
    { id: "bag", label: "유튜버 실사 가방" },
    { id: "capture", label: "핸디핏 작업 화면" }
  ];

  function hf(id, file, cat, biz, title, desc, slug) {
    return { id: id, src: HF + file, file: file, cat: cat, biz: biz, title: title, desc: desc, slug: slug || "", date: "2026.11.28", origin: "핸디핏 AI 생성", gPath: G_HF + "01_핸디핏_실물플랫레이_생성사진_8종\\" + file };
  }
  function bag(id, file, title, desc) {
    return { id: id, src: BG + file, file: file, cat: "bag", biz: "gosutem", title: title, desc: desc, slug: "", date: "2026.11.28", origin: "유튜버 실사 누끼 합본", gPath: G_BG + file };
  }
  function cap(id, file, title, desc) {
    return { id: id, src: CP + file, file: file, cat: "capture", biz: "gosutem", title: title, desc: desc, slug: "", date: "2026.11.28", origin: "핸디핏 실행 캡처", gPath: G_HF + "03_핸디핏_생성결과_아카이브_140장\\" + title.replace(/\s/g, "_") + ".png" };
  }

  var ITEMS = [
    hf("IMG-H01", "hf-hero-skip3.png", "hero", "gosutem", "수영 첫 달, 안 살 3가지부터 뺍니다", "랜딩 1(대표안) 첫 화면 · 사지 마 3종 X표시 + 꼭 살 3종", "gosutem-swim-skip3"),
    hf("IMG-H02", "hf-hero-ab01.png", "hero", "gosutem", "열어 둔 쇼핑 탭 열 개, 5분 만에 닫습니다", "랜딩 2(비교안) 첫 화면 · 수경 김서림 방치 vs 안티포그 관리", "gosutem-swim-ab01"),
    hf("IMG-H03", "hf-hero-budget5.png", "hero", "gosutem", "18만 원 풀세트 앞에서 5만 원이면 끝", "랜딩 3(예산안) 첫 화면 · 54,550원 vs 15만 원 영수증 대조", "gosutem-swim-budget5"),
    hf("IMG-H04", "hf-hero-expert10.png", "hero", "gosutem", "매달 같은 장비 질문, 링크 1개로 끝냅니다", "랜딩 4(고수 모집안) 첫 화면 · 강사 외 4명 검수 정물", "gosutem-swim-expert10"),
    hf("IMG-H05", "hf-hero-04-glasses.webp", "hero", "gosutem", "안경·짝눈 초보 도수 수경 정착", "방향 04 · 좌우 분리 도수 렌즈 + 스틱 안티포그 + 안경통", "swim-glasses"),
    hf("IMG-H06", "hf-hero-05-dawn.webp", "hero", "gosutem", "새벽반 50분 컷 메쉬백", "방향 05 · 출근 백팩 옆 배수 메쉬백·습식 타월·올인원 워시", "swim-dawn"),
    hf("IMG-H07", "hf-hero-06-fit.webp", "hero", "gosutem", "안 늘어나는 탄탄이 5부 수영복 기준", "방향 06 · 폴리에스터 100% 라벨 + 네이비 5부 정물", "swim-fit"),
    hf("IMG-H08", "hf-hero-07-chlorine.webp", "hero", "gosutem", "락스 냄새 잡는 1분 샤워 파우치", "방향 07 · 염소제거 워시·실리콘 튜브·디탱글링 빗", "swim-chlorine"),
    hf("IMG-H09", "hf-hero-08-protein.webp", "hero", "blog", "1잔 862원 황금배합 단백질", "방향 08 · 영양성분표 접사 + 쉐이커·계량스푼", "protein-862"),
    hf("IMG-H10", "hf-hero-09-4domains.webp", "hero", "gosutem", "처음 시작하는 4대 영역 첫 장바구니", "방향 09 · 수영·노트북·자취·집들이 2x2 플랫레이", "life-4domains"),
    hf("IMG-S01", "hf-sec-nobuy3.png", "section", "gosutem", "1단 · 사지 마세요 (25,000원 절감)", "초급 첫 달 불필요 장비 3종 구매 보류 판정 컷", "gosutem-swim-skip3"),
    hf("IMG-S02", "hf-sec-goggles4.png", "section", "gosutem", "2단 · 안 사도 되는 대안 (6,000원 절감)", "집 세면도구·중고·다이소 대안 활용 컷", "gosutem-swim-ab01"),
    hf("IMG-S03", "hf-sec-budget54k.png", "section", "gosutem", "3단 · 꼭 살 4가지만 최저가로", "실내수영복 + 패킹수경 + 실리콘수모 + 메쉬가방 4종", "gosutem-swim-budget5"),
    hf("IMG-S04", "hf-sec-pin10m.png", "section", "gosutem", "시기별 장비 업그레이드 로드맵", "1개월 차 입문 → 3개월 차 오리발 단계별 업그레이드", "gosutem-swim-expert10"),
    bag("IMG-B01", "bag-ohye-beginner.webp", "물먹는오예 · 왕초보 첫 강습 가방", "배럴 토트백·뷰 블레이드제로 수경·젤리피쉬 수모 외 8종"),
    bag("IMG-B02", "bag-ohye-swim.webp", "초록 · 6개월 차 퇴근 미니멀 가방", "나헤 드라이백·아레나 코브라·피닉스 건식타올 외 8종"),
    bag("IMG-B03", "bag-ifrang-swim.webp", "이프랑 · 주 3일 목욕 바구니 가방", "블럭마트 바구니 5,100원·스완스 발키리·다이소 꿀통 외 8종"),
    bag("IMG-B04", "bag-opong-swim.webp", "오퐁 · 주 4회 퇴근 효율파 가방", "위켄하이 가방·나이키 수영복·모레모 트리트먼트 외 8종"),
    bag("IMG-B05", "bag-water-swim.webp", "워터양 · 2년 차 칸칸이 백팩", "RGS 메쉬 백팩·염소제거 샴푸·원드롭 안티포그 외 8종"),
    bag("IMG-B06", "bag-water-zone.webp", "워터양 · 인기 수경 4대장 비교", "미즈노·아레나·SD7·스피도 수경 + 다이소 서랍함"),
    cap("IMG-C01", "cap-01.png", "01 랜딩편집기 AI생성결과", "핸디핏 랜딩 편집기에서 AI가 만든 첫 초안 화면"),
    cap("IMG-C02", "cap-02.png", "02 랜딩페이지 게시완료", "랜딩페이지 게시 완료 및 공개 주소 발급 화면"),
    cap("IMG-C03", "cap-03.png", "03 폼연결 완료", "사전예약 설문 폼을 랜딩에 연결한 화면"),
    cap("IMG-C04", "cap-04.png", "04 폼목록 연결검증", "폼 목록에서 랜딩 4종 연결 상태를 확인한 화면"),
    cap("IMG-C05", "cap-05.png", "05 UTM단축링크 5종", "채널별 추적 단축링크 발급 화면"),
    cap("IMG-C06", "cap-06.png", "06 콘텐츠기획 브랜드등록완료", "콘텐츠 기획 탭 브랜드 카드 등록 화면"),
    cap("IMG-C07", "cap-07.png", "07 콘텐츠기획 숏폼대본생성", "4단 숏폼 대본·촬영가이드 생성 화면")
  ];

  /* 직접 올린 사진(이 기기 저장) */
  var LS_KEY = "gosu-image-db-user-v1";
  function loadUser() { try { var v = JSON.parse(localStorage.getItem(LS_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveUser(list) { try { localStorage.setItem(LS_KEY, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function all() { return loadUser().concat(ITEMS); }
  function find(id) { return all().find(function (x) { return x.id === id; }); }

  return { CATS: CATS, ITEMS: ITEMS, all: all, find: find, loadUser: loadUser, saveUser: saveUser };
})();
