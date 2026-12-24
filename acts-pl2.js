/* ==== Phòng chơi của Na – phần 2: 8 trò chơi tự do ====
   Vườn rau, Phòng khám thú cưng, Tiệm bánh, Tiệm tóc, Ao cá, Trang trí Tết, Phòng của Na, Ban nhạc. */
'use strict';
Object.assign(PLAY_SAY, {
  cakeTier: ['Thêm một tầng bánh nữa! Bánh cao quá!', 'Bánh nhiều tầng đẹp ghê!'],
  pdDuck: ['Cạp cạp! Vịt con bơi nhanh quá!'], pdFrog: ['Ộp ộp! Ếch nhảy lên lá sen rồi!'], pdRain: ['Mưa rồi! Mặt ao lăn tăn gợn sóng!'],
  sow: ['Gieo hạt xuống đất nào!', 'Hạt giống nằm trong đất rồi, Na tưới nước nhé!'],
  sprout: ['Cây lớn lên rồi kìa!', 'Tưới thêm nước cho cây mau lớn nhé Na!'],
  ripe: ['Rau quả chín rồi! Na chạm vào để thu hoạch nhé!'],
  harvest: ['Thu hoạch được nhiều quá! Na giỏi lắm!', 'Bỏ vào giỏ nào!'],
  rain: ['Mưa xuống rồi, cây được uống nước mát!'],
  patient: ['Có bệnh nhân mới! Na khám giúp bạn ấy nhé!', 'Bạn nhỏ này hơi mệt, bác sĩ Na ơi giúp với!'],
  heart: ['Thình thịch, thình thịch! Tim khỏe lắm!'],
  fever: ['Ôi, bạn ấy bị sốt rồi! Cho uống thuốc nhé!'],
  bandage: ['Dán băng lại là hết đau ngay!'],
  clean2: ['Lau sạch sẽ rồi!'],
  cured: ['Khỏi bệnh rồi! Cảm ơn bác sĩ Na!', 'Bạn ấy vui lắm rồi! Na giỏi quá!'],
  cake: ['Trang trí bánh thật đẹp nào!', 'Thêm dâu tây nữa không Na?'],
  candle: ['Cắm nến lên bánh nào!'],
  blow: ['Phù! Thổi nến nào! Chúc mừng sinh nhật!'],
  frost: ['Đổi màu kem nào!'],
  cut: ['Xoẹt xoẹt! Cắt tóc gọn gàng!'],
  grow: ['Tóc dài ra rồi kìa!'],
  curl: ['Uốn tóc xoăn thật xinh!'],
  dye: ['Nhuộm màu tóc mới nào!'],
  bow: ['Cài nơ xinh quá!'],
  feed: ['Cá ơi lại đây ăn nào!', 'Các bạn cá đói bụng rồi!'],
  catch: ['Câu được một chú cá rồi! Thả về ao nhé!', 'Cá to quá Na ơi!'],
  splash: ['Tõm! Mặt nước gợn sóng kìa!'],
  tet: ['Trang trí nhà đón Tết thôi Na!', 'Đẹp quá! Tết đến xuân về rồi!'],
  newyear: ['Chúc mừng năm mới! Pháo hoa rực rỡ quá!'],
  lixi: ['Lì xì đỏ, chúc Na hay ăn chóng lớn!'],
  room: ['Phòng của Na đẹp quá!', 'Na thích để đồ ở đâu cũng được!'],
  wall: ['Đổi màu tường mới nào!'],
  band: ['Ban nhạc bắt đầu biểu diễn!', 'Hay quá! Thêm bạn nữa chơi cùng nhé!'],
  allplay: ['Cả ban nhạc cùng chơi nào!'],
  stopall: ['Nghỉ một chút nhé!']
});
Object.assign(NARR, {
  vet: 'Phòng khám thú cưng của bác sĩ Na! Na dùng ống nghe, nhiệt kế, băng dán và thuốc để chữa cho các bạn nhỏ nhé.',
  bakery: 'Tiệm bánh của Na! Na trang trí bánh kem với dâu tây, kẹo, hoa, rồi cắm nến và thổi nến nhé.',
  pond: 'Ao cá nhà Na! Na thả thêm cá, rắc thức ăn cho cá, và thử câu cá nhé.',
  tet: 'Tết đến rồi! Na trang trí nhà với hoa đào, hoa mai, câu đối, đèn lồng và bánh chưng nhé. Bấm giao thừa để xem pháo hoa!',
  naroom: 'Phòng riêng của Na! Na tự chọn màu tường, kéo giường, bàn, gấu bông và đồ chơi đặt ở đâu tùy thích nhé.',
  band: 'Ban nhạc của Mít và các bạn! Na chạm vào từng bạn để bạn ấy chơi nhạc, chạm lần nữa để dừng nhé.'
});

/* =====================================================================
   1. VƯỜN RAU CỦA NA
   ===================================================================== */
/* =====================================================================
   2. PHÒNG KHÁM THÚ CƯNG
   ===================================================================== */
act({ id: 'vet', zone: 'P', brain: 'R', ic: '🩺', name: 'Phòng khám thú cưng', sub: 'Bác sĩ Na chữa cho các bạn nhỏ',
  run() {
    const me = this;
    const PETS = [['cho', 'pk-cho', '🐶'], ['meo', 'pk-meo', '🐱'], ['vit', 'pk-vit', '🐥'], ['tho', '', '🐰'], ['rua', '', '🐢'], ['hamster', '', '🐹'], ['cao', '', '🦊'], ['gautruc', '', '🐼'],
      ['heo', '', '🐷'], ['bo', '', '🐮'], ['ngua', '', '🐴'], ['cuu', '', '🐑'], ['vet', '', '🦜'], ['ech', '', '🐸'], ['koala', '', '🐨'], ['canhcut', '', '🐧'], ['ga', '', '🐔'], ['khi', '', '🐵']];
    const TOOLS = [['steth', ART.ongnghe || '🩺', 'heart'], ['thermo', '🌡️', 'fever'], ['band', '🩹', 'wound'], ['sponge', PA.sponge, 'dirt'], ['pill', '💊', 'sick'], ['milk', '🍼', 'hungry'], ['comb', '🪮', 'messy'], ['treat', '🦴', 'sad']];
    const ICON = { wound: '🩹', dirt: '🧽', fever: '🌡️', sick: '💊', hungry: '🍼', messy: '🪮', sad: '🦴' }, MARK = { wound: '✖️', dirt: '🟤', fever: '🔥', sick: '🤒', hungry: '💭', messy: '〰️', sad: '💧' };
    const { tok, root } = pStage(me, '🩺', 'Bấm chuông để mời bạn nhỏ vào khám. Kéo dụng cụ vào từng bạn: ống nghe, nhiệt kế, băng dán, bọt biển, thuốc, sữa, lược, bánh thưởng. Kéo các bạn và bàn khám đi đâu cũng được.', 'vet',
      `<div class="vtable" data-z="table">${pG('vet-ban', '')}</div><div class="vdeco vcan">${pG('vet-can', '⚖️')}</div><div class="vdeco vlong">${pG('vet-long', '🧳')}}</div><button class="vbell">🔔</button>
      <div class="vtools">${TOOLS.map(t => `<div class="psp vtool" data-t="${t[0]}">${t[1]}</div>`).join('')}</div>`);
    const petHtml = p => p[1] && (window.GFX_P || []).includes(p[1]) ? pG(p[1], p[2]) : p[2];
    const draw = el => { el.querySelector('.vneed').innerHTML = el._iss.map(k => `<span>${ICON[k]}</span>`).join(''); el.querySelector('.vmarks').innerHTML = el._iss.map(k => `<i class="vm vm-${k}">${MARK[k]}</i>`).join(''); };
    const pets = () => $$('.pi.vpet2', root);
    const newPet = (x = 104, y = 44) => {
      if (pets().length >= 5) return; const p = pick(PETS);
      const el = pItem(root, `<div class="vbody">${petHtml(p)}</div><div class="vmarks"></div><div class="vneed"></div>`, x, y, 'char vpet2', { z: 'pet', role: 'pet', k: 'char' });
      el._iss = sample(['wound', 'dirt', 'fever', 'sick', 'hungry', 'messy', 'sad'], byAge(2, 3, 4)); draw(el); pDrag(el, root, { drop: (e, z) => { if (z && z.dataset.z === 'table') { e.classList.add('ontable'); sfx.boing(); } else e.classList.remove('ontable'); } });
      el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); tone([600, 800], .07, 'triangle', .1); });
      const t = pRel(root, $('.vtable', root)); el.style.transition = 'left 1.6s ease-in-out, top 1.6s ease-in-out'; el.classList.add('walk');
      requestAnimationFrame(() => requestAnimationFrame(() => { pPut(el, root, t.x + t.w * (.2 + Math.random() * .6), t.y + t.h * .15); }));
      setTimeout(() => { el.style.transition = ''; el.classList.remove('walk'); el.classList.add('ontable'); }, 1650); PSay.say('patient', true); return el;
    };
    const onDrop = (el, z, x, y) => {
      const t = el.dataset.t; el.remove(); if (!z || z.dataset.z !== 'pet') return; const pet = z;
      if (t === 'steth') { [0, 1, 2, 3].forEach(i => setTimeout(() => tone([90], .12, 'sine', .3), i * 420)); pFloat(root, '💓', x, y - 30, 'up'); PSay.say('heart', true); return pTick(me); }
      const k = { thermo: 'fever', band: 'wound', sponge: 'dirt', pill: 'sick', milk: 'hungry', comb: 'messy', treat: 'sad' }[t];
      if (t === 'thermo' && pet._iss.includes('fever')) { pFloat(root, '🌡️ 39°', x, y - 30, 'up'); PSay.say('fever', true); pet._iss = [...new Set(pet._iss.filter(q => q !== 'fever').concat('sick'))]; draw(pet); return pTick(me); }
      if (pet._iss.includes(k)) { pet._iss = pet._iss.filter(q => q !== k); draw(pet); sfx.ok(); pFloat(root, '✨', x, y - 20, 'up'); PSay.say({ band: 'bandage', sponge: 'clean2', pill: 'cured', milk: 'feed' }[t] || 'clean2'); pTick(me);
        if (t === 'sponge') for (let i = 0; i < 5; i++) setTimeout(() => pFloat(root, '🫧', x + rnd(-30, 30), y - rnd(0, 30), 'up'), i * 90);
        if (!pet._iss.length) { pet.classList.add('happy'); sfx.win(); Confetti.burst(innerWidth / 2, innerHeight / 2, 24); PSay.say('cured', true); addStar(1, me.brain);
          for (let i = 0; i < 5; i++) setTimeout(() => pFloat(root, '💖', x + rnd(-30, 30), y - 30, 'up'), i * 150);
          setTimeout(() => { if (!pet.isConnected) return; pet.style.transition = 'left 1.8s ease-in, opacity 1.8s'; pet.classList.add('walk'); pet.style.left = '106%'; setTimeout(() => pet.remove(), 1900); setTimeout(() => alive(tok) && newPet(), 2300); }, 3500); } }
      else { pFloat(root, '😊', x, y - 20, 'up'); sfx.boing(); }
    };
    $$('.vtool', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'nosz', { t: s.dataset.t }), { drop: onDrop }));
    pTap($('.vbell', root), () => { tone([1320, 990], .12, 'sine', .14); newPet(); });
    setTimeout(() => { pFreeAll([$('.vtable', root), $('.vcan', root), $('.vlong', root)], root, {}); newPet(); setTimeout(() => alive(tok) && newPet(), 900); }, 400);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && $('.vpet2', root) && Hand.drag($('.vtool', root), $('.vpet2', root)), 2600);
    $('#hintBtn').onclick = () => { const p = $('.vpet2', root); if (!p) return Hand.tap($('.vbell', root)); const need = { wound: 'band', dirt: 'sponge', fever: 'thermo', sick: 'pill', hungry: 'milk', messy: 'comb', sad: 'treat' }[p._iss[0]]; const sp = need && $(`.vtool[data-t="${need}"]`, root); sp && Hand.drag(sp, p); };
  } });

/* =====================================================================
   3. TIỆM BÁNH CỦA NA
   ===================================================================== */
act({ id: 'bakery', zone: 'P', brain: 'R', ic: '🎂', name: 'Tiệm bánh của Na', sub: 'Xếp tầng bánh kem, trang trí, thổi nến',
  run() {
    const me = this; const DECO = [['bk-kemhoa', '🌹'], ['', '🍓'], ['', '🍒'], ['', '🫐'], ['', '🍫'], ['', '🍬'], ['', '🍭'], ['', '🌸'], ['', '⭐'], ['', '🍪'], ['', '🍌'], ['', '🥝'], ['bk-nen', '🕯️'], ['', '🕯️']];
    const LAY = [['hong', 'hồng'], ['socola', 'sô cô la'], ['vani', 'va ni'], ['bacha', 'bạc hà'], ['tim', 'trái tim']];
    const { tok, root } = pStage(me, '🎂', 'Kéo tầng bánh lên đĩa để xếp bánh nhiều tầng. Kéo dâu, kẹo, hoa kem, nến lên bánh. Cắm nến rồi bấm thổi nến! Bánh và đồ trang trí đều kéo đi, phóng to thu nhỏ được.', 'bakery',
      `<div class="bkshelf">${DECO.map((d, i) => `<div class="psp bkd" data-i="${i}">${d[0] ? pG(d[0], d[1]) : d[1]}</div>`).join('')}</div>
      <div class="bklay">${LAY.map(l => `<div class="psp bkl" data-l="${l[0]}">${pG('bk-' + l[0], '🎂')}</div>`).join('')}<button class="bkundo">↩️</button></div>
      <div class="bkcake" data-z="cake"><div class="bkstand">${pG('bk-de', '')}</div><div class="bktiers"></div></div>
      <button class="blowbtn" data-blow>🌬️ Thổi nến</button>`);
    const cake = $('.bkcake', root), tiers = $('.bktiers', cake);
    const rel = el => { const c = pRel(root, cake), e = pRel(root, el); el._rc = [(e.x + e.w / 2 - c.x) / c.w, (e.y + e.h / 2 - c.y) / c.h]; };
    const follow = () => { const c = pRel(root, cake); $$('.pi.oncake', root).forEach(e => e._rc && pPut(e, root, c.x + c.w * e._rc[0], c.y + c.h * e._rc[1])); };
    const restack = () => { $$('.bktier', tiers).forEach((t, i) => { t.style.setProperty('--i', i); }); };
    const addTier = k => { const n = $$('.bktier', tiers).length; if (n >= 4) { sfx.boing(); return; } const t = document.createElement('div'); t.className = 'bktier'; t.innerHTML = pG('bk-' + k, '🎂'); tiers.appendChild(t); restack();
      t.classList.add('bkdrop'); tone([392 + n * 80, 523 + n * 80], .08, 'triangle', .12); PSay.say(n ? 'cakeTier' : 'cake'); pTick(me); };
    setTimeout(() => alive(tok) && pFree(cake, root, { move: follow, drop: follow }), 150);
    root.addEventListener('presize', e => { if (e.target === cake) follow(); else if (e.target.classList.contains('oncake')) rel(e.target); });
    $$('.bkl', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'bklayp nosz', { l: s.dataset.l }), { drop: (el, z) => { el.remove(); if (z && z.closest('.bkcake')) addTier(el.dataset.l); } }));
    pTap($('.bkundo', root), () => { const t = $$('.bktier', tiers).pop(); if (t) { t.remove(); sfx.flip(); } });
    const onDrop = (el, z) => { if (z && z.closest('.bkcake')) { el.classList.add('oncake'); rel(el); sfx.pop(); PSay.say(el.dataset.nen ? 'candle' : 'cake'); pTick(me); } else { el.classList.remove('oncake'); el._rc = null; } };
    $$('.bkd', root).forEach(sp => pSpawner(sp, root, s => { const d = DECO[+s.dataset.i]; return pItem(root, s.innerHTML, 0, 0, 'small bkdeco', d[1] === '🕯️' ? { k: 'deco', nen: 1 } : { k: 'deco' }); }, { drop: onDrop }));
    ['hong', 'vani'].forEach(addTier);
    pTap($('[data-blow]', root), () => {
      const cs = $$('.pi.oncake', root).filter(e => e.dataset.nen);
      if (!cs.length) { Hand.drag($$('.bkd', root).pop(), cake); return; }
      cs.forEach(c => c.classList.add('blown')); PSay.say('blow', true);
      const HB = [[392, .3], [392, .15], [440, .45], [392, .45], [523, .45], [494, .9], [392, .3], [392, .15], [440, .45], [392, .45], [587, .45], [523, .9]];
      let t = 600; HB.forEach(([f, d]) => { setTimeout(() => alive(tok) && note(f, d * 1.4, .3), t); t += d * 1000; });
      setTimeout(() => { Confetti.burst(innerWidth / 2, innerHeight / 3, 50); sfx.win(); }, 600); addStar(1, me.brain);
      setTimeout(() => cs.forEach(c => c.classList.remove('blown')), t + 1500);
    });
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.bkl', root), cake), 1200);
    $('#hintBtn').onclick = () => Hand.drag($('.bkd', root), cake);
  } });

/* =====================================================================
   5. AO CÁ
   ===================================================================== */
act({ id: 'pond', zone: 'P', brain: 'R', ic: '🎣', name: 'Ao cá', sub: 'Thả cá, cho cá ăn, câu cá',
  run() {
    const me = this; const KINDS = ['🐟', '🐠', '🐡', '🐟', '🦐', '🐢', '🐟', '🦀', '🐠'];
    const { tok, root } = pStage(me, '🎣', 'Chạm mặt nước để tạo sóng. Kéo thức ăn xuống ao cho cá ăn. Kéo cần câu xuống nước để câu cá. Kéo cá ở xô vào ao.', 'pond',
      `<div class="pbank"></div><div class="pwater" data-z="water">${['🪷', '🌿', '🪷'].map((e, i) => `<span class="lily" style="left:${15 + i * 32}%;top:${12 + (i % 2) * 50}%">${e}</span>`).join('')}</div>
      <div class="pdtools"><div class="psp pt" data-t="food">🍞</div><div class="psp pt" data-t="rod">🎣</div><div class="psp pt" data-t="fish">🪣</div></div><div class="pcatch">🧺 <b id="pc">0</b></div>`);
    const water = $('.pwater', root); const fish = []; let food = null, caught = 0;
    const add = (k, x, y) => { const el = document.createElement('div'); el.className = 'pfish'; const kk = k || pick(KINDS); el.innerHTML = `<span class="pfw">${kk}</span>`; el.dataset.k = kk; el.style.setProperty('--fs', (0.75 + Math.random() * .6).toFixed(2)); el.style.setProperty('--wd', (0.5 + Math.random() * .5).toFixed(2) + 's'); water.appendChild(el);
      const W = water.clientWidth, H = water.clientHeight; fish.push({ el, x: x ?? rnd(20, W - 60), y: y ?? rnd(20, H - 60), vx: (Math.random() - .5) * 1.6, vy: (Math.random() - .5) * .6 }); };
    for (let i = 0; i < 9; i++) add();
    const ripple = (x, y) => { const r = document.createElement('i'); r.className = 'pripple'; r.style.left = x + 'px'; r.style.top = y + 'px'; water.appendChild(r); setTimeout(() => r.remove(), 1200); };
    water.addEventListener('pointerdown', e => { const r = water.getBoundingClientRect(); ripple(e.clientX - r.left, e.clientY - r.top); tone([300, 200], .08, 'sine', .1);
      fish.forEach(f => { const dx = f.x - (e.clientX - r.left), dy = f.y - (e.clientY - r.top), d = Math.hypot(dx, dy); if (d < 140) { f.vx += dx / d * 3; f.vy += dy / d * 2; } }); PSay.say('splash'); pTick(me); });
    const onDrop = (el, z, x, y) => { const t = el.dataset.t; el.remove(); if (!z || z.dataset.z !== 'water') return; const r = pRel(root, water); const wx = x - r.x, wy = y - r.y;
      if (t === 'food') { food = { x: wx, y: wy, t: 300 }; for (let i = 0; i < 10; i++) { const p = document.createElement('i'); p.className = 'ppel'; p.style.left = wx + rnd(-25, 25) + 'px'; p.style.top = wy + rnd(-25, 25) + 'px'; water.appendChild(p); setTimeout(() => p.remove(), 4500); } for (let i = 0; i < 6; i++) setTimeout(() => ripple(wx + rnd(-15, 15), wy + rnd(-15, 15)), i * 80); PSay.say('feed', true); pTick(me); }
      if (t === 'fish') { add(null, wx, wy); ripple(wx, wy); sfx.splash(); pTick(me); }
      if (t === 'rod') { ripple(wx, wy); const hook = document.createElement('div'); hook.className = 'hook'; hook.textContent = '🪝'; hook.style.left = wx + 'px'; hook.style.top = wy + 'px'; water.appendChild(hook);
        let n = 0; const iv = setInterval(() => { n++; const f = fish.find(f => Math.hypot(f.x - wx, f.y - wy) < 70);
          if (f || n > 12) { clearInterval(iv); hook.remove(); if (f) { caught++; $('#pc').textContent = caught; const k = f.el.dataset.k; f.el.remove(); fish.splice(fish.indexOf(f), 1);
            pFloat(root, k, x, y - 40, 'up'); sfx.win(); PSay.say('catch', true); pTick(me); if (caught % 5 === 0) addStar(1, me.brain); setTimeout(() => alive(tok) && add(k), 2500); } } else { fish.forEach(g => { g.vx += (wx - g.x) * .002; g.vy += (wy - g.y) * .002; }); } }, 400); }
    };
    $$('.pt', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.textContent, 0, 0, '', { t: s.dataset.t }), { drop: onDrop }));
    const bub = (x, y) => { const b = document.createElement('i'); b.className = 'pbub'; b.style.left = x + 'px'; b.style.top = y + 'px'; water.appendChild(b); setTimeout(() => b.remove(), 1600); };
    /* vịt bơi trên mặt nước */
    const ducks = [0, 1].map(i => { const el = document.createElement('div'); el.className = 'pduck'; el.innerHTML = pG('pk-vit', '🦆'); water.appendChild(el);
      return { el, x: rnd(40, 400), y: rnd(30, 200), v: (i ? -1 : 1) * (.4 + Math.random() * .3), p: i * 2 }; });
    ducks.forEach(d => d.el.addEventListener('pointerdown', e => { e.stopPropagation(); tone([700, 600, 700], .07, 'square', .06); d.v *= -1.6; d.v = Math.max(-1.6, Math.min(1.6, d.v)); pFloat(root, '💬', pRel(root, d.el).x + 30, pRel(root, d.el).y, 'up'); PSay.say('pdDuck'); }));
    /* ếch nhảy trên lá sen, chuồn chuồn bay */
    const frog = document.createElement('div'); frog.className = 'pfrog'; frog.textContent = '🐸'; frog.style.left = '18%'; frog.style.top = '30%'; water.appendChild(frog);
    frog.addEventListener('pointerdown', e => { e.stopPropagation(); const nx = rnd(8, 80), ny = rnd(10, 70); frog.classList.remove('jump'); void frog.offsetWidth; frog.classList.add('jump');
      setTimeout(() => { frog.style.left = nx + '%'; frog.style.top = ny + '%'; }, 50); setTimeout(() => { const r = frog.getBoundingClientRect(), w = water.getBoundingClientRect(); ripple(r.left - w.left + 20, r.top - w.top + 30); sfx.splash(); }, 650);
      tone([220, 180], .12, 'sawtooth', .06); PSay.say('pdFrog'); pTick(me); });
    for (let i = 0; i < 2; i++) { const d = document.createElement('i'); d.className = 'pdfly'; d.textContent = '🪰'; d.style.animationDelay = -i * 4 + 's'; root.appendChild(d); }
    const rainB = document.createElement('button'); rainB.className = 'prainb'; rainB.textContent = '🌧️'; root.appendChild(rainB);
    pTap(rainB, () => { root.classList.add('prain'); PSay.say('pdRain', true); const W = water.clientWidth, H = water.clientHeight; let n = 0;
      const iv = setInterval(() => { if (!alive(tok) || ++n > 70) { clearInterval(iv); root.classList.remove('prain'); return; } ripple(rnd(0, W), rnd(0, H)); if (n % 6 === 0) tone([800 + rnd(0, 400)], .02, 'sine', .03); }, 90); pTick(me); });
    (function loop() { if (!alive(tok)) return; const W = water.clientWidth, H = water.clientHeight;
      fish.forEach(f => { if (food && food.t > 0) { f.vx += (food.x - f.x) * .0015; f.vy += (food.y - f.y) * .0015; }
        f.vx += (Math.random() - .5) * .08; f.vy += (Math.random() - .5) * .05; f.vx *= .985; f.vy *= .97; const sp = Math.hypot(f.vx, f.vy); if (sp > 3) { f.vx *= 3 / sp; f.vy *= 3 / sp; }
        f.x += f.vx; f.y += f.vy; if (f.x < 0 || f.x > W - 40) f.vx *= -1; if (f.y < 0 || f.y > H - 40) f.vy *= -1; f.x = Math.max(0, Math.min(W - 40, f.x)); f.y = Math.max(0, Math.min(H - 40, f.y));
        const ang = Math.max(-25, Math.min(25, Math.atan2(f.vy, Math.abs(f.vx) + .01) * 57)); f.el.style.transform = `translate(${f.x}px,${f.y}px) scaleX(${f.vx > 0 ? -1 : 1}) rotate(${f.vx > 0 ? -ang : ang}deg)`;
        if (Math.random() < .002) bub(f.x + 10, f.y); });
      ducks.forEach(d => { d.x += d.v; if (d.x < -60 || d.x > W + 20) d.v *= -1; d.el.style.transform = `translate(${d.x}px,${d.y + Math.sin(performance.now() / 600 + d.p) * 3}px) scaleX(${d.v > 0 ? -1 : 1})`; if (Math.random() < .03) ripple(d.x + 25, d.y + 40); });
      if (food) { food.t--; if (food.t <= 0) food = null; } requestAnimationFrame(loop); })();
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.pt', root), water), 1200);
    $('#hintBtn').onclick = () => Hand.drag($$('.pt', root)[1], water);
  } });

/* =====================================================================
   6. TRANG TRÍ TẾT
   ===================================================================== */
act({ id: 'tet', zone: 'P', brain: 'R', ic: '🧧', name: 'Trang trí Tết', sub: 'Hoa đào, câu đối, đèn lồng, pháo hoa',
  run() {
    const me = this; const DECO = ['🌸', '🌼', '🏮', '🧧', '🍊', '🍉', '🪭', '🎆', '🐉', '🎋'];
    const { tok, root } = pStage(me, '🧧', 'Kéo đồ trang trí lên nhà Na. Bấm Giao thừa để xem pháo hoa!', 'tet',
      `<canvas class="fw"></canvas><div class="tethouse"><div class="troof"></div><div class="twall"><div class="tdoor"></div><div class="tcd l">Phúc</div><div class="tcd r">Lộc</div></div></div>
      <div class="tshelf">${DECO.map(d => `<div class="psp td">${d}</div>`).join('')}<div class="psp td" data-art="banhchung">${ART.banhchung || '🟩'}</div><div class="psp td" data-art="denongsao">${ART.denongsao || '⭐'}</div><div class="psp td">🧨</div></div>
      <button class="ny" data-ny>🎆 Giao thừa</button>`);
    const onDrop = (el, z, x, y) => { sfx.pop(); if (el.textContent.includes('🧧')) PSay.say('lixi'); else PSay.say('tet'); pTick(me); };
    $$('.td', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, '', {}), { drop: onDrop }));
    const cv = $('.fw', root), g = cv.getContext('2d'); let parts = [], night = false;
    const fit = () => { cv.width = root.clientWidth; cv.height = root.clientHeight; }; fit();
    const burst = (x, y) => { const col = pick(['#ffd60a', '#ff4d6d', '#4cc9f0', '#80ffdb', '#f72585', '#fff']); for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, s = 1 + Math.random() * 4; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 60 + rnd(0, 30), c: col }); } tone([180, 90], .2, 'sawtooth', .08); };
    pTap($('[data-ny]', root), () => { night = !night; root.classList.toggle('tnight', night); if (night) { PSay.say('newyear', true); for (let i = 0; i < 8; i++) setTimeout(() => alive(tok) && burst(rnd(80, cv.width - 80), rnd(60, cv.height * .45)), i * 450); addStar(1, me.brain); } pTick(me); });
    cv.addEventListener('pointerdown', e => { if (!night) return; const r = cv.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top); });
    (function loop() { if (!alive(tok)) return; g.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(p => p.l-- > 0);
      parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .99; g.globalAlpha = Math.min(1, p.l / 40); g.fillStyle = p.c; g.fillRect(p.x, p.y, 3, 3); }); g.globalAlpha = 1;
      if (night && Math.random() < .02) burst(rnd(80, cv.width - 80), rnd(60, cv.height * .4)); requestAnimationFrame(loop); })();
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.td', root), $('.twall', root)), 1200);
    $('#hintBtn').onclick = () => Hand.tap($('[data-ny]', root), 2);
  } });

/* =====================================================================
   7. PHÒNG CỦA NA
   ===================================================================== */
act({ id: 'naroom', zone: 'P', brain: 'R', ic: '🛏️', name: 'Phòng của Na', sub: 'Tự trang trí phòng riêng',
  run() {
    const me = this; const FUR = ['🛏️', '🛋️', '🪑', '🧸', '🪴', '🖼️', '📚', '🎀', '🪞', '💡', '🎹', '🧺', '🪁', '🦄', '🐱', '🕰️', '🎈', '🌈'];
    const WALL = ['#ffe4ef', '#e8e1ff', '#dff4ff', '#e6f7e1', '#fff4d6', '#ffffff'], FLOOR = ['#c9a27e', '#e9c9a8', '#b8d8e8', '#f4c7d6', '#d6e7c4'];
    const { tok, root } = pStage(me, '🛏️', 'Chạm bảng màu để đổi màu tường và sàn. Kéo đồ vật đặt khắp phòng. Chạm vào đồ vật để lật. Kéo ra thùng rác để bỏ.', 'naroom',
      `<div class="rwall"><div class="rwin"></div></div><div class="rfloor"></div>
      <div class="rpal">${WALL.map(c => `<button class="rw" data-c="${c}" style="background:${c}"></button>`).join('')}<span>|</span>${FLOOR.map(c => `<button class="rf" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
      <div class="rshelf">${FUR.map(f => `<div class="psp rfu">${f}</div>`).join('')}</div><div class="trash" data-z="trash">🗑️</div>`);
    const saved = store.get('naroom', null);
    const onDrop = (el, z) => { if (z && z.dataset.z === 'trash') { el.classList.add('pgone'); setTimeout(() => { el.remove(); persist(); }, 350); return; } sfx.pop(); PSay.say('room'); pTick(me); persist(); };
    const opt = { drop: onDrop };
    const mk = (f, x, y, flip, sc) => { const el = pItem(root, f, x, y, 'rit', {}); if (flip) el.classList.add('flip'); if (sc) pScale(el, sc); pDrag(el, root, opt);
      el.addEventListener('click', () => { el.classList.toggle('flip'); sfx.boing(); persist(); }); return el; };
    const persist = () => store.set('naroom', { wall: root.style.getPropertyValue('--wall'), floor: root.style.getPropertyValue('--floor'),
      items: $$('.pi.rit', root).map(e => [e.textContent, parseFloat(e.style.left), parseFloat(e.style.top), e.classList.contains('flip'), pScaleOf(e)]) });
    root.addEventListener('presize', () => persist());
    $$('.rfu', root).forEach(sp => pSpawner(sp, root, s => { const el = pItem(root, s.textContent, 0, 0, 'rit', {}); el.addEventListener('click', () => { el.classList.toggle('flip'); sfx.boing(); persist(); }); return el; }, opt));
    $$('.rw', root).forEach(b => pTap(b, () => { root.style.setProperty('--wall', b.dataset.c); sfx.tick(); PSay.say('wall'); persist(); }));
    $$('.rf', root).forEach(b => pTap(b, () => { root.style.setProperty('--floor', b.dataset.c); sfx.tick(); persist(); }));
    if (saved) { saved.wall && root.style.setProperty('--wall', saved.wall); saved.floor && root.style.setProperty('--floor', saved.floor); (saved.items || []).forEach(i => mk(...i)); }
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.rfu', root), $('.rfloor', root)), 1200);
    $('#hintBtn').onclick = () => Hand.drag($('.rfu', root), $('.rfloor', root));
  } });

/* =====================================================================
   8. BAN NHẠC CỦA MÍT
   ===================================================================== */
act({ id: 'band', zone: 'P', brain: 'R', ic: '🎸', name: 'Ban nhạc của Mít', sub: 'Chạm từng bạn để cùng chơi nhạc',
  run() {
    const me = this;
    const P5 = [262, 294, 330, 392, 440, 523, 587, 659];
    const PL = [
      ['mit', pmit(), '🥁', s => { if (s % 4 === 0) tone([70], .18, 'sine', .45); if (s % 4 === 2) tone([180, 120], .07, 'square', .12); }],
      ['dog', '🐶', '🎸', s => { if (s % 2 === 0) note([131, 165, 196, 147][Math.floor(s / 8) % 4], .35, .25); }],
      ['rabbit', '🐰', '🎹', s => { if (s % 2 === 1) note(P5[[0, 2, 4, 2, 5, 4, 2, 1][s % 8]], .3, .22); }],
      ['frog', '🐸', '🎺', s => { if ([0, 3, 6].includes(s % 8)) note(P5[[4, 5, 7][[0, 3, 6].indexOf(s % 8)]] * 2 / 2, .2, .18); }],
      ['bear', '🐻', '🪘', s => { if (s % 8 === 4) tone([110, 80], .12, 'triangle', .3); }],
      ['bird', '🐦', '🎶', s => { if (s % 4 === 3) note(P5[rnd(4, 7)] * 2, .15, .12); }]
    ];
    const { tok, root } = pStage(me, '🎸', 'Chạm vào từng bạn để bạn ấy chơi nhạc, chạm lần nữa để dừng. Bấm Cả ban nhạc để tất cả cùng chơi.', 'band',
      `<div class="bstage"><div class="lights"></div>${PL.map(p => `<div class="musician" data-m="${p[0]}"><div class="mwho">${p[1]}</div><div class="minst">${p[2]}</div><div class="mnotes">🎵</div></div>`).join('')}</div>
      <div class="bbtns"><button class="bb2" data-all>🎉 Cả ban nhạc</button><button class="bb2" data-stop>⏹️ Dừng</button></div>`);
    const on = new Set(); let step = 0;
    $$('.musician', root).forEach(m => pTap(m, () => { const k = m.dataset.m; on.has(k) ? on.delete(k) : on.add(k); m.classList.toggle('mplay', on.has(k)); sfx.tick(); if (on.size === 1 || on.size === 3) PSay.say('band'); pTick(me); if (on.size === PL.length) addStar(1, me.brain); }));
    pTap($('[data-all]', root), () => { PL.forEach(p => on.add(p[0])); $$('.musician', root).forEach(m => m.classList.add('mplay')); PSay.say('allplay', true); });
    pTap($('[data-stop]', root), () => { on.clear(); $$('.musician', root).forEach(m => m.classList.remove('mplay')); PSay.say('stopall', true); });
    const iv = setInterval(() => { if (!alive(tok)) return clearInterval(iv); if (!on.size) return; PL.forEach(p => on.has(p[0]) && p[3](step)); root.classList.toggle('bbeat', step % 2 === 0); step++; }, 230);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('.musician', root), 2), 1200);
    $('#hintBtn').onclick = () => Hand.tap($('.musician', root), 2);
  } });
