/* ==== Bổ sung Toán và Trí não nâng cao (cho bé đến 10 tuổi) ==== */
'use strict';
const frac = (a, b) => `<span class="frac"><i>${a}</i><i>${b}</i></span>`;
const big = n => `<span class="num bignum">${n}</span>`;
/* phương án số gần đúng */
function near(ans, spread, n = 3, min = 0) { const s = new Set([ans]); let g = 0; while (s.size < n && g++ < 200) { const v = ans + rnd(-spread, spread); if (v >= min && v !== ans) s.add(v); } while (s.size < n) s.add(ans + s.size); return shuffle([...s]); }

/* ---------------- TOÁN ---------------- */
act({ id: 'mult', zone: 'M', brain: 'L', ages: [2, 3], ic: '✖️', name: 'Bảng cửu chương', sub: 'Nhân và chia',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      if (AGE() === 2) { const a = rnd(2, 5), b = rnd(2, 5), e = pick(FRUITS);
        return { q: `<div class="groups">${Array.from({ length: a }, () => `<span class="grp">${Array.from({ length: b }, () => I(e)).join('')}</span>`).join('')}</div>`, tip: `${a} nhóm, mỗi nhóm ${b}. Tất cả có bao nhiêu?`,
          options: near(a * b, 4, 3, 1).map(v => ({ html: numCard(v), ok: v === a * b })), explain: `${big(a)} × ${big(b)} = ${big(a * b)}` }; }
      const a = rnd(2, 9), b = rnd(2, 9), div = i % 3 === 2;
      return div ? { q: `${big(a * b)} : ${big(a)} = <span class="qmark">?</span>`, tip: 'Phép chia', options: near(b, 3, 4, 1).map(v => ({ html: numCard(v), ok: v === b })), cols: 4 }
        : { q: `${big(a)} × ${big(b)} = <span class="qmark">?</span>`, tip: 'Phép nhân', options: near(a * b, 8, 4, 2).map(v => ({ html: numCard(v), ok: v === a * b })), cols: 4 };
    } });
  } });

function pie(n, k, col = '#ff8fab') {
  const parts = Array.from({ length: n }, (_, i) => { const a0 = i / n * Math.PI * 2 - Math.PI / 2, a1 = (i + 1) / n * Math.PI * 2 - Math.PI / 2;
    return `<path d="M50 50 L${50 + Math.cos(a0) * 44} ${50 + Math.sin(a0) * 44} A44 44 0 ${n === 1 ? 1 : 0} 1 ${50 + Math.cos(a1) * 44} ${50 + Math.sin(a1) * 44}Z" fill="${i < k ? col : '#fff3e6'}" stroke="#8d5524" stroke-width="2"/>`; }).join('');
  return `<svg class="pie" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#e9c46a"/>${parts}</svg>`;
}
act({ id: 'fraction', zone: 'M', brain: 'LR', ages: [2, 3], ic: '🍕', name: 'Phân số – chia bánh', sub: 'Một nửa, một phần ba…',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const n = byAge(2, pick([2, 3, 4]), pick([2, 3, 4, 5, 6, 8])), k = rnd(1, n - 1);
      if (i % 2 === 0) { const opts = new Set([`${k}/${n}`]); while (opts.size < 3) { const nn = pick([2, 3, 4, 5, 6, 8]), kk = rnd(1, nn - 1); opts.add(`${kk}/${nn}`); }
        return { q: pie(n, k), tip: 'Phần tô màu là bao nhiêu phần của cái bánh?', cols: 3, options: shuffle([...opts]).map(f => { const [a, b] = f.split('/'); return { html: frac(a, b), ok: f === `${k}/${n}` }; }) }; }
      const opts = new Set([`${k}/${n}`]); while (opts.size < 3) { const kk = rnd(1, n - 1 || 1), nn = Math.random() < .5 ? n : pick([2, 3, 4, 6]); if (kk < nn) opts.add(`${kk}/${nn}`); }
      return { q: frac(k, n), tip: 'Cái bánh nào được tô đúng phân số này?', cols: 3, options: shuffle([...opts]).map(f => { const [a, b] = f.split('/').map(Number); return { html: pie(b, a), ok: a === k && b === n }; }) };
    } });
  } });

act({ id: 'compare', zone: 'M', brain: 'L', ages: [1, 3], ic: '⚖️', name: 'Lớn hơn, bé hơn', sub: 'Điền dấu >, <, =',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const M = byAge(10, 100, 1000); let a = rnd(0, M), b = Math.random() < .15 ? a : rnd(0, M);
      if (AGE() === 3 && Math.random() < .4) { b = a + pick([-10, 10, -1, 1, 100, -100]); if (b < 0) b = a + 1; }
      const s = a > b ? '>' : a < b ? '<' : '=';
      return { q: `${big(a)} <span class="qmark">?</span> ${big(b)}`, tip: 'Chọn dấu đúng', cols: 3, options: ['>', '<', '='].map(x => ({ html: `<span class="sign">${x}</span>`, ok: x === s })) };
    } });
  } });

const blocks = n => { const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), u = n % 10;
  return `<div class="b10">${Array.from({ length: h }, () => '<i class="hund"></i>').join('')}${Array.from({ length: t }, () => '<i class="ten"></i>').join('')}<span class="units">${Array.from({ length: u }, () => '<i class="one"></i>').join('')}</span></div>`; };
act({ id: 'place', zone: 'M', brain: 'LR', ages: [2, 3], ic: '🧮', name: 'Trăm – chục – đơn vị', sub: 'Đọc số từ khối',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const n = byAge(rnd(11, 99), rnd(11, 99), rnd(101, 999));
      if (i % 2 === 1 && AGE() === 3) { const pos = pick([['trăm', 100], ['chục', 10], ['đơn vị', 1]]); const d = Math.floor(n / pos[1]) % 10;
        return { q: big(n), tip: `Chữ số hàng ${pos[0]} là bao nhiêu?`, cols: 4, options: shuffle([d, ...sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d), 3)]).map(v => ({ html: numCard(v), ok: v === d })) }; }
      const opts = new Set([n]); while (opts.size < 3) opts.add(Math.random() < .5 ? Number(String(n).split('').reverse().join('')) || n + 10 : n + pick([-10, 10, 1, -1, 100, -100].filter(x => n + x > 0)));
      return { q: blocks(n), tip: 'Khối lớn = 100, thanh = 10, ô nhỏ = 1. Đây là số mấy?', cols: 3, options: shuffle([...opts].filter(v => v > 0)).map(v => ({ html: numCard(v), ok: v === n })) };
    } });
  } });

act({ id: 'speedmath', zone: 'M', brain: 'L', ages: [1, 3], ic: '⚡', name: 'Tính nhẩm siêu tốc', sub: '60 giây, làm được bao nhiêu?',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let score = 0, time = 60, ans;
    $('#app').innerHTML = `<div class="quiz">${topBar('⚡🧮⏱️', 'Trả lời đúng càng nhiều phép tính càng tốt trong 60 giây')}
      <div class="hudbar"><span>✅ <b id="ss">0</b></span><span>⏱️ <b id="st">60</b></span></div><div class="visual"><div class="qbig" id="sq"></div></div><div class="opts cols4" id="so"></div></div>`;
    const gen = () => {
      const t = pick(byAge(['+', '-'], ['+', '-', '+', '×'], ['+', '-', '×', ':']));
      let a, b; if (t === '+') { const M = byAge(10, 50, 500); a = rnd(0, M); b = rnd(0, M - a); ans = a + b; }
      else if (t === '-') { const M = byAge(10, 50, 500); a = rnd(1, M); b = rnd(0, a); ans = a - b; }
      else if (t === '×') { a = rnd(2, 9); b = rnd(2, byAge(5, 5, 9)); ans = a * b; } else { b = rnd(2, 9); ans = rnd(2, 9); a = b * ans; }
      $('#sq').innerHTML = `${big(a)} ${t === '-' ? '−' : t} ${big(b)} = ?`; $('#sq').classList.remove('pop-in'); void $('#sq').offsetWidth; $('#sq').classList.add('pop-in');
      $('#so').innerHTML = near(ans, Math.max(3, Math.round(ans * .2)), 4).map(v => `<button class="opt" data-v="${v}">${numCard(v)}</button>`).join('');
      $$('#so .opt').forEach(b => b.addEventListener('pointerdown', () => { if (time <= 0) return; if (+b.dataset.v === ans) { score++; $('#ss').textContent = score; sfx.ok(); if (score % 5 === 0) addStar(1, me.brain); gen(); } else { sfx.bad(); b.classList.add('wrong'); } }));
    };
    gen(); $('#hintBtn').onclick = () => Hand.tap($(`#so .opt[data-v="${ans}"]`), 1);
    const clock = setInterval(() => { if (!alive(tok)) return clearInterval(clock); time--; $('#st').textContent = time; if (time <= 0) { clearInterval(clock); const best = Math.max(store.get('smBest' + AGE(), 0), score); store.set('smBest' + AGE(), best); stat(me.id, score >= 10); finish(me, 0, 0, `<div class="score">⚡ ${score} &nbsp; 🏆 ${best}</div>`); } }, 1000);
    onLeave(() => clearInterval(clock));
  } });

act({ id: 'ruler', zone: 'M', brain: 'LR', ages: [2, 3], ic: '📏', name: 'Đo độ dài', sub: 'Dùng thước đo xăng-ti-mét',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const L = rnd(2, 12), st = AGE() === 3 ? rnd(0, 3) : 0; const e = pick(['✏️', '🖍️', '🥕', '🐛', '🔑', '🥢', '🪥', '🍌']);
      return { q: `<div class="ruler"><div class="obj" style="left:${(st / 15) * 100}%;width:${(L / 15) * 100}%">${I(e)}</div><div class="ticks">${Array.from({ length: 16 }, (_, k) => `<i style="left:${k / 15 * 100}%"><b>${k}</b></i>`).join('')}</div></div>`,
        tip: st ? 'Vật không đặt ở số 0! Vật dài bao nhiêu xăng-ti-mét?' : 'Vật dài bao nhiêu xăng-ti-mét?', cols: 3, options: near(L, 3, 3, 1).map(v => ({ html: txt(v + ' cm', 'price'), ok: v === L })) };
    } });
  } });

act({ id: 'evenodd', zone: 'M', brain: 'L', ages: [2, 3], ic: '🔢', name: 'Số chẵn, số lẻ', sub: 'Chia đôi có vừa không?',
  run() {
    const nums = Array.from({ length: 40 }, () => rnd(1, byAge(20, 20, 999)));
    runSort(this, { q: '2 4 6 / 1 3 5', tip: 'Kéo số vào nhóm chẵn hoặc lẻ', rounds: 3, perRound: 6,
      bins: [{ key: 'c', html: '👫', label: 'Số chẵn', cls: 'b-sky' }, { key: 'l', html: '🧍', label: 'Số lẻ', cls: 'b-farm' }],
      items: [...new Set(nums)].map(n => ({ k: '__' + n, bin: n % 2 ? 'l' : 'c' })) });
  } });

act({ id: 'numseq', zone: 'M', brain: 'L', ages: [2, 3], ic: '🔁', name: 'Dãy số quy luật', sub: '2, 4, 6, … tiếp theo?',
  run() {
    runQuiz(this, { rounds: 10, make() {
      let seq; const t = pick(byAge(['a'], ['a', 'a', 'b'], ['a', 'b', 'c', 'd']));
      if (t === 'a') { const st = rnd(0, 20), d = pick(byAge([1, 2], [2, 3, 5, 10, -2], [3, 4, 5, 7, 9, 11, -3, -5])); seq = Array.from({ length: 6 }, (_, k) => st + Math.abs(d) * 6 * (d < 0) + d * k); }
      else if (t === 'b') { const st = rnd(1, 4), r = pick([2, 3]); seq = Array.from({ length: 6 }, (_, k) => st * r ** k); }
      else if (t === 'c') { seq = [1, 1]; while (seq.length < 7) seq.push(seq[seq.length - 1] + seq[seq.length - 2]); seq = seq.slice(rnd(0, 1), 7).slice(0, 6); }
      else { seq = Array.from({ length: 6 }, (_, k) => (k + 1) ** 2); }
      const ans = seq[5];
      return { q: `<div class="seqrow">${seq.slice(0, 5).map(v => `<span class="it">${big(v)}</span>`).join('')}<span class="it qslot">?</span></div>`, tip: 'Tìm quy luật, số tiếp theo là gì?', cols: 3,
        options: near(ans, Math.max(3, Math.round(Math.abs(ans) * .15)), 3, -999).map(v => ({ html: numCard(v), ok: v === ans })), after: async ok => { if (ok) { $('.qslot').textContent = ans; $('.qslot').classList.add('filled'); await sleep(400); } } };
    } });
  } });

const WP = [
  () => { const a = rnd(3, 9), b = rnd(2, 8); return [`Lan có ${a} quả xoài 🥭, mẹ cho thêm ${b} quả. Lan có tất cả bao nhiêu quả?`, a + b]; },
  () => { const a = rnd(8, 20), b = rnd(2, 7); return [`Vườn có ${a} con gà 🐓, ${b} con chạy vào chuồng. Ngoài vườn còn mấy con?`, a - b]; },
  () => { const a = rnd(3, 6), b = rnd(3, 8); return [`Mỗi đĩa có ${b} cái bánh 🥮. Có ${a} đĩa. Tất cả bao nhiêu cái bánh?`, a * b]; },
  () => { const b = rnd(2, 6), r = rnd(2, 8); return [`Chia đều ${b * r} cái kẹo 🍬 cho ${b} bạn. Mỗi bạn được mấy cái?`, r]; },
  () => { const a = rnd(25, 60), b = rnd(10, 30); return [`Bố cao hơn bé ${b} cm. Bé cao ${a + 50} cm. Bố cao bao nhiêu xăng-ti-mét?`, a + 50 + b]; },
  () => { const p = rnd(2, 9) * 1000, n = rnd(2, 5); return [`Một quyển vở 📒 giá ${vnd(p)}. Mua ${n} quyển hết bao nhiêu nghìn đồng?`, p * n / 1000]; },
  () => { const a = rnd(5, 9); return [`Một tuần có 7 ngày. ${a} tuần có bao nhiêu ngày?`, a * 7]; },
  () => { const a = rnd(20, 45), b = rnd(10, 19); return [`Thuyền ⛵ chở ${a} người, đến bến có ${b} người lên bờ và 5 người xuống thuyền. Thuyền còn bao nhiêu người?`, a - b + 5]; },
  () => { const h = rnd(7, 9), d = rnd(1, 3); return [`Bé ngủ dậy lúc ${h} giờ sáng. Bé học ${d} giờ rồi nghỉ. Bé nghỉ lúc mấy giờ?`, h + d]; },
  () => { const s = rnd(2, 5) * 4; return [`Một hình vuông có cạnh ${s / 4} cm. Chu vi hình vuông là bao nhiêu cm?`, s]; }];
act({ id: 'wordprob', zone: 'M', brain: 'L', ages: [3, 3], ic: '📝', name: 'Toán có lời văn', sub: 'Đọc đề, tìm đáp số',
  run() {
    runQuiz(this, { rounds: 8, make() { const [t, a] = pick(WP)(); return { q: txt(t, 'read sm left'), tip: 'Đọc kỹ đề bài rồi chọn đáp số', cols: 3, options: near(a, Math.max(3, Math.round(a * .2)), 3, 0).map(v => ({ html: numCard(v), ok: v === a })) }; } });
  } });

/* ---------------- TRÍ NÃO NÂNG CAO ---------------- */
act({ id: 'slide', zone: 'B', brain: 'R', ages: [2, 3], ic: '🔲', name: 'Trượt số', sub: 'Xếp số 1→8 theo thứ tự',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const LV = byAge([[3, 20]], [[3, 20], [3, 60], [3, 200]], [[3, 80], [3, 300], [4, 80], [4, 300]]);
    function level() {
      const [N, mv] = LV[lv]; let b = [...Array(N * N).keys()].map(k => (k + 1) % (N * N)); let z = N * N - 1, last = -1;
      for (let i = 0; i < mv; i++) { const nb = [z - N, z + N, z % N ? z - 1 : -1, z % N < N - 1 ? z + 1 : -1].filter(x => x >= 0 && x < N * N && x !== last); const t = pick(nb); [b[z], b[t]] = [b[t], b[z]]; last = z; z = t; }
      if (b.every((v, k) => v === (k + 1) % (N * N))) return level();
      let moves = 0;
      const draw = () => { $('#sl').innerHTML = b.map((v, k) => `<div class="tile2 ${v ? '' : 'empty'} ${v === k + 1 ? 'ok' : ''}" data-k="${k}">${v || ''}</div>`).join(''); $$('#sl .tile2').forEach(t => t.onclick = () => move(+t.dataset.k)); $('#mv').textContent = moves; };
      $('#app').innerHTML = `<div class="quiz">${topBar('🔲 1 2 3 …', `Màn ${lv + 1}/${LV.length}: chạm ô cạnh ô trống để trượt`)}<div class="hudbar"><span>👣 <b id="mv">0</b></span></div><div class="grid slide" id="sl" style="--n:${N}"></div></div>`;
      const move = async k => {
        const z = b.indexOf(0); const adj = (Math.abs(k - z) === N) || (Math.abs(k - z) === 1 && Math.floor(k / N) === Math.floor(z / N)); if (!adj) { sfx.bad(); return; }
        [b[z], b[k]] = [b[k], b[z]]; moves++; sfx.tick(); draw();
        if (b.every((v, i) => v === (i + 1) % (N * N))) { sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1300); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); }
      };
      $('#hintBtn').onclick = () => { const z = b.indexOf(0); const c = [z - N, z + N, z % N ? z - 1 : -1, z % N < N - 1 ? z + 1 : -1].filter(x => x >= 0 && x < N * N); Hand.sweep(c.map(i => $$('#sl .tile2')[i])); };
      draw();
    }
    level();
  } });

act({ id: 'hanoi', zone: 'B', brain: 'L', ages: [2, 3], ic: '🗼', name: 'Tháp Hà Nội', sub: 'Chuyển tháp, đĩa to không đè đĩa nhỏ',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let n = byAge(3, 3, 4); const maxN = byAge(3, 4, 6); const first = firstTime(me.id);
    function level() {
      const pegs = [[...Array(n).keys()].map(i => n - i), [], []]; let hold = null, moves = 0; const best = 2 ** n - 1;
      const COLS = ['#e63946', '#fb8500', '#ffb703', '#52b788', '#219ebc', '#8e44ad'];
      $('#app').innerHTML = `<div class="quiz">${topBar(`🗼 ${n} đĩa`, `Chuyển cả tháp sang cột bên phải. Ít nhất ${best} bước`)}<div class="hudbar"><span>👣 <b id="hm">0</b> / ${best}</span></div><div class="hanoi" id="hn"></div></div>`;
      const draw = () => { $('#hn').innerHTML = pegs.map((p, i) => `<div class="peg ${hold === i ? 'sel' : ''}" data-i="${i}"><i class="rod"></i>${p.map((d, j) => `<span class="disk ${hold === i && j === p.length - 1 ? 'up' : ''}" style="width:${30 + d * 60 / n}%;background:${COLS[d - 1]}"></span>`).join('')}</div>`).join(''); $('#hm').textContent = moves;
        $$('.peg').forEach(p => p.onclick = () => tap(+p.dataset.i)); };
      const tap = async i => {
        Hand.stop();
        if (hold === null) { if (pegs[i].length) { hold = i; sfx.pop(); } draw(); return; }
        if (hold === i) { hold = null; draw(); return; }
        const d = pegs[hold][pegs[hold].length - 1], top = pegs[i][pegs[i].length - 1];
        if (top && top < d) { sfx.bad(); $$('.peg')[i].classList.add('shake'); setTimeout(() => draw(), 400); hold = null; return; }
        pegs[i].push(pegs[hold].pop()); hold = null; moves++; sfx.tick(); draw();
        if (pegs[2].length === n) { sfx.win(); Confetti.burst(); stat(me.id, moves <= best); addStar(moves <= best ? 3 : 2, me.brain); await sleep(1500); if (!alive(tok)) return; if (n >= maxN) finish(me, 0, 0); else { n++; level(); } }
      };
      $('#hintBtn').onclick = () => { // bước tối ưu từ trạng thái hiện tại (đệ quy)
        const pos = Array(n + 1); pegs.forEach((p, i) => p.forEach(d => pos[d] = i));
        const step = (k, to) => { if (k === 0) return null; if (pos[k] === to) return step(k - 1, to); const other = 3 - pos[k] - to; return step(k - 1, other) || [pos[k], to]; };
        const s = step(n, 2); if (s) Hand.drag($$('.peg')[s[0]], $$('.peg')[s[1]], 1);
      };
      draw(); if (first && n === byAge(3, 3, 4)) setTimeout(() => alive(tok) && Hand.drag($$('.peg')[0], $$('.peg')[2], 2), 700);
    }
    level();
  } });

act({ id: 'caro', zone: 'B', brain: 'L', ages: [1, 3], ic: '⭕', name: 'Cờ ca-rô với Nghé', sub: 'Xếp 3 ô thẳng hàng',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let wins = 0, games = 0;
    const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const winner = b => { for (const [a, c, d] of L) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.every(Boolean) ? 'T' : null; };
    const mm = (b, me2) => { const w = winner(b); if (w === 'O') return 1; if (w === 'X') return -1; if (w === 'T') return 0; let best = me2 ? -2 : 2;
      for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = me2 ? 'O' : 'X'; const v = mm(b, !me2); b[i] = null; best = me2 ? Math.max(best, v) : Math.min(best, v); } return best; };
    const ai = b => { const free = [...Array(9).keys()].filter(i => !b[i]); if (Math.random() < byAge(.6, .3, 0)) return pick(free);
      let bv = -2, bi = free[0]; for (const i of shuffle(free)) { b[i] = 'O'; const v = mm(b, false); b[i] = null; if (v > bv) { bv = v; bi = i; } } return bi; };
    function game() {
      const b = Array(9).fill(null); let busy = false;
      $('#app').innerHTML = `<div class="quiz">${topBar(`🧒 ✖️ vs ⭕ ${Mascot.html('tiny')}`, 'Bé đi ✖️ trước. Ai xếp được 3 ô thẳng hàng sẽ thắng!')}<div class="hudbar"><span>🏆 <b>${wins}</b> / ${games}</span></div><div class="grid caro" id="cr" style="--n:3">${b.map((_, k) => `<div class="cell" data-k="${k}"></div>`).join('')}</div></div>`;
      const cells = $$('#cr .cell');
      const end = async w => { busy = true; games++; if (w === 'X') { wins++; sfx.win(); Confetti.burst(); addStar(2, me.brain); } else if (w === 'O') { sfx.bad(); Mascot.mood('happy'); } else { sfx.pop(); addStar(1, me.brain); }
        const line = L.find(([a, c, d]) => b[a] && b[a] === b[c] && b[a] === b[d]); if (line) line.forEach(i => cells[i].classList.add('win'));
        stat(me.id, w !== 'O'); toast(w === 'X' ? '🎉 Bé thắng!' : w === 'O' ? '🐃 Nghé thắng ván này!' : '🤝 Hòa!'); await sleep(1800); if (!alive(tok)) return; if (games >= 5) finish(me, wins, games); else game(); };
      $('#hintBtn').onclick = () => { let bv = 2, bi = -1; for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = 'X'; const v = mm(b, true); b[i] = null; if (v < bv) { bv = v; bi = i; } } if (bi >= 0) Hand.tap(cells[bi], 1); };
      cells.forEach(c => c.onclick = async () => {
        const k = +c.dataset.k; if (busy || b[k]) return; Hand.stop(); b[k] = 'X'; c.innerHTML = '<span class="pop-in">✖️</span>'; sfx.pop(); let w = winner(b); if (w) return end(w);
        busy = true; await sleep(500); if (!alive(tok)) return; const j = ai(b); b[j] = 'O'; cells[j].innerHTML = '<span class="pop-in">⭕</span>'; sfx.flip(); busy = false; w = winner(b); if (w) end(w);
      });
    }
    game();
  } });

act({ id: 'lights', zone: 'B', brain: 'L', ages: [2, 3], ic: '💡', name: 'Tắt hết đèn', sub: 'Chạm 1 ô, đổi cả ô bên cạnh',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const LV = byAge([[3, 2]], [[3, 2], [3, 3], [3, 4]], [[3, 3], [4, 4], [4, 6], [5, 6], [5, 9]]);
    function level() {
      const [N, k] = LV[lv]; const on = Array(N * N).fill(false); const sol = sample([...on.keys()], k);
      const flip = i => { const x = i % N, y = (i / N) | 0; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const a = x + dx, c = y + dy; if (a >= 0 && c >= 0 && a < N && c < N) on[c * N + a] = !on[c * N + a]; }); };
      sol.forEach(flip); const need = new Set(sol);
      $('#app').innerHTML = `<div class="quiz">${topBar('💡💡 ➜ ⚫⚫', `Màn ${lv + 1}/${LV.length}: chạm một ô sẽ đổi ô đó và 4 ô xung quanh. Tắt hết đèn!`)}<div class="grid lo" id="lo" style="--n:${N}">${on.map((_, i) => `<div class="cell" data-i="${i}"></div>`).join('')}</div></div>`;
      const cells = $$('#lo .cell'); const draw = () => cells.forEach((c, i) => c.classList.toggle('on', on[i])); draw();
      $('#hintBtn').onclick = () => { const i = [...need][0]; if (i != null) Hand.tap(cells[i], 1); };
      cells.forEach(c => c.onclick = async () => { Hand.stop(); const i = +c.dataset.i; flip(i); need.has(i) ? need.delete(i) : need.add(i); sfx.tick(); draw();
        if (on.every(v => !v)) { sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1300); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); } });
    }
    level();
  } });

act({ id: 'mastermind', zone: 'B', brain: 'L', ages: [2, 3], ic: '🎯', name: 'Đoán mã màu', sub: 'Suy luận tìm mã bí mật',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 3;
    const C = ['#e63946', '#ffb703', '#52b788', '#219ebc', '#8e44ad', '#ff8fab'];
    function round() {
      const P = byAge(3, 3, 4), K = byAge(4, 4, 6), MAXT = byAge(8, 8, 10); const code = Array.from({ length: P }, () => rnd(0, K - 1)); let cur = [], tries = [];
      $('#app').innerHTML = `<div class="quiz">${topBar('🔒 ❓❓❓', `Đoán mã ${P} màu. ● = đúng màu đúng chỗ, ○ = đúng màu sai chỗ`, R, r)}
        <div class="mm" id="mmb"></div><div class="mmcur" id="mmc"></div>
        <div class="palette">${C.slice(0, K).map((c, k) => `<button class="sw" data-c="${k}" style="background:${c}"></button>`).join('')}<button class="sw er" data-c="-1">⌫</button></div></div>`;
      const peg = c => `<i class="pg" style="background:${c < 0 ? '#e9ecef' : C[c]}"></i>`;
      const draw = () => { $('#mmb').innerHTML = tries.map(t => `<div class="mmrow">${t.g.map(peg).join('')}<span class="fb">${'●'.repeat(t.b)}${'○'.repeat(t.w)}</span></div>`).join('');
        $('#mmc').innerHTML = Array.from({ length: P }, (_, k) => peg(cur[k] ?? -1)).join(''); };
      draw();
      $('#hintBtn').onclick = () => { const k = cur.length < P ? cur.length : 0; Hand.tap($(`.sw[data-c="${code[k]}"]`), 1); };
      $$('.sw').forEach(b => b.onclick = async () => {
        const c = +b.dataset.c; if (c < 0) { cur.pop(); draw(); return; } if (cur.length >= P) return; cur.push(c); sfx.pop(); draw();
        if (cur.length === P) {
          let bl = 0, wh = 0; const a = [], bb = []; cur.forEach((x, i) => { if (x === code[i]) bl++; else { a.push(x); bb.push(code[i]); } }); a.forEach(x => { const j = bb.indexOf(x); if (j >= 0) { wh++; bb.splice(j, 1); } });
          tries.push({ g: cur, b: bl, w: wh }); cur = []; draw(); await sleep(300);
          if (bl === P || tries.length >= MAXT) { const ok = bl === P; if (ok) { sfx.win(); Confetti.burst(); score++; addStar(3, me.brain); } else { sfx.bad(); $('#mmc').innerHTML = code.map(peg).join(''); } stat(me.id, ok); await sleep(1800); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); }
        }
      });
    }
    round();
  } });

function cubesSVG(h) { // h: mảng cao độ trên lưới vuông (hàng sau → trước)
  const N = Math.sqrt(h.length), s = 26; let out = '';
  const iso = (x, y, z) => [150 + (x - y) * s * .87, 60 + (x + y) * s * .5 - z * s];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let z = 0; z < h[y * N + x]; z++) {
    const [cx, cy] = iso(x, y, z); const p = (pts, c) => `<polygon points="${pts.map(([a, b]) => `${cx + a},${cy + b}`).join(' ')}" fill="${c}" stroke="#283044" stroke-width="1.5"/>`;
    out += p([[0, 0], [s * .87, s * .5], [0, s], [-s * .87, s * .5]], '#ffd166') + p([[-s * .87, s * .5], [0, s], [0, 2 * s], [-s * .87, s * 1.5]], '#f4a261') + p([[0, s], [s * .87, s * .5], [s * .87, s * 1.5], [0, 2 * s]], '#e76f51');
  }
  return `<svg class="cubes" viewBox="0 -60 300 260">${out}</svg>`;
}
act({ id: 'cubes', zone: 'B', brain: 'R', ages: [2, 3], ic: '🧊', name: 'Đếm khối lập phương', sub: 'Tưởng tượng trong không gian',
  run() {
    runQuiz(this, { rounds: 8, make(i) {
      const N = byAge(2, 2, 3); let h; do { h = Array.from({ length: N * N }, () => rnd(0, byAge(2, 2, 3))); } while (h.reduce((a, b) => a + b, 0) < 3);
      for (let k = 0; k < h.length; k++) { const x = k % N, y = (k / N) | 0; if (y > 0 && h[k] > h[k - N]) h[k] = h[k - N]; } // khối phía trước không cao hơn khối phía sau để thấy rõ
      const n = h.reduce((a, b) => a + b, 0);
      return { q: cubesSVG(h), tip: 'Có tất cả bao nhiêu khối lập phương? (khối bên dưới vẫn được tính)', cols: 3, options: near(n, 2, 3, 1).map(v => ({ html: numCard(v), ok: v === n })) };
    } });
  } });

const POLY = [[[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1]], [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 1], [1, 0], [1, 1], [2, 1], [2, 2]]];
const rotP = p => p.map(([x, y]) => [-y, x]); const mirP = p => p.map(([x, y]) => [-x, y]);
const normP = p => { const mx = Math.min(...p.map(a => a[0])), my = Math.min(...p.map(a => a[1])); return p.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const keyP = p => JSON.stringify(normP(p));
const polySVG = (p, col) => { const q = normP(p); const W = Math.max(...q.map(a => a[0])) + 1, H = Math.max(...q.map(a => a[1])) + 1, M = Math.max(W, H);
  return `<svg class="poly" viewBox="-0.2 -0.2 ${M + .4} ${M + .4}">${q.map(([x, y], i) => `<rect x="${x + (M - W) / 2}" y="${y + (M - H) / 2}" width="1" height="1" rx=".12" fill="${i === 0 ? '#283044' : col}" stroke="#fff" stroke-width=".08"/>`).join('')}</svg>`; };
act({ id: 'rotate', zone: 'B', brain: 'R', ages: [2, 3], ic: '🔄', name: 'Xoay hình trong đầu', sub: 'Hình nào là hình đã xoay?',
  run() {
    runQuiz(this, { rounds: 10, make() {
      let p = pick(POLY); const col = pick(['#219ebc', '#e63946', '#52b788', '#8e44ad', '#fb8500']);
      const r = rnd(1, 3); let rp = p; for (let k = 0; k < r; k++) rp = rotP(rp);
      const wrong = []; let m = mirP(p); for (let k = 0; k < 4 && wrong.length < byAge(2, 2, 3); k++) { if (keyP(m) !== keyP(rp) && !wrong.some(w => keyP(w) === keyP(m)) && ![0, 1, 2, 3].some(t => { let x = p; for (let j = 0; j < t; j++) x = rotP(x); return keyP(x) === keyP(m); })) wrong.push(m); m = rotP(m); }
      while (wrong.length < 2) wrong.push(pick(POLY.filter(x => x !== p)));
      return { q: `${polySVG(p, col)} <span class="rot-ic">🔄</span>`, tip: 'Hình nào là hình này đã được xoay (không lật)? Ô màu đậm giúp nhận ra hướng.', cols: wrong.length + 1,
        options: shuffle([{ html: polySVG(rp, col), ok: true }, ...wrong.map(w => ({ html: polySVG(w, col), ok: false }))]) };
    } });
  } });

act({ id: 'algebra', zone: 'B', brain: 'L', ages: [2, 3], ic: '🍎', name: 'Giải đố hình – số', sub: '🍎 + 🍎 = 6 thì 🍎 = ?',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const [A, B] = sample(['🍎', '🍌', '🥭', '🍉', '⭐', '🐟', '🌸'], 2); const a = rnd(1, byAge(5, 6, 9)), b = rnd(1, byAge(5, 6, 9));
      const row = (items, v) => `<div class="eqrow">${items.map(I).join('<b>+</b>')}<b>=</b>${big(v)}</div>`;
      if (AGE() === 2) return { q: row([A, A, A], 3 * a), tip: 'Mỗi hình bằng mấy?', cols: 3, visual: `<div class="eqrow">${I(A)}<b>=</b><span class="qmark">?</span></div>`, options: near(a, 3, 3, 1).map(v => ({ html: numCard(v), ok: v === a })) };
      return { q: `<div class="eqs">${row([A, A], 2 * a)}${row([A, B], a + b)}</div>`, tip: 'Mỗi hình là một số. Tìm số của hình thứ hai!', cols: 3, visual: `<div class="eqrow">${I(B)}<b>=</b><span class="qmark">?</span></div>`, options: near(b, 3, 3, 0).map(v => ({ html: numCard(v), ok: v === b })) };
    } });
  } });

act({ id: 'magic', zone: 'B', brain: 'L', ages: [3, 3], ic: '✨', name: 'Ma phương', sub: 'Mỗi hàng, cột, chéo cộng bằng 15',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const LV = [2, 3, 4, 5, 6];
    function level() {
      let sq = [2, 7, 6, 9, 5, 1, 4, 3, 8]; const T = [x => x, x => [6, 3, 0, 7, 4, 1, 8, 5, 2].map(i => x[i]), x => [2, 1, 0, 5, 4, 3, 8, 7, 6].map(i => x[i])];
      for (let k = 0; k < rnd(0, 3); k++) sq = T[1](sq); if (Math.random() < .5) sq = T[2](sq);
      const blanks = new Set(sample([...Array(9).keys()], LV[lv])); const cur = {}; let sel = [...blanks][0];
      $('#app').innerHTML = `<div class="quiz">${topBar('✨ = 15', `Màn ${lv + 1}/${LV.length}: điền số 1–9 sao cho mỗi hàng, cột, đường chéo có tổng 15`)}
        <div class="grid sk ms" style="--n:3">${sq.map((v, k) => `<div class="cell ${blanks.has(k) ? 'blank' : 'given'}" data-k="${k}">${blanks.has(k) ? '' : big(v)}</div>`).join('')}</div>
        <div class="palette">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => `<button class="sw ic" data-v="${v}">${v}</button>`).join('')}</div></div>`;
      const cells = $$('.ms .cell'); const mark = () => cells.forEach(c => c.classList.toggle('sel', +c.dataset.k === sel)); mark();
      cells.forEach(c => c.onclick = () => { if (blanks.has(+c.dataset.k) && cur[+c.dataset.k] == null) { sel = +c.dataset.k; mark(); } });
      $('#hintBtn').onclick = () => Hand.tap($(`.sw[data-v="${sq[sel]}"]`), 1);
      $$('.sw.ic').forEach(b => b.onclick = async () => {
        if (sel == null) return; const v = +b.dataset.v;
        if (v === sq[sel]) { cur[sel] = v; cells[sel].innerHTML = big(v); cells[sel].classList.add('ok', 'pop-in'); sfx.ok(); sel = [...blanks].find(k => cur[k] == null); mark();
          if (sel == null) { sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1300); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); } }
        else { sfx.bad(); cells[sel].classList.add('shake'); setTimeout(() => cells[sel] && cells[sel].classList.remove('shake'), 500); stat(me.id, false); }
      });
    }
    level();
  } });

act({ id: 'nim', zone: 'B', brain: 'L', ages: [2, 3], ic: '🥢', name: 'Bốc que với Nghé', sub: 'Ai bốc que cuối cùng thì thua',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let wins = 0, games = 0;
    function game() {
      let n = byAge(10, 13, rnd(15, 21)), busy = false;
      $('#app').innerHTML = `<div class="quiz">${topBar(`🥢 ➜ 1, 2, 3`, 'Mỗi lượt bốc 1, 2 hoặc 3 que. Ai phải bốc que CUỐI CÙNG sẽ thua!')}<div class="hudbar"><span>🏆 <b>${wins}</b> / ${games}</span></div>
        <div class="sticks" id="sk"></div><div class="turn" id="tn"></div><div class="opts cols3">${[1, 2, 3].map(k => `<button class="opt" data-k="${k}">${'🥢'.repeat(k)}</button>`).join('')}</div></div>`;
      const draw = () => { $('#sk').innerHTML = Array.from({ length: n }, (_, i) => `<i style="animation-delay:${i * 20}ms"></i>`).join(''); $$('.opt').forEach(b => b.disabled = +b.dataset.k > n || busy); };
      const end = async meWin => { games++; if (meWin) { wins++; sfx.win(); Confetti.burst(); addStar(3, me.brain); toast('🎉 Bé thắng!'); } else { sfx.bad(); toast('🐃 Nghé thắng ván này!'); } stat(me.id, meWin); await sleep(1800); if (!alive(tok)) return; if (games >= 3) finish(me, wins, games); else game(); };
      $('#hintBtn').onclick = () => { const k = (n - 1) % 4 || 1; Hand.tap($(`.opt[data-k="${Math.min(k, n)}"]`), 1); };
      $$('.opt').forEach(b => b.onclick = async () => {
        if (busy) return; const k = +b.dataset.k; n -= k; sfx.pop(); draw(); if (n === 0) return end(false);
        busy = true; $('#tn').innerHTML = Mascot.html('tiny') + ' 🤔'; draw(); await sleep(900); if (!alive(tok)) return;
        let t = (n - 1) % 4; if (!t || Math.random() < byAge(.5, .3, .05)) t = rnd(1, Math.min(3, n)); n -= t; sfx.flip(); $('#tn').innerHTML = Mascot.html('tiny') + ' ➜ ' + '🥢'.repeat(t);
        busy = false; draw(); if (n === 0) end(true);
      });
      draw();
    }
    game();
  } });

act({ id: 'cipher', zone: 'B', brain: 'L', ages: [2, 3], ic: '🔐', name: 'Giải mật mã', sub: 'Dùng bảng mã để giải đố',
  run() {
    runQuiz(this, { rounds: 8, make(i) {
      const icons = sample(['🍎', '🍌', '⭐', '🐟', '🌸', '🐃', '🥭', '🎈', '🦋'], 5); const vals = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const key = `<div class="key">${icons.map((e, k) => `<span>${I(e)}<b>=${vals[k]}</b></span>`).join('')}</div>`;
      if (AGE() === 3 && i % 2) { const w = pick(['BÉ', 'MẸ', 'BỐ', 'CÁ', 'GÀ', 'HOA', 'SAO', 'VOI', 'NHÀ', 'CÂY']); const L = 'ABCDEGHIKLMNOPQRSTUVXYĐÂÊÔƠƯĂÉÁÀẸỐ'.split(''); const code = [...w].map(c => L.indexOf(c) + 1);
        const tbl = `<div class="key sm">${[...new Set([...w])].concat(sample(L.filter(c => !w.includes(c)), 3)).sort((a, b) => L.indexOf(a) - L.indexOf(b)).map(c => `<span><b>${L.indexOf(c) + 1}</b>=${c}</span>`).join('')}</div>`;
        const wrong = sample(['BÉ', 'MẸ', 'BỐ', 'CÁ', 'GÀ', 'HOA', 'SAO', 'VOI', 'NHÀ', 'CÂY'].filter(x => x !== w && x.length === w.length), 2);
        return { q: `<div class="eqs">${tbl}<div class="eqrow">${code.map(big).join(' - ')}</div></div>`, tip: 'Dùng bảng: mỗi số là một chữ cái. Đó là từ gì?', cols: 3, options: shuffle([w, ...wrong]).map(x => ({ html: txt(x, 'word2'), ok: x === w })) }; }
      const a = rnd(0, 4), b = rnd(0, 4); const op = AGE() === 3 && Math.random() < .5 ? '×' : '+'; const ans = op === '+' ? vals[a] + vals[b] : vals[a] * vals[b];
      return { q: `<div class="eqs">${key}<div class="eqrow">${I(icons[a])}<b>${op}</b>${I(icons[b])}<b>=</b><span class="qmark">?</span></div></div>`, tip: 'Dùng bảng mã để tính', cols: 3, options: near(ans, 4, 3, 0).map(v => ({ html: numCard(v), ok: v === ans })) };
    } });
  } });
