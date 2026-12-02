/* 고수하우스 ERP v4.0 스크립트 순서 로더 (src/boot.js · 15KB 이하) */
(function () {
  var V = "40";
  var files = [
    "data/erpOpsSeed.js",
    "data/gosutemPersonasA.js", "data/gosutemPersonasB.js", "data/gosutemPersonasC.js", "data/gosutemPersonasD.js",
    "data/contentStudioPpt.js", "data/pptRealDecks.js", "data/contentStudioMiri.js", "data/contentStudioRobo.js",
    "data/robomdImageTemplates.js", "data/robomdPrompts30.js", "data/robomdPrompts30B.js", "data/robomdPrompts30C.js",
    "data/ceaCovers24.js", "data/ceaCovers24B.js", "data/shopmyDecksSeed.js", "data/robomdVideoTemplates.js", "data/robomdDesignTemplates.js",
    "data/handyfitLandings.js", "data/handyfitImported.js", "data/handyfitImportedB.js", "data/handyfitImportedC.js",
    "data/handyfitImportedD.js", "data/handyfitImportedE.js", "data/handyfitImportedF.js",
    "data/handyfitSectionsSeed.js", "data/handyfitFormsSeed.js",
    "data/handyfitGuideSeed.js", "data/handyfitReels4Sets.js", "data/handyfitReels4SetsB.js", "data/handyfitBrandScripts.js", "data/handyfitMetricsCopy.js",
    "data/erpFolderTreeSeed.js", "data/erpFolderTreeExtra.js",
    "lib/studioEngine.js", "lib/pptxAndApiEngine.js", "lib/erpSupabaseClient.js", "lib/erpRealtimeStore.js", "lib/erpDbBridge.js", "lib/formActions.js", "lib/shopmyTagMatcher.js",
    "components/canvasRenderer.js", "components/shopmyCarousel.js", "components/csSlideDrawer.js", "components/contentStudioHub.js",
    "components/formBuilder.js", "components/formPublish.js", "components/landingInspector.js", "components/landingPanels.js",
    "components/landingModals.js", "components/landingShapes.js", "components/landingCanvas.js",
    "components/landingBuilder.js", "components/landingActions.js", "components/contentPlanView.js", "components/guideAndContent.js",
    "components/erpFolderTree.js", "components/opsCommandView.js", "components/artifactArchiveView.js", "components/personaLab.js",
    "data/imageLibrary.js", "components/imageLibrary.js", "components/sideNav.js", "screens/studioViews.js", "screens/studioApp.js"
  ];
  for (var i = 0; i < files.length; i++) {
    var s = document.createElement("script");
    s.src = "src/" + files[i] + "?v=" + V;
    s.async = false;
    s.onerror = function (e) { if (!/pptRealDecks|handyfitImported/.test(e.target.src)) console.error("스크립트 로드 실패: " + e.target.src); };
    document.body.appendChild(s);
  }
})();
