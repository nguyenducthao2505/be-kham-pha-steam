/* ==== Phòng chơi của Na (phần 6) ====
   Nông trại của Na (kiểu Nông trại vui vẻ / Farmery): ô ruộng, gieo hạt, tưới, cây lớn 4 giai đoạn, thu hoạch,
   vật nuôi đi lại, cho ăn lấy trứng/sữa, đồ trang trại kéo thả và phóng to thu nhỏ được. */
'use strict';

const FM_CROPS = [ /* key, tên, 4 hình giai đoạn (ảnh), emoji dự phòng, giá */
  ['lua', 'lúa', ['c-lua-1', 'c-lua-2', 'c-lua-3', 'c-lua-4'], ['🌱', '🌿', '🌾', '🌾'], 5],
  ['cachua', 'cà chua', ['c-cachua-1', 'c-cachua-2', 'c-cachua-3', 'c-cachua-4'], ['🌱', '🌿', '🌼', '🍅'], 6],
  ['ngo', 'ngô', ['c-ngo-1', 'c-ngo-2', 'c-ngo-3', 'c-ngo-4'], ['🌱', '🌿', '🌾', '🌽'], 6],
  ['bi', 'bí ngô', ['c-bi-1', 'c-bi-2', 'c-bi-3', 'c-bi-4'], ['🌱', '🌿', '🌼', '🎃'], 10],
  ['carot', 'cà rốt', ['c-lua-1', 'c-cachua-2', 'f-carot', 'f-carot'], ['🌱', '🌿', '🥕', '🥕'], 5],
  ['bapcai', 'bắp cải', ['c-lua-1', 'c-cachua-2', 'f-bapcai', 'f-bapcai'], ['🌱', '🌿', '🥬', '🥬'], 6],
  ['duahau', 'dưa hấu', ['c-lua-1', 'c-bi-2', 'f-duahau', 'f-duahau'], ['🌱', '🌿', '🍉', '🍉'], 12],
  ['huongduong', 'hoa hướng dương', ['c-lua-1', 'c-cachua-2', 'f-huongduong', 'f-huongduong'], ['🌱', '🌿', '🌻', '🌻'], 8]
];
const FM_ANIM = [['ga', 'a-ga', '🐔', 'gà', 'trung', 'a-trung', '🥚'], ['bo', 'a-bo', '🐄', 'bò', 'sua', 'a-xosua', '🥛'], ['lon', 'a-lon', '🐖', 'lợn'], ['cuu', 'a-cuu', '🐑', 'cừu', 'len', '', '🧶'],
  ['vit', 'a-vit', '🦆', 'vịt', 'trungvit', 'a-trung', '🥚'], ['trau', 'a-trau', '🐃', 'trâu'], ['de', 'a-de', '🐐', 'dê', 'suade', 'a-xosua', '🥛'], ['ngua', 'a-ngua', '🐴', 'ngựa'],
  ['tho', 'a-tho', '🐇', 'thỏ'], ['gacon', 'a-gacon', '🐤', 'gà con'], ['ong', 'a-ong', '🐝', 'ong', 'mat', '', '🍯'], ['cho', 'pk-cho', '🐶', 'chó']];
const FM_DECO = [['gieng', '🪣'], ['bunhin', '🎃'], ['rao', '🪵'], ['chuongga', '🛖'], ['nhakho', '🏚️'], ['maycay', '🚜'], ['xecutkit', '🛒'], ['coixay', '🌬️'], ['cam', '🍊'], ['gio', '🧺'], ['mang', '🪵'], ['co', '🌾'], ['bao', '🛍️']];
FM_CROPS.forEach(c => { PLAY_SAY['fmh_' + c[0]] = ['Thu hoạch ' + c[1] + ' rồi! Giỏi quá!']; PLAY_SAY['fms_' + c[0]] = ['Gieo hạt ' + c[1] + ' nào!']; });
FM_ANIM.forEach(a => { PLAY_SAY['fma_' + a[0]] = [{ ga: 'Cục ta cục tác!', bo: 'Bò ơi bò! Ò ò!', lon: 'Ụt ịt! Ụt ịt!', cuu: 'Be be! Be be!', vit: 'Cạp cạp cạp!', trau: 'Nghé ọ!', de: 'Be he he!', ngua: 'Hí hí! Lộc cộc lộc cộc!', tho: 'Thỏ con nhảy tung tăng!', gacon: 'Chíp chíp chíp!', ong: 'Vo ve vo ve!', cho: 'Gâu gâu! Chó giữ nhà đây!' }[a[0]]]; });
Object.assign(PLAY_SAY, {
  fmOpen: ['Chào mừng Na đến nông trại! Na gieo hạt, tưới nước, chăm vật nuôi và thu hoạch thật nhiều nhé!'],
  fmWater: ['Tưới nước cho cây mau lớn nào!', 'Cây uống nước rồi, sắp lớn rồi!'], fmGrow: ['Cây lớn lên rồi kìa!', 'Cây ra hoa rồi!'],
  fmRipe: ['Chín rồi! Na chạm vào để thu hoạch nhé!'], fmPlot: ['Thêm một ô ruộng mới!'], fmRain: ['Mưa rồi! Cả nông trại được tưới nước!'],
  fmFeed: ['Cho ăn nào! Ngon quá!'], fmEgg: ['Có quà rồi! Na chạm để nhặt vào giỏ nhé!'], fmSell: ['Bán nông sản ở chợ, được thêm xu rồi!'],
  fmTree: ['Hái cam nào! Cam ngọt lắm!'], fmNeed: ['Ô ruộng này cần gieo hạt trước nhé!']
});
act({ id: 'garden', zone: 'P', brain: 'LR', ic: '🚜', name: 'Nông trại của Na', sub: 'Trồng lúa, cà chua, nuôi gà, bò, cừu',
  run() {
    const me = this; let coin = store.get('farmCoin', 0), bag = 0;
    const img = (k, e) => pG(k, e);
    const { tok, root } = pStage(me, '🚜', 'Kéo hạt giống vào ô ruộng, kéo bình tưới để tưới, cây chín thì chạm để thu hoạch. Kéo vật nuôi, chuồng trại, cây cối ra nông trại; cho vật nuôi ăn để có trứng, sữa. Mọi thứ đều kéo đi và phóng to thu nhỏ được.', 'garden farm',
      `<div class="fmtop"><span class="fmc">🪙 <b id="fmCoin">${coin}</b></span><span class="fmc">🧺 <b id="fmBag">0</b></span>
        <button class="fmb" data-act="plot">➕🟫</button><button class="fmb" data-act="rain">🌧️</button><button class="fmb" data-act="sell">🏪</button><button class="fmb" data-act="anim">🐄</button><button class="fmb" data-act="deco">🏡</button></div>
      <div class="fmtray fmseeds">${FM_CROPS.map(c => `<div class="psp fmseed" data-c="${c[0]}">${img(c[2][3], c[3][3])}<small>${c[1]}</small></div>`).join('')}
        <div class="psp fmtool" data-t="can">${img('f-binhtuoi', '🚿')}</div></div>
      <div class="fmtray fmanim">${FM_ANIM.map(a => `<div class="psp fma" data-a="${a[0]}">${img(a[1], a[2])}</div>`).join('')}</div>
      <div class="fmtray fmdeco">${FM_DECO.map(d => `<div class="psp fmd" data-d="${d[0]}">${img(d[0] === 'mang' || d[0] === 'co' || d[0] === 'bao' ? 'a-' + d[0] : 'f-' + d[0], d[1])}</div>`).join('')}</div>`);
    const saveCoin = () => { store.set('farmCoin', coin); $('#fmCoin', root).textContent = coin; $('#fmBag', root).textContent = bag; };
    const toBag = (el, n = 1, x, y) => { const r = pRel(root, el), t = pRel(root, $('#fmBag', root)); const f = document.createElement('div'); f.className = 'fmfly'; f.innerHTML = el.innerHTML;
      f.style.left = r.x + 'px'; f.style.top = r.y + 'px'; root.appendChild(f); requestAnimationFrame(() => { f.style.left = t.x + 'px'; f.style.top = t.y + 'px'; f.style.transform = 'scale(.3)'; f.style.opacity = '.3'; });
      setTimeout(() => f.remove(), 800); bag += n; setTimeout(() => { saveCoin(); $('#fmBag', root).parentNode.classList.remove('sblink'); void root.offsetWidth; $('#fmBag', root).parentNode.classList.add('sblink'); }, 700); tone([880, 1320], .06, 'triangle', .1); };
    /* ---- ô ruộng ---- */
    const plots = () => $$('.pi.fplot', root);
    const setStage = p => { const c = FM_CROPS.find(q => q[0] === p._c); const cr = p.querySelector('.fcrop');
      if (!c) { cr.innerHTML = ''; p.classList.remove('ripe'); return; } cr.innerHTML = img(c[2][p._st], c[3][p._st]); cr.className = 'fcrop st' + p._st; cr.classList.remove('fgrow'); void cr.offsetWidth; cr.classList.add('fgrow');
      p.classList.toggle('ripe', p._st >= 3); };
    const wet = (p, on) => { p._wet = on; p.querySelector('.fsoil').innerHTML = img(on ? 'f-datuot' : 'f-dat', ''); p.classList.toggle('wet', on); };
    const mkPlot = (x, y) => { const p = pItem(root, `<div class="fsoil"></div><div class="fcrop"></div>`, x, y, 'fplot', { z: 'plot' }); p._st = 0; p._c = null; wet(p, false); pDrag(p, root, {});
      pClick(p, () => { if (p._c && p._st >= 3) harvest(p); else if (!p._c) { PSay.say('fmNeed'); Hand.drag($('.fmseed', root), p); } }); return p; };
    const harvest = p => { const c = FM_CROPS.find(q => q[0] === p._c); const cr = p.querySelector('.fcrop'); toBag(cr, 3); for (let i = 0; i < 6; i++) setTimeout(() => pFloat(root, '✨', pRel(root, p).x + pRel(root, p).w / 2 + rnd(-30, 30), pRel(root, p).y, 'up'), i * 80);
      PSay.say('fmh_' + c[0], true); sfx.ok(); p._c = null; p._st = 0; setStage(p); wet(p, false); pTick(me); };
    const grow = p => { if (!p._c || p._st >= 3 || !p._wet || p._gt) return; p._gt = setTimeout(() => { p._gt = 0; if (!p.isConnected || !p._c) return; p._st++; setStage(p); wet(p, false);
      tone([523 + p._st * 120], .1, 'sine', .1); PSay.say(p._st >= 3 ? 'fmRipe' : 'fmGrow'); pTick(me); }, 2200 + Math.random() * 1200); };
    const water = p => { if (!p) return; wet(p, true); for (let i = 0; i < 5; i++) setTimeout(() => { const r = pRel(root, p); pFloat(root, '💧', r.x + r.w * (.2 + Math.random() * .6), r.y + r.h * .2, 'down'); }, i * 100); grow(p); };
    [[18, 46], [31, 46], [44, 46], [18, 64], [31, 64], [44, 64]].forEach(([x, y]) => mkPlot(x, y));
    const onSeed = (el, z) => { const c = el.dataset.c; el.remove(); if (!z || z.dataset.z !== 'plot') return; const p = z; if (p._c) { sfx.boing(); return; }
      p._c = c; p._st = 0; setStage(p); sfx.pop(); PSay.say('fms_' + c); pTick(me); if (p._wet) grow(p); };
    $$('.fmseed', root).forEach(sp => pSpawner(sp, root, s => pItem(root, '🫘', 0, 0, 'small nosz', { c: s.dataset.c }), { drop: onSeed }));
    const canOpt = { move: (el, ev) => { const z = pZoneAt(root, ev.clientX, ev.clientY, el); if (z && z.dataset.z === 'plot' && !z._wet && z._c) { water(z); PSay.say('fmWater'); } },
      drop: (el, z) => { if (z && z.dataset.z === 'plot') water(z); el.classList.add('pgone'); setTimeout(() => el.remove(), 300); } };
    pSpawner($('.fmtool', root), root, s => pItem(root, img('f-binhtuoi', '🚿'), 0, 0, 'nosz fmcan', {}), canOpt);
    /* ---- vật nuôi ---- */
    const feedOpt = { drop: (el, z) => { const a = z && z.closest('.fanim'); if (!a) return; el.classList.add('eaten'); setTimeout(() => el.remove(), 600); a._fed = (a._fed || 0) + 1; PSay.say('fmFeed'); iaPop(a);
      const d = FM_ANIM.find(q => q[0] === a.dataset.a); if (d && d[4]) setTimeout(() => { if (!a.isConnected) return; const r = pRel(root, a); const pr = pItem(root, img(d[5], d[6]), (r.x + r.w * .8) / r.W * 100, (r.y + r.h * .6) / r.H * 100, 'small fprod', {});
        pr.classList.add('spop'); PSay.say('fmEgg'); pClick(pr, () => { toBag(pr); pr.remove(); }); pDrag(pr, root, {}); }, 900); pTick(me); } };
    const mkAnim = (k, x, y) => { const d = FM_ANIM.find(q => q[0] === k); const a = pItem(root, img(d[1], d[2]), x, y, 'char fanim', { a: k, role: k === 'cho' ? 'cho' : 'pet', z: 'who' });
      a.addEventListener('click', () => { iaPop(a); PSay.say('fma_' + k, true); }); pDrag(a, root, {}); a._wander = 1; return a; };
    $$('.fma', root).forEach(sp => pSpawner(sp, root, s => { $('.fmanim', root).classList.remove('on'); PSay.say('fma_' + s.dataset.a, true); const a = pItem(root, s.innerHTML, 0, 0, 'char fanim', { a: s.dataset.a, role: 'pet', z: 'who' });
      a.addEventListener('click', () => { iaPop(a); PSay.say('fma_' + a.dataset.a, true); }); a._wander = 1; return a; }, {}));
    [['ga', 66, 52], ['bo', 76, 40], ['cuu', 84, 58], ['gacon', 70, 62]].forEach(([k, x, y]) => mkAnim(k, x, y));
    /* vật nuôi tự đi dạo */
    const wander = setInterval(() => { if (!root.isConnected) return clearInterval(wander);
      $$('.pi.fanim', root).forEach(a => { if (a.classList.contains('pgrab') || Math.random() < .55) return; const r = pRel(root, a); const dx = rnd(-60, 60), dy = rnd(-25, 25);
        a.classList.toggle('flip', dx > 0); iaMove(a, root, Math.max(r.w / 2, Math.min(r.W - r.w / 2, r.x + r.w / 2 + dx)), Math.max(r.H * .3, Math.min(r.H * .9, r.y + r.h / 2 + dy)), 1400); }); }, 2200);
    /* ---- đồ trang trại ---- */
    const decoOpt = {};
    $$('.fmd', root).forEach(sp => pSpawner(sp, root, s => { $('.fmdeco', root).classList.remove('on'); const k = s.dataset.d; const el = pItem(root, s.innerHTML, 0, 0, 'fdeco fd-' + k, { d: k });
      if (k === 'co' || k === 'bao') { el.classList.add('small'); return el; }
      if (k === 'cam') pClick(el, () => { const r = pRel(root, el); for (let i = 0; i < 3; i++) { const o = pItem(root, '🍊', (r.x + r.w * (.2 + Math.random() * .6)) / r.W * 100, (r.y + r.h * .4) / r.H * 100, 'small fprod', {}); o.classList.add('spop'); pClick(o, () => { toBag(o); o.remove(); }); pDrag(o, root, {}); } PSay.say('fmTree', true); tone([660, 880], .08, 'triangle', .1); });
      if (k === 'coixay') el.classList.add('spin');
      if (k === 'maycay') pClick(el, () => { tone([110, 90, 120], .12, 'sawtooth', .06); el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); plots().forEach(p => { if (!p._c) wet(p, false); }); });
      return el; }, { drop: (el, z) => { if ((el.dataset.d === 'co' || el.dataset.d === 'bao') && z) feedOpt.drop(el, z); } }));
    /* cỏ, thức ăn kéo vào vật nuôi */
    /* ---- nút ---- */
    $$('.fmb', root).forEach(b => pTap(b, () => { const a = b.dataset.act; sfx.flip();
      if (a === 'plot') { if (plots().length >= 16) return; const n = plots().length; mkPlot(14 + (n % 4) * 13, 30 + Math.floor(n / 4) * 17); PSay.say('fmPlot'); pTick(me); }
      if (a === 'rain') { root.classList.add('prain'); PSay.say('fmRain', true); plots().forEach((p, i) => setTimeout(() => p.isConnected && water(p), 300 + i * 120)); setTimeout(() => root.classList.remove('prain'), 4500); pTick(me); }
      if (a === 'sell') { if (!bag) { Hand.tap($('.fplot', root)); return; } const n = bag; bag = 0; coin += n * 5; saveCoin(); for (let i = 0; i < Math.min(8, n); i++) setTimeout(() => pFloat(root, '🪙', innerWidth * .2 + rnd(-30, 30), 60, 'up'), i * 100); tone([1319, 1568, 2093], .08, 'triangle', .14); PSay.say('fmSell', true); addStar(1, me.brain); }
      if (a === 'anim') { $('.fmanim', root).classList.toggle('on'); $('.fmdeco', root).classList.remove('on'); }
      if (a === 'deco') { $('.fmdeco', root).classList.toggle('on'); $('.fmanim', root).classList.remove('on'); }
    }));
    [['nhakho', 4, 10], ['chuongga', 62, 28], ['gieng', 88, 30], ['bunhin', 56, 54], ['cam', 86, 74]].forEach(([k, x, y]) => { const sp = $(`.fmd[data-d="${k}"]`, root); const el = pItem(root, sp.innerHTML, x, y, 'fdeco fd-' + k, { d: k }); pDrag(el, root, {});
      if (k === 'cam') pClick(el, () => { const r = pRel(root, el); for (let i = 0; i < 3; i++) { const o = pItem(root, '🍊', (r.x + r.w * (.2 + Math.random() * .6)) / r.W * 100, (r.y + r.h * .4) / r.H * 100, 'small fprod', {}); o.classList.add('spop'); pClick(o, () => { toBag(o); o.remove(); }); pDrag(o, root, {}); } PSay.say('fmTree', true); }); });
    PSay.say('fmOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.fmseed', root), $('.fplot', root)), 1800);
    $('#hintBtn').onclick = () => { const p = plots().find(p => p._c && p._st >= 3); if (p) return Hand.tap(p); const e = plots().find(p => !p._c); if (e) return Hand.drag($('.fmseed', root), e); Hand.drag($('.fmtool', root), plots()[0]); };
  } });
NARR.garden = 'Nông trại của Na! Na gieo hạt lúa, cà chua, ngô, bí ngô, tưới nước cho cây lớn rồi thu hoạch. Na nuôi gà, bò, cừu, cho chúng ăn để có trứng và sữa, rồi mang nông sản ra chợ bán nhé!';
