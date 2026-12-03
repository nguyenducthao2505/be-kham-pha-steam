/* ==== S – Khoa học, T – Công nghệ ==== */
'use strict';
const ACTS = [];
const act = d => ACTS.push(d);
/* tạo 3–4 lựa chọn: 1 đúng + các sai lấy từ pool */
function choices(right, pool, n = 3, eq = (a, b) => a === b) {
  const wrong = sample(pool.filter(x => !eq(x, right)), n - 1);
  return shuffle([{ v: right, ok: true }, ...wrong.map(v => ({ v, ok: false }))]);
}

/* ---------------- KHOA HỌC ---------------- */
act({ id: 'habitat', zone: 'S', brain: 'L', ic: '🐃', name: 'Nhà của con vật', sub: 'Kéo con vật về đúng nhà',
  run() {
    runSort(this, { q: `${I('🐒')}${I('🐟')}${I('🐦')} ➜ ${I('🏠')}`, tip: 'Kéo mỗi con vật về nơi nó sống', rounds: 3, perRound: 6,
      bins: [{ key: 'nuoc', html: '🌊', label: 'Dưới nước', cls: 'b-water' }, { key: 'rung', html: '🌳', label: 'Trong rừng', cls: 'b-forest' }, { key: 'troi', html: '☁️', label: 'Trên trời', cls: 'b-sky' }, { key: 'trai', html: '🏡', label: 'Trang trại', cls: 'b-farm' }],
      items: [...['🐟', '🐠', '🦀', '🦐', '🐙', '🐳', '🐬', '🦑', '🦈'].map(k => ({ k, bin: 'nuoc' })),
        ...['🐒', '🐘', '🐅', '🐻', '🦌', '🐍', '🦊', '🦔', '🦍'].map(k => ({ k, bin: 'rung' })),
        ...['🦅', '🐦', '🦋', '🐝', '🦜', '🕊️'].map(k => ({ k, bin: 'troi' })),
        ...['🐃', '🐄', '🐓', '🐖', '🐐', '🦆', '🐕', '🐈', '🐑', '🐇'].map(k => ({ k, bin: 'trai' }))] });
  } });

act({ id: 'life', zone: 'S', brain: 'L', ic: '🌱', name: 'Lớn lên thế nào?', sub: 'Xếp theo thứ tự trước – sau',
  run() {
    runSequence(this, { q: `${I('🥚')}➜${I('🐣')}➜${I('❓')}`, tip: 'Chạm các hình theo thứ tự 1, 2, 3…', rounds: 7, seqs: [
      { items: ['🥚', '🐣', '🐥', '🐓'], cap: 'Quả trứng nở thành gà' },
      { items: ['🌰', '🌱', '🌿', '🌳'], cap: 'Hạt nảy mầm thành cây' },
      { items: ['🌱', '🌾', '🍚'], cap: 'Cây mạ → cây lúa → bát cơm' },
      { items: ['🥚', '🐛', '🦋'], cap: 'Trứng → sâu → bướm' },
      { items: ['👶', '🧒', '🧑', '🧓'], cap: 'Em bé lớn lên' },
      { items: ['🌅', '☀️', '🌇', '🌙'], cap: 'Sáng → trưa → chiều → tối' },
      { items: ['🌸', '🍏', '🍎'], cap: 'Hoa → quả xanh → quả chín' },
      { items: ['🧱', '🏗️', '🏠'], cap: 'Xây một ngôi nhà' },
      { items: ['🌑', '🌓', '🌕'], cap: 'Mặt trăng tròn dần' },
      { items: ['🧊', '💧', '☁️'], cap: 'Đá tan thành nước, nước bay hơi' },
      { items: ['🛌', '🪥', '🍚', '🎒'], cap: 'Buổi sáng của bé' },
      { items: ['🌧️', '🌈', '☀️'], cap: 'Mưa xong thì có cầu vồng' }] });
  } });

act({ id: 'float', zone: 'S', brain: 'L', ic: '⛵', name: 'Chìm hay nổi?', sub: 'Thí nghiệm với chậu nước',
  run() {
    runSort(this, { q: `${I('🪵')}${I('🪨')} ➜ 💧`, tip: 'Đồ nào nổi, đồ nào chìm? Kéo vào đúng chậu', rounds: 3, perRound: 6,
      bins: [{ key: 'noi', html: '<span class="tank float">〰️⬆️</span>', label: 'Nổi', cls: 'b-water' }, { key: 'chim', html: '<span class="tank sink">〰️⬇️</span>', label: 'Chìm', cls: 'b-deep' }],
      items: [...['🍃', '🦆', '⛵', '🪵', '🥥', '🛟', '🍎', '🏐', '🪶'].map(k => ({ k, bin: 'noi' })), ...['🪨', '🔑', '🪙', '✂️', '🔨', '💍', '⚓', '🔩'].map(k => ({ k, bin: 'chim' }))],
      onPlace: (it, el) => el.classList.add(it.bin === 'noi' ? 'bob' : 'sinkdown') });
  } });

act({ id: 'magnet', zone: 'S', brain: 'L', ic: '🧲', name: 'Nam châm hút gì?', sub: 'Đồ sắt bị nam châm hút',
  run() {
    runSort(this, { q: `🧲 ➜ ${I('🔑')} ?`, tip: 'Nam châm hút đồ bằng sắt', rounds: 3, perRound: 6,
      bins: [{ key: 'hut', html: '🧲✨', label: 'Bị hút', cls: 'b-magnet' }, { key: 'khong', html: '🧲❌', label: 'Không hút', cls: 'b-plain' }],
      items: [...['🔑', '📎', '🔩', '✂️', '🪛', '🔧', '🧷', '⚓'].map(k => ({ k, bin: 'hut' })), ...['🧸', '🍎', '🪵', '📄', '🧦', '🎈', '🍃', '🧻', '🖍️'].map(k => ({ k, bin: 'khong' }))],
      onPlace: (it, el) => it.bin === 'hut' && el.classList.add('zap') });
  } });

const SENSES = [{ k: 'mat', ic: '👀', lb: 'Nhìn', items: ['🌈', '📺', '🎆', '⭐', '🖼️'] }, { k: 'tai', ic: '👂', lb: 'Nghe', items: ['🔔', '🥁', '🎺', 'trongdong', '📯', '🐓'] },
  { k: 'mui', ic: '👃', lb: 'Ngửi', items: ['🌸', '🌹', '🍜', '☕', '🧄'] }, { k: 'luoi', ic: '👅', lb: 'Nếm', items: ['🍋', '🍦', '🍬', '🍉', '🧂'] }, { k: 'tay', ic: '✋', lb: 'Sờ', items: ['🧸', '🌵', '🧊', '🐇', '🧶'] }];
act({ id: 'senses', zone: 'S', brain: 'L', ic: '👀', name: 'Năm giác quan', sub: 'Mắt, tai, mũi, lưỡi, tay',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const s = pick(SENSES), it = pick(s.items);
      return { q: `<span class="big pulse">${I(it)}</span>`, tip: 'Bé dùng bộ phận nào để cảm nhận?', cols: 5,
        options: SENSES.map(x => ({ html: card(x.ic, x.lb), ok: x === s })) };
    } });
  } });

const WEATHER = [{ w: 'rain', sc: '🌧️', ok: ['aomua', '☂️', '👢'] }, { w: 'sun', sc: '☀️', ok: ['nonla', '🕶️', '🧴'] }, { w: 'cold', sc: '❄️', ok: ['aolen', '🧣', '🧤'] }, { w: 'wind', sc: '🌬️', ok: ['dieu', '🪁'] }];
act({ id: 'weather', zone: 'S', brain: 'L', ic: '🌦️', name: 'Thời tiết hôm nay', sub: 'Chọn đồ phù hợp',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const w = pick(WEATHER), right = pick(w.ok);
      const wrong = sample(WEATHER.filter(x => x !== w).flatMap(x => x.ok), 2);
      return { q: `<div class="wx wx-${w.w}"><span class="sky">${w.sc}</span>${Mascot.html('tiny')}</div>`, tip: 'Trời thế này bé mang theo gì?',
        options: shuffle([{ html: I(right), ok: true }, ...wrong.map(x => ({ html: I(x), ok: false }))]) };
    } });
  } });

const ORIGIN = [['🥛', '🐄'], ['🥚', '🐓'], ['🍯', '🐝'], ['🍚', '🌾'], ['nuocmam', '🐟'], ['🧶', '🐑'], ['🍞', 'luami'], ['🧃', '🍎'], ['🍟', '🥔'], ['📄', '🌳'], ['🍵', '🍃'], ['🪑', '🪵'], ['🧀', '🐐'], ['🥜', '🌱']];
act({ id: 'origin', zone: 'S', brain: 'L', ic: '🥛', name: 'Từ đâu mà có?', sub: 'Sữa từ bò, mật từ ong…',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const [p, s] = pick(ORIGIN);
      return { q: `<span class="big">${I(p)}</span><span class="from">⬅️</span><span class="qmark">?</span>`, tip: 'Thứ này được làm ra từ đâu?',
        options: choices(s, ORIGIN.map(x => x[1])).map(o => ({ html: I(o.v), ok: o.ok })) };
    } });
  } });

act({ id: 'daynight', zone: 'S', brain: 'L', ic: '🌗', name: 'Ngày và đêm', sub: 'Ban ngày hay ban đêm?',
  run() {
    runSort(this, { q: '☀️ / 🌙', tip: 'Kéo hình vào ban ngày hoặc ban đêm', rounds: 2, perRound: 6,
      bins: [{ key: 'ngay', html: '☀️', label: 'Ban ngày', cls: 'b-day' }, { key: 'dem', html: '🌙', label: 'Ban đêm', cls: 'b-night' }],
      items: [...['🌞', '🏫', '🌻', '🏖️', '🐓', '🌈', '🪁'].map(k => ({ k, bin: 'ngay' })), ...['⭐', '🦉', '🛌', '🦇', '🌃', '🏮', '🥱'].map(k => ({ k, bin: 'dem' }))] });
  } });

act({ id: 'healthy', zone: 'S', brain: 'L', ic: '🥦', name: 'Ăn gì cho khỏe?', sub: 'Món tốt và món nên ăn ít',
  run() {
    runSort(this, { q: `${I('🥦')} 💪 / ${I('🍭')} 🦷`, tip: 'Kéo món ăn vào đĩa phù hợp', rounds: 2, perRound: 6,
      bins: [{ key: 'tot', html: '💪😊', label: 'Ăn nhiều', cls: 'b-forest' }, { key: 'it', html: '🦷😣', label: 'Ăn ít thôi', cls: 'b-plain' }],
      items: [...['🥦', '🥕', '🍎', '🐟', '🥛', '🍚', '🍌', '🥚', '🍊', '🥬'].map(k => ({ k, bin: 'tot' })), ...['🍭', '🍬', '🍟', '🥤', '🍩', '🧁', '🍫'].map(k => ({ k, bin: 'it' }))] });
  } });

/* ---------------- CÔNG NGHỆ ---------------- */
act({ id: 'vehicle', zone: 'T', brain: 'L', ic: '✈️', name: 'Xe chạy ở đâu?', sub: 'Đường bộ, đường thủy, trên không',
  run() {
    runSort(this, { q: `${I('xemay')}${I('⛵')}${I('✈️')}`, tip: 'Kéo phương tiện về đúng đường', rounds: 3, perRound: 6,
      bins: [{ key: 'bo', html: '🛣️', label: 'Đường bộ', cls: 'b-road' }, { key: 'thuy', html: '🌊', label: 'Đường thủy', cls: 'b-water' }, { key: 'khong', html: '☁️', label: 'Trên trời', cls: 'b-sky' }],
      items: [...['🚗', 'xemay', '🚌', '🚲', '🚚', '🚑', '🚒', '🚜', '🚂'].map(k => ({ k, bin: 'bo' })), ...['⛵', '🚢', '🛶', '🚤', '⛴️'].map(k => ({ k, bin: 'thuy' })), ...['✈️', '🚁', '🎈', '🚀', '🪂', '🛸'].map(k => ({ k, bin: 'khong' }))] });
  } });

const LIGHT = c => `<div class="tlight"><i class="r ${c === 'r' ? 'on' : ''}"></i><i class="y ${c === 'y' ? 'on' : ''}"></i><i class="g ${c === 'g' ? 'on' : ''}"></i></div>`;
act({ id: 'traffic', zone: 'T', brain: 'L', ic: '🚦', name: 'An toàn giao thông', sub: 'Đèn đỏ dừng, đèn xanh đi',
  run() {
    const A = { stop: card('✋', 'Dừng lại'), go: card('🛵', 'Đi'), slow: card('🐢', 'Đi chậm') };
    runQuiz(this, { rounds: 10, make(i) {
      if (i % 3 === 2) {
        const qs = [
          { q: `${I('xemay')}${I('🧒')} ➜ ?`, tip: 'Ngồi xe máy cần đội gì?', r: 'mubaohiem', w: ['nonla', '🎩', '👑'] },
          { q: `🚸 ➜ ?`, tip: 'Qua đường ở đâu?', r: '<span class="zebra"></span>', w: ['🌊', '🏞️'] },
          { q: `🚗 ➜ ?`, tip: 'Ngồi ô tô cần làm gì?', r: '<span class="belt">🔒</span>', w: ['🍦', '🎈'] },
          { q: `🏊 ➜ ?`, tip: 'Đi bơi cần có gì?', r: '🛟', w: ['🎒', '📱'] }];
        const x = pick(qs); const w = sample(x.w, 2);
        return { q: x.q, tip: x.tip, options: shuffle([{ html: x.r.startsWith('<') ? x.r : I(x.r), ok: true }, ...w.map(k => ({ html: I(k), ok: false }))]) };
      }
      const c = pick(['r', 'g', 'y', 'r', 'g']);
      const right = c === 'r' ? 'stop' : c === 'g' ? 'go' : 'slow';
      return { q: `${LIGHT(c)}<span class="road">${I('xemay')}</span>`, tip: 'Đèn này thì làm gì?', cols: 3,
        options: ['stop', 'slow', 'go'].map(k => ({ html: A[k], ok: k === right })) };
    } });
  } });

const JOBS = [['🧑‍⚕️', 'ongnghe'], ['🧑‍🍳', '🍳'], ['🧑‍🌾', 'cuoc'], ['🧑‍🎨', '🎨'], ['🧑‍🚒', '🧯'], ['🧑‍🏫', '📚'], ['🧑‍🔧', '🔧'], ['🧑‍✈️', '✈️'], ['🧑‍🚀', '🚀'], ['💇', '✂️'], ['🎣', 'luoi'], ['👮', '🚓'], ['🧑‍💻', '💻'], ['🧑‍🎤', '🎤']];
act({ id: 'jobs', zone: 'T', brain: 'L', ic: '🧑‍🔧', name: 'Nghề và dụng cụ', sub: 'Ai dùng đồ gì?',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const [p, t] = pick(JOBS);
      return { q: `<span class="big wave">${p}</span> ➜ <span class="qmark">?</span>`, tip: 'Người này cần dụng cụ nào?',
        options: choices(t, JOBS.map(x => x[1])).map(o => ({ html: I(o.v), ok: o.ok })) };
    } });
  } });

const MACH = [['quat', '🌬️'], ['noicom', '🍚'], ['📺', '🎬'], ['maylanh', '❄️'], ['💡', '✨'], ['📞', '🗣️'], ['🧺', '👕'], ['📷', '🖼️'], ['⏰', '⏱️'], ['🔦', '🌑']];
act({ id: 'machine', zone: 'T', brain: 'L', ic: '🔌', name: 'Máy móc trong nhà', sub: 'Máy này dùng để làm gì?',
  run() {
    runQuiz(this, { rounds: 8, make() {
      const [m, f] = pick(MACH);
      return { q: `<span class="big">${I(m)}</span> ➜ <span class="qmark">?</span>`, tip: 'Đồ vật này giúp ta làm gì?',
        options: choices(f, MACH.map(x => x[1])).map(o => ({ html: I(o.v), ok: o.ok })) };
    } });
  } });

/* ---- Lập trình cho Nghé: xếp mũi tên rồi bấm chạy ---- */
const CODE_LEVELS = [
  { n: 4, s: [0, 3], g: [3, 3], w: [] }, { n: 4, s: [3, 3], g: [3, 0], w: [] }, { n: 4, s: [0, 3], g: [3, 0], w: [] },
  { n: 5, s: [0, 4], g: [4, 4], w: [[2, 4]] }, { n: 5, s: [0, 0], g: [4, 4], w: [[1, 1], [3, 3]] }, { n: 5, s: [0, 4], g: [4, 0], w: [[0, 2], [1, 2], [2, 2]] },
  { n: 5, s: [2, 4], g: [2, 0], w: [[2, 2], [1, 2], [3, 2]] }, { n: 6, s: [0, 5], g: [5, 0], w: [[1, 4], [2, 4], [3, 2], [4, 2], [4, 1]] },
  { n: 6, s: [0, 0], g: [5, 5], w: [[0, 2], [1, 2], [2, 2], [4, 3], [4, 4], [4, 5]] }, { n: 6, s: [5, 5], g: [0, 0], w: [[5, 3], [4, 3], [3, 3], [1, 1], [1, 2], [1, 0]] },
  { n: 6, s: [0, 2], g: [5, 2], w: [[2, 1], [2, 2], [2, 3], [3, 3], [3, 4], [4, 1]] }, { n: 6, s: [2, 5], g: [3, 0], w: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 1], [3, 1], [2, 1]] }];
act({ id: 'code', zone: 'T', brain: 'L', ic: '🤖', name: 'Lập trình cho Nghé', sub: 'Xếp mũi tên đưa Nghé tới bó cỏ',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    let lv = Math.min(Math.max(store.get('codeLv', 0), byAge(0, 3, 6)), CODE_LEVELS.length - 1);
    const DIR = { u: [0, -1, '⬆️'], d: [0, 1, '⬇️'], l: [-1, 0, '⬅️'], r: [1, 0, '➡️'] };
    const first = firstTime(me.id);
    function level() {
      const L = CODE_LEVELS[lv], N = L.n; let prog = [], running = false;
      const wall = (x, y) => L.w.some(w => w[0] === x && w[1] === y);
      $('#app').innerHTML = `<div class="quiz code">${topBar(`${Mascot.html('tiny')} ➜ 🌿`, `Màn ${lv + 1}/${CODE_LEVELS.length}: xếp mũi tên rồi bấm ▶️`)}
        <div class="code-wrap"><div class="grid" style="--n:${N}">${Array.from({ length: N * N }, (_, k) => { const x = k % N, y = (k / N) | 0;
          return `<div class="cell ${wall(x, y) ? 'rock' : ''}">${wall(x, y) ? '🪨' : x === L.g[0] && y === L.g[1] ? '<span class="goal">🌿</span>' : ''}</div>`; }).join('')}
          <div class="bot" id="bot">${Mascot.html('tiny')}</div></div>
        <div class="panel"><div class="prog" id="prog"></div>
          <div class="pad">${['u', 'l', 'r', 'd'].map(k => `<button class="opt dir" data-d="${k}">${DIR[k][2]}</button>`).join('')}</div>
          <div class="row"><button class="btn red" id="undo">⌫</button><button class="btn green" id="run">▶️</button></div></div></div></div>`;
      const bot = $('#bot'); const place = (x, y) => { bot.style.transform = `translate(${x * 100}%,${y * 100}%)`; };
      bot.style.width = bot.style.height = (100 / N) + '%'; place(...L.s);
      const draw = () => $('#prog').innerHTML = prog.map((d, k) => `<span class="pc" data-k="${k}">${DIR[d][2]}</span>`).join('') || '<span class="ph">⬆️⬅️➡️⬇️ …</span>';
      draw();
      $$('.dir').forEach(b => b.onclick = () => { if (running || prog.length > 20) return; prog.push(b.dataset.d); sfx.pop(); draw(); Hand.stop(); });
      $('#undo').onclick = () => { if (!running) { prog.pop(); draw(); } };
      $('#hintBtn').onclick = () => { // gợi ý bước tiếp theo bằng đường đi ngắn nhất
        const path = bfs(L, N, wall); if (!path) return;
        let [x, y] = L.s; for (const d of prog) { const nx = x + DIR[d][0], ny = y + DIR[d][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N || wall(nx, ny)) break; x = nx; y = ny; }
        const p2 = bfs({ ...L, s: [x, y] }, N, wall); if (p2 && p2.length) Hand.tap($(`.dir[data-d="${p2[0]}"]`), 2);
      };
      if (first && lv === 0) setTimeout(() => alive(tok) && Hand.tap($('.dir[data-d="r"]'), 3), 700);
      $('#run').onclick = async () => {
        if (running || !prog.length) return; running = true; let [x, y] = L.s; let ok = true;
        for (let k = 0; k < prog.length; k++) {
          if (!alive(tok)) return;
          $$('.pc').forEach((p, j) => p.classList.toggle('now', j === k));
          const nx = x + DIR[prog[k]][0], ny = y + DIR[prog[k]][1];
          if (nx < 0 || ny < 0 || nx >= N || ny >= N || wall(nx, ny)) { bot.classList.add('bump'); sfx.bad(); await sleep(600); bot.classList.remove('bump'); ok = false; break; }
          x = nx; y = ny; place(x, y); sfx.tick(); await sleep(450);
        }
        if (ok && x === L.g[0] && y === L.g[1]) {
          sfx.win(); Confetti.at(bot, 80); Mascot.mood('happy'); stat(me.id, true); addStar(2, me.brain);
          lv = Math.min(lv + 1, CODE_LEVELS.length - 1); store.set('codeLv', Math.max(store.get('codeLv', 0), lv));
          await sleep(1400); if (alive(tok)) { if (lv === CODE_LEVELS.length - 1 && store.get('codeDone', false)) finish(me, 0, 0); else { if (lv === CODE_LEVELS.length - 1) store.set('codeDone', true); level(); } }
        } else { if (ok) sfx.bad(); stat(me.id, false); Mascot.mood('sad'); await sleep(400); place(...L.s); running = false; $$('.pc').forEach(p => p.classList.remove('now')); }
      };
    }
    function bfs(L, N, wall) {
      const key = (x, y) => x + ',' + y, prev = { [key(...L.s)]: null }, q = [L.s];
      while (q.length) { const [x, y] = q.shift(); if (x === L.g[0] && y === L.g[1]) { const p = []; let c = key(x, y); while (prev[c]) { p.unshift(prev[c][1]); c = prev[c][0]; } return p; }
        for (const d of ['r', 'd', 'l', 'u']) { const nx = x + DIR[d][0], ny = y + DIR[d][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N || wall(nx, ny) || key(nx, ny) in prev) continue; prev[key(nx, ny)] = [key(x, y), d]; q.push([nx, ny]); } }
      return null;
    }
    level();
  } });

/* ---- Thắp sáng bóng đèn: xoay các đoạn dây cho thông mạch ---- */
act({ id: 'circuit', zone: 'T', brain: 'R', ic: '💡', name: 'Thắp sáng bóng đèn', sub: 'Xoay dây điện cho nối liền',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const first = firstTime(me.id);
    // ống: tập hướng mở (0 trên,1 phải,2 dưới,3 trái)
    const rot = (s, r) => s.map(d => (d + r) % 4);
    function makePath(N) { // đường đi ngẫu nhiên từ (0,0) tới (N-1,N-1), chỉ sang phải / xuống
      for (;;) { let x = 0, y = 0; const p = [[0, 0]]; while (x < N - 1 || y < N - 1) { if (x < N - 1 && (y === N - 1 || Math.random() < .5)) x++; else y++; p.push([x, y]); } return p; }
    }
    function level() {
      const N = [3, 3, 4, 4, 5, 5][Math.min(lv, 5)];
      const path = makePath(N); const tiles = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = path.findIndex(p => p[0] === x && p[1] === y);
        let open;
        if (i >= 0) {
          const pr = i === 0 ? [-1, 0] : path[i - 1], nx = i === path.length - 1 ? [N, N - 1] : path[i + 1];
          const dirTo = (a, b) => b[1] < a[1] ? 0 : b[0] > a[0] ? 1 : b[1] > a[1] ? 2 : 3;
          open = [dirTo([x, y], pr), dirTo([x, y], nx)];
        } else open = pick([[0, 2], [0, 1]]);
        const straight = Math.abs(open[0] - open[1]) === 2;
        tiles.push({ base: straight ? [0, 2] : [0, 1], r: 0, want: open, straight });
      }
      tiles.forEach(t => { // tìm góc quay đúng rồi xáo ngẫu nhiên
        for (let r = 0; r < 4; r++) { const s = rot(t.base, r); if (t.want.every(d => s.includes(d))) t.sol = r; }
        t.r = (t.sol + rnd(1, 3)) % 4;
      });
      const svg = t => t.straight ? '<svg viewBox="0 0 100 100"><path d="M50 0 V100" class="wire"/></svg>' : '<svg viewBox="0 0 100 100"><path d="M50 0 V50 H100" class="wire"/></svg>';
      $('#app').innerHTML = `<div class="quiz circuit">${topBar('🔋 ➜ 💡', `Màn ${lv + 1}: chạm để xoay đoạn dây`)}
        <div class="cwrap"><span class="batt">🔋</span><div class="grid wires" style="--n:${N}">${tiles.map((t, k) => `<div class="cell w" data-k="${k}"><div class="rot" style="transform:rotate(${t.r * 90}deg)">${svg(t)}</div></div>`).join('')}</div><span class="bulb" id="bulb">💡</span></div></div>`;
      const check = () => { // dò từ ô (0,0) mở sang trái
        let x = 0, y = 0, from = 3, seen = 0; const lit = new Set();
        while (seen++ < N * N + 2) {
          if (x < 0 || y < 0 || x >= N || y >= N) return { ok: x === N && y === N - 1, lit };
          const t = tiles[y * N + x], s = rot(t.base, t.r);
          if (!s.includes(from)) return { ok: false, lit };
          lit.add(y * N + x); const out = s.find(d => d !== from);
          const dx = [0, 1, 0, -1][out], dy = [-1, 0, 1, 0][out]; x += dx; y += dy; from = (out + 2) % 4;
        }
        return { ok: false, lit };
      };
      const paint = () => { const c = check(); $$('.cell.w').forEach((e, k) => e.classList.toggle('lit', c.lit.has(k))); return c.ok; };
      paint();
      $('#hintBtn').onclick = () => { const k = tiles.findIndex((t, i) => !rot(t.base, t.r).every(d => rot(t.base, t.sol).includes(d)) && path.some(p => p[1] * N + p[0] === i)); if (k >= 0) Hand.tap($$('.cell.w')[k], 2); };
      if (first && lv === 0) setTimeout(() => alive(tok) && Hand.tap($$('.cell.w')[0], 3), 700);
      let done = false;
      $$('.cell.w').forEach(e => e.onclick = async () => {
        if (done) return; Hand.stop(); const t = tiles[+e.dataset.k]; t.r++; $('.rot', e).style.transform = `rotate(${t.r * 90}deg)`; sfx.flip();
        if (paint()) {
          done = true; $('#bulb').classList.add('on'); sfx.win(); Confetti.at($('#bulb'), 80); stat(me.id, true); addStar(2, me.brain);
          await sleep(1600); if (!alive(tok)) return; lv++; if (lv >= 6) finish(me, 0, 0); else level();
        }
      });
    }
    level();
  } });
