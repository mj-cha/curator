/* 홈페이지·설문 폼·게시 버튼 액션 처리기 (단일 DB 연동) (src/lib/formActions.js · 15KB 이하) */
window.GOSU_FORM_ACTIONS = function (fbBtn, state, H, copyText, toast, renderAll) {
  var DB = window.GOSU_ERP_DB;
  function valOf(id, fb) { var el = document.getElementById(id); return (el && el.value ? el.value.trim() : "") || fb || ""; }
  var FB = window.GOSU_FORM_BUILDER, E = window.GOSU_STUDIO_ENGINE, LB = window.GOSU_LANDING_BUILDER, S = window.GOSU_HF_SEED;
  FB.ensureData(state, H);
  var act = fbBtn.getAttribute("data-fb-act"), val = fbBtn.getAttribute("data-val");
  var curForm = state.hfForms.find(function (f) { return f.id === state.hfActiveFormId; }) || state.hfForms[0];

  if (act === "pick-site") {
    state.hfActiveSiteId = val; var site = state.hfSites.find(function (s) { return s.id === val; });
    if (site && site.biz) state.bizUnit = site.biz;
    var lid = val === "site-cea" ? "LND-09" : val === "site-curator" ? "LND-08" : "LND-04";
    state.selectedLandingId = lid; state.hfActiveFormId = val === "site-cea" ? "FRM-CEA-01" : "FRM-GOSU-01";
    var stp = (state.hfEd && state.hfEd.step) || 2, p = H.landingPresets10.find(function (l) { return l.id === lid; }) || H.landingPresets10[0];
    if (LB && LB.createEdForPreset && S) { state.hfEd = LB.createEdForPreset(p, S); state.hfEd.step = stp; }
    toast("🌐 [" + (site ? site.name : val) + "] 홈페이지 동기화 완료");
  } else if (act === "toggle-new-site") state.hfShowNewSite = !state.hfShowNewSite;
  else if (act === "create-site") {
    var nm = valOf("fb-new-site-name", "신규 홈페이지"), dm = valOf("fb-new-site-domain", "new-site.kr");
    var ns = { id: "site-" + Date.now().toString(36), biz: state.bizUnit === "all" ? "gosutem" : state.bizUnit, name: nm, domain: dm, color: valOf("fb-new-site-color", "#0C3C78"), tone: valOf("fb-new-site-tone", "단문·금지어0건") };
    state.hfSites.push(ns); state.hfActiveSiteId = ns.id; state.hfShowNewSite = false;
    state.hfCards.unshift({ id: "CRD-" + Date.now().toString(36), presetId: "LND-01", siteId: ns.id, title: "[" + nm + "] 메인 랜딩", slug: dm.split(".")[0] + "-main", published: true, formId: curForm.id, visits: 10, applies: 2 });
    FB.saveSites(state.hfSites); FB.saveCards(state.hfCards); toast("홈페이지 등록 완료");
  } else if (act === "open-card-editor") {
    state.selectedLandingId = val; var pC = H.landingPresets10.find(function (l) { return l.id === val; }) || H.landingPresets10[0];
    if (LB && LB.createEdForPreset && S) { state.hfEd = LB.createEdForPreset(pC, S); state.hfEd.step = 2; }
    toast("2단계 화면 편집기로 이동");
  } else if (act === "toggle-card-pub") {
    var card = state.hfCards.find(function (c) { return c.id === val; });
    if (card) { card.published = !card.published; FB.saveCards(state.hfCards); toast("공개 상태 전환 완료"); }
  } else if (act === "clone-card") {
    var orig = state.hfCards.find(function (c) { return c.id === val; });
    if (orig) { var cp = JSON.parse(JSON.stringify(orig)); cp.id = "CRD-" + Date.now().toString(36); cp.title += " (A/B)"; cp.slug += "-ab"; state.hfCards.unshift(cp); FB.saveCards(state.hfCards); toast("1초 복제 완료"); }
  } else if (act === "copy-url") { copyText(val, "주소"); return true; }
  else if (act === "generate-from-idea") {
    if (state.hfEd) {
      state.hfEd.title = E.inspectText(valOf("fb-idea-title", state.hfEd.title)).purified;
      if (state.hfEd.sections[0]) { state.hfEd.sections[0].headline = state.hfEd.title; state.hfEd.sections[0].cta = valOf("fb-idea-cta", "체크리스트 1초 저장"); }
      if (state.hfEd.sections[1]) state.hfEd.sections[1].desc = E.inspectText(valOf("fb-idea-pain")).purified;
      if (state.hfEd.sections[3]) state.hfEd.sections[3].desc = E.inspectText(valOf("fb-idea-sol")).purified;
      state.hfEd.step = 2;
    }
    toast("초안 반영 후 2단계 이동");
  } else if (act === "form-tab") state.hfFormTab = val;
  else if (act === "toggle-form-preview") state.hfShowFormPreview = !state.hfShowFormPreview;
  else if (act === "toggle-privacy") { curForm.privacyConsent = curForm.privacyConsent === false; FB.saveForms(state.hfForms); }
  else if (act === "toggle-quicksave") { curForm.quickSaveBlock = curForm.quickSaveBlock === false; FB.saveForms(state.hfForms); }
  else if (act === "toggle-q-req") { var qi = Number(fbBtn.getAttribute("data-idx")); if (curForm.questions[qi]) { curForm.questions[qi].req = curForm.questions[qi].req === false; FB.saveForms(state.hfForms); } }
  else if (act === "new-form") {
    var nf = JSON.parse(JSON.stringify(curForm)); nf.id = "FRM-" + Date.now().toString(36).toUpperCase().slice(-4); nf.title = "[" + state.bizUnit.toUpperCase() + "] 신규 폼 (" + nf.id + ")";
    state.hfForms.unshift(nf); state.hfActiveFormId = nf.id; FB.saveForms(state.hfForms); toast("새 폼 생성 완료");
  } else if (act === "add-question") {
    if (curForm.questions.length >= 20) { toast("최대 20문항까지 가능해요."); return true; }
    curForm.questions.push({ id: "Q" + (curForm.questions.length + 1), type: valOf("fb-new-q-type", "객관식 (하나)"), req: true, title: E.inspectText(valOf("fb-new-q-title", "신규 검증 질문")).purified, options: "기본 옵션", topAnswer: "집계 중", dropCount: 0, dropPct: 0.0 });
    FB.saveForms(state.hfForms); toast("질문 추가 완료");
  } else if (act === "move-q") {
    var idx = Number(fbBtn.getAttribute("data-idx")), to = idx + Number(fbBtn.getAttribute("data-dir"));
    if (to >= 0 && to < curForm.questions.length) { curForm.questions.splice(to, 0, curForm.questions.splice(idx, 1)[0]); curForm.questions.forEach(function (q, i) { q.id = "Q" + (i + 1); }); FB.saveForms(state.hfForms); }
  } else if (act === "del-q") {
    curForm.questions.splice(Number(fbBtn.getAttribute("data-idx")), 1); curForm.questions.forEach(function (q, i) { q.id = "Q" + (i + 1); }); FB.saveForms(state.hfForms); toast("질문 삭제 완료");
  } else if (act === "simulate-submit") {
    curForm.submittedCount = (curForm.submittedCount || 72) + 1; curForm.openedCount = (curForm.openedCount || 173) + 1; FB.saveForms(state.hfForms);
    DB.addCustomerResponse({ formId: curForm.id, biz: curForm.biz || "gosutem", contact: valOf("fb-sim-contact", "010-8821-3100"), summary: curForm.title + " 응답 완료" }, H);
    state.hfFormTab = "results"; toast("#admin/customers 단일 원장 적재 완료!");
  } else if (act === "export-csv") { DB.exportCustomersCsv(toast); return true; }
  else if (act === "manage-tab") state.hfManageTab = val;
  else if (act === "toggle-page-pub") { if (state.hfEd) state.hfEd.unpub = !state.hfEd.unpub; toast(state.hfEd && state.hfEd.unpub ? "공개 중지됨" : "다시 공개 완료"); }
  else if (act === "translate-lang") {
    var TR15 = {
      en: ["Save KRW 25,000 in Month 1 by skipping 3 items", "Zero ad links on top. Cross-checked by 5 swim coaches.", "Save Checklist (1s)"],
      ja: ["水泳初月3つ省くだけで25,000ウォン節約", "最初の画面に購入リンク0件。コーチ5人の交差検証。", "1秒チェックリスト保存"],
      "zh-CN": ["首月少买3件立省25,000韩元", "首屏0条购买链接，5位资深教练交叉验证。", "1秒保存清单"],
      "zh-TW": ["首月少買3樣現省25,000韓元", "首屏0條購買連結，5位資深教練交叉驗證。", "1秒儲存清單"],
      vi: ["Tiết kiệm 25.000 KRW tháng đầu bằng cách bỏ 3 món", "0 liên kết mua hàng. Đối chiếu bởi 5 HLV bơi lội.", "Lưu danh sách (1s)"],
      th: ["ประหยัด 25,000 วอนในเดือนแรก แค่ตัด 3 อย่างออก", "ไม่มีลิงก์ขายในหน้าแรก ตรวจสอบโดยโค้ช 5 คน", "บันทึกรายการ (1 วิ)"],
      es: ["Ahorra 25.000 KRW el primer mes evitando 3 artículos", "Sin enlaces de compra arriba. Validado por 5 expertos.", "Guardar lista (1s)"],
      fr: ["Économisez 25 000 KRW le 1er mois en évitant 3 articles", "Aucun lien d'achat en haut. Vérifié par 5 coachs.", "Enregistrer (1s)"],
      de: ["Im 1. Monat 25.000 KRW sparen durch 3 Verzicht-Teile", "0 Kauflinks oben. Von 5 Schwimmcoaches geprüft.", "Checkliste sichern"],
      id: ["Hemat 25.000 KRW bulan pertama dengan hindari 3 barang", "0 tautan jualan di awal. Teruji 5 pelatih renang.", "Simpan Daftar (1d)"],
      ar: ["وفر 25,000 وون في الشهر الأول بتجنب 3 منتجات", "بلا روابط بيع في المقدمة. تم التحقق بواسطة 5 مدربين.", "حفظ القائمة (1ث)"],
      ru: ["Сэкономьте 25 000 вон в 1-й месяц без 3 лишних вещей", "0 рекламных ссылок. Проверено 5 тренерами.", "Сохранить список"],
      pt: ["Economize 25.000 KRW no 1º mês pulando 3 itens", "Sem links de compra no topo. Validado por 5 treinadores.", "Salvar lista (1s)"],
      hi: ["पहले महीने 3 सामान छोड़कर 25,000 KRW बचाएं", "ऊपर 0 विज्ञापन लिंक। 5 तैराकी प्रशिक्षकों द्वारा सत्यापित।", "सूची सहेजें (1s)"]
    };
    if (!state.hfTranslatedLangs) state.hfTranslatedLangs = ["ko"];
    if (state.hfTranslatedLangs.indexOf(val) === -1) state.hfTranslatedLangs.push(val);
    if (state.hfEd && state.hfEd.sections && state.hfEd.sections[0]) {
      var h0 = state.hfEd.sections[0];
      if (!state.hfEd.koOrigin) state.hfEd.koOrigin = { h: h0.headline, d: h0.desc, c: h0.cta, nav: state.hfEd.topNavCta };
      state.hfEd.activeLang = val;
      if (val === "ko") {
        h0.headline = state.hfEd.koOrigin.h; h0.desc = state.hfEd.koOrigin.d; h0.cta = state.hfEd.koOrigin.c; state.hfEd.topNavCta = state.hfEd.koOrigin.nav;
      } else if (TR15[val]) {
        h0.headline = TR15[val][0]; h0.desc = TR15[val][1]; h0.cta = TR15[val][2]; state.hfEd.topNavCta = TR15[val][2];
      }
    }
    toast("🌐 [" + val.toUpperCase() + "] 0원 정적 번역팩 즉시 반영 완료");
  } else if (act === "save-og-domain") {
    if (state.hfEd) { state.hfEd.ogTitle = valOf("fb-og-title", state.hfEd.title); state.hfEd.ogDesc = valOf("fb-og-desc", ""); }
    toast("✓ 공유(OG) 및 도메인 저장 완료");
  } else if (act === "publish-now") {
    var slugVal = valOf("fb-pub-slug", "gosutem-swim-v30"); if (state.hfEd) { state.hfEd.slug = slugVal; state.hfEd.unpub = false; }
    var newUtm = E.createUtmEntry("[" + state.bizUnit.toUpperCase() + "] 게시", "handyfit_cms", "landing", slugVal, slugVal);
    newUtm.biz = state.bizUnit === "all" ? "gosutem" : state.bizUnit;
    H.utmLinks.unshift(newUtm); DB.trackEvent("page_view", slugVal, "H1"); toast("🚀 /p/" + slugVal + " 게시 완료!");
  }
  renderAll(); return true;
};
