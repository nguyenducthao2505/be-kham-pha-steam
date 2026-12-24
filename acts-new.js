/* ==== Trò học mới (12/2026): lập trình rùa vẽ, robot tưới cây, thí nghiệm hòa tan, cây cần gì, cốc nước biết hát,
   kỹ sư xây cầu, rót nước đong, qua sông, xếp tranh kể chuyện ==== */
'use strict';
const nwStage = (me, q, tip, cls, inner) => { const tok = ++screenTok; played(me.id); $('#app').innerHTML = `<div class="quiz nw ${cls}">${topBar(q, tip)}<div class="nwbox">${inner}</div></div>`; return tok; };
const nwWin = async (me, tok, n = 2) => { sfx.win(); Mascot.mood('happy'); Voice.praise(); addStar(n, me.brain); stat(me.id, true); Confetti.burst(null, null, 60); await sleep(1500); return alive(tok); };

/* ---------------- 1. RÙA VẼ HÌNH (lập trình có vòng lặp) ---------------- */
const TURTLE_LV = [ /* hình mục tiêu = chuỗi lệnh mẫu; F tiến, R rẽ phải, L rẽ trái */
  ['Đường thẳng', 'FFF'], ['Chữ L', 'FFRF'], ['Hình vuông', 'FRFRFRF'], ['Bậc thang', 'FRFLFRFLFRF'], ['Hình vuông to', 'FFRFFRFFRFF'],
  ['Chữ U', 'FFRFRFF'], ['Hình chữ nhật', 'FFFRFRFFFRF'], ['Răng cưa', 'FRFLFRFLFRFLF'], ['Chữ T', 'FFLFRRFF'], ['Hình chữ thập', 'FRFLFRFRFLFRFRFLFRFRFLF']];
act({ id: 'turtle', zone: 'T', brain: 'L', ic: '🐢', name: 'Rùa vẽ hình', sub: 'Lập trình: tiến, rẽ, lặp lại',
  run() {
    const me = this; let lv = Math.min(store.get('turtleLv', byAge(0, 2, 4)), TURTLE_LV.length - 1);
    const G = 9, sim = (cmds, start = [1, 7, 0]) => { let [x, y, d] = start; const seg = new Set(); const DX = [[0, -1], [1, 0], [0, 1], [-1, 0]]; const pts = [[x, y]];
      for (const c of cmds) { if (c === 'R') d = (d + 1) % 4; else if (c === 'L') d = (d + 3) % 4; else { const nx = x + DX[d][0], ny = y + DX[d][1]; seg.add([Math.min(x, nx), Math.min(y, ny), Math.max(x, nx), Math.max(y, ny)].join()); x = nx; y = ny; pts.push([x, y]); } } return { seg, pts, x, y, d }; };
    const expand = prog => { const out = []; prog.forEach(p => { const body = p.rep ? p.body : [p.c]; for (let i = 0; i < (p.rep || 1); i++) out.push(...body); }); return out; };
    const level = () => {
      const [nm, sol] = TURTLE_LV[lv]; const target = sim(sol.split('')); let prog = [], open = null;
      const tok = nwStage(me, `🐢 ${nm}`, `Màn ${lv + 1}/${TURTLE_LV.length}: lập trình cho rùa vẽ đúng hình mẫu nét đứt. Dùng 🔁 để lặp lại cho ngắn gọn.`, 'turtle',
        `<svg class="tgrid" viewBox="-0.5 -0.5 ${G} ${G}">${Array.from({ length: G }, (_, i) => `<line x1="${i}" y1="0" x2="${i}" y2="${G - 1}"/><line x1="0" y1="${i}" x2="${G - 1}" y2="${i}"/>`).join('')}
          ${[...target.seg].map(s => { const [a, b, c, d] = s.split(',').map(Number); return `<line class="tgt" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`; }).join('')}<g id="tdraw"></g><text id="turt" font-size=".9" text-anchor="middle" dominant-baseline="central">🐢</text></svg>
        <div class="tpanel"><div class="tprog" id="tprog"></div>
          <div class="tpad"><button data-c="F">⬆️<small>Tiến</small></button><button data-c="L">↩️<small>Rẽ trái</small></button><button data-c="R">↪️<small>Rẽ phải</small></button>
            <button data-rep="2">🔁×2</button><button data-rep="3">🔁×3</button><button data-rep="4">🔁×4</button><button data-end>⏹<small>Đóng lặp</small></button></div>
          <div class="row"><button class="btn red" id="tundo">⌫</button><button class="btn green" id="trun">▶️</button></div></div>`);
      const turt = $('#turt'); const setT = (x, y, d) => { turt.setAttribute('transform', `translate(${x},${y}) rotate(${d * 90})`); };
      setT(1, 7, 0);
      const draw = () => { $('#tprog').innerHTML = prog.map(p => p.rep ? `<span class="tloop">🔁×${p.rep} [ ${p.body.map(c => ({ F: '⬆️', L: '↩️', R: '↪️' })[c]).join(' ')}${p === open ? ' …' : ''} ]</span>` : `<span>${({ F: '⬆️', L: '↩️', R: '↪️' })[p.c]}</span>`).join('') || '<i>⬆️ ↩️ ↪️ 🔁 …</i>'; };
      draw();
      $$('.tpad button').forEach(b => b.onclick = () => { Hand.stop(); sfx.pop();
        if (b.dataset.c) { if (open) open.body.push(b.dataset.c); else prog.push({ c: b.dataset.c }); }
        else if (b.dataset.rep) { open = { rep: +b.dataset.rep, body: [] }; prog.push(open); }
        else open = null; draw(); });
      $('#tundo').onclick = () => { if (open && open.body.length) open.body.pop(); else { const p = prog.pop(); if (p === open) open = null; } draw(); };
      $('#hintBtn').onclick = () => { toast('Mẫu: ' + sol.split('').map(c => ({ F: '⬆️', L: '↩️', R: '↪️' })[c]).join('')); };
      $('#trun').onclick = async () => {
        open = null; draw(); const cmds = expand(prog); if (!cmds.length) return; const r = sim(cmds); const gd = $('#tdraw'); gd.innerHTML = '';
        let x = 1, y = 7, d = 0; const DX = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        for (const c of cmds) { if (!alive(tok)) return; if (c === 'R') d = (d + 1) % 4; else if (c === 'L') d = (d + 3) % 4; else { const nx = x + DX[d][0], ny = y + DX[d][1]; gd.insertAdjacentHTML('beforeend', `<line class="drw" x1="${x}" y1="${y}" x2="${nx}" y2="${ny}"/>`); x = nx; y = ny; tone([500 + x * 40], .05, 'sine', .08); }
          setT(x, y, d); await sleep(260); }
        const same = r.seg.size === target.seg.size && [...r.seg].every(s => target.seg.has(s));
        if (same) { const loops = prog.some(p => p.rep); if (await nwWin(me, tok, loops ? 3 : 2)) { if (loops) toast('🔁 Giỏi quá! Na đã dùng vòng lặp!'); lv = Math.min(lv + 1, TURTLE_LV.length - 1); store.set('turtleLv', lv); level(); } }
        else { sfx.bad(); Mascot.mood('sad'); stat(me.id, false); await sleep(900); if (alive(tok)) { gd.innerHTML = ''; setT(1, 7, 0); } }
      };
    };
    level();
  } });

/* ---------------- 2. ROBOT TƯỚI CÂY (lệnh có số lần lặp) ---------------- */
act({ id: 'robotwater', zone: 'T', brain: 'L', ic: '🤖', name: 'Robot tưới cây', sub: 'Lập trình với số lần lặp',
  run() {
    const me = this; let lv = store.get('robotLv', byAge(0, 2, 4));
    const N = 6; const DIR = { u: [0, -1, '⬆️'], d: [0, 1, '⬇️'], l: [-1, 0, '⬅️'], r: [1, 0, '➡️'] };
    const gen = n => { const rnd2 = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); const k = Math.min(2 + Math.floor(n / 2), 6); const plants = []; let x = 0, y = N - 1;
      while (plants.length < k) { const dir = Math.random() < .5 ? 'r' : 'u'; const steps = rnd2(1, 3); for (let i = 0; i < steps; i++) { const nx = x + DIR[dir][0], ny = y + DIR[dir][1]; if (nx >= N || ny < 0) break; x = nx; y = ny; } if (!plants.some(p => p[0] === x && p[1] === y) && !(x === 0 && y === N - 1)) plants.push([x, y]); }
      return { plants, max: Math.max(4, 3 + k) }; };
    const level = () => {
      const L = gen(lv); let prog = [], mult = 1; const wet = new Set();
      const tok = nwStage(me, `🤖💧🌱 × ${L.plants.length}`, `Màn ${lv + 1}: lập trình cho robot tưới hết cây. Chỉ được dùng ${L.max} lệnh, hãy dùng ×2, ×3 để đi nhiều bước một lúc!`, 'robotw',
        `<div class="rgrid" style="--n:${N}">${Array.from({ length: N * N }, (_, k) => { const x = k % N, y = (k / N) | 0; return `<div class="rcell" data-x="${x}" data-y="${y}">${L.plants.some(p => p[0] === x && p[1] === y) ? '<span class="rpl">🌱</span>' : ''}</div>`; }).join('')}<div class="rbot" id="rbot">🤖</div></div>
        <div class="tpanel"><div class="tprog" id="rprog"></div><div class="rlim" id="rlim"></div>
          <div class="tpad"><button data-m="2">×2</button><button data-m="3">×3</button>${['u', 'l', 'r', 'd'].map(k => `<button data-d="${k}">${DIR[k][2]}</button>`).join('')}<button data-w>💧<small>Tưới</small></button></div>
          <div class="row"><button class="btn red" id="rundo">⌫</button><button class="btn green" id="rrun">▶️</button></div></div>`);
      const bot = $('#rbot'); const put = (x, y) => { bot.style.left = (x * 100 / N) + '%'; bot.style.top = (y * 100 / N) + '%'; }; bot.style.width = bot.style.height = (100 / N) + '%'; put(0, N - 1);
      const draw = () => { $('#rprog').innerHTML = prog.map(p => `<span>${p.w ? '💧' : DIR[p.d][2]}${p.n > 1 ? '×' + p.n : ''}</span>`).join('') || '<i>×2 ➡️ 💧 …</i>'; $('#rlim').textContent = `${prog.length}/${L.max} lệnh` + (mult > 1 ? `  (lệnh tiếp ×${mult})` : ''); $('#rlim').classList.toggle('over', prog.length > L.max); };
      draw();
      $$('.tpad button').forEach(b => b.onclick = () => { Hand.stop(); sfx.pop(); if (b.dataset.m) { mult = +b.dataset.m; draw(); return; }
        if (prog.length >= L.max + 2) return; prog.push(b.dataset.w !== undefined ? { w: 1, n: 1 } : { d: b.dataset.d, n: mult }); mult = 1; draw(); });
      $('#rundo').onclick = () => { prog.pop(); draw(); };
      $('#hintBtn').onclick = () => toast('Gợi ý: đi tới ô có 🌱 rồi bấm 💧. Ví dụ ➡️×3 nghĩa là sang phải 3 ô.');
      $('#rrun').onclick = async () => {
        if (!prog.length) return; let x = 0, y = N - 1, ok = true; wet.clear(); $$('.rpl').forEach(p => { p.textContent = '🌱'; p.classList.remove('wet'); });
        for (const p of prog) { if (!alive(tok)) return;
          if (p.w) { const c = $(`.rcell[data-x="${x}"][data-y="${y}"] .rpl`); bot.classList.add('spray'); tone([900, 1200], .05, 'sine', .08); if (c) { c.textContent = '🌷'; c.classList.add('wet'); wet.add(x + ',' + y); } await sleep(420); bot.classList.remove('spray'); continue; }
          for (let i = 0; i < p.n; i++) { const nx = x + DIR[p.d][0], ny = y + DIR[p.d][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) { ok = false; bot.classList.add('bump'); sfx.bad(); await sleep(500); bot.classList.remove('bump'); break; } x = nx; y = ny; put(x, y); sfx.tick(); await sleep(300); }
          if (!ok) break; }
        if (ok && wet.size === L.plants.length && prog.length <= L.max) { if (await nwWin(me, tok, 2)) { lv++; store.set('robotLv', lv); level(); } }
        else { Mascot.mood('sad'); stat(me.id, false); if (ok && wet.size === L.plants.length) toast('Tưới hết rồi nhưng dùng nhiều lệnh quá! Thử dùng ×2, ×3 nhé.'); await sleep(900); if (alive(tok)) put(0, N - 1); }
      };
    };
    level();
  } });

/* ---------------- 3. THÍ NGHIỆM HÒA TAN ---------------- */
act({ id: 'dissolve', zone: 'S', brain: 'L', ic: '🧪', name: 'Thí nghiệm hòa tan', sub: 'Chất nào tan trong nước?',
  run() {
    const me = this; const SUB = [['Muối', '🧂', 1], ['Đường', '🍬', 1], ['Cát', '🏖️', 0], ['Sỏi', '🪨', 0], ['Dầu ăn', '🫗', 0], ['Bột màu', '🎨', 1], ['Cà phê', '☕', 1], ['Gạo', '🍚', 0]];
    const tok = nwStage(me, '🧪💧', 'Kéo từng chất vào cốc nước rồi chạm thìa để khuấy. Quan sát: tan hết hay vẫn còn? Sau đó xếp vào hai rổ.', 'dissolve',
      `<div class="dslab"><div class="dsbeaker" id="dsb"><div class="dswater"><div class="dsmix"></div><div class="dsbits"></div></div></div><button class="dsspoon" id="dss">🥄</button></div>
      <div class="dsitems">${SUB.map((s, i) => `<button class="dsit" data-i="${i}">${s[1]}<small>${s[0]}</small></button>`).join('')}</div>
      <div class="dsbins"><div class="dsbin" data-v="1">✅ Tan</div><div class="dsbin" data-v="0">❌ Không tan</div></div>`);
    let cur = null; const tested = new Set(); let sorted = 0;
    $$('.dsit').forEach(b => b.onclick = () => { if (b.classList.contains('done')) return; const s = SUB[+b.dataset.i]; cur = +b.dataset.i;
      const w = $('#dsb .dswater'); w.className = 'dswater'; $('.dsbits', w).innerHTML = Array.from({ length: 14 }, () => `<i style="left:${rnd(5, 90)}%;top:${rnd(10, 90)}%">${s[1]}</i>`).join(''); sfx.splash(); Voice.say('Cho ' + s[0].toLowerCase() + ' vào nước. Khuấy lên nào!'); });
    $('#dss').onclick = async () => { if (cur === null) return; const s = SUB[cur], w = $('#dsb .dswater'); $('#dss').classList.add('stir'); tone([300, 340, 300, 340], .1, 'triangle', .06); await sleep(1300); $('#dss').classList.remove('stir');
      w.classList.add(s[2] ? 'gone' : (s[0] === 'Dầu ăn' ? 'oil' : 'sink')); if (s[0] === 'Bột màu') w.classList.add('color'); if (s[0] === 'Cà phê') w.classList.add('coffee');
      Voice.say(s[2] ? s[0] + ' tan hết trong nước rồi!' : s[0] === 'Dầu ăn' ? 'Dầu ăn nổi lên trên, không tan trong nước!' : s[0] + ' không tan, vẫn nằm dưới đáy cốc.'); tested.add(cur);
      const b = $(`.dsit[data-i="${cur}"]`); b.classList.add('tested'); b.draggable = false; };
    let pickI = null; $$('.dsit').forEach(b => b.addEventListener('pointerdown', () => { pickI = +b.dataset.i; $$('.dsit').forEach(x => x.classList.toggle('sel', x === b)); }));
    $$('.dsbin').forEach(bin => bin.onclick = async () => { if (pickI === null || !tested.has(pickI)) { toast('Thử khuấy trong cốc trước rồi mới xếp nhé!'); return; } const s = SUB[pickI], b = $(`.dsit[data-i="${pickI}"]`);
      if (+bin.dataset.v === s[2]) { b.classList.add('done'); bin.insertAdjacentHTML('beforeend', `<span>${s[1]}</span>`); sfx.ok(); stat(me.id, true); addStar(1, me.brain); sorted++; pickI = null;
        if (sorted === SUB.length) { await sleep(800); alive(tok) && finish(me, SUB.length, SUB.length, '<div class="explain show">Muối, đường, bột màu, cà phê tan trong nước. Cát, sỏi, gạo không tan; dầu ăn nổi lên trên.</div>'); } }
      else { sfx.bad(); Mascot.mood('sad'); stat(me.id, false); } });
    $('#hintBtn').onclick = () => Hand.tap($('.dsit:not(.tested)') || $('#dss'), 2);
  } });

/* ---------------- 4. CÂY CẦN GÌ ĐỂ LỚN? (thí nghiệm so sánh) ---------------- */
act({ id: 'plantexp', zone: 'S', brain: 'LR', ic: '🌱', name: 'Cây cần gì để lớn?', sub: 'Thí nghiệm nước và ánh nắng',
  run() {
    const me = this; const POTS = [[1, 1], [1, 0], [0, 1], [0, 0]];
    const tok = nwStage(me, '🌱 💧 ☀️', 'Bốn chậu cây giống nhau. Chậu có ☀️ được để ngoài nắng, chậu có 💧 được tưới nước. Bấm ⏩ cho thời gian trôi 7 ngày rồi trả lời câu hỏi.', 'plantexp',
      `<div class="pxrow">${POTS.map((p, i) => `<div class="pxpot" data-i="${i}"><div class="pxtags">${p[1] ? '☀️' : '🌑'}${p[0] ? '💧' : '🚫💧'}</div><div class="pxplant">🌱</div><div class="pxsoil"></div></div>`).join('')}</div>
      <div class="pxday">Ngày <b id="pxd">0</b></div><button class="btn green" id="pxgo">⏩ 7 ngày</button><div class="pxq" id="pxq"></div>`);
    const ST = { 11: ['🌱', '🌿', '🪴', '🌻'], 10: ['🌱', '🥀', '🥀', '🥀'], 1: ['🌱', '🌱', '🌿', '🌿'], 0: ['🌱', '🥀', '🥀', '🥀'] };
    $('#pxgo').onclick = async () => { $('#pxgo').disabled = true;
      for (let d = 1; d <= 7; d++) { if (!alive(tok)) return; $('#pxd').textContent = d; const st = Math.min(3, Math.floor(d / 2));
        $$('.pxpot').forEach((el, i) => { const p = POTS[i], k = p[0] && p[1] ? 11 : p[0] ? 1 : p[1] ? 10 : 0; const pl = $('.pxplant', el); pl.textContent = ST[k][st]; pl.style.fontSize = (1 + (k === 11 ? st * .35 : k === 1 ? st * .12 : 0)) + 'em'; pl.classList.toggle('pale', k === 1 && st > 1); });
        tone([400 + d * 40], .06, 'sine', .08); await sleep(550); }
      Voice.say('Sau bảy ngày, chậu nào lớn tốt nhất?'); $('#pxq').innerHTML = '<b>Chậu nào lớn tốt nhất?</b> Chạm vào chậu đó.';
      $$('.pxpot').forEach((el, i) => el.onclick = async () => { if (i === 0) { el.classList.add('right'); if (await nwWin(me, tok, 3)) finish(me, 1, 1, '<div class="explain show">Cây cần cả <b>nước</b> và <b>ánh nắng</b> để lớn khỏe. Thiếu nước cây héo; thiếu nắng cây yếu và nhợt nhạt.</div>'); } else { el.classList.add('wrong'); sfx.bad(); stat(me.id, false); } }); };
    $('#hintBtn').onclick = () => Hand.tap($('#pxgo'), 2);
  } });

/* ---------------- 5. CỐC NƯỚC BIẾT HÁT ---------------- */
act({ id: 'glasses', zone: 'S', brain: 'R', ic: '🥛', name: 'Cốc nước biết hát', sub: 'Âm thanh cao thấp theo mực nước',
  run() {
    const me = this; const tok = nwStage(me, '🥛🎵', 'Kéo mực nước lên xuống rồi gõ vào cốc. Cốc ít nước kêu cao, cốc nhiều nước kêu trầm. Hãy xếp 5 cốc từ trầm đến cao rồi bấm ✅.', 'glasses',
      `<div class="glrow">${[0, 1, 2, 3, 4].map(i => `<div class="glass" data-i="${i}"><div class="glw"></div><button class="glhit">🥢</button></div>`).join('')}</div><div class="row"><button class="btn green" id="glok">✅</button><button class="btn blue" id="glplay">🎶</button></div>`);
    const lv = [rnd(20, 90), rnd(20, 90), rnd(20, 90), rnd(20, 90), rnd(20, 90)];
    const freq = l => 900 - l * 6; const ring = (i) => { const g = $$('.glass')[i]; g.classList.remove('ding'); void g.offsetWidth; g.classList.add('ding'); note(freq(lv[i]), .6, .18); };
    const draw = () => $$('.glass').forEach((g, i) => $('.glw', g).style.height = lv[i] + '%');
    draw();
    $$('.glass').forEach((g, i) => { g.style.touchAction = 'none'; let drag = false;
      g.addEventListener('pointerdown', e => { if (e.target.closest('.glhit')) return; drag = true; g.setPointerCapture(e.pointerId); });
      g.addEventListener('pointermove', e => { if (!drag) return; const r = g.getBoundingClientRect(); lv[i] = Math.max(8, Math.min(95, (r.bottom - e.clientY) / r.height * 100)); draw(); });
      g.addEventListener('pointerup', () => { if (drag) { drag = false; ring(i); } }); $('.glhit', g).onclick = () => ring(i); });
    $('#glplay').onclick = async () => { for (let i = 0; i < 5; i++) { if (!alive(tok)) return; ring(i); await sleep(380); } };
    $('#glok').onclick = async () => { const asc = lv.every((v, i) => i === 0 || v < lv[i - 1] - 4);
      if (asc) { for (let i = 0; i < 5; i++) { ring(i); await sleep(300); } if (await nwWin(me, tok, 3)) finish(me, 1, 1, '<div class="explain show">Nước càng ít, cốc rung càng nhanh nên tiếng càng <b>cao</b>. Nước càng nhiều, tiếng càng <b>trầm</b>.</div>'); }
      else { sfx.bad(); stat(me.id, false); Voice.say('Chưa đúng rồi. Cốc bên trái phải nhiều nước nhất, càng sang phải càng ít nước nhé.'); } };
    $('#hintBtn').onclick = () => Hand.tap($$('.glhit')[0], 2);
  } });

/* ---------------- 6. KỸ SƯ XÂY CẦU ---------------- */
act({ id: 'bridge', zone: 'E', brain: 'LR', ic: '🌉', name: 'Kỹ sư xây cầu', sub: 'Đặt ván và trụ cho xe qua sông',
  run() {
    const me = this; let lv = store.get('bridgeLv', byAge(0, 1, 2));
    const level = () => {
      const gap = 30 + Math.min(lv, 5) * 8, x0 = 50 - gap / 2, x1 = 50 + gap / 2, MAXSPAN = 18;
      const tok = nwStage(me, `🚚 ➜ 🌉 ➜ 🏁`, `Màn ${lv + 1}: kéo ván gỗ bắc qua sông. Một tấm ván chỉ dài được một đoạn, chỗ nào xa quá phải dựng trụ đỡ ở giữa. Xong bấm 🚚.`, 'bridge',
        `<div class="brscene" id="brs"><div class="brbank l" style="width:${x0}%"></div><div class="brbank r" style="left:${x1}%"></div><div class="brriver" style="left:${x0}%;width:${gap}%"></div>
          <div class="brtruck" id="brt">🚚</div><div class="brflag">🏁</div></div>
        <div class="brtray"><div class="brsp" data-t="plank">🪵<small>Ván gỗ</small></div><div class="brsp" data-t="pier">🏛️<small>Trụ cầu</small></div><button class="btn green" id="brgo">🚚</button><button class="btn red" id="brclr">↺</button></div>`);
      const sc = $('#brs'); const parts = [];
      const add = (t, xp) => { const el = document.createElement('div'); el.className = 'brpart ' + t; el._t = t; el._x = xp; sc.appendChild(el); parts.push(el); place(el); drag(el); sfx.pop(); return el; };
      const place = el => { el.style.left = el._x + '%'; };
      const drag = el => { el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); const r = sc.getBoundingClientRect();
        const mv = ev => { el._x = Math.max(0, Math.min(100 - (el._t === 'plank' ? MAXSPAN : 3), (ev.clientX - r.left) / r.width * 100 - (el._t === 'plank' ? MAXSPAN / 2 : 1.5))); place(el); };
        const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); sfx.tick(); }; el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); }); };
      $$('.brsp').forEach(sp => sp.onclick = () => { const t = sp.dataset.t; add(t, t === 'plank' ? x0 - 4 + parts.filter(p => p._t === 'plank').length * 6 : 50); Hand.stop(); });
      $('#brclr').onclick = () => { parts.splice(0).forEach(p => p.remove()); };
      $('#hintBtn').onclick = () => toast(`Sông rộng ${gap} bước, mỗi tấm ván dài ${MAXSPAN} bước. Cần khoảng ${Math.ceil(gap / MAXSPAN)} tấm ván và ${Math.ceil(gap / MAXSPAN) - 1} trụ.`);
      $('#brgo').onclick = async () => {
        const planks = parts.filter(p => p._t === 'plank').map(p => [p._x, p._x + MAXSPAN]), piers = parts.filter(p => p._t === 'pier').map(p => p._x + 1.5);
        const supported = x => x <= x0 + 1 || x >= x1 - 1 || piers.some(q => Math.abs(q - x) < 3);
        let fail = null; for (let x = x0; x <= x1; x += .5) if (!planks.some(([a, b]) => a <= x + .01 && b >= x - .01)) { fail = x; break; }
        if (fail === null) for (const [a, b] of planks) { if (b < x0 || a > x1) continue; const ea = Math.max(a, x0), eb = Math.min(b, x1); const okA = supported(ea) || planks.some(([c, d]) => c < ea - 1 && d > ea + 1), okB = supported(eb) || planks.some(([c, d]) => c < eb - 1 && d > eb + 1); if (!okA || !okB) { fail = (ea + eb) / 2; break; } }
        const tr = $('#brt'); tr.style.transition = 'left 2.4s linear'; tone([120, 140], .2, 'sawtooth', .05);
        if (fail === null) { tr.style.left = '92%'; await sleep(2500); if (await nwWin(me, tok, 3)) { lv++; store.set('bridgeLv', lv); level(); } }
        else { tr.style.left = Math.max(2, fail - 4) + '%'; await sleep(1800); tr.classList.add('fall'); sfx.splash(); Voice.say('Ôi, cầu chưa chắc! Chỗ này thiếu ván hoặc thiếu trụ đỡ.'); stat(me.id, false); await sleep(1600); if (alive(tok)) { tr.style.transition = 'none'; tr.classList.remove('fall'); tr.style.left = '2%'; } }
      };
    };
    level();
  } });

/* ---------------- 7. RÓT NƯỚC ĐONG ---------------- */
const JUG_LV = [[[3, 5], 4], [[2, 5], 1], [[3, 7], 5], [[4, 9], 6], [[5, 8], 2], [[3, 8], 7], [[6, 11], 4], [[4, 7], 3]];
act({ id: 'jugs', zone: 'E', brain: 'L', ic: '🫙', name: 'Rót nước đong', sub: 'Dùng hai bình để đong đúng lượng',
  run() {
    const me = this; let lv = Math.min(store.get('jugLv', byAge(0, 1, 3)), JUG_LV.length - 1);
    const level = () => {
      const [cap, goal] = JUG_LV[lv]; const v = [0, 0]; let moves = 0, sel = null;
      const tok = nwStage(me, `🎯 ${goal} lít`, `Màn ${lv + 1}: có bình ${cap[0]} lít và bình ${cap[1]} lít. Hãy đong được đúng ${goal} lít trong một bình. Chạm 🚰 để đổ đầy, 🗑️ để đổ đi, chạm bình này rồi bình kia để rót.`, 'jugs',
        `<div class="jgrow">${cap.map((c, i) => `<div class="jg" data-i="${i}"><div class="jgbody" style="--h:${(c / cap[1] * 100).toFixed(1)}"><div class="jgw"></div>${Array.from({ length: c }, (_, k) => `<i style="bottom:${(k + 1) / c * 100}%"></i>`).join('')}</div><b class="jgn">0/${c}</b>
          <div class="row"><button class="jfill">🚰</button><button class="jemp">🗑️</button></div></div>`).join('')}</div><div class="jgmoves">Số lần: <b id="jgm">0</b></div>`);
      const draw = () => $$('.jg').forEach((j, i) => { $('.jgw', j).style.height = v[i] / cap[i] * 100 + '%'; $('.jgn', j).textContent = `${v[i]}/${cap[i]}`; j.classList.toggle('sel', sel === i); });
      const check = async () => { moves++; $('#jgm').textContent = moves; draw(); if (v.includes(goal)) { if (await nwWin(me, tok, moves <= 8 ? 3 : 2)) { lv = Math.min(lv + 1, JUG_LV.length - 1); store.set('jugLv', lv); level(); } } };
      $$('.jg').forEach((j, i) => { $('.jfill', j).onclick = e => { e.stopPropagation(); v[i] = cap[i]; sfx.splash(); check(); }; $('.jemp', j).onclick = e => { e.stopPropagation(); v[i] = 0; sfx.flip(); check(); };
        $('.jgbody', j).onclick = () => { if (sel === null) { sel = i; draw(); return; } if (sel === i) { sel = null; draw(); return; } const a = sel, b = i, n = Math.min(v[a], cap[b] - v[b]); v[a] -= n; v[b] += n; sel = null; tone([600, 500, 400], .08, 'sine', .08); check(); }; });
      draw();
      $('#hintBtn').onclick = () => toast('Mẹo: đổ đầy một bình, rót sang bình kia, bình kia đầy thì đổ đi rồi rót tiếp…');
    };
    level();
  } });

/* ---------------- 8. QUA SÔNG (bài toán logic) ---------------- */
act({ id: 'river', zone: 'B', brain: 'L', ic: '⛵', name: 'Đưa đò qua sông', sub: 'Sói, dê, bắp cải – suy luận logic',
  run() {
    const me = this; const IT = [['wolf', '🐺', 'sói'], ['goat', '🐐', 'dê'], ['cab', '🥬', 'bắp cải']];
    const tok = nwStage(me, '👨‍🌾⛵ 🐺🐐🥬', 'Bác nông dân cần chở sói, dê và bắp cải qua sông. Thuyền chỉ chở được bác và một thứ. Nếu vắng bác, sói sẽ ăn dê, dê sẽ ăn bắp cải! Chạm vào một thứ để đưa lên thuyền, chạm ⛵ để chèo.', 'river',
      `<div class="rvscene"><div class="rvbank l" data-s="0"></div><div class="rvwater"><div class="rvboat" id="rvb">⛵<span class="rvin"></span><b>👨‍🌾</b></div></div><div class="rvbank r" data-s="1"></div></div><div class="rvmoves">Số chuyến: <b id="rvm">0</b> <button class="btn red" id="rvreset">↺</button></div>`);
    const st = { wolf: 0, goat: 0, cab: 0, far: 0 }; let inBoat = null, trips = 0, busy = false;
    const draw = () => { [0, 1].forEach(s => { $(`.rvbank[data-s="${s}"]`).innerHTML = IT.filter(t => st[t[0]] === s && inBoat !== t[0]).map(t => `<button class="rvit" data-k="${t[0]}">${t[1]}</button>`).join(''); });
      $('#rvb').classList.toggle('far', st.far === 1); $('.rvin').textContent = inBoat ? IT.find(t => t[0] === inBoat)[1] : '';
      $$('.rvit').forEach(b => b.onclick = () => { if (busy) return; const k = b.dataset.k; if (st[k] !== st.far) { toast('Bác phải ở cùng bờ mới chở được!'); return; } inBoat = inBoat === k ? null : k; sfx.pop(); draw(); }); $('#rvm').textContent = trips; };
    const bad = s => { const here = k => st[k] === s; if (st.far !== s) { if (here('wolf') && here('goat')) return '🐺 Sói ăn mất dê rồi!'; if (here('goat') && here('cab')) return '🐐 Dê ăn mất bắp cải rồi!'; } return null; };
    const reset = () => { Object.assign(st, { wolf: 0, goat: 0, cab: 0, far: 0 }); inBoat = null; trips = 0; draw(); };
    $('.rvin').addEventListener('click', e => { e.stopPropagation(); inBoat = null; draw(); });
    $('#rvb').onclick = async () => { if (busy) return; busy = true; const to = 1 - st.far; st.far = to; if (inBoat) st[inBoat] = to; trips++; tone([300, 260], .15, 'sine', .08); draw(); await sleep(900); inBoat = null; draw();
      const msg = bad(0) || bad(1); if (msg) { sfx.bad(); Mascot.mood('sad'); Voice.say(msg + ' Thử lại nhé.'); toast(msg); stat(me.id, false); await sleep(1600); if (alive(tok)) reset(); }
      else if (st.wolf && st.goat && st.cab) { stat(me.id, true); addStar(trips <= 7 ? 3 : 2, me.brain); finish(me, 1, 1, `<div class="explain show">Bí quyết: chở dê sang trước, rồi chở dê quay về khi cần. Na đã qua sông trong <b>${trips}</b> chuyến!</div>`); }
      busy = false; };
    $('#rvreset').onclick = reset; reset();
    $('#hintBtn').onclick = () => toast('Gợi ý: sói không ăn bắp cải. Hãy chở 🐐 dê sang trước!');
  } });

/* ---------------- 9. XẾP TRANH KỂ CHUYỆN ---------------- */
const STORIES = [
  ['Hạt mầm lớn lên', [['🌰', 'Na gieo hạt xuống đất.'], ['🌱', 'Hạt nảy mầm xanh.'], ['🌿', 'Cây lớn dần lên.'], ['🌻', 'Cây nở hoa thật đẹp.']]],
  ['Gà con ra đời', [['🥚', 'Gà mẹ ấp trứng.'], ['🐣', 'Trứng nứt ra.'], ['🐥', 'Gà con chui ra ngoài.'], ['🐔', 'Gà con lớn thành gà.']]],
  ['Buổi sáng của Na', [['⏰', 'Đồng hồ reo, Na thức dậy.'], ['🪥', 'Na đánh răng rửa mặt.'], ['🍜', 'Na ăn sáng cùng cả nhà.'], ['🎒', 'Na đeo cặp đến lớp.']]],
  ['Cơn mưa', [['☀️', 'Trời nắng đẹp.'], ['☁️', 'Mây đen kéo đến.'], ['🌧️', 'Trời đổ mưa.'], ['🌈', 'Tạnh mưa, cầu vồng hiện ra.']]],
  ['Làm bánh sinh nhật', [['🥚', 'Chuẩn bị trứng và bột.'], ['🥣', 'Trộn bột thật đều.'], ['🔥', 'Nướng bánh trong lò.'], ['🎂', 'Bánh xong, thổi nến thôi!']]],
  ['Con bướm', [['🥚', 'Bướm mẹ đẻ trứng trên lá.'], ['🐛', 'Sâu non nở ra ăn lá.'], ['🫘', 'Sâu cuộn mình thành kén.'], ['🦋', 'Kén nở ra con bướm xinh.']]],
  ['Trồng lúa', [['🌾', 'Bác nông dân gieo mạ.'], ['💧', 'Ruộng được tưới đủ nước.'], ['🌾', 'Lúa chín vàng.'], ['🍚', 'Gặt lúa, có cơm thơm.']]],
  ['Đi siêu thị', [['🛒', 'Na và mẹ lấy xe đẩy.'], ['🍎', 'Chọn trái cây tươi.'], ['💵', 'Ra quầy trả tiền.'], ['🛍️', 'Xách túi đồ về nhà.']]]];
act({ id: 'storyseq', zone: 'L', brain: 'LR', ic: '📚', name: 'Xếp tranh kể chuyện', sub: 'Sắp đúng thứ tự rồi nghe kể',
  run() {
    const me = this; const order = [...STORIES.keys()].sort(() => Math.random() - .5).slice(0, byAge(4, 5, 6)); let k = 0, score = 0;
    const round = () => {
      const [title, cards] = STORIES[order[k]]; const shuf = cards.map((c, i) => [c, i]).sort(() => Math.random() - .5); const slots = [null, null, null, null];
      const tok = nwStage(me, `📖 ${title}`, `Chạm từng tranh theo đúng thứ tự xảy ra, rồi nghe Mít kể chuyện. (${k + 1}/${order.length})`, 'storyseq',
        `<div class="ssslots">${[0, 1, 2, 3].map(i => `<div class="ssslot" data-i="${i}"><b>${i + 1}</b></div>`).join('')}</div><div class="sscards">${shuf.map(([c, i]) => `<button class="sscard" data-i="${i}">${c[0]}</button>`).join('')}</div>`);
      $$('.sscard').forEach(b => b.onclick = async () => { const n = slots.indexOf(null); if (n < 0 || b.disabled) return; slots[n] = +b.dataset.i; b.disabled = true; $$('.ssslot')[n].innerHTML = `<b>${n + 1}</b>${cards[+b.dataset.i][0]}`; sfx.pop();
        if (n === 3) { const ok = slots.every((v, i) => v === i); await sleep(400);
          if (ok) { sfx.ok(); score++; stat(me.id, true); addStar(1, me.brain); for (let i = 0; i < 4; i++) { if (!alive(tok)) return; $$('.ssslot').forEach((s, j) => s.classList.toggle('now', j === i)); await Voice.say(cards[i][1]); await sleep(1400); } }
          else { sfx.bad(); stat(me.id, false); Voice.say('Chưa đúng thứ tự rồi, thử lại nhé!'); await sleep(1200); if (alive(tok)) return round(); }
          if (!alive(tok)) return; k++; if (k < order.length) round(); else finish(me, score, order.length); } });
      $('#hintBtn').onclick = () => { const n = slots.indexOf(null); const b = $(`.sscard[data-i="${n}"]`); b && Hand.tap(b, 2); };
    };
    round();
  } });

Object.assign(NARR, {
  turtle: 'Rùa vẽ hình! Na lập trình cho rùa đi tiến, rẽ trái, rẽ phải để vẽ đúng hình mẫu. Dùng vòng lặp để chương trình ngắn gọn hơn nhé!',
  robotwater: 'Robot tưới cây! Na xếp lệnh cho robot đi đến từng cây và tưới nước. Nhớ dùng nhân hai, nhân ba để tiết kiệm lệnh.',
  dissolve: 'Thí nghiệm hòa tan! Na cho từng chất vào cốc nước, khuấy lên và quan sát xem chất nào tan, chất nào không tan.',
  plantexp: 'Cây cần gì để lớn? Bốn chậu cây được chăm khác nhau. Na cho thời gian trôi qua và xem chậu nào lớn tốt nhất nhé.',
  glasses: 'Cốc nước biết hát! Na thay đổi mực nước rồi gõ vào cốc để nghe tiếng cao, tiếng trầm.',
  bridge: 'Kỹ sư xây cầu! Na đặt ván gỗ và trụ cầu thật chắc để xe tải chạy qua sông an toàn.',
  jugs: 'Rót nước đong! Chỉ với hai cái bình, Na hãy nghĩ cách đong được đúng số lít nước cần thiết.',
  river: 'Đưa đò qua sông! Bác nông dân cần chở sói, dê và bắp cải sang bờ bên kia mà không để con nào bị ăn mất. Na suy nghĩ thật kỹ nhé!',
  storyseq: 'Xếp tranh kể chuyện! Na xếp các bức tranh theo đúng thứ tự, rồi nghe Mít kể lại câu chuyện.'
});
STORIES.forEach(s => s[1].forEach(c => { PLAY_SAY['ss_' + c[1].length + c[0]] = [c[1]]; }));
Object.assign(PLAY_SAY, { nwVoice: ['Cho muối vào nước. Khuấy lên nào!', 'Sau bảy ngày, chậu nào lớn tốt nhất?', 'Chưa đúng thứ tự rồi, thử lại nhé!', 'Ôi, cầu chưa chắc! Chỗ này thiếu ván hoặc thiếu trụ đỡ.',
  'Chưa đúng rồi. Cốc bên trái phải nhiều nước nhất, càng sang phải càng ít nước nhé.'] });
['Muối', 'Đường', 'Cát', 'Sỏi', 'Dầu ăn', 'Bột màu', 'Cà phê', 'Gạo'].forEach(n => { PLAY_SAY['ds_' + n] = ['Cho ' + n.toLowerCase() + ' vào nước. Khuấy lên nào!', n + ' tan hết trong nước rồi!', n + ' không tan, vẫn nằm dưới đáy cốc.']; });
PLAY_SAY.sfFace = ['Kéo ảnh cho khuôn mặt nằm gọn trong khung, rồi bấm xong nhé!'];
PLAY_SAY.ds_oil = ['Dầu ăn nổi lên trên, không tan trong nước!'];
PLAY_SAY.rv = ['🐺 Sói ăn mất dê rồi! Thử lại nhé.', '🐐 Dê ăn mất bắp cải rồi! Thử lại nhé.'];

/* ================= HÀNH TRÌNH HỌC ================= */
const JOURNEY = [
  ['Làng Khởi Đầu', '🏡', ['count', 'shapes', 'memory']], ['Đồi Chữ Cái', '🔤', ['alpha', 'syllable', 'letter']], ['Suối Khoa Học', '🔬', ['float', 'magnet', 'dissolve']],
  ['Rừng Lập Trình', '🤖', ['code', 'turtle', 'robotwater']], ['Xưởng Kỹ Sư', '🏗️', ['tower', 'bridge', 'balance']], ['Thung Lũng Số', '🔢', ['addsub', 'pattern', 'compare']],
  ['Hồ Âm Nhạc', '🎵', ['music', 'glasses', 'composer']], ['Vườn Sự Sống', '🌱', ['plantexp', 'life', 'body']], ['Núi Tư Duy', '🧠', ['maze', 'river', 'hanoi']],
  ['Phố Kỹ Năng', '🌏', ['clock', 'money', 'safety']], ['Thư Viện Truyện', '📚', ['storyseq', 'story', 'readword']], ['Cầu Đong Đo', '🫙', ['jugs', 'ruler', 'fraction']],
  ['Đảo Không Gian', '🪐', ['space', 'daynight', 'rotate']], ['Lâu Đài Logic', '🏰', ['sudoku', 'mastermind', 'detective']], ['Đỉnh Siêu Sao', '🌟', ['cipher', 'algebra', 'magic']]];
const jDone = id => (progress.stats[id] || {}).plays > 0;
function journeyPage() {
  setTitle('Hành trình học'); document.body.dataset.zone = '';
  const st = JOURNEY.map(s => ({ s, ids: s[2].filter(id => ACTS.some(a => a.id === id)) }));
  let open = true; const rows = st.map(({ s, ids }, i) => { const n = ids.filter(jDone).length, full = n === ids.length, unlocked = open; if (!(n >= Math.min(2, ids.length))) open = false;
    return `<div class="jst ${unlocked ? '' : 'lock'} ${full ? 'full' : ''}" style="--i:${i}"><div class="jnode">${unlocked ? s[1] : '🔒'}<b>${i + 1}</b></div>
      <div class="jinfo"><b>${s[0]}</b><div class="jacts">${ids.map(id => { const a = ACTS.find(x => x.id === id); return `<button class="jact ${jDone(id) ? 'done' : ''}" ${unlocked ? `onclick="go('#/a/${id}')"` : 'disabled'}>${a.ic}<small>${a.name}</small>${jDone(id) ? '<i>✔</i>' : ''}</button>`; }).join('')}</div></div>${full ? '<span class="jmedal">🏅</span>' : ''}</div>`; });
  const medals = st.filter(({ ids }) => ids.every(jDone)).length;
  $('#app').innerHTML = `<div class="journey"><div class="jhead">${Mascot.html('small')}<div><b>🗺️ Hành trình học của ${escapeHtml(settings.childName || 'bé')}</b><small>Hoàn thành 2 trò để mở chặng tiếp theo · Huy hiệu: ${medals}/${JOURNEY.length} 🏅</small></div>
    <button class="btn blue" onclick="parentGate(()=>go('#/report'))">📊 Ba mẹ</button></div><div class="jpath">${rows.join('')}</div></div>`;
  Voice.say(medals ? `Na đã có ${medals} huy hiệu rồi! Cùng đi tiếp hành trình nào!` : 'Cùng Mít bắt đầu hành trình học tập nào! Chạm vào trò chơi ở chặng đầu tiên nhé.');
  setTimeout(() => { const cur = $$('.jst:not(.lock)').pop(); cur && cur.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 300);
}
function reportPage() {
  setTitle('Báo cáo cho ba mẹ');
  const zr = Object.entries(ZONES).map(([k, z]) => { const L = ACTS.filter(a => a.zone === k); const pl = L.filter(a => jDone(a.id)); const tot = L.reduce((s, a) => s + ((progress.stats[a.id] || {}).total || 0), 0), ok = L.reduce((s, a) => s + ((progress.stats[a.id] || {}).ok || 0), 0);
    const plays = L.reduce((s, a) => s + ((progress.stats[a.id] || {}).plays || 0), 0); return { k, z, n: L.length, pl: pl.length, acc: tot ? Math.round(ok / tot * 100) : null, plays, L }; });
  const weak = zr.filter(r => r.k !== 'P').sort((a, b) => a.pl / a.n - b.pl / b.n)[0];
  const sug = weak ? weak.L.filter(a => !jDone(a.id)).slice(0, 3) : [];
  $('#app').innerHTML = `<div class="report"><h2>📊 Tiến bộ của ${escapeHtml(settings.childName || 'bé')}</h2>
    <div class="rpsum"><span>⭐ ${progress.stars} sao</span><span>🧩 Não trái ${progress.left}</span><span>🌈 Não phải ${progress.right}</span><span>🏅 ${JOURNEY.filter(s => s[2].filter(id => ACTS.some(a => a.id === id)).every(jDone)).length} huy hiệu</span></div>
    <table class="rptab"><tr><th>Khu</th><th>Đã chơi</th><th>Lượt</th><th>Đúng</th></tr>${zr.map(r => `<tr><td>${r.z.ic} ${r.z.n}</td><td><div class="rpbar"><i style="width:${r.pl / r.n * 100}%"></i></div>${r.pl}/${r.n}</td><td>${r.plays}</td><td>${r.acc === null ? '–' : r.acc + '%'}</td></tr>`).join('')}</table>
    ${weak ? `<div class="rpsug"><b>Gợi ý tuần này:</b> khu <b>${weak.z.n}</b> bé chơi ít nhất. Thử: ${sug.map(a => `<button class="btn blue" onclick="go('#/a/${a.id}')">${a.ic} ${a.name}</button>`).join(' ')}</div>` : ''}
    <div class="row"><button class="btn blue" onclick="go('#/journey')">🗺️ Hành trình</button><button class="btn green" onclick="go('#/')">🏠</button></div></div>`;
}

/* ================= ĐỢT A: KHÁM PHÁ TRƯỚC KHI ĐỐ (Khoa học) ================= */
/* bọc một trò dạng câu đố: hiện màn khám phá tương tác trước, bấm "Đố vui" mới vào câu đố */
function withExplore(id, build) {
  const a = ACTS.find(x => x.id === id); if (!a) return; const orig = a.run;
  a.run = function () { const me = this; const tok = ++screenTok;
    $('#app').innerHTML = `<div class="quiz nw explore">${topBar(`${a.ic} ${a.name}`, 'Chạm vào từng thứ để khám phá. Hiểu rồi thì bấm 🎯 Đố vui nhé!')}<div class="nwbox exbox"></div><button class="btn green exgo">🎯 Đố vui</button></div>`;
    build($('.exbox'), tok); $('.exgo').onclick = () => orig.call(me); $('#hintBtn').onclick = () => Hand.tap($('.exbox [data-ex]') || $('.exgo'), 2); };
}
const PFACT = ['Sao Thủy ở gần Mặt Trời nhất, nhỏ nhất, một năm chỉ có 88 ngày.', 'Sao Kim nóng nhất, sáng nhất trên bầu trời đêm, còn gọi là sao Mai, sao Hôm.', 'Trái Đất là ngôi nhà của chúng ta, có nước, không khí và sự sống.',
  'Sao Hỏa có màu đỏ vì đất có nhiều gỉ sắt.', 'Sao Mộc to nhất, có một cơn bão khổng lồ màu đỏ.', 'Sao Thổ có vành đai rất đẹp làm từ băng và đá.', 'Sao Thiên Vương nằm nghiêng, lăn quanh Mặt Trời.', 'Sao Hải Vương xa nhất, lạnh nhất và có gió rất mạnh.'];
PLAY_SAY.pfact = PFACT.concat(['Mặt Trời là một ngôi sao khổng lồ, chiếu sáng và sưởi ấm cho các hành tinh.']);
withExplore('space', (box, tok) => {
  box.innerHTML = `<div class="sol"><div class="sun2x" data-ex="sun">☀️</div>${PLANETS.map((p, i) => `<div class="orb" style="--r:${17 + i * 4.4}%;--t:${6 + i * 3.2}s;animation-delay:-${(i * 2.3).toFixed(1)}s"><div class="pl" data-ex="${i}">${planet(i, false)}</div></div>`).join('')}</div><div class="exinfo" id="exi">Chạm Mặt Trời hoặc một hành tinh</div>`;
  $$('[data-ex]', box).forEach(el => el.addEventListener('pointerdown', e => { e.stopPropagation(); const k = el.dataset.ex; const t = k === 'sun' ? PLAY_SAY.pfact[8] : PFACT[+k];
    $('#exi').innerHTML = `<b>${k === 'sun' ? 'Mặt Trời' : PLANETS[+k][0]}</b>: ${t}`; Voice.say(t); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); sfx.pop(); }));
});
const BFACT = [['🧠', 'Não', 50, 9, 'Não giúp em suy nghĩ, nhớ bài và điều khiển cả cơ thể.'], ['👀', 'Mắt', 50, 15, 'Mắt giúp em nhìn thấy màu sắc và mọi vật.'], ['🫁', 'Phổi', 40, 34, 'Phổi giúp em hít thở không khí.'],
  ['🫀', 'Tim', 56, 36, 'Tim đập thình thịch để bơm máu đi khắp cơ thể.'], ['🍽️', 'Dạ dày', 50, 47, 'Dạ dày nghiền nhỏ thức ăn để nuôi cơ thể.'], ['💪', 'Cơ bắp', 22, 42, 'Cơ bắp giúp em chạy nhảy, cầm nắm.'], ['🦴', 'Xương', 60, 74, 'Bộ xương nâng đỡ cơ thể, giúp em đứng thẳng.'], ['✋', 'Bàn tay', 80, 52, 'Bàn tay để cầm, viết, vẽ và vẫy chào.']];
PLAY_SAY.bfact = BFACT.map(b => b[4]);
withExplore('body', (box) => {
  box.innerHTML = `<div class="bodyx"><svg viewBox="0 0 100 100" class="bsil"><circle cx="50" cy="13" r="10"/><rect x="36" y="24" width="28" height="36" rx="10"/><rect x="18" y="26" width="10" height="30" rx="5"/><rect x="72" y="26" width="10" height="30" rx="5"/><rect x="38" y="58" width="10" height="36" rx="5"/><rect x="52" y="58" width="10" height="36" rx="5"/></svg>
    ${BFACT.map((b, i) => `<button class="borg" data-ex="${i}" style="left:${b[2]}%;top:${b[3]}%">${b[0]}</button>`).join('')}</div><div class="exinfo" id="exi">Chạm vào từng bộ phận</div>`;
  $$('[data-ex]', box).forEach(el => el.addEventListener('pointerdown', () => { const b = BFACT[+el.dataset.ex]; $('#exi').innerHTML = `<b>${b[1]}</b>: ${b[4]}`; Voice.say(b[4]); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); sfx.pop(); if (b[1] === 'Tim') [0, 1, 2].forEach(i => setTimeout(() => tone([80], .12, 'sine', .3), i * 400)); }));
});
PLAY_SAY.stfact = ['Nước đá là thể rắn, lạnh dưới 0 độ.', 'Đá tan thành nước, đây là thể lỏng.', 'Nước sôi ở 100 độ, bay hơi thành thể khí.', 'Hơi nước gặp lạnh lại ngưng tụ thành giọt nước.'];
withExplore('states', (box) => {
  box.innerHTML = `<div class="stx"><div class="stpot"><div class="stin" id="stin">🧊🧊🧊</div><div class="stfire" id="stf"></div></div><div class="stth"><div class="stmer" id="stm"></div><b id="stt">-10°C</b></div></div>
    <input type="range" min="-20" max="120" value="-10" class="stsl" data-ex="t"><div class="row"><span>❄️ Làm lạnh</span><span style="flex:1"></span><span>🔥 Đun nóng</span></div><div class="exinfo" id="exi">Kéo thanh trượt để đun nóng hoặc làm lạnh</div>`;
  let last = -1; const upd = v => { $('#stt').textContent = v + '°C'; $('#stm').style.height = ((v + 20) / 140 * 100) + '%'; $('#stf').style.opacity = v > 20 ? (v - 20) / 100 : 0;
    const st = v < 0 ? 0 : v < 100 ? 1 : 2; $('#stin').innerHTML = ['🧊🧊🧊', '💧💧💧', '<span class="stvap">💨💨💨</span>'][st]; $('#stin').className = 'stin s' + st;
    if (st !== last) { if (last === 2 && st === 1) Voice.say(PLAY_SAY.stfact[3]); else Voice.say(PLAY_SAY.stfact[st]); $('#exi').textContent = PLAY_SAY.stfact[st]; last = st; tone([300 + st * 200], .1, 'sine', .1); } };
  $('.stsl', box).oninput = e => upd(+e.target.value); upd(-10);
});

/* ================= ĐỢT B: THỰC HÀNH TRƯỚC KHI ĐỐ (Toán – Cuộc sống) ================= */
/* màn thực hành có nhiều lượt: build(box, next) dựng một lượt, gọi done(ok) khi xong */
function withPractice(id, rounds, title, buildRound) {
  withExplore(id, (box, tok) => { let k = 0, score = 0;
    const go = () => { if (!alive(tok)) return; box.innerHTML = `<div class="prhead">${title} · ${k + 1}/${rounds}</div><div class="prarea"></div>`;
      buildRound($('.prarea', box), async ok => { if (!alive(tok)) return; if (ok) { score++; sfx.ok(); Voice.praise(); addStar(1, 'L'); Confetti.burst(null, null, 30); } else { sfx.bad(); Voice.retry(); }
        await sleep(ok ? 1300 : 900); if (!alive(tok)) return; if (ok) k++; if (k >= rounds) { box.innerHTML = `<div class="prdone">🎉 Na làm đúng ${score} lượt thực hành! Bấm 🎯 Đố vui để chơi tiếp nhé.</div>`; Voice.say('Giỏi quá! Bấm đố vui để chơi tiếp nhé.'); } else go(); }); };
    go(); });
}
PLAY_SAY.prDone = ['Giỏi quá! Bấm đố vui để chơi tiếp nhé.'];
/* --- Đồng hồ: kéo kim --- */
withPractice('clock', 4, '🕐 Kéo kim đồng hồ', (area, done) => {
  const h = rnd(1, 12), m = byAge(0, pick([0, 30]), pick([0, 15, 30, 45, 10, 20, 40, 50])); let hh = 12, mm = 0;
  area.innerHTML = `<div class="ckq">Hãy chỉnh đồng hồ thành <b>${tfmt(h, m)}</b></div><div class="ckwrap"><svg class="ck" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#ff8fab" stroke-width="10"/>
    ${Array.from({ length: 12 }, (_, k) => { const a = (k + 1) * 30 * Math.PI / 180; return `<text x="${100 + Math.sin(a) * 66}" y="${100 - Math.cos(a) * 66 + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#283044">${k + 1}</text>`; }).join('')}
    <line id="hh" x1="100" y1="100" x2="100" y2="56" stroke="#e63946" stroke-width="9" stroke-linecap="round"/><line id="mh" x1="100" y1="100" x2="100" y2="28" stroke="#219ebc" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#283044"/></svg></div>
    <div class="row"><span>Kéo kim <b style="color:#219ebc">dài xanh</b> chỉ phút, kim <b style="color:#e63946">ngắn đỏ</b> chỉ giờ</span><button class="btn green" id="ckok">✅</button></div>`;
  const svg = $('.ck', area); svg.style.touchAction = 'none'; let drag = null;
  const draw = () => { const ha = ((hh % 12) + mm / 60) * 30 * Math.PI / 180, ma = mm * 6 * Math.PI / 180; const H = $('#hh', area), M = $('#mh', area);
    H.setAttribute('x2', 100 + Math.sin(ha) * 44); H.setAttribute('y2', 100 - Math.cos(ha) * 44); M.setAttribute('x2', 100 + Math.sin(ma) * 72); M.setAttribute('y2', 100 - Math.cos(ma) * 72); };
  const ang = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return { a: (Math.atan2(q.x - 100, 100 - q.y) * 180 / Math.PI + 360) % 360, r: Math.hypot(q.x - 100, q.y - 100) }; };
  svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); const { a, r } = ang(e); const ha = ((hh % 12) + mm / 60) * 30; const dh = Math.abs(((a - ha + 540) % 360) - 180), dm = Math.abs(((a - mm * 6 + 540) % 360) - 180); drag = r < 50 && dh < dm + 20 ? 'h' : 'm'; });
  svg.addEventListener('pointermove', e => { if (!drag) return; const { a } = ang(e); if (drag === 'm') { const nm = Math.round(a / 6 / 5) * 5 % 60; if (nm !== mm) { if (mm > 45 && nm < 15) hh = hh % 12 + 1; if (mm < 15 && nm > 45) hh = (hh + 10) % 12 + 1; mm = nm; tone([1200], .02, 'square', .03); } } else { hh = Math.round(a / 30) || 12; } draw(); });
  svg.addEventListener('pointerup', () => drag = null); draw();
  $('#ckok', area).onclick = () => done(hh % 12 === h % 12 && mm === m);
});
/* --- Tiền Việt: trả tiền và thối tiền --- */
withPractice('money', 4, '💵 Đi chợ trả tiền', (area, done) => {
  const ITEMS = [['🥖', 'Bánh mì', [5, 10, 15]], ['🍜', 'Bát phở', [25, 30, 35]], ['🥛', 'Hộp sữa', [8, 10, 12]], ['🍉', 'Quả dưa hấu', [20, 25, 30]], ['📒', 'Quyển vở', [5, 8, 10]], ['🧸', 'Gấu bông', [45, 50, 60]]];
  const it = pick(ITEMS), price = pick(it[2]) * 1000; const change = AGE() >= 3 && Math.random() < .5; const paid = change ? (price < 20000 ? 20000 : price < 50000 ? 50000 : 100000) : 0; const need = change ? paid - price : price; let sum = 0;
  const NV = [1000, 2000, 5000, 10000, 20000, 50000].filter(v => v <= Math.max(need, 1000));
  area.innerHTML = `<div class="mnshop"><span class="mnit">${it[0]}</span><div><b>${it[1]}</b><div class="mnprice">${vnd(price)}</div>${change ? `<div class="mnpaid">Khách đưa ${money(paid)}</div>` : ''}</div></div>
    <div class="ckq">${change ? `Na hãy <b>thối lại</b> cho khách bao nhiêu tiền?` : `Na hãy <b>trả đúng</b> số tiền`}</div><div class="mntray" id="mnt"><i>Chạm tờ tiền để đặt vào đây</i></div><div class="mnsum">Tổng: <b id="mns">0đ</b></div>
    <div class="mnnotes">${NV.map(v => `<button class="mnn" data-v="${v}">${money(v)}</button>`).join('')}</div><div class="row"><button class="btn red" id="mnc">↺</button><button class="btn green" id="mnok">✅</button></div>`;
  Voice.say(change ? `Khách mua ${it[1].toLowerCase()} giá ${price / 1000} nghìn, đưa ${paid / 1000} nghìn. Na thối lại bao nhiêu?` : `${it[1]} giá ${price / 1000} nghìn đồng. Na trả tiền nào!`);
  const tr = $('#mnt', area); $$('.mnn', area).forEach(b => b.onclick = () => { const v = +b.dataset.v; sum += v; if (tr.querySelector('i')) tr.innerHTML = ''; tr.insertAdjacentHTML('beforeend', money(v)); $('#mns', area).textContent = vnd(sum); sfx.pop(); });
  $('#mnc', area).onclick = () => { sum = 0; tr.innerHTML = '<i>Chạm tờ tiền để đặt vào đây</i>'; $('#mns', area).textContent = '0đ'; };
  $('#mnok', area).onclick = () => { if (sum !== need) Voice.say(sum > need ? 'Nhiều quá rồi, bớt ra một chút nhé!' : 'Còn thiếu, thêm tiền nữa nhé!'); done(sum === need); };
});
PLAY_SAY.mn = ['Nhiều quá rồi, bớt ra một chút nhé!', 'Còn thiếu, thêm tiền nữa nhé!'];
/* --- Phân số: tô phần bánh --- */
withPractice('fraction', 4, '🍕 Tô phần bánh', (area, done) => {
  const n = pick(byAge([2, 3, 4], [2, 3, 4, 6, 8], [3, 4, 5, 6, 8, 10])), k = rnd(1, n - 1); const on = new Set();
  const sl = i => { const a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2; return `M100 100 L${100 + 90 * Math.cos(a0)} ${100 + 90 * Math.sin(a0)} A90 90 0 ${1 / n > .5 ? 1 : 0} 1 ${100 + 90 * Math.cos(a1)} ${100 + 90 * Math.sin(a1)}Z`; };
  area.innerHTML = `<div class="ckq">Hãy tô màu <b class="frac">${k}/${n}</b> cái bánh</div><svg class="frsvg" viewBox="0 0 200 200">${Array.from({ length: n }, (_, i) => `<path d="${sl(i)}" data-i="${i}"/>`).join('')}</svg><button class="btn green" id="frok">✅</button>`;
  Voice.say(`Hãy tô màu ${k} phần ${n} cái bánh.`);
  $$('.frsvg path', area).forEach(p => p.addEventListener('pointerdown', () => { const i = +p.dataset.i; on.has(i) ? on.delete(i) : on.add(i); p.classList.toggle('on', on.has(i)); sfx.pop(); }));
  $('#frok', area).onclick = () => done(on.size === k);
});
for (let n = 2; n <= 10; n++) for (let k = 1; k < n; k++) PLAY_SAY['fr' + k + n] = [`Hãy tô màu ${k} phần ${n} cái bánh.`];
/* --- Đo độ dài: kéo thước đo đồ vật --- */
withPractice('ruler', 4, '📏 Kéo thước để đo', (area, done) => {
  const OBJ = [['✏️', 'Bút chì'], ['🖍️', 'Bút màu'], ['🥕', 'Củ cà rốt'], ['🪥', 'Bàn chải'], ['🍌', 'Quả chuối'], ['🔑', 'Chìa khóa']]; const o = pick(OBJ), L = rnd(byAge(3, 2, 2), byAge(8, 12, 15));
  area.innerHTML = `<div class="ckq">${o[1]} dài bao nhiêu xăng-ti-mét?</div><div class="rlwrap" id="rlw"><div class="rlobj" style="width:${(L * 6 * .94).toFixed(2)}%">${o[0].repeat(1)}<i></i></div><div class="rlruler" id="rlr">${Array.from({ length: 16 }, (_, i) => `<b style="left:${i * 6}%">${i}</b>`).join('')}</div></div>
    <div class="rlkeys">${Array.from({ length: 15 }, (_, i) => `<button data-v="${i + 1}">${i + 1}</button>`).join('')}</div>`;
  Voice.say(o[1] + ' dài bao nhiêu xăng ti mét? Na kéo thước lại đo nhé.');
  const rr = $('#rlr', area), w = $('#rlw', area); let x = 30; rr.style.left = x + '%'; rr.style.touchAction = 'none';
  rr.addEventListener('pointerdown', e => { rr.setPointerCapture(e.pointerId); const r = w.getBoundingClientRect(), x0 = e.clientX, s = x;
    const mv = ev => { x = Math.max(-10, Math.min(60, s + (ev.clientX - x0) / r.width * 100)); rr.style.left = x + '%'; }; const up = () => { rr.removeEventListener('pointermove', mv); rr.removeEventListener('pointerup', up); }; rr.addEventListener('pointermove', mv); rr.addEventListener('pointerup', up); });
  $$('.rlkeys button', area).forEach(b => b.onclick = () => done(+b.dataset.v === L));
});
PLAY_SAY.rl = ['Bút chì', 'Bút màu', 'Củ cà rốt', 'Bàn chải', 'Quả chuối', 'Chìa khóa'].map(n => n + ' dài bao nhiêu xăng ti mét? Na kéo thước lại đo nhé.');
/* --- Toán có lời văn: minh họa động --- */
const WPI = [['🍎', 'quả táo'], ['🍬', 'cái kẹo'], ['🎈', 'quả bóng bay'], ['🐟', 'con cá'], ['🌸', 'bông hoa'], ['🚗', 'chiếc ô tô'], ['🐥', 'chú gà con'], ['⭐', 'ngôi sao']];
const WPW = ['Na', 'Bin', 'Bông', 'bạn Tí', 'bà'];
withPractice('wordprob', 4, '📝 Xem minh họa rồi tìm đáp số', (area, done) => {
  const [ic, nm] = pick(WPI), who = pick(WPW), add = Math.random() < .55;
  let a = rnd(add ? 2 : 5, add ? 9 : 14), b = add ? rnd(1, Math.min(8, 18 - a)) : rnd(1, a - 1); const ans = add ? a + b : a - b;
  const q = add ? `${who} có ${a} ${nm}. ${pick(['Mẹ cho thêm', 'Bạn tặng thêm', 'Bố mua thêm'])} ${b} ${nm}. Hỏi ${who} có tất cả bao nhiêu ${nm}?`
    : `${who} có ${a} ${nm}. ${pick([`${who} cho bạn`, `${who} đã dùng`, 'Bay mất'])} ${b} ${nm}. Hỏi ${who} còn lại bao nhiêu ${nm}?`;
  const Q = q.replace(/(^|\. )(\p{Ll})/gu, (m, p, c) => p + c.toUpperCase());
  area.innerHTML = `<div class="ckq wpq">${Q}</div><div class="wpstage"><div class="wpg wpa"></div><div class="wpop">${add ? '➕' : '➖'}</div><div class="wpg wpb"></div></div>
    <div class="wpbar"><button class="wpplay">▶️ Xem lại</button><span class="wpeq">${a} ${add ? '+' : '−'} ${b} = <b>?</b></span></div><div class="wpch"></div>`;
  const A = $('.wpa', area), B = $('.wpb', area); let busy = false;
  const play = async () => { if (busy) return; busy = true; A.innerHTML = ''; B.innerHTML = ''; area.classList.remove('wpdone');
    Voice.say(Q);
    for (let i = 0; i < a; i++) { A.insertAdjacentHTML('beforeend', `<i class="wpi" style="animation-delay:${i * .12}s">${ic}</i>`); }
    await sleep(a * 120 + 900); if (!area.isConnected) return;
    if (add) { for (let i = 0; i < b; i++) { B.insertAdjacentHTML('beforeend', `<i class="wpi wpin" style="animation-delay:${i * .18}s">${ic}</i>`); tone([600 + i * 60], .05, 'triangle', .06); await sleep(180); } }
    else { const L = [...A.children].slice(-b); for (const [i, el] of L.entries()) { el.classList.add('wpout'); el.style.animationDelay = i * .18 + 's'; tone([700 - i * 40], .05, 'triangle', .06); await sleep(180); } }
    busy = false; };
  pTap($('.wpplay', area), play);
  const opts = shuffle([...new Set([ans, ans + 1, Math.max(0, ans - 1), ans + 2])].slice(0, 3)); if (!opts.includes(ans)) opts[0] = ans;
  $('.wpch', area).innerHTML = shuffle(opts).map(v => `<button class="wpc" data-v="${v}">${v}</button>`).join('');
  $$('.wpc', area).forEach(bt => pTap(bt, () => { const ok = +bt.dataset.v === ans; bt.classList.add(ok ? 'good' : 'bad'); if (ok) $('.wpeq b', area).textContent = ans; done(ok); }));
  play();
});
