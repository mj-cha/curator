/* 스튜디오 스크립트 순서 로더 · 매번 최신본을 받도록 버전 꼬리표를 붙임 (src/boot.js) */
(function () {
  var V = "37";
  var files = [
    "data/contentStudioPpt.js", "data/pptRealDecks.js", "data/contentStudioMiri.js", "data/contentStudioRobo.js",
    "data/robomdImageTemplates.js", "data/robomdPrompts30.js", "data/robomdPrompts30B.js", "data/robomdPrompts30C.js",
    "data/ceaCovers24.js", "data/ceaCovers24B.js", "data/shopmyDecksSeed.js", "data/robomdVideoTemplates.js", "data/robomdDesignTemplates.js",
    "data/handyfitLandings.js", "data/handyfitImported.js", "data/handyfitImportedB.js", "data/handyfitImportedC.js",
    "data/handyfitImportedD.js", "data/handyfitImportedE.js", "data/handyfitImportedF.js",
    "data/handyfitSectionsSeed.js", "data/handyfitFormsSeed.js",
    "data/handyfitGuideSeed.js", "data/handyfitReels4Sets.js", "data/handyfitReels4SetsB.js", "data/handyfitBrandScripts.js", "data/handyfitMetricsCopy.js",
    "data/erpFolderTreeSeed.js", "data/erpFolderTreeExtra.js",
    "lib/studioEngine.js", "lib/pptxAndApiEngine.js", "lib/erpSupabaseClient.js", "lib/erpDbBridge.js", "lib/formActions.js", "lib/shopmyTagMatcher.js",
    "components/canvasRenderer.js", "components/shopmyCarousel.js", "components/csSlideDrawer.js", "components/contentStudioHub.js",
    "components/formBuilder.js", "components/formPublish.js", "components/landingInspector.js", "components/landingPanels.js",
    "components/landingModals.js", "components/landingShapes.js", "components/landingCanvas.js",
    "components/landingBuilder.js", "components/landingActions.js", "components/contentPlanView.js", "components/guideAndContent.js",
    "components/erpFolderTree.js", "data/imageLibrary.js", "components/imageLibrary.js", "components/sideNav.js", "screens/studioViews.js", "screens/studioApp.js"
  ];
  for (var i = 0; i < files.length; i++) {
    var s = document.createElement("script");
    s.src = "src/" + files[i] + "?v=" + V;
    s.async = false;
    s.onerror = function (e) { if (!/pptRealDecks|handyfitImported/.test(e.target.src)) console.error("스크립트 로드 실패: " + e.target.src); };
    document.body.appendChild(s);
  }
})();
