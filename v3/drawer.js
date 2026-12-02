/* 고수템 3.0 드로어 렌더러 (1·2단 안 살 기준 + 3단 DEC-65 최저가 구매처 비교 시트) */
function calcBagSavings(s){
  let myTotal = 0;
  s.gears.forEach(g => {
    const choice = st.gear[g.id] || (g.avoid ? 'no' : 'buy');
    if (choice === 'buy' && !g.avoid && g.offers && g.offers.length) {
      const minOffer = g.offers.reduce((m, o) => (o.price >= 0 && o.price < m ? o.price : m), g.offers[0].price);
      myTotal += minOffer;
    }
  });
  const base = s.baseTotal || s.gears.reduce((a, g) => a + (g.base || 0), 0);
  return { base, myTotal, saved: Math.max(0, base - myTotal) };
}

function renderDrawer(){
  const body = document.getElementById('drawerBody'), foot = document.getElementById('drawerFoot');
  if (st.drawerMode === 'activity') {
    const pickedGears = [];
    STORIES.forEach(s => s.gears.forEach(g => {
      if (st.gear[g.id] === 'buy' && !g.avoid) pickedGears.push({ bag: s.cat, name: g.name, minP: g.offers?.[0]?.price || 0, bagId: s.id });
    }));
    body.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px">
        <h2 style="margin:0;font-size:22px;font-weight:800">내 장바구니 · 첫 행동 (${pickedGears.length + st.acts.length})</h2>
        ${(st.acts.length || pickedGears.length) ? `<button class="reset-btn" onclick="resetPilotSession()">전체 비우기</button>` : ''}
      </div>
      <p style="margin:0 0 18px;font-size:13.5px;color:var(--sub)">고른 꼭 필요한 물건과 5분 첫 행동을 한곳에서 확인합니다.</p>
      ${pickedGears.length ? `<h3 style="font-size:14px;font-weight:800;margin:0 0 8px">담아둔 최저가 비교 품목 (${pickedGears.length})</h3>` + pickedGears.map(p => `
        <div class="act-card picked" onclick="openStory('${p.bagId}');switchDrawer('gear')">
          <div><div style="font-size:11.5px;font-weight:700;color:var(--sub)">${p.bag}</div><div style="font-size:14.5px;font-weight:700">${p.name}</div></div>
          <strong style="font-size:13.5px;color:var(--ok)">${won(p.minP)}~ ›</strong>
        </div>`).join('') : ''}
      <h3 style="font-size:14px;font-weight:800;margin:16px 0 8px">담아둔 5분 첫 행동 (${st.acts.length})</h3>
      ${st.acts.length ? st.acts.map(a => `
        <div class="act-card my-item ${a.done ? 'done picked' : ''}" onclick="toggleDone('${a.id}')">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:var(--sub)">${a.cat}</div>
            <div style="font-size:14.5px;font-weight:700;margin-top:2px">${a.title}</div>
          </div>
          <div class="chk">${a.done ? '✓' : ''}</div>
        </div>`).join('') : '<div style="padding:28px 0;text-align:center;color:var(--sub)">아직 담긴 첫 행동이 없습니다.<br>가방 카드를 열어 5분 체크리스트를 담아보세요.</div>'}`;
    foot.innerHTML = `<button class="btn-dark" onclick="closeDrawer()">계속 둘러보기</button>`;
    return;
  }

  const s = st.cur;
  document.getElementById('dtStory').classList.toggle('on', st.tab === 'story');
  document.getElementById('dtGear').classList.toggle('on', st.tab === 'gear');
  document.getElementById('photoModeBtn').style.display = st.tab === 'story' ? 'inline-block' : 'none';
  document.getElementById('photoModeBtn').textContent = st.grid2 ? '대표 사진 크게' : '2×2 룩북';

  if (st.tab === 'story') {
    const lb = s.lookbook && s.lookbook.length >= 4 ? s.lookbook : [s.photo, s.photo, s.photo, s.photo];
    const imgHtml = st.grid2
      ? `<div class="d-grid2">${lb.slice(0, 4).map(u => `<img src="${u}" alt="${s.title} 구성품">`).join('')}</div>`
      : `<img class="d-photo" src="${s.photo}" alt="${s.title}">`;
    const badgesHtml = (s.badges || []).map((b, i) => `<span class="d-badge ${i === 0 ? 'ok' : ''}">${b}</span>`).join('');
    body.innerHTML = `<div class="d-split">
      <div>${imgHtml}</div>
      <div>
        <div class="d-badges">${badgesHtml}</div>
        <div style="font-size:12px;font-weight:700;color:var(--sub)">${s.cat} · ${s.who}</div>
        <h2 style="margin:6px 0 16px;font-size:24px;font-weight:800;line-height:1.3;letter-spacing:-.02em">${s.title}</h2>
        <div class="sum-box"><div class="k">현장 고수가 먼저 걸러낸 이유</div><div class="v">${s.why}</div></div>
        <div class="sum-box"><div class="k">입문자가 결제를 미루던 병목</div><div class="v">${s.stuck}</div></div>
        <div class="sum-box"><div class="k">이런 입문자께 맞아요</div><div class="v">${s.fit}</div></div>
        <h3 style="margin:20px 0 10px;font-size:15px;font-weight:800">돈 쓰기 전 오늘 바로 해볼 5분 체크 (제휴 링크 0개)</h3>
        ${s.actions.map(a => {
          const p = st.acts.some(x => x.id === a.id);
          return `<button class="act-card ${p ? 'picked' : ''}" onclick="toggleAct('${a.id}','${a.t.replace(/'/g, "\\'")}','${s.cat}')">
            <div><div style="font-size:14.5px;font-weight:700;margin-bottom:2px">${a.t}</div><div style="font-size:12.5px;color:var(--sub)">${a.d}</div></div>
            <div class="chk">${p ? '✓' : ''}</div>
          </button>`;
        }).join('')}
      </div>
    </div>`;
    foot.innerHTML = `<button class="btn-line" onclick="openMyActivity()">내 장바구니</button><button class="btn-dark" onclick="switchDrawer('gear')">준비물 탁탁탁 · 최저가 비교 →</button>`;
  } else {
    const opts = [{ k:'have', l:'이미 있음(0원)' }, { k:'alt', l:'대체·대여' }, { k:'no', l:'안 사도 됨' }, { k:'buy', l:'최저가 비교' }];
    const sv = calcBagSavings(s);
    body.innerHTML = `<div class="save-banner">
        <div><div style="font-size:11.5px;color:#B5B8B1">무작정 풀세트 ${won(sv.base)} 대비 내 선택 예상 합계</div><strong style="font-size:17px">${won(sv.myTotal)}</strong></div>
        <div><b>-${won(sv.saved)} 절약</b></div>
      </div>
      <h2 style="margin:0 0 6px;font-size:21px;font-weight:800">${s.cat} 준비물, 살 것만 탁탁탁 골라보세요</h2>
      <p style="margin:0 0 16px;font-size:13px;color:var(--sub)">필요한 품목의 [최저가 구매처 비교 열기]를 누를 때만 새상품·미개봉 중고 판매처 시트가 열립니다.</p>
      ${s.gears.map(g => {
        const curOpt = st.gear[g.id] || (g.avoid ? 'no' : 'buy');
        const isOpen = !!st.sheetOpen[g.id];
        const minP = g.offers && g.offers.length ? g.offers[0].price : 0;
        const offersHtml = isOpen && g.offers ? `<div class="p-sheet">
          ${ !g.avoid ? FTC_SHEET_NOTICE : '' }
          <div class="offer-list">${g.offers.map((o, idx) => `
            <div class="offer-row ${idx === 0 && !g.avoid ? 'best' : ''}">
              <div class="offer-left">
                <div class="offer-store">${o.store}<span class="offer-tag ${o.cls || ''}">${o.tag}</span></div>
                <div class="offer-sub">${o.sub}</div>
              </div>
              <div class="offer-right">
                <span class="offer-price">${won(o.price)}</span>
                ${o.url ? `<a class="offer-go ${o.cls === 'aff' ? '' : 'plain'}" href="${o.url}" target="_blank" rel="${o.cls === 'aff' ? 'sponsored noopener' : 'noopener'}">이동 ↗</a>` : ''}
              </div>
            </div>`).join('')}
          </div>
        </div>` : '';
        return `<div class="gear-card ${g.avoid ? 'warn' : ''}">
          <div class="gear-top">
            ${g.img ? `<img class="gear-thumb" src="${g.img}" alt="${g.name}">` : ''}
            <div class="gear-meta">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <strong>${g.name}</strong>
                ${g.avoid ? '<span class="avoid-pill">초보 사지 마</span>' : ''}
              </div>
              <div class="gear-price-hint">${g.avoid ? `안 사면 ${won(g.base)} 즉시 절약` : `최저가·미개봉 중고 ${won(minP)}부터 (시중 ${won(g.base)})`}</div>
            </div>
          </div>
          <div style="font-size:13px;color:var(--sub);line-height:1.48">${g.tip}</div>
          <div class="chip4">${opts.map(o => `<button class="st-chip ${o.k === 'buy' ? 'buy' : ''} ${curOpt === o.k ? 'on' : ''}" onclick="setGear('${g.id}','${o.k}',${!!g.avoid})">${o.l}</button>`).join('')}</div>
          ${!g.avoid ? `<button type="button" class="p-toggle ${isOpen ? 'open' : ''}" onclick="toggleSheet('${g.id}')"><span>새상품·미개봉 중고 구매처 비교 (${g.offers.length}곳)</span><span>${isOpen ? '접기 ▴' : '최저가 구매처 비교 열기 ▾'}</span></button>` : ''}
          ${offersHtml}
        </div>`;
      }).join('')}`;
    foot.innerHTML = `<button class="btn-line" onclick="switchDrawer('story')">← 안 살 기준으로</button><button class="btn-dark" onclick="openAllPickedSheets()">고른 품목 최저가 구매처 한 번에 열기</button>`;
  }
}
