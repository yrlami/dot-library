'use strict';
/* 16×16 도트 그림. . 빈칸, w 흰색, b 하늘, o 주황, p 보라, k 남색 */
const PAL = { w: '#f4f1ff', b: '#56b4e9', o: '#e69f00', p: '#cc79a7', k: '#2b2766' };
const ART = {
  logo: ['................', '................', '.wwwwww..wwwwww.', '.wbbbbbwwbbbbbw.', '.wbkkkbwwbkkkbw.', '.wbbbbbwwbbbbbw.', '.wbkkkbwwbkkkbw.', '.wbbbbbwwbbbbbw.', '.wbkkkbwwbkkkbw.', '.wbbbbbwwbbbbbw.', '.wwwwwbwwbwwwww.', '.oooooowwoooooo.', '.......oo.......', '................', '................', '................'],
  ee: ['................', '....w..w..w.....', '....w..w..w.....', '...bbbbbbbbbb...', '.wwbkkkkkkkkbww.', '...bkkkkkokkb...', '...bkkkkookkb...', '.wwbkkkookkkbww.', '...bkkooookkb...', '...bkkkkookkb...', '.wwbkkkookkkbww.', '...bkkkokkkkb...', '...bbbbbbbbbb...', '....w..w..w.....', '....w..w..w.....', '................'],
  me: ['................', '......oooo......', '..oo..oooo..oo..', '..oooooooooooo..', '...oooooooooo...', '...ooo....ooo...', '.oooo......oooo.', '.ooo...ww...ooo.', '.ooo...ww...ooo.', '.oooo......oooo.', '...ooo....ooo...', '...oooooooooo...', '..oooooooooooo..', '..oo..oooo..oo..', '......oooo......', '................'],
  ie: ['................', '................', '..ww............', '..ww............', '..ww....w....w..', '..ww...ww...ww..', '..ww..www..www..', '..wwwwwwwwwwww..', '..wwwwwwwwwwww..', '..wbbwwbbwwbbw..', '..wbbwwbbwwbbw..', '..wwwwwwwwwwww..', '..wwwwwwwwwooww.', '.oooooooooooooo.', '................', '................'],
  che: ['................', '.....wwwwww.....', '......w..w......', '......w..w......', '......w..w......', '......w..w......', '.....w....w.....', '.....w..b.w.....', '....w......w....', '....wbbbbbbw....', '...wbbbwbbbbw...', '...wbbbbbbbbw...', '..wbbwbbbbwbbw..', '..wbbbbbbbbbbw..', '..wwwwwwwwwwww..', '................'],
  cs: ['................', '.wwwwwwwwwwwwww.', '.wkkkkkkkkkkkkw.', '.wkbkkkkkkkkkkw.', '.wkkbkkkkkkkkkw.', '.wkkkbkkkkkkkkw.', '.wkkbkkkkkkkkkw.', '.wkbkkooookkkkw.', '.wkkkkkkkkkkkkw.', '.wkkkkkkkkkkkkw.', '.wwwwwwwwwwwwww.', '......wwww......', '......wwww......', '....wwwwwwww....', '................', '................'],
  biz: ['................', '.w..............', '.w..........ooo.', '.w...........oo.', '.w..........o.o.', '.w.........o....', '.w........o.....', '.w...oo..o..bb..', '.w..o..oo...bb..', '.w.o.....bb.bb..', '.wo...bb.bb.bb..', '.w.bb.bb.bb.bb..', '.w.bb.bb.bb.bb..', '.wwwwwwwwwwwwww.', '................', '................'],
  psy: ['................', '.....pppppp.....', '...ppppppppppp..', '..pppwpppwppppp.', '..ppwpppwppwppp.', '.pppwppwpppwppp.', '.ppppwwppwwpppp.', '.ppwppppwppppwp.', '.ppwwppwppwwwpp.', '.pppwppwppppppp.', '..ppppppppppppp.', '...pppppppppp...', '......ppppp.....', '........pp......', '........pp......', '................'],
  phil: ['................', '.......ww.......', '.....wwwwww.....', '...wwwwwwwwww...', '.wwwwwwwwwwwwww.', '................', '..ww..ww..ww.w..', '..wb..wb..wb.w..', '..wb..wb..wb.w..', '..wb..wb..wb.w..', '..wb..wb..wb.w..', '..ww..ww..ww.w..', '................', '.oooooooooooooo.', 'oooooooooooooooo', '................'],
  law: ['................', '.......oo.......', '.......ww.......', '..wwwwwwwwwwww..', '..w....ww....w..', '.w.w...ww...w.w.', '.w.w...ww...w.w.', 'w...w..ww..w...w', 'w...w..ww..w...w', 'bbbbb..ww..bbbbb', '.bbb...ww...bbb.', '.......ww.......', '.......ww.......', '....oooooooo....', '...oooooooooo...', '................'],
  books: ['................', '................', '...bbbbbbbbbb...', '...bwwwwwwwbb...', '...bbbbbbbbbb...', '..oooooooooo....', '..owwwwwwwoo....', '..oooooooooo....', '....pppppppppp..', '....pwwwwwwwpp..', '....pppppppppp..', '.wwwwwwwwwwwwww.', '.w............w.', '.w............w.', '................', '................'],
};
function draw(c, id) {
  const g = c.getContext('2d');
  ART[id].forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
}

const LIB = window.LIB;
const $ = s => document.querySelector(s);
const main = $('#main'), q = $('#q');
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'on') e.onclick = v; else e.setAttribute(k, v);
  }
  e.append(...kids);
  return e;
};
const icon = id => { const c = el('canvas', { width: 16, height: 16, 'aria-hidden': 'true' }); draw(c, id); return c; };
const url = (c, it) => `pdf/${c.id}/${encodeURIComponent(it.f)}`;
const mb = b => b > 1e8 ? `${Math.round(b / 1e6)}MB` : `${(b / 1e6).toFixed(1)}MB`;
const sum = (a, k) => a.reduce((s, x) => s + x[k], 0);
const pad = (c, n) => String(n).padStart(String(c.items.length).length, '0');

function row(c, it, showName) {
  const info = [showName ? c.name : '', it.s, `${it.p}쪽`, mb(it.b)].filter(Boolean).join(' / ');
  return el('li', { id: `i${it.n}` },
    el('span', { class: 'no' }, `${pad(c, it.n)} / ${c.items.length}`),
    el('div', {}, it.t, el('span', { class: 'meta' }, info)),
    el('div', { class: 'acts' },
      el('a', { class: 'btn', href: url(c, it), target: '_blank', rel: 'noopener' }, '보기'),
      el('a', { class: 'btn', href: url(c, it), download: it.f }, '받기')));
}

/* 압축 없는 ZIP: PDF는 이미 압축돼 있다 */
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function crc32(u) { let c = -1; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
function zip(files) {
  const enc = new TextEncoder(), parts = [], dir = [];
  let off = 0;
  const head = (len, fill) => { const v = new DataView(new ArrayBuffer(len)); fill(v); return new Uint8Array(v.buffer); };
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
    const common = (v, at) => {
      v.setUint16(at, 20, true); v.setUint16(at + 2, 0x800, true); v.setUint16(at + 8, 0x21, true);
      v.setUint32(at + 10, crc, true); v.setUint32(at + 14, size, true); v.setUint32(at + 18, size, true); v.setUint16(at + 22, name.length, true);
    };
    const local = head(30, v => { v.setUint32(0, 0x04034b50, true); common(v, 4); });
    dir.push(head(46, v => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); common(v, 6); v.setUint32(42, off, true); }), name);
    parts.push(local, name, f.data);
    off += 30 + name.length + size;
  }
  const dirSize = dir.reduce((s, x) => s + x.length, 0);
  const end = head(22, v => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, dirSize, true); v.setUint32(16, off, true); });
  return new Blob([...parts, ...dir, end], { type: 'application/zip' });
}

let busy = false;
async function downloadAll(c, items, btn) {
  if (busy) return;
  busy = true;
  const label = btn.textContent;
  try {
    const files = [];
    for (const [i, it] of items.entries()) {
      btn.textContent = `묶는 중 ${i + 1}/${items.length}`;
      const res = await fetch(url(c, it));
      if (!res.ok) throw new Error(res.status);
      files.push({ name: `${c.name}/${it.f}`, data: new Uint8Array(await res.arrayBuffer()) });
    }
    const href = URL.createObjectURL(zip(files));
    const sub = items.length < c.items.length ? `_${items[0].s}` : '';
    el('a', { href, download: `${c.name}${sub}_${items.length}개.zip` }).click();
    setTimeout(() => URL.revokeObjectURL(href), 60000);
    btn.textContent = label;
  } catch (e) {
    btn.textContent = '실패 — 다시 누르기';
  }
  busy = false;
}

function home() {
  const all = LIB.flatMap(c => c.items);
  main.replaceChildren(
    el('h1', {}, '어느 서가로 갈까요?'),
    el('p', { class: 'lead' }, `서가 ${LIB.length}곳, PDF ${all.length}개. 로그인 없이 바로 받을 수 있습니다.`),
    el('div', { class: 'shelves' }, ...LIB.map(c => el('a', { class: 'shelf', href: `#${c.id}` },
      icon(c.id), el('b', {}, c.name), el('small', {}, `${c.items.length}개 / ${mb(sum(c.items, 'b'))}`)))));
}

function shelf(c, sub = '') {
  const items = sub ? c.items.filter(x => x.s === sub) : c.items;
  const all = el('button', {}, `${sub || '이 서가'} 모두 받기 (${mb(sum(items, 'b'))})`);
  all.onclick = () => downloadAll(c, items, all);
  const subs = [...new Set(c.items.map(x => x.s).filter(Boolean))];
  const colors = ['#56b4e9', '#e69f00', '#cc79a7', '#f0e442', '#f4f1ff'];
  const spines = items.map(it => el('a', {
    href: `#${c.id}`, title: `${it.n}. ${it.t}`, 'aria-label': it.t,
    style: `height:${34 + (it.n * 7) % 22}px;background:${colors[(it.n * 3) % 5]}`,
    on: e => { e.preventDefault(); document.getElementById(`i${it.n}`).scrollIntoView({ block: 'center', behavior: 'smooth' }); },
  }));
  main.replaceChildren(
    el('div', { class: 'bar' }, el('h1', {}, icon(c.id), c.name), el('a', { class: 'btn', href: '#' }, '처음으로'), all),
    ...(subs.length ? [el('div', { class: 'chips' }, ...['', ...subs].map(s =>
      el('button', { 'aria-pressed': String(s === sub), on: () => shelf(c, s) }, s || '전체')))] : []),
    el('div', { class: 'books' }, ...spines),
    el('ol', {}, ...items.map(it => row(c, it))));
}

function search(word) {
  const w = word.toLowerCase().replace(/\s/g, '');
  const hits = LIB.flatMap(c => c.items.filter(x => (c.name + x.s + x.t).toLowerCase().replace(/\s/g, '').includes(w)).map(x => row(c, x, true)));
  main.replaceChildren(el('h1', {}, `찾은 것 ${hits.length}개`), el('ol', {}, ...hits));
}

function route() {
  q.value = '';
  const c = LIB.find(x => x.id === location.hash.slice(1));
  if (c) shelf(c); else home();
  scrollTo(0, 0);
}
q.oninput = () => { if (q.value.trim()) search(q.value); else route(); };
addEventListener('hashchange', route);
draw($('#logo'), 'logo');
route();
