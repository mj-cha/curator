/* 실제 다운로드된 드라이브 PPTX 원본 27종 큐레이션 카탈로그 + Google Drive/Slides 공식 벡터 뷰어 ID 1:1 직결 (src/data/pptRealDecks.js · 15KB 이하) */
window.GOSU_CS_PPT_REAL = (function () {
  var D = [
    ["real-02","[추천 #1 · 직각속지] 모던 직각 아키텍처 IR (21p)",21,"16:9","gosutem","IR피치덱|직각속지|표지맛집|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[미리캔버스]_[IR피치덱_모던직각아키텍처_21p]_[라이트그레이_오렌지레드].pptx","baze","1DxfofKlAKbKmiSqZt_Lng3zP_JkYNfjD"],
    ["real-10","[추천 #2 · 다크IR] 다크 임팩트 시장도식 IR (21p)",21,"16:9","gosutem","IR피치덱|표지맛집|다크테마|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[미리캔버스]_[IR피치덱_다크임팩트시장도식_21p]_[매트블랙_옐로우].pptx","local_pptx","1VHk-PZkJgprnnHF-YLGjmkhpWrTr41T-"],
    ["real-20","[추천 #3 · 화이트표지] 비대칭 에디토리얼 IR (19p)",19,"16:9","gosutem","IR피치덱|표지맛집|화이트|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[미리캔버스]_[IR피치덱_비대칭에디토리얼_19p]_[화이트_옐로우].pptx","local_pptx","1fPleWKO76we2tpK-8Q2P05Q6FiPnLYaz"],
    ["real-21","[추천 #4 · 클린속지] 스타트업 클린포커스 IR (13p)",13,"16:9","gosutem","IR피치덱|오픈가로선속지|사업계획서|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[미리캔버스]_[IR피치덱_스타트업클린포커스_13p]_[화이트_블루].pptx","local_pptx","1vgWjoMvV03ki8GDrih6YdEIds7s8KxDT"],
    ["real-19","[추천 #5 · 심플라인] 좌측 세로선 미니멀 IR (19p)",19,"16:9","gosutem","IR피치덱|사업계획서|미니멀|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[미리캔버스]_[IR피치덱_좌측세로선미니멀_19p]_[화이트_옐로우].pptx","local_pptx","1eo4WykD-_Ece2AaIoTZT0hZbTruc5t2j"],
    ["real-27","[추천 #6 · 별첨표] 비즈니스 OKR 실버 미니멀 (8p)",8,"16:9","mkt","OKR|별첨표|실제파일|전사공용","00_전사_PPT템플릿_통합폴더/템플릿_[비즈니스OKR]_[핵심목표및지표점검리포트_8p]_[실버그레이_블랙].pptx","local_pptx","1T5frpaxy5QYaydpr6g7G8di9OaXCRD8h"],
    ["real-06","[블루IR] 피라미드 시장규모 IR Deck (21장)",21,"16:9","gosutem","IR피치덱|사업계획서|전사공용","03_전사_PPT템플릿_원본/갓백_(1)_v1.0(2026.11.25).pptx","local_pptx","1N0kYvdk1dorU2l4aWs82_yw9h_0goYSZ"],
    ["real-08","[벤치마킹 97선] 실제 스타트업 도식·플로우 모음 (97장)",97,"16:9","cea","제안서|도식벤치마킹|전사공용","03_전사_PPT템플릿_원본/강의안_제작을_위한_PPT_벤치마킹_v1.0(2026.11.25).pptx","baze","1Q297Tg2eBgBA8M_E5HCZ7Xzkihza7Ppq"],
    ["real-03","[표중심] 심플 표 형식 성과 보고서 (30장)",30,"16:9","mkt","제안서|별첨표|전사공용","03_전사_PPT템플릿_원본/PPT템플릿(미리캠퍼스)_사업 성과 보고_Type_A_v1.0(2026.11.25).pptx","baze","1Hxs68GLfT-wG30QhlChOS6sHIxlbsmtU"],
    ["real-04","[전략·M&A] 블랙바 비즈니스 검토 보고서 (20장)",20,"16:9","mkt","제안서|사업계획서|전사공용","03_전사_PPT템플릿_원본/PPT템플릿(미리캠퍼스)_사업개발, M&A_v1.0(2026.11.25).pptx","baze","1iEqh_HcxXI6kL_M4_pzmC6M_m-mBQurt"],
    ["real-11","[케이스스터디] 다크 네온그린 과제 발굴 (29장)",29,"16:9","gosutem","사업계획서|다크테마|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(11)_v1.0(2026.11.25).pptx","local_pptx","1N_QayWJka6N3KrIkJbXKimkCGacVrR68"],
    ["real-12","[수익성분석] 매트릭스·순위표 보고서 (20장)",20,"16:9","gosutem","사업계획서|별첨표|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(12)_v1.0(2026.11.25).pptx","local_pptx","1gfz0rPm0xdez6YMBTTIHjV5TNw8WdTkd"],
    ["real-13","[멤버십전략] 다이어그램 제안서 (18장)",18,"16:9","gosutem","제안서|사업계획서|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(13)_v1.0(2026.11.25).pptx","local_pptx","1LxCFS-eTlkRUqNzizeqNCgej8BFUMxEX"],
    ["real-15","[운영보고서] 건축 실사 다크 표지 보고서 (30장)",30,"16:9","gosutem","사업계획서|제안서|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(15)_v1.0(2026.11.25).pptx","local_pptx","1hThaUQoPrFVHqwiFWPVKgnq2fZW4C0f4"],
    ["real-16","[차트킷] 인포그래픽 수치 디자인 키트 (9장)",9,"16:9","gosutem","제품비교|별첨표|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(16)_v1.0(2026.11.25).pptx","local_pptx","10F3TACm-K2wxW0xF_TPO1e6z1XEMRK6Q"],
    ["real-17","[경쟁사비교] 자사 우위 비교 분석덱 (30장)",30,"16:9","gosutem","제품비교|사업계획서|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(17)_v1.0(2026.11.25).pptx","local_pptx","1CE2uChbc8ydydVOlGqJk9JA-1VLtCjiL"],
    ["real-22","[스타트업가이드] 미니멀 IR 구성 가이드 (13장)",13,"16:9","gosutem","IR피치덱|사업계획서|전사공용","03_전사_PPT템플릿_원본/고수템_사업계획서_(6)_v1.0(2026.11.25).pptx","local_pptx","1KYK7bHjAdCCJLwdwGZdN4JAcugO6DxB6"],
    ["real-26","[전략수립] 블루 그리드 차별화 전략 (17장)",17,"16:9","mkt","제안서|사업계획서|전사공용","03_전사_PPT템플릿_원본/템플릿(미리캠퍼스)_전략 수립.pptx","baze","1It7VpoBc0yctbSJX0tc1MSZTwZIpWUjx"],
    ["real-09","[성과리포트] 블루 아이콘 운영 리포트 (31장)",31,"16:9","gosutem","제안서|사업계획서","03_전사_PPT템플릿_원본/고수템_사업계획서_(1)_v1.0(2026.11.25).pptx","local_pptx","1Ebys5hB3JpWhv12tuTDClc8CbJmocFln"],
    ["real-14","[연간보고서] 옐로우 물류 연간보고서 (11장)",11,"16:9","gosutem","사업계획서","03_전사_PPT템플릿_원본/고수템_사업계획서_(14)_v1.0(2026.11.25).pptx","local_pptx","1MJNEBfBXm5yazTQMM7mtpRfuUdTuQgV9"],
    ["real-05","[초기4:3] 갓백 초기 발표안 (7장)",7,"4:3","gosutem","제안서|실제파일","03_전사_PPT템플릿_원본/갓백.pptx","local_pptx","1mZK6JEqPafPvBeZhO4pvmZT9A8KYWiBZ"],
    ["real-01","[단장시안] F1 제안 단장 (1장)",1,"4:3","mkt","제안서|실제파일","03_전사_PPT템플릿_원본/F1_v1.0(2026.11.25).ppt","local_pptx","1uBIfEEOKJE5cqfWqnUxgYHelTBWvxPLF"],
    ["real-07","[사본보관] 피라미드 IR Deck 사본 (21장)",21,"16:9","mkt","보관본|실제파일","03_전사_PPT템플릿_원본/갓백_(2)_v1.0(2026.11.25).pptx","local_pptx","11unA6gzKj6CZYJGRLJoNQAS9kGoZ1uml"],
    ["real-18","[사본보관] 운영 리포트 사본 (31장)",31,"16:9","mkt","보관본|실제파일","03_전사_PPT템플릿_원본/고수템_사업계획서_(2)_v1.0(2026.11.25).pptx","local_pptx","1zVmMo97H-2ASdsW2f-YW0TPR9EQjSnZX"],
    ["real-23","[사본보관] Minimal IR Deck 사본A (19장)",19,"16:9","mkt","보관본|실제파일","03_전사_PPT템플릿_원본/고수템_사업계획서_(7)_v1.0(2026.11.25).pptx","local_pptx","1BtV614Z-RtoYILX2VgXBSlDYMnuP_ecr"],
    ["real-24","[사본보관] Minimal IR Deck 사본B (19장)",19,"16:9","mkt","보관본|실제파일","03_전사_PPT템플릿_원본/고수템_사업계획서_(8)_v1.0(2026.11.25).pptx","local_pptx","1bwM6bUPzXODTabrxfVyZ0nSh7FrEW-01"],
    ["real-25","[사본보관] Minimal IR Deck 사본C (19장)",19,"16:9","mkt","보관본|실제파일","03_전사_PPT템플릿_원본/고수템_사업계획서_(9)_v1.0(2026.11.25).pptx","local_pptx","13f3pGl7qAny43qeeUKueZ9WQCgIgNbFW"]
  ];
  return D.map(function (d) {
    var slides = [], did = d[8] || "";
    for (var i = 1; i <= d[2]; i++) slides.push({ index: i, kind: i === 1 ? "cover" : "slide", label: String(i).padStart(2, "0") + " · " + d[1].slice(0, 20), thumb: "thumbs/ppt/" + d[0] + "/" + String(i).padStart(2, "0") + ".jpg" });
    return {
      id: d[0], biz: d[4], source: d[7], type: "ppt_template", title: d[1], ratio: d[3],
      thumb: slides[0] ? slides[0].thumb : "", slideCount: d[2], tags: d[5].split("|"),
      note: "드라이브 원본: " + d[6], relPath: d[6], driveId: did,
      drivePreviewUrl: did ? ("https://drive.google.com/file/d/" + did + "/preview") : "",
      driveSlidesUrl: did ? ("https://docs.google.com/presentation/d/" + did + "/edit") : "",
      driveViewUrl: did ? ("https://drive.google.com/file/d/" + did + "/view") : "",
      realFile: true, slides: slides
    };
  });
})();
