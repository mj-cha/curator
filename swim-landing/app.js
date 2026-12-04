/* 고수템 수영 입문 랜딩 v2.0 인터랙션 · 유튜버 5인 실물 보드 · 10초 토르소 · Supabase 설문·UTM 연동 */
const MARKET_BUNDLE_TOTAL = 158000;
const gearSelections = { goggles: 'new', suit: 'new', cap: 'new', pouch: 'new' };
const surveyState = { situation: '구민센터 실내 초급', torsoSize: '90 (M)', q1: '', q2: '', q3: '' };
let torsoTimer = null;

function TEL() { return window.GOSUTEM_TELEMETRY || null; }
function formatWon(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }

function goWithUtm(a) {
  const t = TEL();
  if (t && a && a.href) a.href = t.appendUtm(a.href, 'from_swim_landing');
  return true;
}

function setPreviewMode(isMobile) {
  document.body.classList.toggle('mob-preview', Boolean(isMobile));
  document.getElementById('btnPc').classList.toggle('is-on', !isMobile);
  document.getElementById('btnMob').classList.toggle('is-on', Boolean(isMobile));
}

function renderBoardTabs() {
  const wrap = document.getElementById('boardTabs');
  if (!wrap) return;
  wrap.innerHTML = YOUTUBER_BOARDS.map((b, i) => `
    <button type="button" class="btab ${i === 0 ? 'is-on' : ''}" onclick="selectBoard('${b.id}', this)">${b.label}</button>
  `).join('');
  selectBoard(YOUTUBER_BOARDS[0].id);
}

function selectBoard(id, btn) {
  const b = YOUTUBER_BOARDS.find((x) => x.id === id) || YOUTUBER_BOARDS[0];
  if (btn) {
    document.querySelectorAll('.btab').forEach((el) => el.classList.remove('is-on'));
    btn.classList.add('is-on');
    if (TEL()) TEL().track('board_switch', { board: b.id });
  }
  document.getElementById('boardImg').src = b.img;
  document.getElementById('boardImg').alt = b.who + ' 실물 수영 가방 8종 합본';
  document.getElementById('boardWho').textContent = b.who;
  document.getElementById('boardLink').href = b.videoUrl;
  document.getElementById('boardQuote').textContent = b.quote + ' (' + b.summary + ')';
}

function selectSituation(key, btn) {
  const item = SWIM_SITUATIONS[key] || SWIM_SITUATIONS.indoor;
  surveyState.situation = item.label;
  document.querySelectorAll('.sit-chip').forEach((el) => el.classList.remove('is-on'));
  if (btn) {
    btn.classList.add('is-on');
    if (TEL()) TEL().track('situation_select', { situation: key });
  }
  document.getElementById('sitBadge').textContent = item.badge;
  document.getElementById('sitDesc').textContent = item.desc;
  document.getElementById('sitTip').textContent = item.tip;
}

function renderAvoidCards() {
  const wrap = document.getElementById('avoidContainer');
  wrap.innerHTML = AVOID_ITEMS.map((item) => `
    <article class="avoid-card">
      <div>
        <div class="avoid-top">
          <img src="${item.img}" alt="${item.name}">
          <div>
            <div class="avoid-rank">${item.rank}</div>
            <h3 class="avoid-name">${item.name}</h3>
            <span class="avoid-save num">구매 보류 시 -${formatWon(item.saved)}</span>
          </div>
        </div>
        <p class="avoid-sum">${item.summary}</p>
      </div>
      <div>
        <button type="button" class="avoid-more-btn" onclick="toggleAvoidDetail('${item.id}', this)">
          <span>실제 유튜버·강사 근거 보기</span>
          <span>+</span>
        </button>
        <div class="avoid-detail" id="detail-${item.id}">${item.detail}</div>
      </div>
    </article>
  `).join('');
}

function toggleAvoidDetail(id, btn) {
  const box = document.getElementById('detail-' + id);
  if (!box) return;
  const open = box.classList.toggle('is-open');
  btn.lastElementChild.textContent = open ? '−' : '+';
}

function switchCrossIssue(key, btn) {
  const issue = CROSS_ISSUES[key] || CROSS_ISSUES.goggles;
  if (btn) {
    document.querySelectorAll('.itab').forEach((el) => el.classList.remove('is-on'));
    btn.classList.add('is-on');
    if (TEL()) TEL().track('cross_tab', { tab: key });
  }
  document.getElementById('crossIssueBody').innerHTML = `
    <div class="vote-head">
      <span style="color:#0F4C81;">${issue.proLabel}</span>
      <span style="color:#B91C1C;">${issue.conLabel}</span>
    </div>
    <div class="vote-bar"><div class="vote-fill" style="width:${issue.ratio}%;"></div></div>
    ${issue.comments.map((c) => `
      <div class="op-item"><b>[${c.badge}]</b> <span>${c.text}</span></div>
    `).join('')}
  `;
}

function calcSwimFit(fromUser) {
  const gender = document.getElementById('fitGender').value;
  const h = Number(document.getElementById('fitHeight').value) || 163;
  const w = Number(document.getElementById('fitWeight').value) || 54;
  const estTorso = Math.round(h * 0.88 + (w - 52) * 0.42);
  let size = '90 (M)';
  let tip = '어깨끈 눌림이 적고 물속 들뜸을 막아 주는 표준 호수입니다.';

  if (gender === 'f') {
    if (estTorso < 140 && w < 49) {
      size = '85 (S)';
      tip = '마른 체형 밀착 호수입니다. 탄탄이 탈착이 뻑뻑하면 입문 첫 달은 90(M)도 편합니다.';
    } else if (estTorso <= 148 && w <= 57) {
      size = '90 (M)';
      tip = '한국 여성 센티·후그·배럴 탄탄이에서 실패가 가장 적은 표준 호수입니다.';
    } else if (estTorso <= 155 && w <= 65) {
      size = '95 (L)';
      tip = '폴리 100% 탄탄이는 신축성이 낮으니 경계 체형은 95(L)가 어깨 통증을 줄입니다.';
    } else {
      size = '100 (XL)';
      tip = '허리·어깨 압박을 줄이는 여유 호수입니다. 물속에서는 살짝 늘어나 자연스럽게 맞습니다.';
    }
  } else {
    if (w < 64) size = '85~90 (S/M)';
    else if (w <= 75) size = '95 (L)';
    else if (w <= 86) size = '100 (XL)';
    else size = '105 (2XL)';
    tip = '남성 5부 재머·숏사각은 허리끈이 있어 엉덩이·허벅지 둘레에 맞추는 편이 안정적입니다.';
  }

  surveyState.torsoSize = size;
  document.getElementById('fitOutput').innerHTML = `
    <div style="font-size:12px;color:#0F4C81;font-weight:700;">추정 토르소 둘레 약 <span class="num">${estTorso}cm</span> · 탄탄이 기준</div>
    <div class="fit-size">권장 호수 ${size}</div>
    <p class="fit-tip">${tip}</p>
  `;
  if (fromUser && TEL()) {
    clearTimeout(torsoTimer);
    torsoTimer = setTimeout(() => TEL().track('torso_calc', { gender, h, w, size }), 700);
  }
}

function getItemPrice(g, mode) {
  if (mode === 'have') return 0;
  if (mode === 'used') return g.usedPrice;
  return g.newPrice;
}

function renderGears() {
  document.getElementById('gearContainer').innerHTML = CORE_GEARS.map((g) => {
    const mode = gearSelections[g.id] || 'new';
    const curPrice = getItemPrice(g, mode);
    const hasUsed = g.usedPrice < g.newPrice;
    return `
      <article class="gear-card">
        <div class="gear-main">
          <img src="${g.img}" alt="${g.name}">
          <div>
            <div class="gear-step">${g.step}</div>
            <h3 class="gear-title">${g.name}</h3>
            <div class="gear-spec">${g.spec}</div>
            <p class="gear-ment">${g.mentorNote}</p>
          </div>
        </div>
        <div class="gear-ctrl">
          <div class="state-seg" role="group" aria-label="${g.name} 구매 경로 선택">
            <button type="button" class="${mode === 'new' ? 'is-on' : ''}" onclick="setGearMode('${g.id}','new')">신품 ${formatWon(g.newPrice)}</button>
            ${hasUsed
              ? `<button type="button" class="${mode === 'used' ? 'is-on' : ''}" onclick="setGearMode('${g.id}','used')">${g.usedPrice === 0 ? '집 대안 0원' : '최저·중고 ' + formatWon(g.usedPrice)}</button>`
              : `<button type="button" disabled title="${g.noUsedReason}">신품 권장</button>`}
            <button type="button" class="${mode === 'have' ? 'is-on' : ''}" onclick="setGearMode('${g.id}','have')">이미 있음 0원</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong class="num" style="font-size:15px">${formatWon(curPrice)}</strong>
            <button type="button" class="sheet-open-btn" onclick="openPriceSheet('${g.id}')">실물 판매처 보기</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
  updateTotals();
}

function setGearMode(id, mode) {
  gearSelections[id] = mode;
  renderGears();
}

function applyPreset(kind) {
  if (kind === 'mix') {
    gearSelections.goggles = 'used';
    gearSelections.suit = 'new';
    gearSelections.cap = 'used';
    gearSelections.pouch = 'used';
  } else {
    gearSelections.goggles = 'new';
    gearSelections.suit = 'new';
    gearSelections.cap = 'new';
    gearSelections.pouch = 'new';
  }
  document.getElementById('presetNew').classList.toggle('is-on', kind !== 'mix');
  document.getElementById('presetMix').classList.toggle('is-on', kind === 'mix');
  if (TEL()) TEL().track('preset_select', { kind });
  renderGears();
}

function getTotals() {
  const total = CORE_GEARS.reduce((acc, g) => acc + getItemPrice(g, gearSelections[g.id]), 0);
  const saved = Math.max(0, MARKET_BUNDLE_TOTAL - total);
  return { total, saved, pct: ((saved / MARKET_BUNDLE_TOTAL) * 100).toFixed(1) };
}

function updateTotals() {
  const t = getTotals();
  document.getElementById('stickyTotalTxt').textContent = '내 첫 달 실물 조합 ' + formatWon(t.total);
  document.getElementById('stickySaveTxt').textContent = `관행 풀세트(15.8만) 대비 -${formatWon(t.saved)} (-${t.pct}%) 절약`;
}

function openPriceSheet(gearId) {
  const g = CORE_GEARS.find((item) => item.id === gearId);
  if (!g) return;
  if (TEL()) TEL().track('price_sheet_open', { gearId });
  document.getElementById('sheetTitle').textContent = g.name + ' · 최저가 비교';
  const sorted = [...g.offers].sort((a, b) => a.price - b.price);
  document.getElementById('sheetOffers').innerHTML = sorted.map((o) => `
    <div class="offer-row">
      <div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
          <span class="offer-badge ${o.badgeCls}">${o.type}</span>
          <strong style="font-size:13.5px;">${o.store}</strong>
        </div>
        <div style="font-size:12px;color:#64748B;">${o.note}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <strong class="num" style="font-size:15px;">${formatWon(o.price)}</strong>
        ${o.url ? `<a class="offer-go" href="${o.url}" target="_blank" rel="noopener noreferrer">이동</a>` : `<span style="font-size:12px;font-weight:800;color:#146C43;">0원 해결</span>`}
      </div>
    </div>
  `).join('');
  document.getElementById('priceBackdrop').classList.add('is-open');
}

function closePriceSheet() { document.getElementById('priceBackdrop').classList.remove('is-open'); }
function scrollToSurvey() { document.getElementById('stepSurvey').scrollIntoView({ behavior: 'smooth' }); }

function pickSurvey(qKey, btn) {
  const group = btn.parentElement;
  group.querySelectorAll('.sq-btn').forEach((el) => el.classList.remove('is-on'));
  btn.classList.add('is-on');
  surveyState[qKey] = btn.textContent.trim();
}

function buildChecklistText() {
  const t = getTotals();
  const lines = [
    '[고수템 수영 첫 달 실물 조합표]',
    '- 내 상황: ' + surveyState.situation + ' / 권장 탄탄이 호수: ' + surveyState.torsoSize,
    '- 예상 합계: ' + formatWon(t.total) + ' (관행 풀세트 대비 -' + formatWon(t.saved) + ' 절약)'
  ];
  CORE_GEARS.forEach((g) => {
    const m = gearSelections[g.id];
    lines.push('  · ' + g.name + ' : ' + (m === 'have' ? '이미 있음(0원)' : formatWon(getItemPrice(g, m))));
  });
  lines.push('- 기준표 다시 열기: https://mj-cha.github.io/curator/swim-landing/');
  return lines.join('\n');
}

function submitSwimSurvey() {
  const statusEl = document.getElementById('surveyStatus');
  if (!surveyState.q1 || !surveyState.q2 || !surveyState.q3) {
    statusEl.textContent = 'Q1~Q3 버튼 3개를 모두 눌러 주세요 (10초면 끝납니다).';
    statusEl.style.color = '#B91C1C';
    return;
  }
  const t = getTotals();
  const contact = (document.getElementById('surveyContact').value || '').trim();
  const checklist = buildChecklistText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(checklist).catch(() => {});
  }
  const tel = TEL();
  const payload = {
    situation: surveyState.situation,
    torsoSize: surveyState.torsoSize,
    q1_blocker: surveyState.q1,
    q2_budget: surveyState.q2,
    q3_bestFeature: surveyState.q3,
    gearSelections: Object.assign({}, gearSelections),
    totalPrice: t.total
  };
  if (tel) {
    tel.submitLead({
      formId: 'FRM-SWIM-V2',
      kind: '수영입문설문',
      contact,
      savedAmount: t.saved,
      payload
    }).then((res) => {
      statusEl.style.color = '#146C43';
      statusEl.textContent = res && res.ok
        ? `응답(${res.leadCode})이 고수하우스 DB에 안전 저장되었고, 내 준비물표가 클립보드에 복사되었습니다.`
        : `응답(${res.leadCode})이 안전 보관되었고, 내 준비물표가 클립보드에 복사되었습니다. (카톡 나에게 보내기에 Ctrl+V 하세요)`;
      showToast('설문 저장 + 준비물표 복사 완료');
    });
  } else {
    statusEl.style.color = '#146C43';
    statusEl.textContent = '내 준비물표가 클립보드에 복사되었습니다.';
    showToast('준비물표 복사 완료');
  }
}

function copyGuideLink() {
  const url = window.location.href.split('#')[0];
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast('수영 실물 비교 링크가 복사되었습니다.'));
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 2400);
}

document.addEventListener('DOMContentLoaded', () => {
  renderBoardTabs();
  selectSituation('indoor');
  renderAvoidCards();
  switchCrossIssue('goggles');
  calcSwimFit(false);
  renderGears();
});
