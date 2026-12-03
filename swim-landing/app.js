/* 고수템 수영 입문 통합 랜딩 인터랙션 모듈 · 무설명 탁탁탁 UX & DEC-65 2단 고지 */
const MARKET_BUNDLE_TOTAL = 158000;
const gearSelections = {
  goggles: 'new',
  suit: 'new',
  cap: 'new',
  pouch: 'new'
};

function formatWon(n) {
  return Number(n || 0).toLocaleString('ko-KR') + '원';
}

function setPreviewMode(isMobile) {
  document.body.classList.toggle('mob-preview', Boolean(isMobile));
  document.getElementById('btnPc').classList.toggle('is-on', !isMobile);
  document.getElementById('btnMob').classList.toggle('is-on', Boolean(isMobile));
}

function selectSituation(key, btn) {
  const item = SWIM_SITUATIONS[key] || SWIM_SITUATIONS.indoor;
  document.querySelectorAll('.sit-chip').forEach((el) => el.classList.remove('is-on'));
  if (btn) btn.classList.add('is-on');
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
          <span>현직 강사 보류 근거 보기</span>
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
  }
  const box = document.getElementById('crossIssueBody');
  box.innerHTML = `
    <div class="vote-head">
      <span style="color:#0F4C81;">${issue.proLabel}</span>
      <span style="color:#B91C1C;">${issue.conLabel}</span>
    </div>
    <div class="vote-bar"><div class="vote-fill" style="width:${issue.ratio}%;"></div></div>
    ${issue.comments.map((c) => `
      <div class="op-item">
        <b>[${c.badge}]</b>
        <span>${c.text}</span>
      </div>
    `).join('')}
  `;
}

function calcSwimFit() {
  const gender = document.getElementById('fitGender').value;
  const h = Number(document.getElementById('fitHeight').value) || 163;
  const w = Number(document.getElementById('fitWeight').value) || 54;
  const estTorso = Math.round(h * 0.88 + (w - 52) * 0.42);
  let size = '90 (M)';
  let tip = '어깨끈 눌림이 적고 물속 들뜸을 막아 주는 표준 호수입니다.';

  if (gender === 'f') {
    if (estTorso < 140 && w < 49) {
      size = '85 (S)';
      tip = '마른 체형 기준 밀착감이 좋은 호수입니다. 탈착이 뻑뻑하면 입문 첫 달은 90(M)도 무난합니다.';
    } else if (estTorso <= 148 && w <= 57) {
      size = '90 (M)';
      tip = '한국 여성 실내 탄탄이 연습복에서 가장 실패가 적은 표준 호수입니다.';
    } else if (estTorso <= 155 && w <= 65) {
      size = '95 (L)';
      tip = '상체 길이나 흉곽 둘레가 여유 있어 어깨 자국 통증을 줄여 주는 권장 호수입니다.';
    } else {
      size = '100 (XL)';
      tip = '탄탄이 원단은 물속에서 거의 늘어나지 않으므로 한 치수 여유 있는 100 호수가 편안합니다.';
    }
  } else {
    if (w < 63) size = '85 (S)';
    else if (w <= 72) size = '90 (M)';
    else if (w <= 81) size = '95 (L)';
    else size = '100 (XL)';
    tip = '남성 4부 내염소 탄탄이는 허리 조임끈이 내장되어 있어 허벅지 둘레 기준으로 고르면 안정적입니다.';
  }

  document.getElementById('fitOutput').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; flex-wrap:wrap;">
      <span style="font-size:12px; font-weight:800; color:#0F4C81;">권장 탄탄이 호수 (추정 토르소 약 <span class="num">${estTorso}cm</span>)</span>
      <span class="fit-size-badge num">${size}</span>
    </div>
    <p class="fit-note">${tip}</p>
  `;
}

function getItemPrice(gear, mode) {
  if (mode === 'have') return 0;
  if (mode === 'used') return gear.usedPrice;
  return gear.newPrice;
}

function renderGears() {
  const wrap = document.getElementById('gearContainer');
  wrap.innerHTML = CORE_GEARS.map((g) => {
    const mode = gearSelections[g.id] || 'new';
    const curPrice = getItemPrice(g, mode);
    const hasUsed = g.usedPrice < g.newPrice;
    return `
      <article class="gear-card">
        <div>
          <div class="gear-main">
            <img src="${g.img}" alt="${g.name}">
            <div style="flex:1;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <span class="gear-step">${g.step}</span>
                <strong class="num" style="font-size:15px;">${formatWon(curPrice)}</strong>
              </div>
              <h3 class="gear-title">${g.name}</h3>
              <p class="gear-spec">${g.spec}</p>
            </div>
          </div>
          <p class="gear-ment">${g.mentorNote}</p>
        </div>
        <div class="gear-ctrl">
          <div class="state-seg" role="group" aria-label="${g.name} 구매 방식 선택">
            <button type="button" class="${mode === 'new' ? 'is-on' : ''}" onclick="setGearMode('${g.id}', 'new')">신품 최저</button>
            ${hasUsed ? `<button type="button" class="${mode === 'used' ? 'is-on' : ''}" onclick="setGearMode('${g.id}', 'used')">${g.usedPrice === 0 ? '0원 집 대안' : '미개봉 중고'}</button>` : ''}
            <button type="button" class="${mode === 'have' ? 'is-on' : ''}" onclick="setGearMode('${g.id}', 'have')">보유(0원)</button>
          </div>
          <button type="button" class="sheet-open-btn" onclick="openPriceSheet('${g.id}')">배송비 포함 최종가 비교</button>
        </div>
      </article>
    `;
  }).join('');
  updateTotals();
}

function setGearMode(id, mode) {
  gearSelections[id] = mode;
  document.getElementById('presetNew').classList.remove('is-on');
  document.getElementById('presetMix').classList.remove('is-on');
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
  renderGears();
}

function updateTotals() {
  const total = CORE_GEARS.reduce((acc, g) => acc + getItemPrice(g, gearSelections[g.id]), 0);
  const saved = Math.max(0, MARKET_BUNDLE_TOTAL - total);
  const pct = ((saved / MARKET_BUNDLE_TOTAL) * 100).toFixed(1);
  document.getElementById('stickyTotalTxt').textContent = '내 첫 달 정석 조합 ' + formatWon(total);
  document.getElementById('stickySaveTxt').textContent = `구매 실패 0건 · 관행 풀세트 대비 -${formatWon(saved)} (-${pct}%) 절약`;
  document.getElementById('reallocEquipNum').textContent = formatWon(total);
}

function openPriceSheet(gearId) {
  const g = CORE_GEARS.find((item) => item.id === gearId);
  if (!g) return;
  document.getElementById('sheetTitle').textContent = g.name + ' · 배송비 포함 최종가 비교';
  const sorted = [...g.offers].sort((a, b) => a.price - b.price);
  document.getElementById('sheetOffers').innerHTML = sorted.map((o) => `
    <div class="offer-row">
      <div>
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:3px;">
          <span class="offer-badge ${o.badgeCls}">${o.type}</span>
          <strong style="font-size:13.5px;">${o.store}</strong>
        </div>
        <div style="font-size:12px; color:#64748B;">${o.note}</div>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <strong class="num" style="font-size:15px;">${formatWon(o.price)}</strong>
        ${o.url ? `<a class="offer-go" href="${o.url}" target="_blank" rel="noopener noreferrer">이동</a>` : `<span style="font-size:12px; font-weight:800; color:#146C43;">즉시 해결</span>`}
      </div>
    </div>
  `).join('');
  document.getElementById('priceBackdrop').classList.add('is-open');
}

function closePriceSheet() {
  document.getElementById('priceBackdrop').classList.remove('is-open');
}

function openSaveModal(titleTxt) {
  if (titleTxt) document.getElementById('saveModalTitle').textContent = titleTxt;
  document.getElementById('saveBackdrop').classList.add('is-open');
}

function closeSaveModal() {
  document.getElementById('saveBackdrop').classList.remove('is-open');
}

function confirmLocalSave() {
  try {
    localStorage.setItem('gosutem_swim_plan_v37', JSON.stringify({ savedAt: new Date().toISOString(), gearSelections }));
  } catch (e) {}
  closeSaveModal();
  showToast('내 수영 첫 달 준비물표가 이 기기에 저장되었습니다.');
}

function copyGuideLink() {
  const url = window.location.href.split('#')[0];
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast('수영 입문 기준표 링크가 복사되었습니다.'));
  } else {
    showToast('주소창의 링크를 복사해 공유해 주세요.');
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  renderAvoidCards();
  switchCrossIssue('goggles');
  calcSwimFit();
  renderGears();
});
