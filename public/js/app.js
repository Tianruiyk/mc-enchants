// ================= Data-driven UI =================
// All content comes from the backend API; this file only renders it.

const ROMAN = ['I','II','III','IV','V'];

const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const tabsEl = document.getElementById('tabs');
const searchEl = document.getElementById('search');
let activeCat = 'all';
let CATS = {};
let DATA = [];

// one "helpful" vote per enchantment per browser
const liked = new Set(JSON.parse(localStorage.getItem('mc-liked') ?? '[]'));

// deterministic pseudo-random sparkle placement per card
function sparkles(seed) {
  const pos = [
    [14, 18], [78, 12], [22, 72], [70, 66], [48, 28], [86, 44],
  ];
  let out = '';
  for (let i = 0; i < 3; i++) {
    const p = pos[(seed + i * 2) % pos.length];
    const cls = (seed + i) % 2 ? 'spark s-white' : 'spark';
    out += `<span class="${cls}" style="left:${p[0]}%; top:${p[1]}%; animation-delay:${((seed * 0.7 + i) % 2.8).toFixed(2)}s;"></span>`;
  }
  return out;
}

function slotSprites(sprites) {
  const n = sprites.length;
  const size = n === 1 ? 130 : n === 2 ? 92 : n <= 3 ? 72 : n <= 5 ? 60 : n <= 8 ? 50 : 38;
  return `<div class="relative flex flex-wrap items-center justify-center gap-1 px-3">${sprites.map(s => spriteSVG(s, size)).join('')}</div>`;
}

function cardHTML(e, i) {
  const { slug, name, maxLevel: max, category: cat, items, description: desc, source, treasure, curse, javaOnly: java, sprites, likes } = e;
  const lvl = max > 1 ? ' ' + ROMAN[max - 1] : '';
  const tipLevels = max > 1 ? `${name} ${ROMAN[max-1]}` : name;
  const isLiked = liked.has(slug);
  return `
  <article class="ecard relative p-4 flex flex-col" data-cat="${cat}" data-name="${name.toLowerCase()}">
    <div class="slot relative h-48 mb-4 flex items-center justify-center" style="--tint: ${CATS[cat].tint};">
      <div class="aura"></div>
      ${slotSprites(sprites)}
      <div class="glint absolute inset-0"></div>
      ${sparkles(i)}
      <span class="absolute top-2 right-2 badge ${curse ? 'text-[#ff5555]' : treasure ? 'text-gilded' : 'text-fog/60'}">${curse ? 'CURSE' : treasure ? 'TREASURE' : ''}</span>
    </div>
    <div class="mc-tip" role="tooltip">
      <div class="t-name">${tipLevels}</div>
      <div class="t-gray">${items}</div>
      ${treasure ? '<div class="t-gold">Treasure enchantment</div>' : ''}
      ${curse ? '<div class="t-red">Cursed</div>' : ''}
      <div class="t-dark">minecraft:${slug}</div>
      <div class="t-dark tip-hint">Hold for details…</div>
      <div class="t-more">
        <div class="t-gray">${desc}</div>
        <div class="t-blue">Max level: ${ROMAN[max - 1]}</div>
        <div class="t-blue">Category: ${CATS[cat].label}</div>
        ${java ? '<div class="t-blue">Java Edition only</div>' : ''}
        <div class="t-gold">Source: ${source}</div>
      </div>
    </div>
    <h3 class="text-lg font-bold leading-snug">${name}${lvl ? `<span class="text-fog font-normal">${lvl}</span>` : ''}</h3>
    <p class="text-sm text-grassbright/90 mb-1.5">${items}${java ? ' · Java only' : ''}</p>
    <p class="e-desc text-sm text-fog leading-[1.7] mb-3">${desc}</p>
    <div class="mt-auto flex items-center justify-between gap-2">
      <p class="text-xs text-fog/60">Source: ${source}</p>
      <button class="like-btn tab badge px-2.5 py-1.5 shrink-0" data-slug="${slug}" aria-pressed="${isLiked}"
        title="${isLiked ? 'You marked this helpful' : 'Mark this enchantment as helpful'}">✦ <span class="like-n">${likes ?? 0}</span></button>
    </div>
  </article>`;
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const shown = DATA.filter(d =>
    (activeCat === 'all' || d.category === activeCat) &&
    (!q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q) || d.items.toLowerCase().includes(q))
  );
  grid.innerHTML = shown.map((d, i) => cardHTML(d, i)).join('');
  empty.classList.toggle('hidden', shown.length > 0);
}

function renderTabs() {
  const cats = [['all', `All (${DATA.length})`], ...Object.entries(CATS).map(([k, v]) => [k, `${v.label} (${DATA.filter(d => d.category === k).length})`])];
  tabsEl.innerHTML = cats.map(([k, label]) =>
    `<button class="tab px-4 py-2 text-[12px] font-bold uppercase tracking-[0.06em]" data-cat="${k}" aria-pressed="${k === activeCat}">${label}</button>`
  ).join('');
}

// hold-hover: 1.2s → card description fades in; 1.8s → tooltip expands to full details
grid.addEventListener('mouseover', e => {
  const card = e.target.closest('.ecard');
  if (!card || card.contains(e.relatedTarget)) return;
  card._descTimer = setTimeout(() => card.classList.add('desc-show'), 1200);
  card._holdTimer = setTimeout(() => card.classList.add('tip-full'), 1800);
});
grid.addEventListener('mouseout', e => {
  const card = e.target.closest('.ecard');
  if (!card || card.contains(e.relatedTarget)) return;
  clearTimeout(card._descTimer);
  clearTimeout(card._holdTimer);
  card.classList.remove('desc-show', 'tip-full');
});

tabsEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-cat]');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  renderTabs();
  render();
});
searchEl.addEventListener('input', render);

// "helpful" votes — one per enchantment per browser, persisted server-side
grid.addEventListener('click', async e => {
  const btn = e.target.closest('.like-btn');
  if (!btn) return;
  const slug = btn.dataset.slug;
  if (liked.has(slug)) return;
  liked.add(slug);
  localStorage.setItem('mc-liked', JSON.stringify([...liked]));
  btn.setAttribute('aria-pressed', 'true');
  const n = btn.querySelector('.like-n');
  n.textContent = Number(n.textContent) + 1;
  const d = DATA.find(x => x.slug === slug);
  if (d) d.likes = (d.likes ?? 0) + 1;
  try {
    const res = await fetch(`/api/enchantments/${slug}/like`, { method: 'POST' });
    const body = await res.json();
    if (typeof body.likes === 'number') { n.textContent = body.likes; if (d) d.likes = body.likes; }
  } catch { /* offline — the optimistic count stands until next load */ }
});

// ================= Anvil order (from API) =================
function renderAnvil(anvil) {
  document.getElementById('anvilGrid').innerHTML = anvil.map(({ title, totalLevels, sprite, order }) => `
  <div class="ecard p-6">
    <div class="flex items-center justify-between gap-3 mb-4">
      <div class="flex items-center gap-3 min-w-0">
        <span class="shrink-0">${spriteSVG(sprite, 34)}</span>
        <h3 class="font-bold text-lg truncate">${title}</h3>
      </div>
      <span class="lvl-chip px-3 py-1.5 text-sm shrink-0">${totalLevels === null ? 'NEW' : totalLevels + ' LVLS'}</span>
    </div>
    <ol class="text-fog">
      ${order.map((e, i) => `<li class="order-row flex items-baseline gap-3 py-2"><span class="font-mono8 text-xl text-grassbright w-5 text-right shrink-0">${i + 1}</span><span>${e}</span></li>`).join('')}
    </ol>
  </div>`).join('');
}

// ================= Live site stats =================
async function loadStats() {
  try {
    if (!sessionStorage.getItem('mc-visited')) {
      sessionStorage.setItem('mc-visited', '1');
      await fetch('/api/visit', { method: 'POST' });
    }
    const stats = await (await fetch('/api/stats')).json();
    const el = document.getElementById('siteStats');
    if (el) el.textContent = `⛏ ${stats.visits.toLocaleString()} adventurers have visited · ✦ ${stats.totalLikes.toLocaleString()} helpful votes cast`;
  } catch { /* stats are decorative */ }
}

// ================= Boot =================
(async () => {
  try {
    const [ench, anvil] = await Promise.all([
      (await fetch('/api/enchantments')).json(),
      (await fetch('/api/anvil')).json(),
    ]);
    CATS = ench.categories;
    DATA = ench.enchantments;
    renderTabs();
    render();
    renderAnvil(anvil);
  } catch {
    empty.textContent = 'The chunk failed to load. Refresh to try again.';
    empty.classList.remove('hidden');
  }
  loadStats();
})();
