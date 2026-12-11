/* ==== Phòng chơi của Na – phần 2: 8 trò chơi tự do ====
   Vườn rau, Phòng khám thú cưng, Tiệm bánh, Tiệm tóc, Ao cá, Trang trí Tết, Phòng của Na, Ban nhạc. */
'use strict';
Object.assign(PLAY_SAY, {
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
  garden: 'Vườn rau của Na đây! Na kéo hạt giống xuống luống đất, tưới nước cho cây lớn, rau chín thì chạm vào để thu hoạch nhé.',
  vet: 'Phòng khám thú cưng của bác sĩ Na! Na dùng ống nghe, nhiệt kế, băng dán và thuốc để chữa cho các bạn nhỏ nhé.',
  bakery: 'Tiệm bánh của Na! Na trang trí bánh kem với dâu tây, kẹo, hoa, rồi cắm nến và thổi nến nhé.',
  salon: 'Tiệm tóc của Na! Na dùng kéo cắt tóc, lược chải tóc, uốn tóc, nhuộm màu và cài nơ cho bạn búp bê nhé.',
  pond: 'Ao cá nhà Na! Na thả thêm cá, rắc thức ăn cho cá, và thử câu cá nhé.',
  tet: 'Tết đến rồi! Na trang trí nhà với hoa đào, hoa mai, câu đối, đèn lồng và bánh chưng nhé. Bấm giao thừa để xem pháo hoa!',
  naroom: 'Phòng riêng của Na! Na tự chọn màu tường, kéo giường, bàn, gấu bông và đồ chơi đặt ở đâu tùy thích nhé.',
  band: 'Ban nhạc của Mít và các bạn! Na chạm vào từng bạn để bạn ấy chơi nhạc, chạm lần nữa để dừng nhé.'
});

/* =====================================================================
   1. VƯỜN RAU CỦA NA
   ===================================================================== */
act({ id: 'garden', zone: 'P', brain: 'LR', ic: '🥕', name: 'Vườn rau của Na', sub: 'Gieo hạt, tưới cây, thu hoạch',
  run() {
    const me = this; const VEG = [['carot', '🥕'], ['cachua', '🍅'], ['cai', '🥬'], ['ngo', '🌽'], ['catim', '🍆'], ['dau', '🍓']];
    const { tok, root } = pStage(me, '🥕', 'Kéo hạt giống xuống luống đất, tưới nước, rau chín thì chạm để hái và bỏ vào giỏ.', 'garden',
      `<div class="gsky"><span class="gsun">☀️</span><span class="gcloud" data-rain>🌧️</span></div>
      <div class="gbeds">${Array.from({ length: 8 }, (_, i) => `<div class="gbed" data-z="bed" data-st="0" data-i="${i}"><span class="gp"></span></div>`).join('')}</div>
      <div class="gseeds">${VEG.map(v => `<div class="psp gseed" data-v="${v[0]}"><span>🌰</span><b>${v[1]}</b></div>`).join('')}</div>
      <div class="gbasket" data-z="basket">🧺<b id="gcnt">0</b></div>`);
    let got = 0; const STAGE = ['', '🌱', '🌿', '🌾'];
    const show = b => { const st = +b.dataset.st; b.querySelector('.gp').textContent = st >= 4 ? b.dataset.veg : STAGE[st] || ''; b.classList.toggle('ripe', st >= 4); b.classList.add('grow'); setTimeout(() => b.classList.remove('grow'), 500); };
    const water = (b, x, y) => { if (+b.dataset.st < 1 || +b.dataset.st >= 4) return; b.dataset.st = +b.dataset.st + 1; show(b); for (let i = 0; i < 4; i++) setTimeout(() => pFloat(root, '💧', x + rnd(-20, 20), y, 'down'), i * 100);
      sfx.splash(); PSay.say(+b.dataset.st >= 4 ? 'ripe' : 'sprout', +b.dataset.st >= 4); pTick(me); };
    const onDrop = (el, z, x, y) => {
      const zt = z && z.dataset.z;
      if (el.dataset.k === 'seed') { if (zt === 'bed' && z.dataset.st === '0') { z.dataset.st = 1; z.dataset.veg = el.dataset.veg; show(z); sfx.pop(); PSay.say('sow'); pTick(me); } el.remove(); return; }
      if (el.dataset.k === 'can' && zt === 'bed') return water(z, x, y);
      if (el.dataset.k === 'veg') { if (zt === 'basket') { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); got++; $('#gcnt').textContent = got; sfx.ok(); PSay.say('harvest'); pTick(me); if (got % 10 === 0) { Confetti.burst(innerWidth / 2, innerHeight / 2, 30); addStar(1, me.brain); } } }
    };
    const dOpt = { drop: onDrop };
    $$('.gseed', root).forEach(sp => pSpawner(sp, root, s => pItem(root, '🌰', 0, 0, 'small', { k: 'seed', veg: VEG.find(v => v[0] === s.dataset.v)[1] }), dOpt));
    const can = pItem(root, pcan(), 86, 30, 'tool', { k: 'can' }); pDrag(can, root, dOpt);
    $$('.gbed', root).forEach(b => pTap(b, e => { if (+b.dataset.st < 4) return; const r = pRel(root, b); const v = pItem(root, b.dataset.veg, 0, 0, '', { k: 'veg' }); pPut(v, root, r.x + r.w / 2, r.y); pDrag(v, root, dOpt);
      b.dataset.st = 0; b.dataset.veg = ''; show(b); tone([500, 700], .06, 'triangle', .12); }));
    pTap($('[data-rain]', root), () => { root.classList.add('raining'); setTimeout(() => root.classList.remove('raining'), 2500); PSay.say('rain', true);
      $$('.gbed', root).forEach((b, i) => setTimeout(() => { const r = pRel(root, b); water(b, r.x + r.w / 2, r.y); }, 300 + i * 120)); });
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.gseed', root), $('.gbed', root)), 1200);
    $('#hintBtn').onclick = () => Hand.drag($('.gseed', root), $('.gbed', root));
  } });

/* =====================================================================
   2. PHÒNG KHÁM THÚ CƯNG
   ===================================================================== */
act({ id: 'vet', zone: 'P', brain: 'R', ic: '🩺', name: 'Phòng khám thú cưng', sub: 'Bác sĩ Na chữa cho các bạn nhỏ',
  run() {
    const me = this; const PETS = ['🐶', '🐱', '🐰', '🐥', '🐢', '🐹', '🦊', '🐼'];
    const TOOLS = [['steth', ART.ongnghe || '🩺', 'heart'], ['thermo', '🌡️', 'fever'], ['band', '🩹', 'wound'], ['sponge', PA.sponge, 'dirt'], ['pill', '💊', 'sick'], ['milk', '🍼', 'hungry']];
    const { tok, root } = pStage(me, '🩺', 'Kéo dụng cụ vào bạn nhỏ: ống nghe, nhiệt kế, băng dán, bọt biển lau bẩn, thuốc, bình sữa.', 'vet',
      `<div class="vtable"></div><div class="vpet" data-z="pet"><span class="vface"></span><div class="vmarks"></div></div>
      <div class="vtools">${TOOLS.map(t => `<div class="psp vtool" data-t="${t[0]}">${t[1]}</div>`).join('')}</div><div class="vchart" id="vchart"></div>`);
    let issues = [];
    const draw = () => { $('.vmarks', root).innerHTML = issues.map(k => `<i class="vm vm-${k}">${{ wound: '✖️', dirt: '🟤', fever: '🔥', sick: '🤒', hungry: '💭' }[k] || ''}</i>`).join('');
      $('#vchart').innerHTML = issues.map(k => `<span>${{ wound: '🩹', dirt: '🧽', fever: '🌡️', sick: '💊', hungry: '🍼' }[k]}</span>`).join(''); };
    const next = () => { if (!alive(tok)) return; const pet = $('.vface', root); pet.textContent = pick(PETS); issues = sample(['wound', 'dirt', 'fever', 'sick', 'hungry'], byAge(2, 3, 4));
      $('.vpet', root).classList.remove('happy'); $('.vpet', root).classList.add('come'); setTimeout(() => $('.vpet', root).classList.remove('come'), 800); draw(); PSay.say('patient', true); };
    const onDrop = (el, z, x, y) => {
      const t = el.dataset.t; el.remove(); if (!z || z.dataset.z !== 'pet') return;
      if (t === 'steth') { [0, 1, 2, 3].forEach(i => setTimeout(() => tone([90], .12, 'sine', .3), i * 420)); pFloat(root, '💓', x, y - 30, 'up'); PSay.say('heart', true); return pTick(me); }
      const map = { thermo: 'fever', band: 'wound', sponge: 'dirt', pill: 'sick', milk: 'hungry' };
      const k = map[t];
      if (t === 'thermo' && issues.includes('fever')) { pFloat(root, '🌡️ 39°', x, y - 30, 'up'); PSay.say('fever', true); issues = issues.filter(q => q !== 'fever'); issues.push('sick'); issues = [...new Set(issues)]; draw(); return pTick(me); }
      if (issues.includes(k)) { issues = issues.filter(q => q !== k); draw(); sfx.ok(); pFloat(root, '✨', x, y - 20, 'up'); PSay.say({ band: 'bandage', sponge: 'clean2', pill: 'cured', milk: 'feed' }[t] || 'clean2'); pTick(me);
        if (!issues.length) { $('.vpet', root).classList.add('happy'); sfx.win(); Confetti.burst(innerWidth / 2, innerHeight / 2, 30); PSay.say('cured', true); addStar(1, me.brain); setTimeout(next, 3200); } }
      else { pFloat(root, '😊', x, y - 20, 'up'); sfx.boing(); }
    };
    const dOpt = { drop: onDrop };
    $$('.vtool', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, '', { t: s.dataset.t }), dOpt));
    setTimeout(next, 600);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.vtool', root), $('.vpet', root)), 1800);
    $('#hintBtn').onclick = () => { const need = { wound: 'band', dirt: 'sponge', fever: 'thermo', sick: 'pill', hungry: 'milk' }[issues[0]]; const sp = need && $(`.vtool[data-t="${need}"]`, root); sp && Hand.drag(sp, $('.vpet', root)); };
  } });

/* =====================================================================
   3. TIỆM BÁNH CỦA NA
   ===================================================================== */
act({ id: 'bakery', zone: 'P', brain: 'R', ic: '🎂', name: 'Tiệm bánh của Na', sub: 'Trang trí bánh kem, thổi nến',
  run() {
    const me = this; const DECO = ['🍓', '🍒', '🫐', '🍫', '🍬', '🍭', '🌸', '⭐', '🍪', '🍌', '🥝', '🕯️'];
    const CREAM = ['#ffd6e7', '#fff3c4', '#d7f2ff', '#e9d7ff', '#d8f5d0', '#ffffff', '#7b4b2a'];
    const { tok, root } = pStage(me, '🎂', 'Kéo dâu, kẹo, hoa, nến lên bánh. Chạm màu kem để đổi màu. Cắm nến rồi bấm thổi nến!', 'bakery',
      `<div class="bkshelf">${DECO.map(d => `<div class="psp bkd">${d}</div>`).join('')}</div>
      <div class="cake" data-z="cake"><div class="tier t1"></div><div class="tier t2"></div><div class="cplate"></div></div>
      <div class="creams">${CREAM.map(c => `<button class="cream" data-c="${c}" style="background:${c}"></button>`).join('')}<button class="cream shape" data-shape>🔄</button></div>
      <button class="blowbtn" data-blow>🌬️ Thổi nến</button>`);
    const cake = $('.cake', root); let shape = 0;
    const onDrop = (el, z, x, y) => { if (z && z.dataset.z === 'cake') { el.classList.add('oncake'); sfx.pop(); PSay.say(el.textContent.includes('🕯') ? 'candle' : 'cake'); pTick(me); } else { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); } };
    const dOpt = { drop: onDrop };
    $$('.bkd', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.textContent, 0, 0, 'small', { k: 'deco' }), dOpt));
    $$('.cream[data-c]', root).forEach(b => pTap(b, () => { cake.style.setProperty('--cream', b.dataset.c); sfx.splash(); PSay.say('frost'); pTick(me); }));
    pTap($('[data-shape]', root), () => { shape = (shape + 1) % 3; cake.dataset.shape = shape; sfx.boing(); });
    pTap($('[data-blow]', root), () => {
      const cs = $$('.pi.oncake', root).filter(e => e.textContent.includes('🕯'));
      if (!cs.length) { Hand.drag($$('.bkd', root).pop(), cake); return; }
      cs.forEach(c => { c.classList.add('blown'); }); PSay.say('blow', true);
      const HB = [[392, .3], [392, .15], [440, .45], [392, .45], [523, .45], [494, .9], [392, .3], [392, .15], [440, .45], [392, .45], [587, .45], [523, .9]];
      let t = 600; HB.forEach(([f, d]) => { setTimeout(() => alive(tok) && note(f, d * 1.4, .3), t); t += d * 1000; });
      setTimeout(() => { Confetti.burst(innerWidth / 2, innerHeight / 3, 50); sfx.win(); }, 600); addStar(1, me.brain);
      setTimeout(() => cs.forEach(c => c.classList.remove('blown')), t + 1500);
    });
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.bkd', root), cake), 1200);
    $('#hintBtn').onclick = () => Hand.drag($('.bkd', root), cake);
  } });

/* =====================================================================
   4. TIỆM TÓC CỦA NA
   ===================================================================== */
act({ id: 'salon', zone: 'P', brain: 'R', ic: '💇‍♀️', name: 'Tiệm tóc của Na', sub: 'Cắt, chải, uốn, nhuộm, cài nơ',
  run() {
    const me = this; const N = 26; let len = Array(N).fill(1), curly = false, color = '#5a3825';
    const COLORS = ['#5a3825', '#1d1d1d', '#d4a24c', '#e8618c', '#7b5cff', '#2bb3a3', '#ff7b2e'];
    const { tok, root } = pStage(me, '💇‍♀️', 'Kéo cây kéo qua tóc để cắt, lược để chải, máy uốn cho tóc xoăn, xịt mọc tóc cho tóc dài ra. Chạm màu để nhuộm.', 'salon',
      `<svg class="doll" viewBox="0 0 400 460" data-z="hair"><g id="hairBack"></g><circle cx="200" cy="170" r="92" fill="#ffd9b8"/><circle cx="165" cy="175" r="10" fill="#333"/><circle cx="235" cy="175" r="10" fill="#333"/>
        <circle cx="160" cy="205" r="14" fill="#ffb3b3" opacity=".6"/><circle cx="240" cy="205" r="14" fill="#ffb3b3" opacity=".6"/><path d="M180 222 q20 18 40 0" stroke="#c0392b" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M120 300 q80 -40 160 0 l20 160 h-200Z" fill="#ff8fb1"/><g id="hairTop"></g></svg>
      <div class="stools"><div class="psp stl" data-t="cut">✂️</div><div class="psp stl" data-t="comb">🪮</div><div class="psp stl" data-t="curl">🌀</div><div class="psp stl" data-t="grow">🧴</div></div>
      <div class="sacc"><div class="psp sa">🎀</div><div class="psp sa">🌸</div><div class="psp sa">👑</div><div class="psp sa">⭐</div><div class="psp sa">🦋</div></div>
      <div class="scolors">${COLORS.map(c => `<button class="scol" data-c="${c}" style="background:${c}"></button>`).join('')}</div>`);
    const svg = $('.doll', root);
    const draw = () => {
      let back = '', top = '';
      for (let i = 0; i < N; i++) { const a = Math.PI * (0.95 + 1.1 * i / (N - 1)); const x0 = 200 + Math.cos(a) * 88, y0 = 165 + Math.sin(a) * 88;
        const L = 40 + len[i] * 150, side = x0 < 200 ? -1 : 1; const x1 = x0 + side * 18, y1 = Math.max(y0, 150) + L;
        const w = curly ? Array.from({ length: Math.max(2, Math.round(L / 30)) }, (_, k) => `q${side * 16 * (k % 2 ? -1 : 1)} 15 0 30`).join(' ') : `q${side * 10} ${L / 2} 0 ${L}`;
        back += `<path d="M${x0.toFixed(0)} ${y0.toFixed(0)} ${curly ? 'l' + (x1 - x0).toFixed(0) + ' 0 ' + w : w}" stroke="${color}" stroke-width="16" fill="none" stroke-linecap="round"/>`; }
      top = `<path d="M108 170 q0 -110 92 -110 q92 0 92 110 q-30 -60 -92 -62 q-62 2 -92 62Z" fill="${color}"/>`;
      $('#hairBack', svg).innerHTML = back; $('#hairTop', svg).innerHTML = top;
    };
    draw();
    const svgP = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let lastSay = 0;
    const act2 = (t, ev) => { const p = svgP(ev);
      for (let i = 0; i < N; i++) { const a = Math.PI * (0.95 + 1.1 * i / (N - 1)); const x0 = 200 + Math.cos(a) * 88; if (Math.abs(x0 - p.x) > 26) continue;
        if (t === 'cut') { const nl = Math.max(0, Math.min(len[i], (p.y - 200) / 150)); if (nl < len[i]) { len[i] = nl; if (Date.now() - lastSay > 300) { tone([1800, 1400], .03, 'square', .05); lastSay = Date.now(); } } }
        if (t === 'grow') len[i] = Math.min(1.6, len[i] + .04);
      }
      if (t === 'comb') curly = false; if (t === 'curl') curly = true; draw(); };
    const tOpt = { move: (el, ev) => act2(el.dataset.t, ev), drop: (el) => { const t = el.dataset.t; el.remove(); PSay.say({ cut: 'cut', grow: 'grow', curl: 'curl', comb: 'cut' }[t]); pTick(me); } };
    $$('.stl', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.textContent, 0, 0, '', { t: s.dataset.t }), tOpt));
    const aOpt = { drop: (el, z) => { if (z && z.dataset.z === 'hair') { sfx.pop(); PSay.say('bow'); pTick(me); } else el.remove(); } };
    $$('.sa', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.textContent, 0, 0, 'small', {}), aOpt));
    $$('.scol', root).forEach(b => pTap(b, () => { color = b.dataset.c; draw(); sfx.splash(); PSay.say('dye'); pTick(me); }));
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.stl', root), svg), 1200);
    $('#hintBtn').onclick = () => Hand.drag($('.stl', root), svg);
  } });

/* =====================================================================
   5. AO CÁ
   ===================================================================== */
act({ id: 'pond', zone: 'P', brain: 'R', ic: '🎣', name: 'Ao cá', sub: 'Thả cá, cho cá ăn, câu cá',
  run() {
    const me = this; const KINDS = ['🐟', '🐠', '🐡', '🐟', '🦐', '🐢', '🦆', '🐸'];
    const { tok, root } = pStage(me, '🎣', 'Chạm mặt nước để tạo sóng. Kéo thức ăn xuống ao cho cá ăn. Kéo cần câu xuống nước để câu cá. Kéo cá ở xô vào ao.', 'pond',
      `<div class="pbank"></div><div class="pwater" data-z="water">${['🪷', '🌿', '🪷'].map((e, i) => `<span class="lily" style="left:${15 + i * 32}%;top:${12 + (i % 2) * 50}%">${e}</span>`).join('')}</div>
      <div class="pdtools"><div class="psp pt" data-t="food">🍞</div><div class="psp pt" data-t="rod">🎣</div><div class="psp pt" data-t="fish">🪣</div></div><div class="pcatch">🧺 <b id="pc">0</b></div>`);
    const water = $('.pwater', root); const fish = []; let food = null, caught = 0;
    const add = (k, x, y) => { const el = document.createElement('div'); el.className = 'pfish'; el.textContent = k || pick(KINDS); water.appendChild(el);
      const W = water.clientWidth, H = water.clientHeight; fish.push({ el, x: x ?? rnd(20, W - 60), y: y ?? rnd(20, H - 60), vx: (Math.random() - .5) * 1.6, vy: (Math.random() - .5) * .6 }); };
    for (let i = 0; i < 6; i++) add();
    const ripple = (x, y) => { const r = document.createElement('i'); r.className = 'pripple'; r.style.left = x + 'px'; r.style.top = y + 'px'; water.appendChild(r); setTimeout(() => r.remove(), 1200); };
    water.addEventListener('pointerdown', e => { const r = water.getBoundingClientRect(); ripple(e.clientX - r.left, e.clientY - r.top); tone([300, 200], .08, 'sine', .1);
      fish.forEach(f => { const dx = f.x - (e.clientX - r.left), dy = f.y - (e.clientY - r.top), d = Math.hypot(dx, dy); if (d < 140) { f.vx += dx / d * 3; f.vy += dy / d * 2; } }); PSay.say('splash'); pTick(me); });
    const onDrop = (el, z, x, y) => { const t = el.dataset.t; el.remove(); if (!z || z.dataset.z !== 'water') return; const r = pRel(root, water); const wx = x - r.x, wy = y - r.y;
      if (t === 'food') { food = { x: wx, y: wy, t: 300 }; for (let i = 0; i < 6; i++) setTimeout(() => ripple(wx + rnd(-15, 15), wy + rnd(-15, 15)), i * 80); PSay.say('feed', true); pTick(me); }
      if (t === 'fish') { add(null, wx, wy); ripple(wx, wy); sfx.splash(); pTick(me); }
      if (t === 'rod') { ripple(wx, wy); const hook = document.createElement('div'); hook.className = 'hook'; hook.textContent = '🪝'; hook.style.left = wx + 'px'; hook.style.top = wy + 'px'; water.appendChild(hook);
        let n = 0; const iv = setInterval(() => { n++; const f = fish.find(f => Math.hypot(f.x - wx, f.y - wy) < 70);
          if (f || n > 12) { clearInterval(iv); hook.remove(); if (f) { caught++; $('#pc').textContent = caught; const k = f.el.textContent; f.el.remove(); fish.splice(fish.indexOf(f), 1);
            pFloat(root, k, x, y - 40, 'up'); sfx.win(); PSay.say('catch', true); pTick(me); if (caught % 5 === 0) addStar(1, me.brain); setTimeout(() => alive(tok) && add(k), 2500); } } else { fish.forEach(g => { g.vx += (wx - g.x) * .002; g.vy += (wy - g.y) * .002; }); } }, 400); }
    };
    $$('.pt', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.textContent, 0, 0, '', { t: s.dataset.t }), { drop: onDrop }));
    (function loop() { if (!alive(tok)) return; const W = water.clientWidth, H = water.clientHeight;
      fish.forEach(f => { if (food && food.t > 0) { f.vx += (food.x - f.x) * .0015; f.vy += (food.y - f.y) * .0015; }
        f.vx += (Math.random() - .5) * .08; f.vy += (Math.random() - .5) * .05; f.vx *= .985; f.vy *= .97; const sp = Math.hypot(f.vx, f.vy); if (sp > 3) { f.vx *= 3 / sp; f.vy *= 3 / sp; }
        f.x += f.vx; f.y += f.vy; if (f.x < 0 || f.x > W - 40) f.vx *= -1; if (f.y < 0 || f.y > H - 40) f.vy *= -1; f.x = Math.max(0, Math.min(W - 40, f.x)); f.y = Math.max(0, Math.min(H - 40, f.y));
        f.el.style.transform = `translate(${f.x}px,${f.y}px) scaleX(${f.vx > 0 ? -1 : 1})`; });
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
    const mk = (f, x, y, flip) => { const el = pItem(root, f, x, y, 'rit', {}); if (flip) el.classList.add('flip'); pDrag(el, root, opt);
      el.addEventListener('click', () => { el.classList.toggle('flip'); sfx.boing(); persist(); }); return el; };
    const persist = () => store.set('naroom', { wall: root.style.getPropertyValue('--wall'), floor: root.style.getPropertyValue('--floor'),
      items: $$('.pi.rit', root).map(e => [e.textContent, parseFloat(e.style.left), parseFloat(e.style.top), e.classList.contains('flip')]) });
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
