/* ==== E – Kỹ thuật, A – Nghệ thuật ==== */
'use strict';
const PAL = ['#e63946', '#fb8500', '#ffb703', '#ffd6a5', '#52b788', '#2a9d8f', '#219ebc', '#4361ee', '#8e44ad', '#ff8fab', '#8d5524', '#6c757d', '#212529', '#ffffff'];

/* ---------------- KỸ THUẬT ---------------- */
/* Xếp gạch theo mẫu */
act({ id: 'copy', zone: 'E', brain: 'R', ic: '🧱', name: 'Xếp gạch theo mẫu', sub: 'Tô ô cho giống hình mẫu',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([[3, 2], [3, 3], [4, 3], [4, 4], [5, 4], [5, 5]], [[4, 3], [4, 4], [5, 4], [5, 5], [6, 4]], [[5, 4], [5, 5], [6, 5], [6, 6], [7, 5]]);
    function level() {
      const [N, nc] = LV[lv]; const cols = sample(['#e63946', '#ffb703', '#219ebc', '#52b788', '#8e44ad'], nc);
      let target; do { target = Array.from({ length: N * N }, () => Math.random() < .55 ? rnd(0, nc - 1) : -1); } while (target.filter(v => v >= 0).length < N);
      const mine = target.map(() => -1); let cur = 0;
      const cell = v => v < 0 ? '' : `background:${cols[v]}`;
      $('#app').innerHTML = `<div class="quiz copyg">${topBar(`${I('🧱')} = ${I('🧱')}`, `Màn ${lv + 1}/${LV.length}: chọn màu rồi chạm vào ô`)}
        <div class="two"><div class="grid mini" style="--n:${N}">${target.map(v => `<div class="cell" style="${cell(v)}"></div>`).join('')}</div>
        <span class="eq">➜</span><div class="grid mine" style="--n:${N}">${mine.map((v, k) => `<div class="cell" data-k="${k}"></div>`).join('')}</div></div>
        <div class="palette">${cols.map((c, k) => `<button class="sw ${k ? '' : 'sel'}" data-c="${k}" style="background:${c}"></button>`).join('')}<button class="sw er" data-c="-1">🧽</button></div></div>`;
      $$('.sw').forEach(b => b.onclick = () => { cur = +b.dataset.c; $$('.sw').forEach(x => x.classList.toggle('sel', x === b)); sfx.pop(); });
      const cellsEl = $$('.grid.mine .cell');
      $('#hintBtn').onclick = () => { const k = target.findIndex((v, i) => v !== mine[i]); if (k >= 0) { const c = target[k]; const sw = $(`.sw[data-c="${c}"]`); Hand.tap(cur === c ? cellsEl[k] : sw, 2); } };
      if (first && lv === 0) setTimeout(() => { if (!alive(tok)) return; const k = target.findIndex(v => v === 0); Hand.tap(cellsEl[k], 3); }, 700);
      cellsEl.forEach(e => e.onclick = async () => {
        Hand.stop(); const k = +e.dataset.k; mine[k] = mine[k] === cur ? -1 : cur; e.style.cssText = cell(mine[k]); e.classList.remove('pop-in'); void e.offsetWidth; e.classList.add('pop-in'); sfx.pop();
        if (mine.every((v, i) => v === target[i])) {
          sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1300);
          if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level();
        }
      });
    }
    level();
  } });

/* Ghép tranh quê hương (tranh vẽ bằng canvas) */
function drawScene(type, W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const grad = (y0, y1, a, b) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const emo = (e, px, py, s) => { x.font = `${s}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, px, py); };
  const hill = (y, col, amp, ph) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 10) x.lineTo(i, y + Math.sin(i / W * Math.PI * 2 + ph) * amp); x.lineTo(W, H); x.fill(); };
  const star = (cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); };
  if (type === 'dongque') {
    x.fillStyle = grad(0, H * .55, '#8ecae6', '#e0f7ff'); x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffd166'; x.beginPath(); x.arc(W * .8, H * .18, W * .08, 0, 7); x.fill();
    hill(H * .42, '#74a57f', H * .06, 0); hill(H * .48, '#5b8e7d', H * .04, 2);
    x.fillStyle = grad(H * .5, H, '#b5e48c', '#52b788'); x.fillRect(0, H * .5, W, H * .5);
    x.strokeStyle = '#3a7d44'; x.lineWidth = 2; for (let i = 0; i < 18; i++) { x.beginPath(); x.moveTo(i * W / 9 - W * .5, H); x.lineTo(W * .5 + (i - 9) * 8, H * .5); x.stroke(); }
    emo('🐃', W * .3, H * .72, W * .2); emo('🧒', W * .3, H * .55, W * .1); emo('🌴', W * .85, H * .5, W * .2); emo('🕊️', W * .5, H * .2, W * .07); emo('🕊️', W * .58, H * .26, W * .05);
    emo('🏡', W * .65, H * .48, W * .11); emo('🌾', W * .1, H * .9, W * .1); emo('🌾', W * .9, H * .9, W * .1);
  } else if (type === 'bien') {
    x.fillStyle = grad(0, H * .5, '#ffafcc', '#ffe5b4'); x.fillRect(0, 0, W, H);
    x.fillStyle = '#fb8500'; x.beginPath(); x.arc(W * .5, H * .45, W * .12, 0, 7); x.fill();
    x.fillStyle = grad(H * .45, H * .8, '#219ebc', '#023e8a'); x.fillRect(0, H * .45, W, H * .4);
    x.fillStyle = '#ffe8a3'; x.beginPath(); x.moveTo(0, H * .8); x.quadraticCurveTo(W * .5, H * .7, W, H * .82); x.lineTo(W, H); x.lineTo(0, H); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(W * (.1 + i * .17), H * (.55 + (i % 2) * .08), W * .04, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
    emo('⛵', W * .25, H * .5, W * .15); emo('🛶', W * .7, H * .62, W * .12); emo('🌴', W * .88, H * .65, W * .26); emo('🦀', W * .4, H * .9, W * .08); emo('🐚', W * .6, H * .9, W * .07); emo('🐬', W * .55, H * .55, W * .08);
  } else if (type === 'trungthu') {
    x.fillStyle = grad(0, H, '#10002b', '#3c096c'); x.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,' + Math.random() + ')'; x.fillRect(Math.random() * W, Math.random() * H * .6, 2, 2); }
    x.fillStyle = '#fff3b0'; x.beginPath(); x.arc(W * .75, H * .22, W * .13, 0, 7); x.fill();
    emo('🐇', W * .75, H * .24, W * .08);
    hill(H * .8, '#240046', H * .03, 1);
    star(W * .25, H * .45, W * .12, '#e63946'); star(W * .25, H * .45, W * .06, '#ffd166');
    x.strokeStyle = '#8d5524'; x.lineWidth = 5; x.beginPath(); x.moveTo(W * .25, H * .55); x.lineTo(W * .25, H * .85); x.stroke();
    emo('🏮', W * .55, H * .55, W * .12); emo('🏮', W * .9, H * .6, W * .1); emo('🧒', W * .25, H * .88, W * .14); emo('👧', W * .55, H * .88, W * .14); emo('🥮', W * .8, H * .9, W * .1);
  } else if (type === 'phoco') {
    x.fillStyle = grad(0, H, '#ffb4a2', '#ffd6a5'); x.fillRect(0, 0, W, H);
    const cols = ['#f9c74f', '#f8961e', '#f9844a', '#ffd166'];
    for (let i = 0; i < 5; i++) { const bx = i * W / 5; x.fillStyle = cols[i % 4]; x.fillRect(bx + 4, H * .3, W / 5 - 8, H * .55); x.fillStyle = '#9d0208'; x.beginPath(); x.moveTo(bx - 6, H * .32); x.lineTo(bx + W / 10, H * .2); x.lineTo(bx + W / 5 + 6, H * .32); x.fill();
      x.fillStyle = '#6f1d1b'; x.fillRect(bx + W / 10 - 12, H * .62, 24, H * .23); x.fillStyle = '#90e0ef'; x.fillRect(bx + 14, H * .4, 18, 18); x.fillRect(bx + W / 5 - 32, H * .4, 18, 18); }
    x.strokeStyle = '#6c584c'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, H * .15); x.quadraticCurveTo(W / 2, H * .3, W, H * .15); x.stroke();
    for (let i = 1; i < 6; i++) emo('🏮', i * W / 6, H * .15 + Math.sin(i / 6 * Math.PI) * H * .09, W * .08);
    x.fillStyle = '#adb5bd'; x.fillRect(0, H * .85, W, H * .15); emo('🚲', W * .3, H * .88, W * .12);
  } else { // vuonhoa
    x.fillStyle = grad(0, H, '#caf0f8', '#d8f3dc'); x.fillRect(0, 0, W, H);
    hill(H * .6, '#95d5b2', H * .04, 1); x.fillStyle = '#74c69d'; x.fillRect(0, H * .75, W, H * .25);
    x.fillStyle = '#90e0ef'; x.beginPath(); x.ellipse(W * .5, H * .85, W * .32, H * .09, 0, 0, 7); x.fill();
    ['🪷', '🪷', '🪷'].forEach((e, i) => emo(e, W * (.32 + i * .18), H * .84, W * .1));
    ['🌻', '🌷', '🌹', '🌼', '🌺'].forEach((e, i) => emo(e, W * (.1 + i * .2), H * .62, W * .11));
    emo('🦋', W * .3, H * .3, W * .1); emo('🐝', W * .7, H * .25, W * .08); emo('🌈', W * .5, H * .15, W * .3);
  }
  return c.toDataURL('image/png');
}
act({ id: 'puzzle', zone: 'E', brain: 'R', ic: '🧩', name: 'Ghép tranh quê hương', sub: 'Đổi chỗ mảnh ghép cho đúng',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([['dongque', 2], ['bien', 2], ['trungthu', 3], ['phoco', 3], ['vuonhoa', 3], ['dongque', 4]], [['dongque', 3], ['bien', 3], ['trungthu', 4], ['phoco', 4], ['vuonhoa', 4]], [['dongque', 4], ['bien', 4], ['trungthu', 5], ['phoco', 5], ['vuonhoa', 6]]);
    function level() {
      const [sc, N] = LV[lv]; const src = drawScene(sc, 600, 600);
      let order; do { order = shuffle([...Array(N * N).keys()]); } while (order.every((v, i) => v === i));
      $('#app').innerHTML = `<div class="quiz puzz">${topBar(`<img class="thumb" src="${src}">`, `Màn ${lv + 1}/${LV.length}: chạm 2 mảnh để đổi chỗ`)}
        <div class="pboard" style="--n:${N}">${order.map((v, i) => `<div class="pc" data-i="${i}"></div>`).join('')}</div></div>`;
      const pcs = $$('.pc'); let sel = null;
      const paint = () => pcs.forEach((e, i) => { const v = order[i]; e.style.backgroundImage = `url(${src})`; e.style.backgroundSize = `${N * 100}% ${N * 100}%`;
        e.style.backgroundPosition = `${(v % N) / (N - 1) * 100}% ${((v / N) | 0) / (N - 1) * 100}%`; e.classList.toggle('ok', v === i); });
      paint();
      $('#hintBtn').onclick = () => { const i = order.findIndex((v, k) => v !== k); const j = order.indexOf(i); Hand.drag(pcs[j], pcs[i], 1); };
      if (first && lv === 0) setTimeout(() => { if (!alive(tok)) return; const i = order.findIndex((v, k) => v !== k); Hand.drag(pcs[order.indexOf(i)], pcs[i], 2); }, 800);
      pcs.forEach(e => e.onclick = async () => {
        Hand.stop(); const i = +e.dataset.i;
        if (sel === null) { sel = i; e.classList.add('sel'); sfx.pop(); return; }
        if (sel === i) { e.classList.remove('sel'); sel = null; return; }
        const a = pcs[sel], b = e; a.classList.remove('sel');
        [order[sel], order[i]] = [order[i], order[sel]]; sel = null;
        a.classList.add('swap'); b.classList.add('swap'); sfx.flip(); paint(); setTimeout(() => { a.classList.remove('swap'); b.classList.remove('swap'); }, 300);
        if (order.every((v, k) => v === k)) {
          $('.pboard').classList.add('done'); sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1800);
          if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level();
        }
      });
    }
    level();
  } });

/* Bên nào nặng hơn */
const WEIGHT = [['🐘', 100], ['🐃', 80], ['🚗', 90], ['🐄', 70], ['🐖', 40], ['🧑', 30], ['🐕', 12], ['🍉', 8], ['🐓', 4], ['🍍', 3], ['🥥', 2.5], ['🍎', 1], ['🐁', .3], ['🪶', .05], ['🐜', .01], ['🍃', .02], ['🎈', .03], ['🪨', 20], ['banhchung', 1.5], ['🥭', .8]];
act({ id: 'balance', zone: 'E', brain: 'L', ic: '⚖️', name: 'Bên nào nặng hơn?', sub: 'Chạm vào bên nặng hơn',
  run() {
    runQuiz(this, { rounds: 8, make() {
      let a, b; do { [a, b] = sample(WEIGHT, 2); } while (Math.max(a[1], b[1]) / Math.min(a[1], b[1]) < 2.5);
      const heavy = a[1] > b[1] ? 0 : 1;
      return { q: '⚖️ ⬇️ ?', tip: 'Bên nào nặng hơn? Chạm vào đồ vật đó', cols: 2,
        visual: `<div class="seesaw" id="ss"><div class="beam"></div><div class="pivot"></div></div>`,
        options: [a, b].map((x, k) => ({ html: I(x[0]), ok: k === heavy })),
        after: async ok => { if (ok) { $('#ss').style.setProperty('--t', heavy ? '12deg' : '-12deg'); $('#ss').classList.add('tilt'); await sleep(900); } } };
    } });
  } });

/* Xây tháp cao: chạm để thả khối đang chạy qua lại */
act({ id: 'tower', zone: 'E', brain: 'R', ic: '🏗️', name: 'Xây tháp cao', sub: 'Chạm đúng lúc để xếp gạch',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    $('#app').innerHTML = `<div class="quiz tower">${topBar('🧱🧱🧱 ⬆️', 'Chạm màn hình khi khối gạch nằm trên tháp')}<div class="tw"><canvas id="tc"></canvas><div class="twscore" id="tws">0</div></div></div>`;
    const cv = $('#tc'), x = cv.getContext('2d'); const box = cv.parentElement;
    const W = cv.width = box.clientWidth * devicePixelRatio, H = cv.height = box.clientHeight * devicePixelRatio;
    const bh = H / 14; let blocks = [{ x: W * .3, w: W * .4 }], cur = null, cam = 0, camT = 0, falling = [], over = false, lives = 3, best = store.get('towerBest', 0);
    const COL = ['#e63946', '#fb8500', '#ffb703', '#52b788', '#219ebc', '#8e44ad', '#ff8fab'];
    const spawn = () => { const p = blocks[blocks.length - 1]; cur = { x: 0, w: p.w, dir: 1, sp: W * (.006 + Math.min(blocks.length, 20) * .0006) }; };
    spawn();
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap(box, 3), 600);
    $('#hintBtn').onclick = () => Hand.tap(box, 2);
    const drop = () => {
      if (over || !cur) return; Hand.stop(); const p = blocks[blocks.length - 1];
      const l = Math.max(cur.x, p.x), r = Math.min(cur.x + cur.w, p.x + p.w);
      if (r - l <= 4) { falling.push({ ...cur, y: blocks.length, vy: 0 }); sfx.bad(); lives--; if (lives <= 0) return end(); spawn(); return; }
      if (cur.x < p.x) falling.push({ x: cur.x, w: p.x - cur.x, y: blocks.length, vy: 0 });
      if (cur.x + cur.w > p.x + p.w) falling.push({ x: p.x + p.w, w: cur.x + cur.w - p.x - p.w, y: blocks.length, vy: 0 });
      const perfect = Math.abs(cur.x - p.x) < W * .012;
      blocks.push(perfect ? { x: p.x, w: p.w } : { x: l, w: r - l }); perfect ? sfx.ok() : sfx.pop();
      if (perfect) Confetti.burst(innerWidth / 2, innerHeight / 2, 25);
      $('#tws').textContent = blocks.length - 1; if ((blocks.length - 1) % 5 === 0) addStar(1, me.brain);
      camT = Math.max(0, (blocks.length - 8) * bh); spawn();
    };
    const end = async () => { over = true; stat(me.id, blocks.length > 6); const n = blocks.length - 1; if (n > best) store.set('towerBest', n);
      await sleep(1200); if (alive(tok)) finish(me, 0, 0, `<div class="score">🧱 ${n} &nbsp; 🏆 ${Math.max(n, best)}</div>`); };
    box.addEventListener('pointerdown', drop);
    function frame() {
      if (!alive(tok)) return;
      cam += (camT - cam) * .1;
      if (cur && !over) { cur.x += cur.sp * cur.dir; if (cur.x < 0 || cur.x + cur.w > W) cur.dir *= -1; }
      x.clearRect(0, 0, W, H);
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bde0fe'); g.addColorStop(1, '#fff1e6'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = '#95d5b2'; x.fillRect(0, H - bh * .6 + cam, W, H);
      const yOf = i => H - bh * .6 - (i + 1) * bh + cam;
      const brick = (b, i, y) => { x.fillStyle = COL[i % COL.length]; x.fillRect(b.x, y, b.w, bh - 2); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(b.x, y, b.w, bh * .2); x.strokeStyle = 'rgba(0,0,0,.2)'; x.strokeRect(b.x, y, b.w, bh - 2); };
      blocks.forEach((b, i) => brick(b, i, yOf(i)));
      falling.forEach(f => { f.vy += .6 * devicePixelRatio; f.fy = (f.fy || yOf(f.y)) + f.vy; brick(f, f.y, f.fy); }); falling = falling.filter(f => f.fy < H + 50);
      if (cur && !over) brick(cur, blocks.length, yOf(blocks.length) - bh * .3);
      x.font = `${bh * .7}px sans-serif`; x.fillText('❤️'.repeat(lives), 10, bh);
      requestAnimationFrame(frame);
    }
    frame();
  } });

/* Tìm bóng */
const SHADOWS = ['🐘', '🦒', '🐇', '🐢', '🦋', '🐓', '🐃', '✈️', '🚲', '🎸', '☂️', '🌵', '🦕', '🐈', '🦀', '🐬', '🍍', '🔑', '🚁', '🦜', '🐎', '⛵', '🌴', '🦩'];
act({ id: 'shadow', zone: 'E', brain: 'R', ic: '👤', name: 'Tìm cái bóng', sub: 'Hình nào là bóng của nó?',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const t = pick(SHADOWS); const n = i < 4 ? 3 : 4;
      return { q: `<span class="big sway">${t}</span>`, tip: 'Cái bóng nào đúng của hình này?',
        options: choices(t, SHADOWS, n).map(o => ({ html: `<span class="shade">${o.v}</span>`, ok: o.ok })),
        after: async (ok, b) => { if (ok) { $('.shade', b).classList.add('reveal'); await sleep(600); } } };
    } });
  } });

/* Ghép hình khối thành đồ vật */
const SHP = {
  sq: (c, s = 1) => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="6" ${c}/></svg>`,
  tri: c => `<svg viewBox="0 0 100 100"><polygon points="50,4 96,96 4,96" ${c}/></svg>`,
  cir: c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" ${c}/></svg>`,
  rect: c => `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="4" ${c}/></svg>`,
  semi: c => `<svg viewBox="0 0 100 100"><path d="M4 50 A46 46 0 0 0 96 50Z" ${c}/></svg>`,
  trap: c => `<svg viewBox="0 0 100 100"><polygon points="4,4 96,4 76,96 24,96" ${c}/></svg>`
};
// mỗi mảnh: [loại, x, y, w, h, màu, xoay]
const BUILDS = [
  { n: 'Ngôi nhà', p: [['tri', 20, 6, 60, 34, '#e63946'], ['sq', 25, 40, 50, 46, '#ffb703'], ['rect', 43, 60, 14, 26, '#8d5524'], ['cir', 74, 4, 18, 18, '#fb8500']] },
  { n: 'Con thuyền', p: [['tri', 40, 8, 34, 46, '#ffffff'], ['rect', 38, 8, 4, 52, '#8d5524'], ['trap', 14, 60, 72, 22, '#e63946'], ['cir', 6, 6, 16, 16, '#ffb703']] },
  { n: 'Cái cây', p: [['cir', 22, 6, 56, 56, '#52b788'], ['rect', 44, 56, 12, 34, '#8d5524'], ['cir', 30, 22, 12, 12, '#e63946'], ['cir', 58, 30, 12, 12, '#e63946']] },
  { n: 'Tên lửa', p: [['tri', 36, 4, 28, 24, '#e63946'], ['rect', 36, 28, 28, 46, '#dee2e6'], ['cir', 43, 38, 14, 14, '#219ebc'], ['tri', 22, 60, 16, 26, '#fb8500'], ['tri', 62, 60, 16, 26, '#fb8500']] },
  { n: 'Rô-bốt', p: [['sq', 34, 4, 32, 28, '#adb5bd'], ['rect', 28, 34, 44, 34, '#219ebc'], ['rect', 14, 36, 12, 28, '#6c757d'], ['rect', 74, 36, 12, 28, '#6c757d'], ['rect', 32, 70, 12, 24, '#495057'], ['rect', 56, 70, 12, 24, '#495057']] },
  { n: 'Con cá', p: [['cir', 16, 22, 54, 54, '#fb8500'], ['tri', 62, 26, 34, 46, '#ffb703'], ['cir', 28, 38, 10, 10, '#212529'], ['semi', 30, 50, 22, 14, '#e63946']] },
  { n: 'Nón lá', p: [['tri', 10, 14, 80, 56, '#f2d48f'], ['semi', 24, 66, 52, 26, '#e63946'], ['cir', 74, 6, 16, 16, '#ffb703']] },
  { n: 'Ô tô', p: [['trap', 26, 20, 48, 28, '#219ebc'], ['rect', 8, 46, 84, 28, '#e63946'], ['cir', 18, 64, 24, 24, '#212529'], ['cir', 58, 64, 24, 24, '#212529']] }
];
act({ id: 'build', zone: 'E', brain: 'R', ic: '🔺', name: 'Ghép hình khối', sub: 'Kéo khối vào đúng chỗ',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const order = shuffle(BUILDS.map((_, i) => i)); let lv = 0; const first = firstTime(me.id);
    function level() {
      const B = BUILDS[order[lv]];
      $('#app').innerHTML = `<div class="quiz buildg">${topBar('🔺🟦🟡 ➜ ' + B.n, `Màn ${lv + 1}/${BUILDS.length}: kéo từng khối vào chỗ có viền`)}
        <div class="bwrap"><div class="board">${B.p.map((p, k) => `<div class="slot2" data-k="${k}" data-t="${p[0]}" style="left:${p[1]}%;top:${p[2]}%;width:${p[3]}%;height:${p[4]}%">${SHP[p[0]]('fill="rgba(0,0,0,.06)" stroke="#888" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"').replace('<svg ', '<svg preserveAspectRatio="none" ')}</div>`).join('')}</div>
        <div class="tray2">${shuffle(B.p.map((p, k) => k)).map(k => { const p = B.p[k]; const sz = Math.max(p[3], p[4]); return `<div class="piece" data-k="${k}" style="width:${p[3] / sz * 90}px;height:${p[4] / sz * 90}px">${SHP[p[0]](`fill="${p[5]}" stroke="rgba(0,0,0,.3)" stroke-width="3" vector-effect="non-scaling-stroke"`).replace('<svg ', '<svg preserveAspectRatio="none" ')}</div>`; }).join('')}</div></div></div>`;
      const slots = $$('.slot2'); let left = B.p.length;
      $('#hintBtn').onclick = () => { const pc = $('.piece:not(.placed)'); if (pc) Hand.drag(pc, slots[+pc.dataset.k]); };
      if (first && lv === 0) setTimeout(() => { if (!alive(tok)) return; const pc = $('.piece'); Hand.drag(pc, slots[+pc.dataset.k], 2); }, 800);
      $$('.piece').forEach(pc => draggable(pc, { targets: () => slots.filter(s => !s.classList.contains('full')),
        drop: (t, el) => {
          const p = B.p[+el.dataset.k];
          const q = B.p[+t.dataset.k];
          if (q[0] === p[0] && q[3] === p[3] && q[4] === p[4] && q[5] === p[5]) {
            t.innerHTML = el.innerHTML; t.classList.add('full', 'pop-in'); el.classList.add('placed'); el.style.visibility = 'hidden'; sfx.ok();
            if (--left === 0) (async () => { $('.board').classList.add('done'); sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1700); if (!alive(tok)) return; lv++; if (lv >= BUILDS.length) finish(me, 0, 0); else level(); })();
            return true;
          }
          sfx.bad(); return false;
        } }));
    }
    level();
  } });

/* ---------------- NGHỆ THUẬT ---------------- */
/* Bé vẽ tự do */
act({ id: 'draw', zone: 'A', brain: 'R', ic: '🖍️', name: 'Bé vẽ tranh', sub: 'Vẽ, tô, đóng dấu hình',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    const STAMPS = ['nonla', 'hoasen', 'denongsao', 'dieu', '🐃', '🌸', '⭐', '🦋', '🐟', '🌴', '🏮', '☀️', '🌈', '🐓'];
    $('#app').innerHTML = `<div class="paint">
      <div class="ptools">
        <div class="palette v">${PAL.map((c, k) => `<button class="sw ${k ? '' : 'sel'}" data-c="${c}" style="background:${c}"></button>`).join('')}<button class="sw rb" data-c="rainbow">🌈</button></div>
      </div>
      <div class="pcanvas"><canvas id="pc"></canvas></div>
      <div class="ptools right">
        <button class="tool sel" data-s="8">●</button><button class="tool" data-s="18">⬤</button><button class="tool" data-s="34"><span style="font-size:1.4em">⬤</span></button>
        <button class="tool" data-t="erase">🧽</button><button class="tool" data-t="stamp">🖼️</button><button class="tool" data-t="clear">🗑️</button><button class="tool" data-t="save">💾</button>
      </div>
      <div class="stamps" id="stamps">${STAMPS.map(s => `<button class="st" data-k="${s}">${I(s)}</button>`).join('')}</div></div>`;
    const cv = $('#pc'), x = cv.getContext('2d'); const r = cv.parentElement.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr; x.scale(dpr, dpr); x.fillStyle = '#fff'; x.fillRect(0, 0, r.width, r.height); x.lineCap = x.lineJoin = 'round';
    const saved = store.get('drawing', null); if (saved) { const im = new Image(); im.onload = () => x.drawImage(im, 0, 0, r.width, r.height); im.src = saved; }
    let color = PAL[0], size = 8, mode = 'pen', stamp = null, hue = 0, last = null;
    const imgCache = {};
    const stampImg = k => { if (imgCache[k]) return imgCache[k]; const g = window.gfxImg && gfxImg(k); if (g) return imgCache[k] = g; const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SVGI(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" ')); return imgCache[k] = im; };
    $$('.sw').forEach(b => b.onclick = () => { color = b.dataset.c; mode = 'pen'; $$('.sw').forEach(y => y.classList.toggle('sel', y === b)); $$('.tool[data-t]').forEach(y => y.classList.remove('sel')); $('#stamps').classList.remove('show'); sfx.pop(); });
    $$('.tool').forEach(b => b.onclick = () => {
      sfx.pop();
      if (b.dataset.s) { size = +b.dataset.s; $$('.tool[data-s]').forEach(y => y.classList.toggle('sel', y === b)); if (mode === 'stamp') mode = 'pen'; return; }
      const t = b.dataset.t;
      if (t === 'clear') { x.fillStyle = '#fff'; x.fillRect(0, 0, r.width, r.height); store.set('drawing', null); sfx.splash(); return; }
      if (t === 'save') { const g = store.get('gallery', []); g.unshift(cv.toDataURL('image/jpeg', .6)); store.set('gallery', g.slice(0, 12)); toast('🖼️ Đã cất tranh vào Phòng tranh'); addStar(1, me.brain); Confetti.at(b, 30); return; }
      mode = t; $$('.tool[data-t]').forEach(y => y.classList.toggle('sel', y === b)); $('#stamps').classList.toggle('show', t === 'stamp');
    });
    $$('.st').forEach(b => b.onclick = () => { stamp = b.dataset.k; mode = 'stamp'; $$('.st').forEach(y => y.classList.toggle('sel', y === b)); sfx.pop(); });
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId); const [px, py] = pos(e); $('#stamps').classList.remove('show');
      if (mode === 'stamp' && stamp) { const s = size * 4 + 40; const im = stampImg(stamp); const d = () => x.drawImage(im, px - s / 2, py - s / 2, s, s); im.complete ? d() : im.onload = d; sfx.pop(); return; }
      last = [px, py]; dot(px, py);
    });
    cv.addEventListener('pointermove', e => { if (!last) return; const [px, py] = pos(e); line(last[0], last[1], px, py); last = [px, py]; });
    const up = () => { if (last) { last = null; try { store.set('drawing', cv.toDataURL('image/jpeg', .7)); } catch (e) {} } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    const stroke = () => { if (mode === 'erase') return '#fff'; if (color === 'rainbow') { hue = (hue + 4) % 360; return `hsl(${hue},90%,55%)`; } return color; };
    function dot(px, py) { x.fillStyle = stroke(); x.beginPath(); x.arc(px, py, (mode === 'erase' ? size * 2 : size) / 2, 0, 7); x.fill(); }
    function line(a, b, c, d) { x.strokeStyle = stroke(); x.lineWidth = mode === 'erase' ? size * 2 : size; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
    onLeave(up);
  } });

/* Tô màu tranh Việt: chạm vùng để đổ màu */
const PAGES = [
  { n: 'Đèn ông sao', svg: `<rect class="rg" x="0" y="0" width="400" height="400" fill="#fff"/><circle class="rg" cx="330" cy="70" r="40"/><path class="rg" d="M200 40 L236 140 L342 144 L258 208 L288 312 L200 252 L112 312 L142 208 L58 144 L164 140Z"/><path class="rg" d="M200 100 L220 160 L282 162 L232 198 L250 258 L200 222 L150 258 L168 198 L118 162 L180 160Z"/><rect class="rg" x="192" y="250" width="16" height="140"/><path class="rg" d="M112 312 Q96 340 112 368 Q128 340 112 312Z"/><path class="rg" d="M288 312 Q272 340 288 368 Q304 340 288 312Z"/><circle class="rg" cx="70" cy="60" r="16"/><circle class="rg" cx="40" cy="120" r="10"/>` },
  { n: 'Hoa sen', svg: `<rect class="rg" x="0" y="0" width="400" height="260" fill="#fff"/><rect class="rg" x="0" y="260" width="400" height="140" fill="#fff"/><ellipse class="rg" cx="90" cy="320" rx="80" ry="30"/><ellipse class="rg" cx="320" cy="340" rx="70" ry="26"/><rect class="rg" x="194" y="250" width="12" height="80"/><path class="rg" d="M200 260 Q130 230 120 150 Q170 180 200 260Z"/><path class="rg" d="M200 260 Q270 230 280 150 Q230 180 200 260Z"/><path class="rg" d="M200 260 Q150 180 200 70 Q250 180 200 260Z"/><path class="rg" d="M200 260 Q160 200 150 110 Q190 150 200 260Z"/><path class="rg" d="M200 260 Q240 200 250 110 Q210 150 200 260Z"/><circle class="rg" cx="330" cy="60" r="34"/><path class="rg" d="M40 80 q20 -30 40 0 q20 -30 40 0 q-40 30 -80 0Z"/>` },
  { n: 'Ngôi nhà quê', svg: `<rect class="rg" x="0" y="0" width="400" height="300" fill="#fff"/><rect class="rg" x="0" y="300" width="400" height="100" fill="#fff"/><circle class="rg" cx="70" cy="70" r="40"/><path class="rg" d="M60 200 L200 90 L340 200Z"/><rect class="rg" x="90" y="200" width="220" height="130"/><rect class="rg" x="175" y="250" width="50" height="80"/><rect class="rg" x="110" y="230" width="44" height="40"/><rect class="rg" x="246" y="230" width="44" height="40"/><path class="rg" d="M340 330 L350 220 Q330 180 360 160 Q390 180 370 220 L380 330Z"/><path class="rg" d="M250 40 q20 -20 40 0 q20 -20 40 0 q-40 25 -80 0Z"/>` },
  { n: 'Cá chép', svg: `<rect class="rg" x="0" y="0" width="400" height="400" fill="#fff"/><path class="rg" d="M80 200 Q160 100 270 170 Q290 200 270 230 Q160 300 80 200Z"/><path class="rg" d="M270 170 L360 110 Q340 200 360 290 L270 230 Q290 200 270 170Z"/><path class="rg" d="M160 140 Q190 90 230 150Z"/><path class="rg" d="M160 260 Q190 310 220 250Z"/><circle class="rg" cx="125" cy="190" r="12"/><path class="rg" d="M150 170 q15 30 0 60 q-15 -30 0 -60Z"/><circle class="rg" cx="60" cy="110" r="14"/><circle class="rg" cx="40" cy="70" r="9"/><path class="rg" d="M0 360 Q100 330 200 360 T400 360 V400 H0Z"/>` },
  { n: 'Thuyền trên sông', svg: `<rect class="rg" x="0" y="0" width="400" height="260" fill="#fff"/><path class="rg" d="M0 260 H400 V400 H0Z" fill="#fff"/><circle class="rg" cx="320" cy="80" r="40"/><path class="rg" d="M0 260 L80 150 L150 260Z"/><path class="rg" d="M110 260 L200 130 L290 260Z"/><rect class="rg" x="196" y="150" width="8" height="160"/><path class="rg" d="M204 160 L300 290 L204 290Z"/><path class="rg" d="M196 170 L120 290 L196 290Z"/><path class="rg" d="M90 300 H310 L280 350 H120Z"/>` },
  { n: 'Chú trâu', svg: `<rect class="rg" x="0" y="0" width="400" height="400" fill="#fff"/><ellipse class="rg" cx="220" cy="240" rx="120" ry="70"/><rect class="rg" x="140" y="290" width="26" height="80"/><rect class="rg" x="270" y="290" width="26" height="80"/><ellipse class="rg" cx="110" cy="190" rx="60" ry="52"/><path class="rg" d="M70 150 Q30 120 50 80 Q70 120 90 140Z"/><path class="rg" d="M150 150 Q190 120 170 80 Q150 120 130 140Z"/><ellipse class="rg" cx="100" cy="222" rx="34" ry="20"/><circle class="rg" cx="92" cy="180" r="8"/><circle class="rg" cx="130" cy="180" r="8"/><path class="rg" d="M340 220 Q370 260 360 300 L350 300 Q356 260 330 230Z"/><circle class="rg" cx="340" cy="70" r="36"/>` }
];
act({ id: 'colorbook', zone: 'A', brain: 'R', ic: '🎨', name: 'Tô màu tranh Việt', sub: 'Chạm vào vùng để tô',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const first = firstTime(me.id);
    function menu() {
      const done = store.get('pages', {});
      $('#app').innerHTML = `<div class="pages">${PAGES.map((p, k) => `<button class="pagebtn pop-in" style="animation-delay:${k * 60}ms" data-k="${k}"><svg viewBox="0 0 400 400">${p.svg.replace(/class="rg"/g, 'class="rg"')}</svg><span>${p.n}</span></button>`).join('')}</div>`;
      $$('.pagebtn').forEach(b => { const fills = done[b.dataset.k] || []; $$('.rg', b).forEach((r, i) => r.style.fill = fills[i] || '#fff'); b.onclick = () => page(+b.dataset.k); });
    }
    function page(k) {
      const P = PAGES[k]; let color = PAL[0]; const done = store.get('pages', {});
      $('#app').innerHTML = `<div class="paint cb"><div class="ptools"><div class="palette v">${PAL.map((c, i) => `<button class="sw ${i ? '' : 'sel'}" data-c="${c}" style="background:${c}"></button>`).join('')}</div></div>
        <div class="pcanvas svgbox"><svg viewBox="0 0 400 400" id="cbsvg">${P.svg}</svg></div>
        <div class="ptools right"><button class="tool" id="back">📚</button><button class="tool" id="reset">🗑️</button><button class="tool" id="ok">✅</button></div></div>`;
      const rgs = $$('#cbsvg .rg'); const fills = done[k] || [];
      rgs.forEach((r, i) => { r.style.fill = fills[i] || '#fff'; r.onclick = () => { Hand.stop(); r.style.fill = color; fills[i] = color; done[k] = fills; store.set('pages', done); sfx.pop(); r.classList.remove('flash'); void r.getBBox(); r.classList.add('flash'); }; });
      $$('.sw').forEach(b => b.onclick = () => { color = b.dataset.c; $$('.sw').forEach(y => y.classList.toggle('sel', y === b)); sfx.pop(); });
      $('#back').onclick = menu; $('#reset').onclick = () => { rgs.forEach(r => r.style.fill = '#fff'); done[k] = []; store.set('pages', done); };
      $('#ok').onclick = () => { sfx.win(); Confetti.burst(); addStar(2, me.brain); stat(me.id, true); setTimeout(() => alive(tok) && menu(), 1200); };
      if (first) setTimeout(() => { if (!alive(tok)) return; Hand.tap(rgs[2], 2); }, 600);
    }
    menu();
  } });

/* Đàn vui: chơi tự do, chơi theo bài, nghe và đánh lại */
const KEYS = [['Đô', 523.25, '#e63946', '🐓'], ['Rê', 587.33, '#fb8500', '🐃'], ['Mi', 659.25, '#ffb703', '🐥'], ['Fa', 698.46, '#52b788', '🐸'], ['Son', 783.99, '#219ebc', '🐟'], ['La', 880, '#4361ee', '🐦'], ['Si', 987.77, '#8e44ad', '🦋'], ['Đố', 1046.5, '#ff8fab', '⭐']];
// giai điệu dân gian, đã hết bản quyền (chỉ có nốt, không có lời)
const SONGS = [{ n: 'Kìa con bướm vàng', ic: '🦋', s: [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4, 4, 5, 4, 3, 2, 0, 4, 5, 4, 3, 2, 0, 0, 4, 0, 0, 4, 0] },
  { n: 'Ngôi sao nhỏ', ic: '⭐', s: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0, 4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 2, 1, 0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
  { n: 'Lên xuống cầu thang', ic: '🪜', s: [0, 1, 2, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3, 2, 1, 0] }];
act({ id: 'music', zone: 'A', brain: 'R', ic: '🎹', name: 'Đàn vui', sub: 'Gõ đàn, chơi bài, nhớ giai điệu',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    $('#app').innerHTML = `<div class="music">
      <div class="modes"><button class="btn sel" data-m="free">🎶</button>${SONGS.map((s, k) => `<button class="btn" data-m="song${k}">${s.ic}</button>`).join('')}<button class="btn" data-m="simon">🧠🔁</button></div>
      <div class="stage" id="stage">${Mascot.html()}<div class="notes" id="notes"></div></div>
      <div class="xylo">${KEYS.map((k, i) => `<button class="bar" data-i="${i}" style="--c:${k[2]};--h:${100 - i * 6}%"><span class="ani">${k[3]}</span><b>${k[0]}</b></button>`).join('')}</div></div>`;
    const bars = $$('.bar'); let mode = 'free', song = null, pos = 0, seq = [], inp = 0, busy = false;
    const flash = i => { const b = bars[i]; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); note(KEYS[i][1]);
      const n = document.createElement('span'); n.className = 'fly'; n.textContent = pick(['♪', '♫', '♬']); n.style.color = KEYS[i][2]; n.style.left = (8 + i * 12) + '%'; $('#notes').appendChild(n); setTimeout(() => n.remove(), 1500); Mascot.mood('happy'); };
    const guide = () => { bars.forEach(b => b.classList.remove('next')); if (song && pos < song.s.length) bars[song.s[pos]].classList.add('next'); };
    const play = async (list, gap = 520) => { busy = true; for (const i of list) { if (!alive(tok) || mode !== 'simon') break; flash(i); await sleep(gap); } busy = false; };
    const simonNext = async () => { seq.push(rnd(0, 5)); inp = 0; await sleep(700); await play(seq); };
    $$('.modes .btn').forEach(b => b.onclick = () => {
      $$('.modes .btn').forEach(y => y.classList.toggle('sel', y === b)); mode = b.dataset.m; song = null; seq = []; bars.forEach(x => x.classList.remove('next'));
      if (mode.startsWith('song')) { song = SONGS[+mode.slice(4)]; pos = 0; guide(); Hand.tap(bars[song.s[0]], 2); }
      if (mode === 'simon') simonNext();
    });
    bars.forEach(b => b.addEventListener('pointerdown', async () => {
      const i = +b.dataset.i; Hand.stop(); if (busy) return; flash(i);
      if (song) { if (i === song.s[pos]) { pos++; if (pos >= song.s.length) { song = null; bars.forEach(x => x.classList.remove('next')); sfx.win(); Confetti.burst(); addStar(3, me.brain); stat(me.id, true); toast('🎉 Bé chơi hết bài rồi!'); } else guide(); } }
      else if (mode === 'simon' && seq.length) {
        if (i === seq[inp]) { inp++; if (inp === seq.length) { addStar(1, me.brain); Confetti.at($('#stage'), 30); if (seq.length >= 8) { toast('🧠 Trí nhớ siêu quá!'); stat(me.id, true); seq = []; } simonNext(); } }
        else { sfx.bad(); Mascot.mood('sad'); stat(me.id, false); const l = seq.length; toast(`🔁 Nhớ được ${l - 1} nốt`); seq = seq.slice(0, 0); await sleep(900); simonNext(); }
      }
    }));
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.sweep(bars.slice(0, 5)), 600);
  } });

/* Pha màu */
const MIX = [['#e63946', '#ffb703', '#fb8500'], ['#219ebc', '#ffb703', '#52b788'], ['#e63946', '#219ebc', '#8e44ad'], ['#e63946', '#ffffff', '#ff8fab'], ['#212529', '#ffffff', '#adb5bd'], ['#219ebc', '#ffffff', '#a2d2ff'], ['#52b788', '#ffb703', '#b5e48c'], ['#e63946', '#52b788', '#8d5524']];
const blob = c => `<span class="blob" style="--c:${c}"></span>`;
act({ id: 'mix', zone: 'A', brain: 'R', ic: '🧪', name: 'Pha màu kỳ diệu', sub: 'Trộn hai màu ra màu gì?',
  run() {
    runQuiz(this, { rounds: 8, make(i) {
      const m = pick(MIX); const rev = i >= 4 && Math.random() < .5;
      const others = shuffle(['#e63946', '#fb8500', '#ffb703', '#52b788', '#219ebc', '#8e44ad', '#ff8fab', '#8d5524', '#adb5bd', '#a2d2ff', '#b5e48c']);
      if (rev) { // cam = đỏ + ?
        const opts = shuffle([m[1], ...others.filter(c => c !== m[1] && c !== m[0] && c !== m[2]).slice(0, 2)]);
        return { q: `${blob(m[2])} = ${blob(m[0])} + <span class="qmark">?</span>`, tip: 'Màu này pha từ màu đỏ… với màu gì?', options: opts.map(c => ({ html: blob(c), ok: c === m[1] })) };
      }
      const opts = shuffle([m[2], ...others.filter(c => !m.includes(c)).slice(0, 2)]);
      return { q: `<span class="pot l">${blob(m[0])}</span> + <span class="pot r">${blob(m[1])}</span> = <span class="qmark">?</span>`, tip: 'Trộn hai màu này được màu gì?',
        options: opts.map(c => ({ html: blob(c), ok: c === m[2] })), after: async ok => { if (ok) { $('.qpic').classList.add('mixing'); await sleep(700); } } };
    } });
  } });

/* Vẽ đối xứng: tô nửa phải giống nửa trái như soi gương */
act({ id: 'mirror', zone: 'A', brain: 'R', ic: '🦋', name: 'Hình đối xứng', sub: 'Tô nửa còn lại như soi gương',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([[4, 4, 1], [4, 4, 2], [6, 5, 2], [6, 5, 3], [6, 6, 3], [8, 6, 3]], [[6, 5, 2], [6, 6, 3], [8, 6, 3], [8, 7, 3]], [[8, 6, 3], [8, 8, 3], [10, 8, 4], [10, 10, 4]]);
    function level() {
      const [C, R, nc] = LV[lv]; const H = C / 2; const cols = sample(['#e63946', '#ffb703', '#219ebc', '#52b788', '#8e44ad', '#ff8fab'], nc);
      let left; do { left = Array.from({ length: R * H }, () => Math.random() < .5 ? rnd(0, nc - 1) : -1); } while (left.filter(v => v >= 0).length < R);
      const want = (x, y) => left[y * H + (C - 1 - x)]; const mine = {};
      let cur = 0;
      $('#app').innerHTML = `<div class="quiz mirr">${topBar('🦋 ◀️|▶️', `Màn ${lv + 1}/${LV.length}: tô bên phải giống bên trái`)}
        <div class="grid sym" style="--n:${C};--r:${R}">${Array.from({ length: C * R }, (_, k) => { const x = k % C, y = (k / C) | 0;
          return x < H ? `<div class="cell fixed" style="${left[y * H + x] >= 0 ? 'background:' + cols[left[y * H + x]] : ''}"></div>` : `<div class="cell m" data-x="${x}" data-y="${y}"></div>`; }).join('')}<div class="axis"></div></div>
        <div class="palette">${cols.map((c, k) => `<button class="sw ${k ? '' : 'sel'}" data-c="${k}" style="background:${c}"></button>`).join('')}<button class="sw er" data-c="-1">🧽</button></div></div>`;
      $$('.sw').forEach(b => b.onclick = () => { cur = +b.dataset.c; $$('.sw').forEach(x => x.classList.toggle('sel', x === b)); sfx.pop(); });
      const cells = $$('.cell.m');
      const check = () => cells.every(e => { const x = +e.dataset.x, y = +e.dataset.y; return (mine[x + ',' + y] ?? -1) === want(x, y); });
      $('#hintBtn').onclick = () => { const e = cells.find(e => { const x = +e.dataset.x, y = +e.dataset.y; return (mine[x + ',' + y] ?? -1) !== want(x, y); }); if (e) { const w = want(+e.dataset.x, +e.dataset.y); Hand.tap(w === cur ? e : $(`.sw[data-c="${w}"]`), 2); } };
      if (first && lv === 0) setTimeout(() => { if (!alive(tok)) return; const e = cells.find(e => want(+e.dataset.x, +e.dataset.y) === 0); Hand.tap(e, 3); }, 700);
      cells.forEach(e => e.onclick = async () => {
        Hand.stop(); const key = e.dataset.x + ',' + e.dataset.y; mine[key] = (mine[key] ?? -1) === cur ? -1 : cur; e.style.background = mine[key] >= 0 ? cols[mine[key]] : ''; sfx.pop();
        e.classList.remove('pop-in'); void e.offsetWidth; e.classList.add('pop-in');
        if (check()) { $('.grid.sym').classList.add('done'); sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1500); if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level(); }
      });
    }
    level();
  } });
