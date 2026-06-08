(function () {
  'use strict';

  const CFG = {
    COLS:    5,
    GAP:     14,
    PAD_L:   48,
    PAD_R:   48,
    PAD_TOP: 76,
    SPEED:   0.7,
    RESUME:  2000,
  };

  let activeFilter = 'all';
  let lastInteract = 0;
  let rafId        = null;
  let allCards     = [];   // keep refs to every card DOM el
  let targetScroll = 0;

  const scrollEl = document.getElementById('scroll-container');
  const world    = document.getElementById('world');
  const tooltip  = document.getElementById('tooltip');
  const ttTitle  = document.getElementById('tt-title');
  const ttSub    = document.getElementById('tt-sub');
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lb-img');
  const lbTitle  = document.getElementById('lb-title');
  const lbSub    = document.getElementById('lb-sub');
  const lbClose  = document.getElementById('lb-close');

  /* ── FILTERS ── */
  document.getElementById('filters').addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-item');
    if (!btn) return;
    document.querySelectorAll('.filter-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    buildLayout();
    scrollEl.scrollTop = 0;
  });

  function getFiltered() {
    return activeFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === activeFilter);
  }

  /* ── BUILD LAYOUT ── */
  function buildLayout() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    world.innerHTML = '';
    allCards = [];

    /*const vw    = window.innerWidth;
    const avail = vw - CFG.PAD_L - CFG.PAD_R;
    const cols  = Math.max(2, Math.min(CFG.COLS, Math.floor(vw / 160)));
    const cardW = Math.floor((avail - CFG.GAP * (cols - 1)) / cols);
    const cardH = Math.round(cardW * 0.62); */
    const cols = 5;

    const cardW = 140;
    const cardH = 78;

    const rowH = cardH + 120;
    
    const colGap = 70;

const totalGridWidth =
  cols * cardW +
  (cols - 1) * colGap;

const startX =
  (window.innerWidth - totalGridWidth) / 2;
    /*const rowH  = cardH + CFG.GAP;*/

    const base = getFiltered();
    if (!base.length) { world.style.height = '100vh'; startRaf(0, 1); return; }

    const COPIES = 6;
    const tiled  = [];
    for (let c = 0; c < COPIES; c++) base.forEach(p => tiled.push(p));

    const totalRows   = Math.ceil(tiled.length / cols);
    const worldHeight = CFG.PAD_TOP + totalRows * rowH + CFG.GAP;
    world.style.height = worldHeight + 'px';

    tiled.forEach((proj, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      // const x   = CFG.PAD_L + col * (cardW + CFG.GAP);
      const x = startX + col * (cardW + colGap);
      const y   = CFG.PAD_TOP + row * rowH;

      // OUTER wrapper — no overflow:hidden here, so scale can bleed outside
      const card = document.createElement('div');
      card.className = 'card';
      card.style.position   = 'absolute';
      card.style.left       = x + 'px';
      card.style.top        = y + 'px';
      card.style.width      = cardW + 'px';
      card.style.height     = cardH + 'px';
      card.style.cursor     = 'pointer';
      card.style.zIndex     = '1';
      card.style.transition = 'transform .8s cubic-bezier(.19,1,.22,1)';
      card.style.transform  = 'scale(1)';

      // INNER — overflow hidden here so image stays clipped to card bounds
      const inner = document.createElement('div');
      inner.style.width        = '100%';
      inner.style.height       = '100%';
      inner.style.overflow     = 'hidden';
      inner.style.borderRadius = '2px';

      if (proj.img) {
        const img = document.createElement('img');
        img.style.width      = '100%';
        img.style.height     = '100%';
        img.style.objectFit  = 'cover';
        img.style.display    = 'block';
        img.style.pointerEvents = 'none';
        img.alt = '';
        img.onerror = () => { inner.style.background = proj.color || '#1a1a1a'; img.remove(); };
        img.src = proj.img;
        inner.appendChild(img);
      } else {
        inner.style.background = proj.color || '#1a1a1a';
      }

      card.appendChild(inner);
      const info = document.createElement('div');

info.className = 'card-info';

info.innerHTML = `
  <div class="card-title">${proj.title}</div>
  <div class="card-sub">${proj.sub}</div>
`;

info.style.opacity = '0';

card.appendChild(info);

      card.addEventListener('mouseenter', (e) => {
        // grow hovered card
        /*card.style.transform = 'scale(3)';
        card.style.zIndex    = '50';
        // shrink all other cards
        allCards.forEach(c => {
          if (c !== card) {
            c.style.transform = 'scale(0.92)';
            c.style.zIndex    = '1';
          }
        });
        showTip(e, proj);
      }); */
       card.style.transform = 'scale(2.2)';
  card.style.zIndex = '100';
  const info = card.querySelector('.card-info');
info.style.opacity = '1';
    
 /* const hoveredX = parseFloat(card.style.left);

  allCards.forEach(c => {

    if (c === card) return;

    const cardX = parseFloat(c.style.left);

    if (cardX < hoveredX) {
      c.style.transform = 'translateX(-80px)';
    } else {
      c.style.transform = 'translateX(80px)';
    }

  });*/

  //showTip(e, proj);

});

     //card.addEventListener('mousemove', moveTip);

      card.addEventListener('mouseleave', () => {

  card.style.transform = 'scale(1)';
  card.style.zIndex = '1';
  const info = card.querySelector('.card-info');
info.style.opacity = '0';

  //hideTip();

});

      card.addEventListener('click', () => openLB(proj));

      world.appendChild(card);
      allCards.push(card);
      card.addEventListener('click', () => {

  window.location.href =
    `project-detail.html?id=${proj.id}`;

});
    });

    const oneSetRows   = Math.ceil(base.length / cols);
    const oneSetHeight = oneSetRows * rowH;
    scrollEl.scrollTop = oneSetHeight;
    targetScroll = scrollEl.scrollTop;

    startRaf(worldHeight, oneSetHeight);
  }

  /* ── RAF LOOP ── */
  function startRaf(worldH, loopH) {
    if (rafId) cancelAnimationFrame(rafId);
    function tick() {
     if (Date.now() - lastInteract > CFG.RESUME) {
  targetScroll += CFG.SPEED;
}

scrollEl.scrollTop +=
  (targetScroll - scrollEl.scrollTop) * 0.03;
      if (loopH > 0) {
        if (scrollEl.scrollTop > loopH * 4) scrollEl.scrollTop -= loopH * 3;
        if (scrollEl.scrollTop < loopH * 0.5) scrollEl.scrollTop += loopH * 3;
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  scrollEl.addEventListener('scroll',     () => { lastInteract = Date.now(); }, { passive: true });
  scrollEl.addEventListener('wheel', (e) => {

  e.preventDefault();

  targetScroll += e.deltaY;

  lastInteract = Date.now();

}, { passive:false });
  scrollEl.addEventListener('touchstart', () => { lastInteract = Date.now(); }, { passive: true });

  /* ── TOOLTIP ── */
  function showTip(e, proj) {
    ttTitle.textContent = proj.title;
    ttSub.textContent   = proj.sub;
    tooltip.classList.add('visible');
    placeTip(e);
  }
  function moveTip(e) { placeTip(e); }
  function hideTip()  { tooltip.classList.remove('visible'); }
  function placeTip(e) {
    const tw = tooltip.offsetWidth || 220, th = tooltip.offsetHeight || 44;
    let tx = e.clientX - tw / 2, ty = e.clientY + 18;
    if (tx < 8) tx = 8;
    if (tx + tw > window.innerWidth - 8) tx = window.innerWidth - tw - 8;
    if (ty + th > window.innerHeight - 8) ty = e.clientY - th - 14;
    tooltip.style.left = tx + 'px';
    tooltip.style.top  = ty + 'px';
  }

  /* ── LIGHTBOX ── */
  function openLB(proj) {
    if (proj.img) { lbImg.src = proj.img; lbImg.style.display = 'block'; }
    else lbImg.style.display = 'none';
    lbTitle.textContent = proj.title;
    lbSub.textContent   = proj.sub;
    lightbox.classList.add('open');
    lastInteract = Date.now() + 9999999;
  }
  function closeLB() { lightbox.classList.remove('open'); lastInteract = 0; }
  lbClose.addEventListener('click', closeLB);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLB(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildLayout, 150); });

  buildLayout();
})();