/* 고수템 3.0 에디토리얼 컨트롤러 (ebc115a 29CM·STUMP 원형 복원 + 실물 2×2 룩북 + DEC-65 2단 최저가 비교 시트 병합) */
const STORAGE_KEY = 'gosutem.v3.state.v2';
const FTC_SHEET_NOTICE = '<div class="ftc-box"><b>[경제적 이해관계 안내]</b> 아래 구매처 중 <b>[제휴]</b> 표기 링크는 쿠팡 파트너스 활동의 일환으로 이에 따른 일정액의 수수료를 제공받습니다. 단, 정렬 순위는 수수료·광고비와 무관하게 배송비 포함 최저가순(비제휴·미개봉 중고·0원 대안 포함)으로만 고정됩니다.</div>';

let st = { cat:'전체', slide:0, cur:STORIES[0], tab:'story', grid2:false, likes:{}, acts:[], gear:{}, sheetOpen:{}, drawerMode:'detail' };

function won(n){ return (Number(n)||0).toLocaleString('ko-KR') + '원'; }

function loadState(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        st.likes = parsed.likes || {};
        st.acts = Array.isArray(parsed.acts) ? parsed.acts : [];
        st.gear = parsed.gear || {};
      }
    }
  } catch (e) {}
  updateBadge();
}

function saveState(){
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      likes: st.likes, acts: st.acts, gear: st.gear, updatedAt: new Date().toISOString()
    }));
  } catch (e) {}
  updateBadge();
}

function updateBadge(){
  const buyCnt = Object.values(st.gear).filter(v => v === 'buy').length;
  const cnt = document.getElementById('actCnt');
  if (cnt) cnt.textContent = st.acts.length + buyCnt;
}

function resetPilotSession(){
  st.likes = {}; st.acts = []; st.gear = {}; st.sheetOpen = {};
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  updateBadge();
  renderFeed();
  if (document.getElementById('overlay').classList.contains('open')) renderDrawer();
  toast('시연 기록을 초기화했어요');
}

function toast(m){
  const t = document.getElementById('toast');
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(t._id);
  t._id = setTimeout(() => t.classList.remove('show'), 1900);
}

function setMode(m){
  document.body.classList.toggle('mob', m === 'mob');
  document.getElementById('mPc').classList.toggle('on', m === 'pc');
  document.getElementById('mMob').classList.toggle('on', m === 'mob');
}

function resetHome(){
  st.cat = '전체';
  const qi = document.getElementById('qInput');
  if (qi) qi.value = '';
  renderCats(); renderFeed();
  window.scrollTo({ top:0, behavior:'smooth' });
}

function renderHero(){
  const s = HERO_SLIDES[st.slide];
  const img = document.getElementById('heroImg');
  img.style.opacity = '.35';
  setTimeout(() => { img.src = s.img; img.style.opacity = '1'; }, 140);
  document.getElementById('heroK').textContent = s.k;
  document.getElementById('heroT').textContent = s.t;
  document.getElementById('heroDots').innerHTML = HERO_SLIDES.map((_, i) =>
    `<button class="${i === st.slide ? 'on' : ''}" onclick="st.slide=${i};renderHero()" aria-label="슬라이드 ${i + 1}"></button>`
  ).join('');
}
setInterval(() => { st.slide = (st.slide + 1) % HERO_SLIDES.length; renderHero(); }, 5200);

function renderCats(){
  document.getElementById('catList').innerHTML = Object.keys(ICONS).map(k => `
    <button class="cat-btn ${st.cat === k ? 'on' : ''}" onclick="st.cat='${k}';renderCats();renderFeed()">
      <svg viewBox="0 0 24 24">${ICONS[k]}</svg>
      <span>${k}</span>
    </button>`).join('');
}

function toggleLike(id, e){
  e.stopPropagation();
  st.likes[id] = !st.likes[id];
  saveState();
  renderFeed();
  toast(st.likes[id] ? '찜한 가방에 저장했어요' : '찜을 해제했어요');
}

function renderFeed(){
  const q = (document.getElementById('qInput')?.value || '').trim().toLowerCase();
  const list = STORIES.filter(s =>
    (st.cat === '전체' || s.cat === st.cat) &&
    (!q || s.title.toLowerCase().includes(q) || s.cat.includes(q) || s.who.toLowerCase().includes(q) || s.intro.toLowerCase().includes(q))
  );
  document.getElementById('feedCount').textContent = `${list.length}개의 검증된 가방`;
  const grid = document.getElementById('feedGrid');
  grid.innerHTML = list.map(s => `
    <article class="card" onclick="openStory('${s.id}')">
      <div class="thumb">
        <img src="${s.photo}" alt="${s.title}" loading="lazy">
        <span class="pill-tag">${s.tag}</span>
        <button class="like-btn ${st.likes[s.id] ? 'on' : ''}" onclick="toggleLike('${s.id}',event)" aria-label="찜">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-8.4C.9 9.4 2.7 5.5 6.4 5.1c2-.2 3.8.9 4.6 2.4.8-1.5 2.6-2.6 4.6-2.4 3.7.4 5.5 4.3 3.7 7.5C19 16.6 12 21 12 21Z"/></svg>
        </button>
      </div>
      <div class="c-body">
        <div class="c-top"><span class="c-who">${s.who}</span><span class="c-help">도움됨 ${s.help}</span></div>
        <h3 class="c-title">${s.title}</h3>
        <p class="c-intro">${s.intro}</p>
      </div>
    </article>`).join('');
  requestAnimationFrame(() => {
    grid.querySelectorAll('.card').forEach((el, i) => setTimeout(() => el.classList.add('vis'), i * 50));
  });
}

function openStory(id){
  st.cur = STORIES.find(s => s.id === id) || STORIES[0];
  st.drawerMode = 'detail';
  st.tab = 'story';
  /* DEC-65: 가방을 처음 열 때는 외부 제휴 링크 시트를 모두 닫아 1·2단 무광고 판정 유지 */
  st.sheetOpen = {};
  document.getElementById('drawerTabs').style.display = 'inline-flex';
  document.getElementById('photoModeBtn').style.display = 'inline-block';
  renderDrawer();
  document.getElementById('overlay').classList.add('open');
}

function openMyActivity(){
  st.drawerMode = 'activity';
  document.getElementById('drawerTabs').style.display = 'none';
  document.getElementById('photoModeBtn').style.display = 'none';
  renderDrawer();
  document.getElementById('overlay').classList.add('open');
}

function closeDrawer(){ document.getElementById('overlay').classList.remove('open'); }
function switchDrawer(t){ st.tab = t; renderDrawer(); }

function togglePhotoGrid(){
  st.grid2 = !st.grid2;
  document.getElementById('photoModeBtn').textContent = st.grid2 ? '대표 사진 크게' : '2×2 룩북';
  renderDrawer();
}

function toggleAct(id, title, cat){
  const i = st.acts.findIndex(x => x.id === id);
  if (i >= 0) { st.acts.splice(i, 1); toast('체크리스트에서 뺐어요'); }
  else { st.acts.push({ id, title, cat, done:false, savedAt:new Date().toISOString() }); toast('내 체크리스트에 담았어요!'); }
  saveState();
  renderDrawer();
}

function toggleDone(id){
  const it = st.acts.find(x => x.id === id);
  if (!it) return;
  it.done = !it.done;
  saveState();
  renderDrawer();
  toast(it.done ? '첫 행동 완료!' : '다시 해볼 항목으로 변경했어요');
}

function setGear(gid, val, isAvoid){
  st.gear[gid] = val;
  if (val === 'buy' && !isAvoid) st.sheetOpen[gid] = true;
  else if (val !== 'buy') st.sheetOpen[gid] = false;
  saveState();
  renderDrawer();
}

function toggleSheet(gid){
  st.sheetOpen[gid] = !st.sheetOpen[gid];
  renderDrawer();
}

function openAllPickedSheets(){
  const s = st.cur;
  let opened = 0;
  s.gears.forEach(g => {
    if (!g.avoid && (st.gear[g.id] === 'buy' || !st.gear[g.id])) {
      st.gear[g.id] = 'buy';
      st.sheetOpen[g.id] = true;
      opened++;
    }
  });
  saveState();
  renderDrawer();
  if (opened > 0) toast('최저가·미개봉 중고 구매처 시트를 열었어요');
}

loadState(); renderHero(); renderCats(); renderFeed();
