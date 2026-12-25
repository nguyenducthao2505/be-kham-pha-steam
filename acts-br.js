/* ===== Đợt C – Trí não & Kỹ năng: Xe kẹt, Tranh ẩn, Nối ống nước, Ô nhớ phát sáng, Tập trung, Kỹ năng sống ===== */

/* ---------- 1. GIẢI CỨU XE ĐỎ (Rush Hour) ---------- */
act({ id: 'rushhour', zone: 'B', brain: 'L', ages: [1, 3], ic: '🚗', name: 'Giải cứu xe đỏ', sub: 'Đẩy xe khác để xe đỏ ra khỏi bãi',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([[2, 4], [3, 5], [4, 6]], [[4, 6], [5, 8], [6, 10], [8, 12]], [[6, 9], [8, 12], [10, 15], [12, 20], [14, 26]]);
    const N = 6, COL = ['#ffb703', '#219ebc', '#52b788', '#8e44ad', '#fb8500', '#ff8fab', '#06d6a0', '#577590', '#bc6c25', '#3a86ff', '#9b5de5', '#00bbf9'];
    const key = cs => cs.map(c => c.h ? c.x : c.y).join(',');
    const occ = cs => { const g = Array(N * N).fill(-1); cs.forEach((c, i) => { for (let k = 0; k < c.l; k++) g[(c.y + (c.h ? 0 : k)) * N + c.x + (c.h ? k : 0)] = i; }); return g; };
    const solve = (cs0, limit = 60) => { /* BFS – trả số bước ít nhất (mỗi lần trượt 1 xe tính 1 bước) */
      const start = cs0.map(c => ({ ...c })), seen = new Set([key(start)]); let fr = [start];
      for (let d = 0; d <= limit && fr.length; d++) {
        const nx = [];
        for (const cs of fr) { if (cs[0].x + cs[0].l === N) return d; const g = occ(cs);
          cs.forEach((c, i) => { for (const s of [-1, 1]) { for (let t = 1; t < N; t++) { const p = c.h ? c.x + s * t : c.y + s * t; const lead = s < 0 ? p : p + c.l - 1; if (lead < 0 || lead >= N) break;
            const cell = c.h ? c.y * N + lead : lead * N + c.x; if (g[cell] !== -1 && g[cell] !== i) break;
            const n2 = cs.map(q => ({ ...q })); if (c.h) n2[i].x = p; else n2[i].y = p; const k = key(n2); if (!seen.has(k)) { seen.add(k); nx.push(n2); } } } }); }
        fr = nx; if (seen.size > 60000) return -1;
      }
      return -1; };
    const gen = (lo, hi) => {
      for (let tries = 0; tries < 400; tries++) {
        const cs = [{ x: rnd(0, 1), y: 2, l: 2, h: true }]; const want = rnd(4, byAge(6, 9, 12));
        for (let a = 0; a < 80 && cs.length < want; a++) { const h = Math.random() < .5, l = Math.random() < .3 ? 3 : 2, x = rnd(0, h ? N - l : N - 1), y = rnd(0, h ? N - 1 : N - l);
          if (h && y === 2) continue; const c = { x, y, l, h }; const g = occ(cs); let ok = true; for (let k = 0; k < l; k++) if (g[(y + (h ? 0 : k)) * N + x + (h ? k : 0)] !== -1) ok = false; if (ok) cs.push(c); }
        const m = solve(cs, hi + 2); if (m >= lo && m <= hi + 2) return { cs, m };
      }
      return { cs: [{ x: 0, y: 2, l: 2, h: true }, { x: 3, y: 1, l: 3, h: false }], m: 2 };
    };
    function level() {
      const [lo, hi] = LV[lv]; const { cs, m: best } = gen(lo, hi); let moves = 0;
      $('#app').innerHTML = `<div class="quiz">${topBar('🚗 ➜ 🚪', `Màn ${lv + 1}/${LV.length}: kéo các xe trượt dọc hoặc ngang để xe đỏ chạy ra cửa bên phải`)}
        <div class="hudbar"><span>👣 <b id="rhm">0</b></span><span>🏅 Giỏi nhất: ${best} bước</span><button class="rhre">🔄 Làm lại</button></div>
        <div class="rhb"><div class="rhgrid">${'<i></i>'.repeat(36)}</div><div class="rhexit">🚪</div></div></div>`;
      const B = $('.rhb'), init = cs.map(c => ({ ...c }));
      const draw = () => { $$('.rhcar', B).forEach(e => e.remove()); cs.forEach((c, i) => { const e = document.createElement('div'); e.className = 'rhcar' + (i ? '' : ' red') + (c.h ? ' h' : ' v'); e.dataset.i = i;
        e.style.cssText = `left:${c.x / N * 100}%;top:${c.y / N * 100}%;width:${(c.h ? c.l : 1) / N * 100}%;height:${(c.h ? 1 : c.l) / N * 100}%;--c:${COL[(i - 1) % COL.length]}`;
        e.innerHTML = i ? `<span>${c.l === 3 ? (c.h ? '🚌' : '🚚') : (c.h ? '🚙' : '🚕')}</span>` : '<span>🚗</span>'; B.appendChild(e); bind(e); }); };
      const bind = e => { e.addEventListener('pointerdown', ev => { Hand.stop(); ev.preventDefault(); e.setPointerCapture(ev.pointerId); const i = +e.dataset.i, c = cs[i], r = B.getBoundingClientRect(), cell = r.width / N;
        const g = occ(cs); let mn = c.h ? c.x : c.y, mx = mn; while (mn - 1 >= 0 && g[c.h ? c.y * N + mn - 1 : (mn - 1) * N + c.x] === -1) mn--; while (mx + c.l < N && g[c.h ? c.y * N + mx + c.l : (mx + c.l) * N + c.x] === -1) mx++;
        if (i === 0 && mx + c.l === N) mx = N; /* xe đỏ được chạy hẳn ra cửa */
        const s0 = c.h ? ev.clientX : ev.clientY, p0 = c.h ? c.x : c.y; e.classList.add('drag');
        const mv = m => { const p = Math.max(mn, Math.min(mx, p0 + ((c.h ? m.clientX : m.clientY) - s0) / cell)); e.style[c.h ? 'left' : 'top'] = p / N * 100 + '%'; };
        const up = async m => { e.removeEventListener('pointermove', mv); e.removeEventListener('pointerup', up); e.classList.remove('drag');
          const p = Math.max(mn, Math.min(mx, Math.round(p0 + ((c.h ? m.clientX : m.clientY) - s0) / cell))); if (p !== p0) { moves++; $('#rhm').textContent = moves; tone([520 + p * 40], .05, 'triangle', .06); }
          if (c.h) c.x = Math.min(p, N - c.l + (i === 0 ? c.l : 0)); else c.y = p;
          if (i === 0 && c.x + c.l >= N) { c.x = N; e.style.left = '100%'; e.classList.add('out'); sfx.win(); Confetti.at(e, 50); const good = moves <= best + 2; stat(me.id, good); addStar(good ? 3 : 2, me.brain);
            toast(good ? `🏆 Tuyệt! ${moves} bước` : `🎉 Xe đỏ ra rồi! ${moves} bước`); await sleep(1600); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); return; }
          draw(); };
        e.addEventListener('pointermove', mv); e.addEventListener('pointerup', up); }); };
      $('.rhre').onclick = () => { cs.splice(0, cs.length, ...init.map(c => ({ ...c }))); moves = 0; $('#rhm').textContent = 0; draw(); };
      $('#hintBtn').onclick = () => { /* tìm bước đầu của lời giải ngắn nhất */
        const start = cs.map(c => ({ ...c })), seen = new Map([[key(start), null]]); let fr = [start], goal = null;
        while (fr.length && !goal) { const nx = []; for (const s of fr) { if (s[0].x + s[0].l >= N) { goal = s; break; } const g = occ(s);
          s.forEach((c, i) => { for (const d of [-1, 1]) for (let t = 1; t < N; t++) { const p = c.h ? c.x + d * t : c.y + d * t, lead = d < 0 ? p : p + c.l - 1; if (lead < 0 || lead >= N) break; const cell = c.h ? c.y * N + lead : lead * N + c.x; if (g[cell] !== -1 && g[cell] !== i) break;
            const n2 = s.map(q => ({ ...q })); if (c.h) n2[i].x = p; else n2[i].y = p; const k = key(n2); if (!seen.has(k)) { seen.set(k, [key(s), i]); nx.push(n2); } } }); } fr = nx; if (seen.size > 80000) break; }
        if (!goal) return; let k = key(goal), stepI = null; while (seen.get(k) && seen.get(k)[0] !== key(start)) k = seen.get(k)[0]; if (seen.get(k)) stepI = seen.get(k)[1];
        const el = $$('.rhcar', B)[stepI]; if (el) { el.classList.add('rhhint'); setTimeout(() => el.classList.remove('rhhint'), 1800); Voice.say('Thử đẩy chiếc xe đang nhấp nháy nhé!'); } };
      draw(); if (first && lv === 0) Voice.say('Kéo các xe sang bên để mở đường cho xe đỏ chạy ra cửa nhé!');
    }
    level();
  } });

/* ---------- 2. TRANH ẨN (Nonogram) ---------- */
const NONO = [
  ['Trái tim', '❤️', '#e63946', ['01010', '11111', '11111', '01110', '00100']],
  ['Ngôi nhà', '🏠', '#bc6c25', ['00100', '01110', '11111', '01010', '01110']],
  ['Ngôi sao', '⭐', '#ffb703', ['00100', '11111', '01110', '01010', '10001']],
  ['Cái ô', '☂️', '#8e44ad', ['01110', '11111', '00100', '00100', '01100']],
  ['Con cá', '🐟', '#219ebc', ['00000', '10110', '11111', '10110', '00000']],
  ['Cái cây', '🌳', '#52b788', ['01110', '11111', '11111', '00100', '00100']],
  ['Con mèo', '🐱', '#fb8500', ['100001', '110011', '111111', '101101', '111111', '011110']],
  ['Thuyền buồm', '⛵', '#3a86ff', ['000100', '001100', '011100', '000100', '111111', '011110']],
  ['Bông hoa', '🌸', '#ff6fae', ['010010', '111111', '011110', '111111', '010010', '001100']],
  ['Quả táo', '🍎', '#e63946', ['000100', '001000', '011110', '111111', '111111', '011110']],
  ['Ô tô', '🚗', '#e76f51', ['0000000', '0011100', '0111110', '1111111', '1111111', '0100010', '0000000']],
  ['Con rùa', '🐢', '#2a9d8f', ['0000000', '0011100', '0111110', '1111111', '0111110', '0101010', '0000000']],
  ['Ngôi nhà Tết', '🏮', '#d62828', ['0001000', '0011100', '0111110', '1111111', '0111110', '0011100', '0001000']]
];
act({ id: 'nonogram', zone: 'B', brain: 'L', ages: [2, 3], ic: '🖼️', name: 'Tranh ẩn bí mật', sub: 'Đọc số gợi ý, tô ô để hiện bức tranh',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0;
    const pool = NONO.filter(p => p[3].length <= byAge(5, 6, 7) && p[3].length >= byAge(5, 5, 6)); const LV = shuffle(pool).slice(0, 4);
    const clue = a => { const r = []; let n = 0; a.forEach(v => { if (v) n++; else if (n) { r.push(n); n = 0; } }); if (n) r.push(n); return r.length ? r : [0]; };
    function level() {
      const [nm, ic, col, rows] = LV[lv], N = rows.length, P = rows.map(r => [...r].map(Number)), st = P.map(r => r.map(() => 0)); let mode = 1;
      const rc = P.map(clue), cc = P[0].map((_, x) => clue(P.map(r => r[x])));
      $('#app').innerHTML = `<div class="quiz">${topBar('🖼️ ❓', `Tranh ${lv + 1}/${LV.length}: số ở đầu hàng và đầu cột cho biết có bao nhiêu ô liền nhau cần tô`)}
        <div class="nnwrap"><div class="nn" style="--n:${N}"><div class="nnc0"></div>${cc.map(c => `<div class="nncc">${c.map(v => `<b>${v}</b>`).join('')}</div>`).join('')}
        ${P.map((r, y) => `<div class="nnrc">${rc[y].map(v => `<b>${v}</b>`).join('')}</div>${r.map((_, x) => `<div class="nnx" data-x="${x}" data-y="${y}"></div>`).join('')}`).join('')}</div>
        <div class="nnside"><button class="nnm on" data-m="1">🖌️ Tô</button><button class="nnm" data-m="2">✖️ Đánh dấu trống</button><div class="nnprev"></div></div></div></div>`;
      const cells = $$('.nnx'); let drag = null;
      const set = (c, v) => { const x = +c.dataset.x, y = +c.dataset.y; if (st[y][x] === v) return; st[y][x] = v; c.className = 'nnx' + (v === 1 ? ' f' : v === 2 ? ' m' : ''); tone([400 + (v === 1 ? 200 : 0)], .03, 'sine', .05); check(); };
      const lineOk = () => { $$('.nnrc').forEach((e, y) => e.classList.toggle('ok', P[y].every((v, x) => (st[y][x] === 1) === !!v)));
        $$('.nncc').forEach((e, x) => e.classList.toggle('ok', P.every((r, y) => (st[y][x] === 1) === !!r[x]))); };
      const check = async () => { lineOk(); $('.nnprev').innerHTML = st.map(r => `<div>${r.map(v => `<i class="${v === 1 ? 'f' : ''}"></i>`).join('')}</div>`).join('');
        if (!P.every((r, y) => r.every((v, x) => (st[y][x] === 1) === !!v))) return;
        cells.forEach(c => c.classList.add('done')); $('.nn').style.setProperty('--col', col); sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain);
        $('.nnprev').innerHTML = `<div class="nnreveal">${ic}<small>${nm}</small></div>`; Voice.say('Đúng rồi! Bức tranh là ' + nm.toLowerCase() + '!'); await sleep(2200); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); };
      $('.nn').addEventListener('pointerdown', e => { const c = e.target.closest('.nnx'); if (!c) return; Hand.stop(); e.preventDefault(); const x = +c.dataset.x, y = +c.dataset.y; drag = st[y][x] === mode ? 0 : mode; set(c, drag); });
      $('.nn').addEventListener('pointermove', e => { if (drag === null) return; const u = document.elementFromPoint(e.clientX, e.clientY); const c = u && u.closest('.nnx'); if (c) set(c, drag); });
      addEventListener('pointerup', () => drag = null);
      $$('.nnm').forEach(b => b.onclick = () => { mode = +b.dataset.m; $$('.nnm').forEach(q => q.classList.toggle('on', q === b)); sfx.pop(); });
      $('#hintBtn').onclick = () => { const wrong = []; P.forEach((r, y) => r.forEach((v, x) => { if ((st[y][x] === 1) !== !!v) wrong.push([x, y, v]); })); if (!wrong.length) return; const [x, y, v] = pick(wrong); const c = cells[y * N + x]; set(c, v ? 1 : 2); c.classList.add('hint'); };
      check(); if (lv === 0 && firstTime(me.id)) Voice.say('Hàng có số năm thì tô cả năm ô. Số không thì để trống cả hàng.');
    }
    level();
  } });

/* ---------- 3. NỐI ỐNG NƯỚC ---------- */
act({ id: 'pipes', zone: 'E', brain: 'L', ic: '🚰', name: 'Nối ống nước', sub: 'Xoay ống cho nước chảy tới cây',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const LV = byAge([3, 3, 4, 4], [4, 4, 5, 5], [5, 5, 6, 6, 7]);
    const D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; /* trên phải dưới trái = bit 1 2 4 8 */
    const rot = m => ((m << 1) | (m >> 3)) & 15;
    const svg = m => { const arm = [[50, 0], [100, 50], [50, 100], [0, 50]]; let p = ''; for (let i = 0; i < 4; i++) if (m & (1 << i)) p += `<line x1="50" y1="50" x2="${arm[i][0]}" y2="${arm[i][1]}"/>`;
      return `<svg viewBox="0 0 100 100"><g class="pp0">${p}<circle cx="50" cy="50" r="13"/></g><g class="pp1">${p}<circle cx="50" cy="50" r="8"/></g></svg>`; };
    function level() {
      const N = LV[lv], M = Array(N * N).fill(0), seen = new Set([0]), stk = [0];
      while (stk.length) { const c = stk[stk.length - 1], x = c % N, y = (c / N) | 0; const nb = D.map((d, i) => [i, x + d[0], y + d[1]]).filter(([, a, b]) => a >= 0 && b >= 0 && a < N && b < N && !seen.has(b * N + a));
        if (!nb.length || (stk.length > 2 && Math.random() < .18)) { stk.pop(); if (!nb.length) continue; else continue; } const [i, a, b] = pick(nb), n = b * N + a; M[c] |= 1 << i; M[n] |= 1 << ((i + 2) % 4); seen.add(n); stk.push(n); }
      for (let c = 0; c < N * N; c++) if (!seen.has(c)) { const x = c % N, y = (c / N) | 0; const nb = D.map((d, i) => [i, x + d[0], y + d[1]]).filter(([, a, b]) => a >= 0 && b >= 0 && a < N && b < N && seen.has(b * N + a)); if (nb.length) { const [i, a, b] = pick(nb); M[c] |= 1 << i; M[b * N + a] |= 1 << ((i + 2) % 4); seen.add(c); } else c = -1; }
      const goal = N * N - 1; M[0] |= 8; M[goal] |= 2; const cur = M.map(m => { let r = m; for (let k = rnd(0, 3); k > 0; k--) r = rot(r); return r; }); let turns = 0;
      $('#app').innerHTML = `<div class="quiz">${topBar('🚰 ➜ 🌱', `Màn ${lv + 1}/${LV.length}: chạm vào ống để xoay. Nối nước từ vòi tới cây xanh`)}
        <div class="pphud"><span>🔄 <b id="ppt">0</b></span></div><div class="ppb" style="--n:${N}"><div class="pptap">🚰</div><div class="ppplant">🌱</div>${cur.map((m, i) => `<div class="ppc" data-i="${i}">${svg(m)}</div>`).join('')}</div></div>`;
      const cells = $$('.ppc');
      const flow = () => { const wet = new Set(); if (cur[0] & 8) { wet.add(0); const q = [0]; while (q.length) { const c = q.shift(), x = c % N, y = (c / N) | 0; for (let i = 0; i < 4; i++) if (cur[c] & (1 << i)) { const a = x + D[i][0], b = y + D[i][1]; if (a < 0 || b < 0 || a >= N || b >= N) continue; const n = b * N + a; if (!wet.has(n) && cur[n] & (1 << ((i + 2) % 4))) { wet.add(n); q.push(n); } } } }
        cells.forEach((c, i) => c.classList.toggle('wet', wet.has(i))); return wet; };
      const fix0 = () => { /* giữ cửa vào/ra sau khi xoay: so khớp mặt nạ gốc */ };
      cells.forEach((c, i) => { c.innerHTML = svg(cur[i]); c.onclick = async () => { Hand.stop(); cur[i] = rot(cur[i]); turns++; $('#ppt').textContent = turns; c.innerHTML = svg(cur[i]); c.classList.remove('spin'); void c.offsetWidth; c.classList.add('spin'); tone([480 + (i % 7) * 40], .04, 'triangle', .06);
        const w = flow(); if (w.has(goal) && cur[goal] & 2 && cur[0] & 8) { $('.ppplant').textContent = '🌻'; $('.ppb').classList.add('done'); sfx.win(); Confetti.at($('.ppplant'), 50); stat(me.id, true); addStar(2, me.brain); Voice.say('Nước chảy tới rồi, cây nở hoa!'); await sleep(1800); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); } }; });
      $('#hintBtn').onclick = () => { const bad = cur.map((m, i) => i).filter(i => cur[i] !== M[i]); if (!bad.length) return; const i = bad[0]; Hand.tap(cells[i], 1); };
      flow(); void fix0;
    }
    level();
  } });

/* ---------- 4. Ô NHỚ PHÁT SÁNG (trí nhớ không gian) ---------- */
act({ id: 'spatial', zone: 'B', brain: 'R', ic: '✨', name: 'Ô nhớ phát sáng', sub: 'Nhớ thứ tự các ô sáng rồi chạm lại',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const N = byAge(3, 3, 4); let len = byAge(2, 3, 3), lives = 3, best = 0;
    const NOTE = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319, 1397, 1568, 1760, 1976, 2093, 2349];
    $('#app').innerHTML = `<div class="quiz">${topBar('✨ 🧠', 'Xem các ô sáng lần lượt, rồi chạm lại đúng thứ tự')}<div class="sphud"><span>📏 Độ dài: <b id="spl">${len}</b></span><span id="splv">❤️❤️❤️</span><span>🏆 <b id="spb">0</b></span></div>
      <div class="spg" style="--n:${N}">${Array.from({ length: N * N }, (_, i) => `<div class="spc" data-i="${i}" style="--h:${i * 360 / (N * N)}"></div>`).join('')}</div><div class="spmsg"></div></div>`;
    const cells = $$('.spc'), msg = $('.spmsg'); let seq = [], pos = 0, input = false;
    const flash = async (i, ms = 480) => { cells[i].classList.add('on'); tone([NOTE[i]], .25, 'sine', .12); await sleep(ms); cells[i].classList.remove('on'); };
    const round = async () => { input = false; seq = []; while (seq.length < len) { const i = rnd(0, N * N - 1); if (seq[seq.length - 1] !== i) seq.push(i); } msg.textContent = '👀 Nhìn kỹ nhé…'; await sleep(800);
      for (const i of seq) { if (!alive(tok)) return; await flash(i, Math.max(300, 560 - len * 25)); await sleep(160); } msg.textContent = '👆 Đến lượt bé!'; pos = 0; input = true; };
    cells.forEach((c, i) => c.addEventListener('pointerdown', async () => { if (!input) return; flash(i, 220);
      if (i !== seq[pos]) { input = false; lives--; sfx.bad(); $('#splv').textContent = '❤️'.repeat(lives) + '🤍'.repeat(3 - lives); cells[seq[pos]].classList.add('want'); await sleep(900); cells.forEach(q => q.classList.remove('want')); stat(me.id, false);
        if (lives <= 0) { finish(me, best, Math.max(best, 1)); return; } len = Math.max(2, len - 1); $('#spl').textContent = len; round(); return; }
      if (++pos === seq.length) { input = false; sfx.ok(); best = Math.max(best, len); $('#spb').textContent = best; stat(me.id, true); addStar(len >= 5 ? 2 : 1, me.brain); msg.textContent = ['🎉 Giỏi quá!', '🌟 Trí nhớ siêu đỉnh!', '👏 Chính xác!'][rnd(0, 2)];
        len++; $('#spl').textContent = len; await sleep(900); if (alive(tok)) round(); } }));
    $('#hintBtn').onclick = () => { if (input) Hand.tap(cells[seq[pos]], 1); };
    round();
  } });

/* ---------- 5. TẬP TRUNG: bắt cá vàng – né cá nóc, và màu của chữ ---------- */
act({ id: 'focus', zone: 'B', brain: 'L', ic: '🎯', name: 'Siêu tập trung', sub: 'Chạm đúng, kiềm chế không chạm sai',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let part = 0, hit = 0, miss = 0, fa = 0;
    const PARTS = AGE() > 1 ? ['gonogo', 'stroop'] : ['gonogo', 'gonogo2'];
    const begin = () => { const p = PARTS[part]; if (p === 'stroop') stroop(); else gonogo(p === 'gonogo2'); };
    function gonogo(rev) {
      const T = rev ? ['🐞', 'bọ rùa'] : ['🐠', 'cá vàng'], F = rev ? ['🐝', 'con ong'] : ['🐡', 'cá nóc'], OTH = rev ? ['🦋'] : ['🦑'];
      let n = 0; const TOT = byAge(16, 20, 24), life = byAge(1500, 1250, 1000);
      $('#app').innerHTML = `<div class="quiz">${topBar(`${T[0]} ✅ ${F[0]} ❌`, `Phần ${part + 1}/${PARTS.length}: chạm thật nhanh vào ${T[1]} ${T[0]}. Không chạm ${F[1]} ${F[0]}${rev ? '' : ' hay mực ' + OTH[0]}!`)}<div class="fchud"><span>✅ <b id="fch">0</b></span><span>❌ <b id="fcf">0</b></span></div><div class="fcsea ${rev ? 'grass' : ''}"></div></div>`;
      const sea = $('.fcsea'); Voice.say(`Chạm vào ${T[1]}, không chạm ${F[1]} nhé!`);
      const spawn = async () => { if (!alive(tok)) return; if (n >= TOT) { await sleep(800); if (!alive(tok)) return; part++; if (part >= PARTS.length) end(); else begin(); return; }
        n++; const r = Math.random(), k = r < .6 ? 'T' : r < .9 ? 'F' : 'O'; const e = document.createElement('div'); e.className = 'fci'; e.textContent = k === 'T' ? T[0] : k === 'F' ? F[0] : OTH[0];
        e.style.left = rnd(5, 85) + '%'; e.style.top = rnd(8, 78) + '%'; sea.appendChild(e); let done = false;
        e.addEventListener('pointerdown', () => { if (done) return; done = true; if (k === 'T') { hit++; e.classList.add('ok'); sfx.ok(); $('#fch').textContent = hit; } else { fa++; e.classList.add('bad'); sfx.bad(); $('#fcf').textContent = fa; } setTimeout(() => e.remove(), 300); });
        await sleep(life); if (!done) { done = true; if (k === 'T') miss++; e.classList.add('gone'); setTimeout(() => e.remove(), 300); }
        await sleep(rnd(150, 450)); spawn(); };
      setTimeout(spawn, 1500);
    }
    function stroop() {
      const C = [['ĐỎ', '#e63946', 'đỏ'], ['XANH', '#219ebc', 'xanh'], ['VÀNG', '#f4b400', 'vàng'], ['TÍM', '#8e44ad', 'tím']]; let n = 0; const TOT = byAge(8, 10, 14);
      $('#app').innerHTML = `<div class="quiz">${topBar('🎨 ≠ 🔤', `Phần ${part + 1}/${PARTS.length}: chạm vào MÀU CỦA CHỮ, đừng đọc chữ!`)}<div class="fchud"><span>✅ <b id="fch">${hit}</b></span><span>❌ <b id="fcf">${fa}</b></span></div>
        <div class="stw"></div><div class="stbtn">${C.map((c, i) => `<button data-i="${i}" style="background:${c[1]}"></button>`).join('')}</div></div>`;
      Voice.say('Chạm vào màu của chữ, đừng đọc chữ nhé!'); let ans = 0, t0 = 0;
      const next = () => { if (n >= TOT) { part++; if (part >= PARTS.length) end(); else begin(); return; } n++; const w = rnd(0, 3); ans = Math.random() < .75 ? (w + rnd(1, 3)) % 4 : w; $('.stw').textContent = C[w][0]; $('.stw').style.color = C[ans][1]; $('.stw').classList.remove('pop-in'); void $('.stw').offsetWidth; $('.stw').classList.add('pop-in'); t0 = performance.now(); };
      $$('.stbtn button').forEach(b => b.onclick = () => { if (+b.dataset.i === ans) { hit++; sfx.ok(); $('#fch').textContent = hit; } else { fa++; sfx.bad(); $('#fcf').textContent = fa; toast('Màu của chữ là ' + C[ans][2]); } next(); });
      setTimeout(next, 1200);
    }
    function end() { const sc = Math.max(0, hit - fa), tot = hit + miss + fa || 1; stat(me.id, fa <= 2); addStar(fa <= 2 ? 3 : fa <= 5 ? 2 : 1, me.brain); finish(me, sc, Math.max(sc, hit + miss), `<p>Chạm đúng ${hit} lần, chạm nhầm ${fa} lần, bỏ lỡ ${miss} lần.</p>`); void tot; }
    begin();
  } });

/* ---------- 6. KỸ NĂNG SỐNG: tình huống và thời gian biểu ---------- */
const LSK = [
  ['🛒😢', 'Na bị lạc bố mẹ trong siêu thị. Na nên làm gì?', [['🙋‍♀️👮', 'Đứng yên, nhờ cô nhân viên hoặc chú bảo vệ giúp', 1], ['🚪🏃', 'Chạy ra ngoài tìm', 0], ['🍭👨', 'Đi theo người lạ cho kẹo', 0]], 'Đứng yên một chỗ và nhờ nhân viên mặc đồng phục giúp. Nhớ số điện thoại của bố mẹ nhé!'],
  ['🧸😠', 'Bạn giật đồ chơi của Na. Na nên làm gì?', [['🗣️🙂', 'Nói nhẹ nhàng: Bạn trả tớ nhé, mình chơi chung', 1], ['👊', 'Đánh bạn', 0], ['😭🙈', 'Khóc to và ném đồ', 0]], 'Dùng lời nói nhẹ nhàng, nếu không được thì nhờ cô giáo giúp.'],
  ['🥛💦', 'Na lỡ làm đổ sữa ra sàn. Na nên làm gì?', [['🧻🙇‍♀️', 'Xin lỗi và lấy khăn lau sạch', 1], ['🙈', 'Giấu đi, không nói ai', 0], ['🐱', 'Đổ lỗi cho mèo', 0]], 'Ai cũng có lúc lỡ tay. Nhận lỗi và cùng dọn dẹp là giỏi lắm!'],
  ['🔥🔌', 'Na thấy ổ điện có khói và tia lửa. Na nên làm gì?', [['🏃‍♀️📢', 'Tránh xa và gọi người lớn ngay', 1], ['👆', 'Lại gần sờ thử', 0], ['💧', 'Lấy nước dội vào', 0]], 'Không chạm và không dội nước vào điện. Tránh xa, gọi người lớn. Cháy thì gọi 114.'],
  ['🚪🔔', 'Người lạ gõ cửa khi Na ở nhà một mình. Na nên làm gì?', [['🚫📞', 'Không mở cửa, gọi điện cho bố mẹ', 1], ['🚪😊', 'Mở cửa mời vào', 0], ['🗣️🏠', 'Kể là nhà không có ai', 0]], 'Không mở cửa cho người lạ và không nói mình ở nhà một mình. Gọi cho bố mẹ ngay.'],
  ['👵🛍️', 'Bà mang túi đồ nặng về nhà. Na nên làm gì?', [['🤝', 'Chạy ra xách giúp bà', 1], ['📺', 'Ngồi xem ti vi tiếp', 0], ['🙄', 'Giả vờ không thấy', 0]], 'Giúp đỡ người thân là việc làm đáng yêu. Bà sẽ rất vui!'],
  ['🦠🍽️', 'Na vừa đi vệ sinh xong và chuẩn bị ăn cơm. Na nên làm gì?', [['🧼🙌', 'Rửa tay bằng xà phòng', 1], ['🍚', 'Ăn luôn cho nhanh', 0], ['👕', 'Chùi tay vào áo', 0]], 'Rửa tay với xà phòng để vi khuẩn không vào bụng nhé.'],
  ['🎂🎁', 'Bạn tặng Na một món quà sinh nhật. Na nên nói gì?', [['🙏💕', 'Cảm ơn bạn nhiều nhé!', 1], ['😐', 'Không nói gì', 0], ['🙅‍♀️', 'Tớ không thích quà này', 0]], 'Nói lời cảm ơn khi nhận quà, dù đó là món quà gì.'],
  ['🌊🏊', 'Các bạn rủ Na ra bờ sông tắm khi không có người lớn. Na nên làm gì?', [['🙅‍♀️👨‍👩‍👧', 'Không đi, chỉ bơi khi có người lớn trông', 1], ['🏃‍♀️🌊', 'Đi theo các bạn', 0], ['🤫', 'Đi nhưng không nói với ai', 0]], 'Sông, hồ, ao rất nguy hiểm. Chỉ xuống nước khi có người lớn trông và mặc áo phao.'],
  ['😢🧒', 'Một bạn mới vào lớp ngồi một mình và buồn. Na nên làm gì?', [['👋😊', 'Đến làm quen và rủ bạn chơi cùng', 1], ['😂', 'Cười chê bạn', 0], ['🚶‍♀️', 'Đi chỗ khác', 0]], 'Một lời rủ chơi có thể làm bạn mới vui cả ngày đấy!'],
  ['💊🍬', 'Na thấy viên thuốc màu sắc giống kẹo trên bàn. Na nên làm gì?', [['🙅‍♀️👩', 'Không ăn, đưa cho người lớn', 1], ['😋', 'Ăn thử một viên', 0], ['🧒🍬', 'Chia cho em ăn', 0]], 'Thuốc không phải là kẹo. Chỉ uống thuốc khi bố mẹ hoặc bác sĩ cho.'],
  ['🚦🔴', 'Đèn giao thông đang đỏ, Na muốn sang đường. Na nên làm gì?', [['✋⏳', 'Dừng lại, chờ đèn xanh và nắm tay người lớn', 1], ['🏃‍♀️', 'Chạy thật nhanh qua', 0], ['📱', 'Vừa đi vừa xem điện thoại', 0]], 'Đèn đỏ dừng lại, đèn xanh mới đi, luôn nắm tay người lớn khi sang đường.']
];
const LROUT = [
  ['Buổi sáng', [['⏰', 'Thức dậy'], ['🪥', 'Đánh răng, rửa mặt'], ['👕', 'Thay quần áo'], ['🥣', 'Ăn sáng'], ['🎒', 'Đeo cặp đi học']]],
  ['Rửa tay', [['💧', 'Làm ướt tay'], ['🧼', 'Xoa xà phòng'], ['🙌', 'Chà kỹ các ngón'], ['🚿', 'Xả sạch nước'], ['🧻', 'Lau khô tay']]],
  ['Buổi tối', [['📚', 'Học bài'], ['🛁', 'Tắm'], ['🍚', 'Ăn cơm tối'], ['🪥', 'Đánh răng'], ['😴', 'Đi ngủ']], [2, 1, 0, 3, 4]],
  ['Trồng cây', [['🕳️', 'Đào hố'], ['🌱', 'Đặt cây con'], ['🪣', 'Lấp đất'], ['💦', 'Tưới nước'], ['🌻', 'Cây lớn ra hoa']]]
];
act({ id: 'lifeskill', zone: 'W', brain: 'L', ic: '🧭', name: 'Kỹ năng sống của Na', sub: 'Xử lý tình huống, sắp xếp việc cần làm',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let i = 0, score = 0; const Q = shuffle(LSK).slice(0, byAge(5, 6, 8)); const RT = shuffle(LROUT).slice(0, 2); const TOT = Q.length + RT.length;
    function sit() {
      if (i >= Q.length) return order(i - Q.length); const [pic, q, opts, why] = Q[i];
      $('#app').innerHTML = `<div class="quiz">${topBar('🧭', `Tình huống ${i + 1}/${TOT}`, TOT, i)}<div class="lsk"><div class="lskpic">${pic}</div><div class="lskq">${q}</div>
        <div class="lsko">${shuffle(opts).map(o => `<button data-ok="${o[2]}"><span>${o[0]}</span>${o[1]}</button>`).join('')}</div><div class="lskwhy"></div></div></div>`;
      Voice.say(q); let tried = false;
      $$('.lsko button').forEach(b => b.onclick = async () => { const ok = b.dataset.ok === '1'; if (!ok) { b.classList.add('bad'); sfx.bad(); tried = true; Voice.say('Chưa đúng rồi, nghĩ lại nhé!'); return; }
        b.classList.add('good'); sfx.ok(); if (!tried) score++; stat(me.id, !tried); addStar(1, me.brain); $('.lskwhy').innerHTML = `💡 ${why}<button class="lsknext">Tiếp tục ➜</button>`; Voice.say(why);
        $$('.lsko button').forEach(q => q.disabled = true); $('.lsknext').onclick = () => { i++; sit(); }; });
      $('#hintBtn').onclick = () => Hand.tap($('.lsko button[data-ok="1"]'), 1);
    }
    function order(k) {
      if (k >= RT.length) return finish(me, score, TOT); const [nm, steps, ord] = RT[k]; const right = ord ? ord.map(j => steps[j]) : steps; const pickd = [];
      $('#app').innerHTML = `<div class="quiz">${topBar('🗓️', `Việc ${i + 1}/${TOT}: ${nm} – chạm các thẻ theo đúng thứ tự trước sau`, TOT, i)}<div class="lsr"><div class="lsrslots">${right.map((_, j) => `<div class="lsrs"><b>${j + 1}</b></div>`).join('')}</div>
        <div class="lsrcards">${shuffle(steps.map((s, j) => [s, j])).map(([s]) => `<button data-t="${s[1]}"><span>${s[0]}</span>${s[1]}</button>`).join('')}</div></div></div>`;
      Voice.say(nm + '. Việc nào làm trước, việc nào làm sau?'); let err = false;
      $$('.lsrcards button').forEach(b => b.onclick = async () => { const n = pickd.length; if (b.dataset.t !== right[n][1]) { sfx.bad(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); err = true; return; }
        pickd.push(b.dataset.t); sfx.pop(); const s = $$('.lsrs')[n]; s.innerHTML = `<b>${n + 1}</b><span>${right[n][0]}</span><small>${right[n][1]}</small>`; s.classList.add('on'); b.remove();
        if (pickd.length === right.length) { sfx.win(); Confetti.burst(); if (!err) score++; stat(me.id, !err); addStar(2, me.brain); await sleep(1500); if (!alive(tok)) return; i++; order(k + 1); } });
      $('#hintBtn').onclick = () => { const b = $$('.lsrcards button').find(q => q.dataset.t === right[pickd.length][1]); if (b) Hand.tap(b, 1); };
    }
    sit();
  } });
window.EXTRA_SAY = (window.EXTRA_SAY || []).concat(LSK.flatMap(q => [q[1], q[3]]), LROUT.map(r => r[0] + '. Việc nào làm trước, việc nào làm sau?'), NONO.map(p => 'Đúng rồi! Bức tranh là ' + p[0].toLowerCase() + '!'),
  ['Thử đẩy chiếc xe đang nhấp nháy nhé!', 'Kéo các xe sang bên để mở đường cho xe đỏ chạy ra cửa nhé!', 'Hàng có số năm thì tô cả năm ô. Số không thì để trống cả hàng.', 'Nước chảy tới rồi, cây nở hoa!',
    'Chạm vào cá vàng, không chạm cá nóc nhé!', 'Chạm vào bọ rùa, không chạm con ong nhé!', 'Chạm vào màu của chữ, đừng đọc chữ nhé!', 'Chưa đúng rồi, nghĩ lại nhé!']);
