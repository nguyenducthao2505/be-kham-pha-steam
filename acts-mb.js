/* ==== M – Toán, 🧠 – Trò chơi trí não ==== */
'use strict';
const FRUITS = ['🥭', '🍌', '🍉', '🍍', '🥥', '🍊', '🍑', '🌽', '🍓', '🍇', '🍐', '🥚', '🐟', '🌸', '🐥', '⭐'];
const dots = n => `<span class="ndots">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
const numCard = n => `<span class="num">${n}</span>`;
function numOpts(ans, lo, hi, n = 3) { const s = new Set([ans]); while (s.size < n) s.add(rnd(lo, hi)); return shuffle([...s]); }
function scatter(n, e, cls = '') { // xếp đồ vật lộn xộn nhưng không chồng nhau
  const cols = n <= 4 ? n : Math.ceil(Math.sqrt(n * 1.6)); const rows = Math.ceil(n / cols);
  return `<div class="scatter ${cls}" style="--c:${cols};--r:${rows}">${Array.from({ length: n }, (_, k) => `<span class="ob" style="animation-delay:${k * 70}ms;--dx:${rnd(-12, 12)}px;--dy:${rnd(-10, 10)}px;--rt:${rnd(-15, 15)}deg">${I(e)}</span>`).join('')}</div>`;
}

/* ---------------- TOÁN ---------------- */
act({ id: 'count', zone: 'M', brain: 'L', ic: '🥭', name: 'Đếm ở chợ quê', sub: 'Có bao nhiêu quả?',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const max = byAge(i < 4 ? 5 : 10, 20); const n = rnd(1, max), e = pick(FRUITS);
      return { q: `${I('🧺')} = <span class="qmark">?</span>`, tip: 'Đếm xem có bao nhiêu', visual: `<div class="basket">${scatter(n, e)}</div>`,
        options: numOpts(n, 1, max).map(v => ({ html: numCard(v) + dots(v), ok: v === n })),
        explain: `<span class="num">${n}</span>` };
    } });
  } });

act({ id: 'feed', zone: 'M', brain: 'L', ic: '🐟', name: 'Cho Mít ăn cá', sub: 'Kéo đúng số con cá',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 8; const first = firstTime(me.id);
    function round() {
      const n = rnd(r < 3 ? 1 : 3, r < 3 ? 5 : 9); let got = 0;
      $('#app').innerHTML = `<div class="quiz feed">${topBar(`${numCard(n)} ${dots(n)} ➜ ${Mascot.html('tiny')}`, 'Kéo đúng số con cá vào giỏ rồi bấm ✅', R, r)}
        <div class="feedrow"><div class="grass">${Array.from({ length: 10 }, (_, k) => `<div class="chip g" data-k="${k}">🐟</div>`).join('')}</div>
        <div class="bin basket2" id="bk"><div class="bin-head">${Mascot.html('mid')}</div><div class="bin-in" id="bin"></div><div class="cnt" id="cnt">0</div></div></div>
        <div class="row"><button class="btn red" id="minus">↩️</button><button class="btn green" id="okb">✅</button></div></div>`;
      const bk = $('#bk');
      const upd = () => { $('#cnt').textContent = got; };
      if (first && r === 0) setTimeout(() => alive(tok) && Hand.drag($('.chip.g'), bk, 2), 700);
      $('#hintBtn').onclick = () => { if (got < n) Hand.drag($('.grass .chip'), bk, 1); else if (got > n) Hand.tap($('#minus')); else Hand.tap($('#okb')); };
      $$('.chip.g').forEach(c => draggable(c, { targets: () => [bk], drop: (t, el) => { el.classList.add('placed'); el.style.transform = ''; $('#bin').appendChild(el); got++; upd(); sfx.pop(); return true; } }));
      $('#minus').onclick = () => { const c = $('#bin .chip:last-child'); if (!c) return; c.classList.remove('placed'); $('.grass').appendChild(c); got--; upd(); sfx.flip(); };
      let tries = 0;
      $('#okb').onclick = async () => {
        if (got === n) {
          sfx.ok(); Mascot.mood('happy'); bk.classList.add('munch'); Confetti.at(bk, 50); stat(me.id, tries === 0); if (!tries) { score++; addStar(1, me.brain); }
          await sleep(1400); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round();
        } else { tries++; sfx.bad(); Mascot.mood('sad'); bk.classList.add('shake'); setTimeout(() => bk.classList.remove('shake'), 500); toast(got < n ? '➕ 🐟' : '➖ 🐟'); }
      };
    }
    round();
  } });

act({ id: 'more', zone: 'M', brain: 'L', ic: '🐊', name: 'Bên nào nhiều hơn?', sub: 'So sánh nhiều – ít',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      let a = rnd(1, 9), b = rnd(1, 9); while (Math.abs(a - b) < (i < 5 ? 2 : 1)) b = rnd(1, 9);
      const e1 = pick(FRUITS), e2 = i > 5 ? pick(FRUITS) : e1;
      return { q: `👈 ${I('🐊')} 👉 ⬆️`, tip: 'Cá sấu tham ăn chọn bên nhiều hơn', cols: 2,
        options: [{ html: scatter(a, e1, 'sm'), ok: a > b }, { html: scatter(b, e2, 'sm'), ok: b > a }],
        explain: `<span class="num">${Math.max(a, b)}</span> <b>&gt;</b> <span class="num">${Math.min(a, b)}</span>` };
    } });
  } });

const PAT_ICONS = ['🥭', '🍌', 'nonla', 'hoasen', '🐃', '⭐', '🌸', '🐟', 'denongsao', '🔴', '🔵', '🟡', '🟢', '🦋', '🐓', '🍉'];
act({ id: 'pattern', zone: 'M', brain: 'L', ic: '🔁', name: 'Tiếp theo là gì?', sub: 'Tìm quy luật',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const pats = i < 3 ? [[0, 1]] : i < 6 ? [[0, 1], [0, 0, 1], [0, 1, 1]] : [[0, 1, 2], [0, 0, 1], [0, 1, 1], [0, 1, 2, 1], [0, 0, 1, 1]];
      const p = pick(pats), ic = sample(PAT_ICONS, 3), len = p.length * 2 + (i > 6 ? 1 : 0);
      const seq = Array.from({ length: len + 1 }, (_, k) => ic[p[k % p.length]]); const ans = seq[len];
      return { q: `<div class="seqrow">${seq.slice(0, len).map((x, k) => `<span class="it" style="animation-delay:${k * 90}ms">${I(x)}</span>`).join('')}<span class="it qslot">?</span></div>`, tip: 'Hình nào đến tiếp theo?',
        options: shuffle(ic).map(x => ({ html: I(x), ok: x === ans })),
        after: async ok => { if (ok) { const q = $('.qslot'); q.innerHTML = I(ans); q.classList.add('filled'); await sleep(500); } } };
    } });
  } });

const SH = { tron: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ffb703" stroke="#c77d02" stroke-width="5"/></svg>', vuong: '<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="4" fill="#52b788" stroke="#2d6a4f" stroke-width="5"/></svg>',
  tamgiac: '<svg viewBox="0 0 100 100"><polygon points="50,6 95,92 5,92" fill="#e63946" stroke="#9d0208" stroke-width="5" stroke-linejoin="round"/></svg>', chunhat: '<svg viewBox="0 0 100 100"><rect x="4" y="24" width="92" height="52" rx="4" fill="#219ebc" stroke="#023047" stroke-width="5"/></svg>' };
const SHOBJ = [['banhchung', 'vuong'], ['🌕', 'tron'], ['🍕', 'tamgiac'], ['nonla', 'tamgiac'], ['📱', 'chunhat'], ['🍩', 'tron'], ['🎁', 'vuong'], ['🚪', 'chunhat'], ['⚽', 'tron'], ['📺', 'chunhat'], ['🧀', 'tamgiac'], ['🪟', 'vuong'], ['🍪', 'tron'], ['⛺', 'tamgiac'], ['🎲', 'vuong'], ['📗', 'chunhat'], ['☀️', 'tron'], ['🔔', 'tamgiac'], ['🥮', 'tron'], ['💌', 'chunhat']];
act({ id: 'shapes', zone: 'M', brain: 'L', ic: '🔺', name: 'Hình gì đây?', sub: 'Tròn, vuông, tam giác, chữ nhật',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [o, s] = pick(SHOBJ);
      return { q: `<span class="big">${I(o)}</span> = <span class="qmark">?</span>`, tip: 'Đồ vật này giống hình nào?', cols: 4,
        options: Object.keys(SH).map(k => ({ html: `<span class="shp">${SH[k]}</span>`, ok: k === s })) };
    } });
  } });

act({ id: 'size', zone: 'M', brain: 'L', ic: '📏', name: 'Từ nhỏ đến to', sub: 'Chạm theo thứ tự nhỏ → to',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 8; const first = firstTime(me.id);
    function round() {
      const n = r < 3 ? 3 : 4, e = pick(['🐘', '🐃', '🥭', '🌳', '🏠', '🐟', 'nonla', '⭐', '🎈', 'denongsao', '🐢', '🍉']); const up = r < 4 || Math.random() < .5;
      const sizes = Array.from({ length: n }, (_, k) => 40 + k * (n === 3 ? 34 : 24)); const order = shuffle(sizes.map((_, k) => k));
      $('#app').innerHTML = `<div class="quiz">${topBar(up ? `<span style="font-size:.5em">${I(e)}</span>➜${I(e)}` : `${I(e)}➜<span style="font-size:.5em">${I(e)}</span>`, up ? 'Chạm từ nhỏ nhất đến to nhất' : 'Chạm từ to nhất đến nhỏ nhất', R, r)}
        <div class="sizerow">${order.map(k => `<button class="opt sz" data-k="${k}" style="--s:${sizes[k]}px">${I(e)}<i class="badge"></i></button>`).join('')}</div></div>`;
      const btns = $$('.sz'); let next = 0, err = 0; const want = () => btns.find(b => +b.dataset.k === (up ? next : n - 1 - next));
      $('#hintBtn').onclick = () => Hand.tap(want(), 2);
      if (first && r === 0) setTimeout(() => alive(tok) && Hand.tap(want(), 2), 700);
      btns.forEach(b => b.onclick = async () => {
        if (b.disabled) return; Hand.stop();
        if (b === want()) { b.disabled = true; b.classList.add('right'); $('.badge', b).textContent = ++next; sfx.pop();
          if (next === n) { sfx.ok(); Confetti.burst(); stat(me.id, !err); if (!err) { score++; addStar(1, me.brain); } await sleep(1100); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); } }
        else { err++; sfx.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); }
      });
    }
    round();
  } });

act({ id: 'addsub', zone: 'M', brain: 'L', ic: '➕', name: 'Thêm và bớt', sub: 'Cộng trừ bằng hình',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const e = pick(FRUITS); const add = i % 2 === 0;
      if (add) { const a = rnd(1, 5), b = rnd(1, 5 - (a > 4 ? 1 : 0)), s = a + b;
        return { q: `<div class="eqn">${scatter(a, e, 'sm')}<b>+</b>${scatter(b, e, 'sm')}<b>=</b><span class="qmark">?</span></div>`, tip: 'Gộp lại được bao nhiêu?',
          options: numOpts(s, 2, 10).map(v => ({ html: numCard(v), ok: v === s })), explain: `<span class="num">${a}</span> + <span class="num">${b}</span> = <span class="num">${s}</span>` }; }
      const a = rnd(3, 9), b = rnd(1, a - 1), d = a - b;
      return { q: `<div class="eqn"><div class="scatter sm" style="--c:${Math.ceil(Math.sqrt(a * 1.6))}">${Array.from({ length: a }, (_, k) => `<span class="ob ${k >= d ? 'gone' : ''}">${I(e)}</span>`).join('')}</div><b>=</b><span class="qmark">?</span></div>`, tip: 'Bớt đi những hình bị gạch, còn lại bao nhiêu?',
        options: numOpts(d, 0, 9).map(v => ({ html: numCard(v), ok: v === d })), explain: `<span class="num">${a}</span> − <span class="num">${b}</span> = <span class="num">${d}</span>` };
    } });
  } });

/* Sắp xếp hình kiểu sudoku 4×4 */
act({ id: 'sudoku', zone: 'M', brain: 'L', ic: '🔢', name: 'Sắp xếp hình', sub: 'Mỗi hàng, mỗi cột không trùng',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const N = byAge(4, 4, 6); const LV = N === 4 ? byAge([3, 4, 5, 6, 7, 8], [6, 7, 8, 9, 10]) : [8, 10, 12, 14, 16];
    function level() {
      const icons = N === 4 ? sample(['🥭', '🐃', '🌸', '⭐', '🐟', 'nonla', '🍉', '🦋'], 4) : ['__1', '__2', '__3', '__4', '__5', '__6'];
      const bw = N === 4 ? 2 : 3, bh = 2; // khối 2×2 hoặc 2×3
      const base = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => (c + (r % bh) * bw + Math.floor(r / bh)) % N));
      const pr = shuffle([...Array(N).keys()]);
      const bandR = shuffle([...Array(N / bh).keys()]).flatMap(b => shuffle([...Array(bh).keys()]).map(x => b * bh + x));
      const bandC = shuffle([...Array(N / bw).keys()]).flatMap(b => shuffle([...Array(bw).keys()]).map(x => b * bw + x));
      const sol = bandR.map(r => bandC.map(c => pr[base[r][c]]));
      const blanks = new Set(sample([...Array(N * N).keys()], LV[lv])); const cur = {};
      $('#app').innerHTML = `<div class="quiz sudo">${topBar(`${icons.map(I).join('')}`, `Màn ${lv + 1}/${LV.length}: mỗi hàng, mỗi cột${N === 6 ? ' và mỗi khối 2×3' : ''} có đủ các hình, không trùng`)}
        <div class="grid sk ${N === 6 ? 'six' : ''}" style="--n:${N}">${[...Array(N * N).keys()].map(k => `<div class="cell ${blanks.has(k) ? 'blank' : 'given'} ${N === 6 && k % 6 === 2 ? 'brm' : ''} ${N === 6 && [1, 3].includes((k / 6) | 0) ? 'bbm' : ''}" data-k="${k}">${blanks.has(k) ? '' : I(icons[sol[(k / N) | 0][k % N]])}</div>`).join('')}</div>
        <div class="palette">${icons.map((ic, k) => `<button class="sw ic" data-v="${k}">${I(ic)}</button>`).join('')}</div></div>`;
      let sel = [...blanks][0]; const cells = $$('.sk .cell');
      const mark = () => cells.forEach(c => c.classList.toggle('sel', +c.dataset.k === sel));
      mark();
      cells.forEach(c => c.onclick = () => { if (!blanks.has(+c.dataset.k) || cur[+c.dataset.k] != null) return; sel = +c.dataset.k; mark(); sfx.pop(); Hand.stop(); });
      const want = k => sol[(k / N) | 0][k % N];
      $('#hintBtn').onclick = () => { const k = [...blanks].find(k => cur[k] == null); if (k == null) return; if (sel !== k) Hand.tap(cells[k], 1); else Hand.tap($(`.sw[data-v="${want(k)}"]`), 2); };
      if (first && lv === 0) setTimeout(() => alive(tok) && Hand.tap($(`.sw[data-v="${want(sel)}"]`), 2), 700);
      $$('.sw.ic').forEach(b => b.onclick = async () => {
        Hand.stop(); if (sel == null) return; const v = +b.dataset.v, c = cells[sel];
        if (v === want(sel)) { cur[sel] = v; c.innerHTML = I(icons[v]); c.classList.add('ok', 'pop-in'); sfx.ok(); const nx = [...blanks].find(k => cur[k] == null); sel = nx; mark();
          if (nx == null) { sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1400); if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level(); } }
        else { sfx.bad(); c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 500); stat(me.id, false); }
      });
    }
    level();
  } });

/* ---------------- TRÍ NÃO ---------------- */
const MEM_ICONS = ['nonla', 'banhchung', 'aodai', 'denongsao', 'hoasen', 'dieu', 'trongdong', '🐃', '🥭', '🐉', '🏮', '🥮', 'chuamotcot', '🐓', '🍜', '🌴'];
act({ id: 'memory', zone: 'B', brain: 'R', ic: '🃏', name: 'Lật thẻ trí nhớ', sub: 'Tìm hai thẻ giống nhau',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = [[6, 3], [8, 4], [12, 4], [16, 4], [20, 5], [24, 6]]; lv = byAge(0, 2, 3);
    function level() {
      const [n, c] = LV[lv]; const ic = sample(MEM_ICONS, n / 2); const deck = shuffle([...ic, ...ic]);
      $('#app').innerHTML = `<div class="quiz mem">${topBar('🃏 = 🃏', `Màn ${lv + 1}/${LV.length}: lật 2 thẻ, tìm cặp giống nhau`)}
        <div class="cards" style="--c:${c};--rw:${n / c}">${deck.map((d, k) => `<div class="mcard" data-k="${k}"><div class="in"><div class="back">${ART.nonla.replace('<svg', '<svg class="bk"')}</div><div class="front">${I(d)}</div></div></div>`).join('')}</div></div>`;
      const cards = $$('.mcard'); let open = [], found = 0, lock = false;
      // xem trước 1,5 giây cho bé nhớ
      cards.forEach(c => c.classList.add('flip')); lock = true; setTimeout(() => { cards.forEach(c => c.classList.remove('flip')); lock = false; if (first && lv === 0) Hand.tap(cards[0], 2); }, lv < 2 ? 2000 : 1300);
      $('#hintBtn').onclick = () => { const k = cards.findIndex(c => !c.classList.contains('done') && !open.includes(c)); const j = cards.findIndex((c, i) => i !== k && deck[i] === deck[k]); c2(k, j); };
      const c2 = (k, j) => { if (k < 0) return; [k, j].forEach(i => cards[i].classList.add('peek')); setTimeout(() => cards.forEach(c => c.classList.remove('peek')), 900); };
      cards.forEach(c => c.onclick = async () => {
        if (lock || c.classList.contains('flip')) return; Hand.stop(); c.classList.add('flip'); sfx.flip(); open.push(c);
        if (open.length === 2) {
          lock = true; const [a, b] = open;
          if (deck[a.dataset.k] === deck[b.dataset.k]) { await sleep(350); a.classList.add('done'); b.classList.add('done'); sfx.ok(); Confetti.at(b, 25); found++; addStar(1, me.brain);
            if (found === n / 2) { stat(me.id, true); await sleep(1100); if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level(); return; } }
          else { await sleep(800); a.classList.remove('flip'); b.classList.remove('flip'); }
          open = []; lock = false;
        }
      });
    }
    level();
  } });

const GROUPS = [['🥭', '🍌', '🍉', '🍍', '🍊', '🥥', '🍇'], ['🐃', '🐄', '🐓', '🐖', '🐐', '🦆', '🐑'], ['🚗', '🚌', 'xemay', '🚲', '🚚', '🚑'], ['🌸', '🌻', '🌷', '🌹', '🌼', 'hoasen'], ['🐟', '🐠', '🦀', '🐙', '🐬', '🦐'], ['⚽', '🏀', '🏐', '🎾', '🏓'], ['👕', 'aodai', '👖', 'aolen', '👗'], ['🥁', '🎸', '🎺', '🎻', '🎹'], ['🥕', '🥦', '🌽', '🥬', '🥒', '🍆'], ['✏️', '📏', '📚', '🖍️', '✂️', '🎒']];
act({ id: 'odd', zone: 'B', brain: 'L', ic: '🔍', name: 'Cái nào khác loại?', sub: 'Tìm hình không cùng nhóm',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [g1, g2] = sample(GROUPS, 2); const same = sample(g1, 3), odd = pick(g2);
      return { q: '🔍 ❌ ?', tip: 'Ba hình cùng nhóm, một hình khác. Chạm vào hình khác!', cols: 4,
        options: shuffle([...same.map(x => ({ html: I(x), ok: false })), { html: I(odd), ok: true }]) };
    } });
  } });

act({ id: 'lr', zone: 'B', brain: 'LR', ic: '↔️', name: 'Trái hay phải?', sub: 'Phản xạ nhanh hai bên',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let n = 0, score = 0; const N = 20; let t0; const first = firstTime(me.id);
    $('#app').innerHTML = `<div class="quiz lrg">${topBar('⬅️ ➡️', 'Hình chỉ bên nào thì chạm nút bên đó, càng nhanh càng giỏi')}
      <div class="lrstage"><div class="lrsign" id="sg"></div><div class="lrbar"><i id="tb"></i></div></div>
      <div class="lrbtns"><button class="opt lb" data-d="L">⬅️</button><button class="opt rb" data-d="R">➡️</button></div></div>`;
    let want = null;
    const SIGNS = [d => d === 'L' ? '⬅️' : '➡️', d => d === 'L' ? '👈' : '👉', d => `<span class="mv ${d}">${I('xemay')}</span>`, d => `<span class="lamp ${d}"><i></i><i></i></span>`];
    const next = async () => {
      if (!alive(tok)) return; if (n >= N) return finish(me, score, N);
      want = pick(['L', 'R']); const s = pick(SIGNS.slice(0, n < 5 ? 2 : 4));
      const sg = $('#sg'); sg.innerHTML = s(want); sg.classList.remove('pop-in'); void sg.offsetWidth; sg.classList.add('pop-in');
      t0 = performance.now(); const tb = $('#tb'); tb.style.transition = 'none'; tb.style.width = '100%'; void tb.offsetWidth; tb.style.transition = 'width 3s linear'; tb.style.width = '0%';
      if (first && n === 0) setTimeout(() => Hand.tap($(want === 'L' ? '.lb' : '.rb'), 2), 500);
    };
    $('#hintBtn').onclick = () => Hand.tap($(want === 'L' ? '.lb' : '.rb'), 1);
    $$('.lrbtns .opt').forEach(b => b.addEventListener('pointerdown', async () => {
      if (!want) return; Hand.stop(); const ok = b.dataset.d === want; const fast = performance.now() - t0 < 3000; want = null; n++;
      b.classList.add(ok ? 'right' : 'wrong'); setTimeout(() => b.classList.remove('right', 'wrong'), 350);
      if (ok) { sfx.ok(); if (fast) { score++; addStar(1, me.brain); } } else { sfx.bad(); Mascot.mood('sad'); }
      stat(me.id, ok && fast); await sleep(400); next();
    }));
    next();
  } });

const WORDS = [['🐄', 'Bò'], ['🐟', 'Cá'], ['🐓', 'Gà'], ['🐘', 'Voi'], ['🐸', 'Ếch'], ['🐝', 'Ong'], ['☂️', 'Ô'], ['🌸', 'Hoa'], ['🐈', 'Mèo'], ['nonla', 'Nón'], ['⭐', 'Sao'], ['🐃', 'Trâu'], ['xemay', 'Xe'], ['🍃', 'Lá'], ['🍦', 'Kem'], ['🥥', 'Dừa'], ['💡', 'Đèn'], ['quat', 'Quạt'], ['🐢', 'Rùa'], ['aodai', 'Áo'], ['🌶️', 'Ớt'], ['🍚', 'Cơm'], ['🦆', 'Vịt'], ['🐒', 'Khỉ'], ['🐍', 'Rắn'], ['🍐', 'Lê'], ['🐻', 'Gấu'], ['🌙', 'Trăng'], ['🍬', 'Kẹo'], ['🐇', 'Thỏ'], ['🦀', 'Cua'], ['🏠', 'Nhà']];
const LETTERS = 'A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y'.split(' ');
const firstLetter = w => w[0].normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC').toUpperCase();
act({ id: 'letter', zone: 'B', brain: 'L', ic: '🔤', name: 'Chữ cái đầu tiên', sub: 'Gà bắt đầu bằng chữ G',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [p, w] = pick(WORDS); const L = firstLetter(w);
      const opts = shuffle([L, ...sample(LETTERS.filter(x => x !== L), 2)]);
      return { q: `<span class="big">${I(p)}</span><span class="word"><u class="ql">?</u>${w.slice(1)}</span>`, tip: 'Chữ cái đầu tiên của tên hình này là gì?', cols: 3,
        options: opts.map(x => ({ html: `<span class="letter">${x}</span>`, ok: x === L })),
        after: async ok => { if (ok) { $('.ql').textContent = w[0]; $('.ql').classList.add('filled'); await sleep(600); } } };
    } });
  } });

act({ id: 'spot', zone: 'B', brain: 'R', ic: '👀', name: 'Tìm điểm khác nhau', sub: 'Hai tranh khác nhau ở đâu?',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([[3, 2], [3, 3], [4, 3], [4, 4], [5, 5]], [[4, 3], [4, 4], [5, 4], [5, 5], [6, 5]], [[5, 4], [5, 5], [6, 5], [6, 6], [7, 6]]);
    function level() {
      const [N, d] = LV[lv]; const pool = sample(['🥭', '🐃', '🌸', '⭐', '🐟', '🍉', '🦋', '🐓', '🌴', '🏮', '🍌', '🐢', '🚲', '🎈', '🌙', '🐝', '🍄', '🐞'], 8);
      const A = Array.from({ length: N * N }, () => pick(pool)); const diff = new Set(sample([...A.keys()], d));
      const B = A.map((v, k) => diff.has(k) ? pick(pool.filter(x => x !== v)) : v); const got = new Set();
      $('#app').innerHTML = `<div class="quiz spotg">${topBar(`🖼️ ≠ 🖼️ <span class="cnt2" id="sc">0/${d}</span>`, `Màn ${lv + 1}/${LV.length}: chạm vào chỗ khác nhau ở tranh bên phải`)}
        <div class="two"><div class="grid pic" style="--n:${N}">${A.map(v => `<div class="cell">${I(v)}</div>`).join('')}</div>
        <div class="grid pic r" style="--n:${N}">${B.map((v, k) => `<div class="cell" data-k="${k}">${I(v)}</div>`).join('')}</div></div></div>`;
      const cells = $$('.pic.r .cell');
      $('#hintBtn').onclick = () => { const k = [...diff].find(k => !got.has(k)); if (k != null) Hand.tap(cells[k], 2); };
      if (first && lv === 0) setTimeout(() => alive(tok) && Hand.sweep([$$('.pic .cell')[0], cells[0]]), 600);
      cells.forEach(c => c.onclick = async () => {
        Hand.stop(); const k = +c.dataset.k;
        if (diff.has(k) && !got.has(k)) { got.add(k); c.classList.add('found'); $$('.pic:not(.r) .cell')[k].classList.add('found'); sfx.ok(); Confetti.at(c, 20); $('#sc').textContent = `${got.size}/${d}`;
          if (got.size === d) { sfx.win(); stat(me.id, true); addStar(2, me.brain); await sleep(1200); if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level(); } }
        else if (!diff.has(k)) { sfx.bad(); c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 500); }
      });
    }
    level();
  } });

act({ id: 'firefly', zone: 'B', brain: 'R', ic: '✨', name: 'Bắt đom đóm', sub: 'Chạm nhanh vào đom đóm',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let caught = 0, time = 30;
    $('#app').innerHTML = `<div class="quiz ff">${topBar('✨👆', 'Chạm vào đom đóm vàng, tránh bạn muỗi nhé!')}<div class="night" id="night"><div class="hud"><span>✨ <b id="fc">0</b></span><span>⏱️ <b id="ft">30</b></span></div></div></div>`;
    const night = $('#night'); if (firstTime(me.id)) setTimeout(() => { const f = $('.fly2.good'); f && Hand.tap(f, 2); }, 900);
    $('#hintBtn').onclick = () => { const f = $('.fly2.good'); f && Hand.tap(f, 1); };
    const spawn = () => {
      if (!alive(tok) || time <= 0) return;
      const bad = Math.random() < .2; const f = document.createElement('div'); f.className = 'fly2 ' + (bad ? 'bad' : 'good'); f.innerHTML = bad ? '🦟' : '<i></i>';
      f.style.left = rnd(5, 85) + '%'; f.style.top = rnd(14, 80) + '%'; f.style.setProperty('--dx', rnd(-60, 60) + 'px'); f.style.setProperty('--dy', rnd(-40, 40) + 'px');
      night.appendChild(f); const life = Math.max(1100, 2200 - caught * 30);
      const t = setTimeout(() => f.remove(), life);
      f.addEventListener('pointerdown', () => { clearTimeout(t); Hand.stop(); if (bad) { sfx.bad(); time = Math.max(0, time - 3); f.classList.add('swat'); } else { caught++; $('#fc').textContent = caught; sfx.pop(); f.classList.add('got'); if (caught % 5 === 0) addStar(1, me.brain); } setTimeout(() => f.remove(), 300); });
      setTimeout(spawn, rnd(450, 900));
    };
    spawn();
    const clock = setInterval(() => { if (!alive(tok)) return clearInterval(clock); time--; $('#ft').textContent = Math.max(0, time); if (time <= 0) { clearInterval(clock); stat(me.id, caught >= 15); const best = Math.max(store.get('ffBest', 0), caught); store.set('ffBest', best); finish(me, 0, 0, `<div class="score">✨ ${caught} &nbsp; 🏆 ${best}</div>`); } }, 1000);
    onLeave(() => clearInterval(clock));
  } });

/* Mê cung: kéo ngón tay đưa Mít tới con cá */
act({ id: 'maze', zone: 'B', brain: 'R', ic: '🌀', name: 'Mê cung', sub: 'Vẽ đường đưa Mít tới con cá',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    const LV = byAge([4, 5, 6, 7, 8, 9], [6, 7, 8, 9, 10, 11], [8, 10, 12, 13, 14, 15]);
    function gen(N) { // đào mê cung bằng tìm kiếm theo chiều sâu
      const W = Array.from({ length: N * N }, () => [1, 1, 1, 1]), seen = new Set([0]), st = [0];
      while (st.length) { const c = st[st.length - 1], x = c % N, y = (c / N) | 0;
        const nb = [[0, x, y - 1], [1, x + 1, y], [2, x, y + 1], [3, x - 1, y]].filter(([, a, b]) => a >= 0 && b >= 0 && a < N && b < N && !seen.has(b * N + a));
        if (!nb.length) { st.pop(); continue; } const [d, a, b] = pick(nb); const n = b * N + a; W[c][d] = 0; W[n][(d + 2) % 4] = 0; seen.add(n); st.push(n); }
      return W;
    }
    function level() {
      const N = LV[lv]; const W = gen(N); const path = [0];
      $('#app').innerHTML = `<div class="quiz mz">${topBar(`${Mascot.html('tiny')} ➜ 🐟`, `Màn ${lv + 1}/${LV.length}: kéo ngón tay theo đường đi`)}
        <div class="maze" style="--n:${N}">${W.map((w, k) => `<div class="mc" data-k="${k}" style="border-width:${w.map(v => v ? '4px' : '0').join(' ')}">${k === N * N - 1 ? '<span class="goal">🐟</span>' : ''}</div>`).join('')}<div class="bot" id="mb">${Mascot.html('tiny')}</div></div></div>`;
      const mz = $('.maze'), mb = $('#mb'), cells = $$('.mc'); mb.style.width = mb.style.height = 100 / N + '%';
      const put = k => { mb.style.transform = `translate(${(k % N) * 100}%,${((k / N) | 0) * 100}%)`; };
      const paint = () => cells.forEach((c, k) => c.classList.toggle('trail', path.includes(k))); put(0); paint();
      const solve = () => { const prev = { 0: -1 }, q = [0]; while (q.length) { const c = q.shift(); if (c === N * N - 1) break; [[0, -N], [1, 1], [2, N], [3, -1]].forEach(([d, o]) => { if (!W[c][d] && !((c + o) in prev)) { prev[c + o] = c; q.push(c + o); } }); }
        const p = []; let c = N * N - 1; while (c !== -1) { p.unshift(c); c = prev[c]; } return p; };
      $('#hintBtn').onclick = () => { const s = solve(); const cur = path[path.length - 1]; const i = s.indexOf(cur); const nx = i >= 0 ? s[i + 1] : s[path.length]; const goodPrefix = path.filter(k => s.includes(k)); Hand.drag(mb, cells[s[Math.min(goodPrefix.length + 1, s.length - 1)]], 1); };
      if (first && lv === 0) setTimeout(() => { if (!alive(tok)) return; const s = solve(); Hand.drag(cells[0], cells[s[Math.min(3, s.length - 1)]], 2); }, 700);
      let drawing = false; mz.style.touchAction = 'none';
      const at = e => { const b = mz.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * N), y = Math.floor((e.clientY - b.top) / b.height * N); return x < 0 || y < 0 || x >= N || y >= N ? -1 : y * N + x; };
      const open = (a, b) => { const d = b - a; const dir = d === -N ? 0 : d === 1 && (a % N) < N - 1 ? 1 : d === N ? 2 : d === -1 && (a % N) > 0 ? 3 : -1; return dir >= 0 && !W[a][dir]; };
      mz.addEventListener('pointerdown', e => { const k = at(e); Hand.stop(); if (k === path[path.length - 1] || path.includes(k)) { drawing = true; mz.setPointerCapture(e.pointerId); if (path.includes(k)) { path.length = path.indexOf(k) + 1; put(k); paint(); } } });
      mz.addEventListener('pointermove', async e => {
        if (!drawing) return; const k = at(e); const cur = path[path.length - 1]; if (k < 0 || k === cur) return;
        if (path.length > 1 && k === path[path.length - 2]) { path.pop(); put(k); paint(); return; }
        if (open(cur, k) && !path.includes(k)) { path.push(k); put(k); paint(); sfx.tick();
          if (k === N * N - 1) { drawing = false; sfx.win(); Confetti.at(mb, 60); Mascot.mood('happy'); stat(me.id, true); addStar(2, me.brain); await sleep(1400); if (!alive(tok)) return; lv++; if (lv >= LV.length) finish(me, 0, 0); else level(); } }
      });
      mz.addEventListener('pointerup', () => drawing = false);
    }
    level();
  } });

act({ id: 'vanish', zone: 'B', brain: 'R', ic: '🎩', name: 'Cái gì biến mất?', sub: 'Nhớ hình rồi tìm hình bị giấu',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 8;
    async function round() {
      const n = r < 3 ? 3 : r < 6 ? 4 : 5; const items = sample(MEM_ICONS.concat(FRUITS.slice(0, 8)), n); const gone = rnd(0, n - 1);
      $('#app').innerHTML = `<div class="quiz van">${topBar('👀 ➜ 🎩 ➜ ❓', 'Nhìn kỹ và nhớ các hình. Hình nào biến mất?', R, r)}
        <div class="shelf" id="shelf">${items.map((x, k) => `<span class="it pop-in" style="animation-delay:${k * 100}ms">${I(x)}</span>`).join('')}</div><div class="timer"><i id="vt"></i></div><div class="opts cols3" id="vo"></div></div>`;
      const vt = $('#vt'); vt.style.transition = 'none'; vt.style.width = '100%'; void vt.offsetWidth; vt.style.transition = `width ${2.5 + n * .4}s linear`; vt.style.width = '0%';
      await sleep((2.5 + n * .4) * 1000); if (!alive(tok)) return;
      const sh = $('#shelf'); sh.classList.add('cover'); sfx.whoosh?.(); await sleep(700); if (!alive(tok)) return;
      $$('.it', sh)[gone].classList.add('empty'); $$('.it', sh)[gone].innerHTML = '<span class="qmark">?</span>'; sh.classList.remove('cover');
      const others = sample(MEM_ICONS.concat(FRUITS).filter(x => !items.includes(x)), 2);
      const opts = shuffle([items[gone], ...others]); let tries = 0;
      $('#vo').innerHTML = opts.map((x, k) => `<button class="opt pop-in" data-k="${k}">${I(x)}</button>`).join('');
      $('#hintBtn').onclick = () => Hand.tap($$('#vo .opt')[opts.indexOf(items[gone])], 1);
      $$('#vo .opt').forEach(b => b.onclick = async () => {
        if (b.disabled) return; const ok = opts[+b.dataset.k] === items[gone];
        if (ok) { $$('#vo .opt').forEach(x => x.disabled = true); b.classList.add('right'); sfx.ok(); const s = $$('.it', sh)[gone]; s.innerHTML = I(items[gone]); s.classList.remove('empty'); s.classList.add('pop-in'); Confetti.at(s, 40);
          stat(me.id, !tries); if (!tries) { score++; addStar(1, me.brain); } await sleep(1300); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); }
        else { tries++; b.disabled = true; b.classList.add('wrong'); sfx.bad(); }
      });
    }
    round();
  } });

act({ id: 'breathe', zone: 'B', brain: 'R', ic: '🫧', name: 'Thở cùng Mít', sub: 'Thư giãn 1 phút',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let k = 0;
    $('#app').innerHTML = `<div class="breathe"><div class="bub" id="bub">${Mascot.html()}</div><div class="bstep" id="bs"></div><div class="bdots">${Array.from({ length: 5 }, () => '<i></i>').join('')}</div></div>`;
    const bub = $('#bub'), bs = $('#bs');
    (async () => {
      for (k = 0; k < 5; k++) {
        if (!alive(tok)) return;
        bs.innerHTML = '👃 ⬆️ 🌸'; bub.className = 'bub in'; Voice.say(k ? 'Hít vào thật sâu.' : 'Nào, hít vào thật sâu cùng Mít nhé.'); await sleep(4000); if (!alive(tok)) return;
        bs.innerHTML = '🤫'; bub.className = 'bub hold'; Voice.say('Nín thở.'); await sleep(1500); if (!alive(tok)) return;
        bs.innerHTML = '👄 ⬇️ 🕯️'; bub.className = 'bub out'; Voice.say('Thở ra từ từ.'); await sleep(4500);
        $$('.bdots i')[k].classList.add('on');
      }
      if (alive(tok)) { addStar(2, me.brain); stat(me.id, true); finish(me, 0, 0); }
    })();
  } });
