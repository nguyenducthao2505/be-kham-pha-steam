/* ==== L – Ngôn ngữ, W – Cuộc sống & Thế giới, bổ sung Khoa học ==== */
'use strict';
const txt = (s, cls = '') => `<span class="txt ${cls}">${s}</span>`;

/* ---------------- NGÔN NGỮ ---------------- */
const SYL = [['b', 'a', 'ba', '👨'], ['c', 'á', 'cá', '🐟'], ['g', 'à', 'gà', '🐓'], ['b', 'ò', 'bò', '🐄'], ['m', 'è', 'mè', '🌾'], ['l', 'á', 'lá', '🍃'], ['h', 'oa', 'hoa', '🌸'], ['v', 'oi', 'voi', '🐘'], ['m', 'èo', 'mèo', '🐈'], ['n', 'ón', 'nón', 'nonla'], ['s', 'ao', 'sao', '⭐'], ['x', 'e', 'xe', 'xemay'], ['k', 'em', 'kem', '🍦'], ['d', 'ừa', 'dừa', '🥥'], ['r', 'ùa', 'rùa', '🐢'], ['th', 'ỏ', 'thỏ', '🐇'], ['tr', 'âu', 'trâu', '🐃'], ['ch', 'ó', 'chó', '🐕'], ['nh', 'à', 'nhà', '🏠'], ['kh', 'ỉ', 'khỉ', '🐒'], ['ng', 'ựa', 'ngựa', '🐎'], ['qu', 'ạt', 'quạt', 'quat'], ['đ', 'èn', 'đèn', '💡'], ['c', 'ua', 'cua', '🦀'], ['v', 'ịt', 'vịt', '🦆']];
act({ id: 'syllable', zone: 'L', brain: 'L', ages: [1, 2], ic: '🔡', name: 'Ghép vần', sub: 'b + a = ba',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [c, v, w, p] = pick(SYL); const wrong = sample(SYL.filter(x => x[2] !== w), 2).map(x => x[2]);
      return { q: `<span class="big">${I(p)}</span>${txt(c, 'tile')}<b>+</b>${txt(v, 'tile')}<b>=</b><span class="qmark">?</span>`, tip: 'Ghép âm và vần thành tiếng', cols: 3,
        options: shuffle([w, ...wrong]).map(x => ({ html: txt(x, 'word2'), ok: x === w })) };
    } });
  } });

const TONES = [['cá', '🐟'], ['gà', '🐓'], ['lá', '🍃'], ['mũ', '🧢'], ['bò', '🐄'], ['ổi', '🍐'], ['cỏ', '🌿'], ['vở', '📒'], ['mẹ', '👩'], ['bé', '👶'], ['hổ', '🐅'], ['đũa', '🥢'], ['ngựa', '🐎'], ['rổ', '🧺'], ['nến', '🕯️'], ['chuối', '🍌'], ['bút', '✏️'], ['cửa', '🚪'], ['gấu', '🐻'], ['sữa', '🥛']];
const TONE_MARK = { '́': 'sắc', '̀': 'huyền', '̉': 'hỏi', '̃': 'ngã', '̣': 'nặng' };
const toneOf = w => { const d = w.normalize('NFD'); for (const k in TONE_MARK) if (d.includes(k)) return k; return ''; };
const setTone = (w, t) => w.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/, t).normalize('NFC');
act({ id: 'tone', zone: 'L', brain: 'L', ages: [1, 3], ic: '◌́', name: 'Dấu thanh', sub: 'Sắc, huyền, hỏi, ngã, nặng',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [w, p] = pick(TONES); const t = toneOf(w);
      const others = shuffle(Object.keys(TONE_MARK).filter(k => k !== t)).slice(0, byAge(2, 3, 3));
      const opts = shuffle([t, ...others]).map(k => setTone(w, k));
      return { q: `<span class="big">${I(p)}</span>`, tip: 'Chọn chữ viết đúng dấu thanh', cols: opts.length,
        options: opts.map(x => ({ html: txt(x, 'word2'), ok: x === w })) };
    } });
  } });

const SPELL = [['🥭', 'xoài', 'soài'], ['🍊', 'cam', 'kam'], ['🔥', 'lửa', 'nửa'], ['🌳', 'cây', 'kây'], ['🍉', 'dưa hấu', 'giưa hấu'], ['🐉', 'rồng', 'dồng'], ['🍇', 'nho', 'lho'], ['🚪', 'cửa', 'kửa'], ['🧦', 'tất', 'tấc'], ['🧂', 'muối', 'mối'], ['🚂', 'tàu hỏa', 'tàu hõa'], ['🥢', 'đũa', 'đủa'], ['🌙', 'trăng', 'chăng'], ['🏫', 'trường', 'chường'], ['🧇', 'bánh', 'bán'], ['🐛', 'sâu', 'xâu'], ['🎒', 'cặp sách', 'cặp xách'], ['🍲', 'nồi', 'lồi'], ['🌊', 'sóng', 'xóng'], ['🎸', 'đàn ghi-ta', 'đàn gi-ta'], ['🪁', 'con diều', 'con riều'], ['🐟', 'con cá', 'con ká'], ['🥕', 'cà rốt', 'cà dốt'], ['🦓', 'ngựa vằn', 'ngựa dằn']];
act({ id: 'spell', zone: 'L', brain: 'L', ages: [2, 3], ic: '✍️', name: 'Chính tả', sub: 's/x, tr/ch, l/n, d/r/gi',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [p, ok, bad] = pick(SPELL);
      return { q: `<span class="big">${I(p)}</span>`, tip: 'Từ nào viết đúng chính tả?', cols: 2, options: shuffle([ok, bad]).map(x => ({ html: txt(x, 'word2'), ok: x === ok })) };
    } });
  } });

const OPP = [['🔥', 'nóng', '🧊', 'lạnh'], ['🐘', 'to', '🐁', 'nhỏ'], ['🦒', 'cao', '🐢', 'thấp'], ['☀️', 'ngày', '🌙', 'đêm'], ['😀', 'vui', '😢', 'buồn'], ['🐇', 'nhanh', '🐌', 'chậm'], ['💡', 'sáng', '🌑', 'tối'], ['🍫', 'ngọt', '🍋', 'chua'], ['⬆️', 'lên', '⬇️', 'xuống'], ['🧓', 'già', '👶', 'trẻ'], ['🪶', 'nhẹ', '🪨', 'nặng'], ['🧼', 'sạch', '💩', 'bẩn'], ['🔊', 'to tiếng', '🔈', 'nhỏ tiếng'], ['🥵', 'nóng nực', '🥶', 'rét'], ['🌕', 'tròn', '⬛', 'vuông'], ['🍲', 'đầy', '🥣', 'rỗng'], ['🚪', 'mở', '🔒', 'đóng'], ['🎂', 'mới', '🏚️', 'cũ']];
act({ id: 'opposite', zone: 'L', brain: 'LR', ages: [1, 3], ic: '↔️', name: 'Từ trái nghĩa', sub: 'Nóng – lạnh, to – nhỏ',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const o = pick(OPP); const flip = Math.random() < .5; const [a, aw, b, bw] = flip ? [o[2], o[3], o[0], o[1]] : o;
      const wrong = sample(OPP.filter(x => x !== o), 2).map(x => Math.random() < .5 ? [x[0], x[1]] : [x[2], x[3]]);
            return { q: `${card(a, aw)} ↔ <span class="qmark">?</span>`, tip: 'Chọn từ có nghĩa ngược lại', cols: 3,
        options: shuffle([[b, bw, true], ...wrong.map(w => [...w, false])]).map(([e, w, ok]) => ({ html: card(e, w), ok })) };
    } });
  } });

const RW = [['🐟', 'cá'], ['🐓', 'gà'], ['🐘', 'voi'], ['🐈', 'mèo'], ['🐕', 'chó'], ['🐃', 'trâu'], ['🦆', 'vịt'], ['🐢', 'rùa'], ['🐒', 'khỉ'], ['🐇', 'thỏ'], ['🌸', 'hoa'], ['🌳', 'cây'], ['🏠', 'nhà'], ['🚗', 'ô tô'], ['🚲', 'xe đạp'], ['✈️', 'máy bay'], ['⛵', 'thuyền'], ['🍌', 'chuối'], ['🥭', 'xoài'], ['🍉', 'dưa hấu'], ['☀️', 'mặt trời'], ['🌙', 'mặt trăng'], ['⭐', 'ngôi sao'], ['🌧️', 'trời mưa'], ['📚', 'quyển sách'], ['✏️', 'bút chì'], ['🎒', 'cặp sách'], ['🏫', 'trường học'], ['👩‍🏫', 'cô giáo'], ['🧑‍🌾', 'nông dân'], ['🍚', 'bát cơm'], ['🥢', 'đôi đũa'], ['nonla', 'nón lá'], ['aodai', 'áo dài'], ['banhchung', 'bánh chưng'], ['denongsao', 'đèn ông sao'], ['dieu', 'cánh diều'], ['hoasen', 'hoa sen']];
act({ id: 'readword', zone: 'L', brain: 'L', ages: [2, 3], ic: '📖', name: 'Đọc từ, chọn hình', sub: 'Đọc chữ rồi tìm hình đúng',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [p, w] = pick(RW);
      return { q: txt(w, 'read'), tip: 'Đọc từ rồi chọn hình đúng', cols: byAge(3, 3, 4), options: choices(p, RW.map(x => x[0]), byAge(3, 3, 4)).map(o => ({ html: I(o.v), ok: o.ok })) };
    } });
  } });

/* Xếp chữ thành từ: chạm các chữ cái theo đúng thứ tự */
const SPELLW = [['🐟', 'CÁ'], ['🐓', 'GÀ'], ['🐄', 'BÒ'], ['🐘', 'VOI'], ['🐈', 'MÈO'], ['🐢', 'RÙA'], ['🦀', 'CUA'], ['🍃', 'LÁ'], ['⭐', 'SAO'], ['🍦', 'KEM'], ['🏠', 'NHÀ'], ['🐃', 'TRÂU'], ['🥥', 'DỪA'], ['🍌', 'CHUỐI'], ['🥭', 'XOÀI'], ['📚', 'SÁCH'], ['✏️', 'BÚT'], ['🌙', 'TRĂNG'], ['💡', 'ĐÈN'], ['🐎', 'NGỰA'], ['🌸', 'HOA'], ['🐅', 'HỔ'], ['🐒', 'KHỈ'], ['🦋', 'BƯỚM'], ['🌧️', 'MƯA'], ['🚢', 'TÀU'], ['🥛', 'SỮA'], ['🍞', 'BÁNH'], ['🦆', 'VỊT'], ['🐍', 'RẮN']];
act({ id: 'wordbuild', zone: 'L', brain: 'L', ages: [1, 3], ic: '🔠', name: 'Xếp chữ thành từ', sub: 'Chạm chữ cái theo thứ tự',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 8; const first = firstTime(me.id);
    const pool = SPELLW.filter(([, w]) => [...w].length <= byAge(3, 4, 5));
    function round() {
      const [p, w] = pick(pool); const L = [...w]; const extra = sample('ABCDEGHIKLMNOPSTUVXĐÂÊÔƠƯ'.split('').filter(c => !L.includes(c)), byAge(0, 1, 2));
      const tiles = shuffle([...L.map((c, i) => ({ c, i })), ...extra.map(c => ({ c, i: -1 }))]);
      $('#app').innerHTML = `<div class="quiz">${topBar(`<span class="big">${I(p)}</span>`, 'Chạm các chữ cái để viết tên hình', R, r)}
        <div class="slots">${L.map(() => '<div class="slot lt"></div>').join('')}</div>
        <div class="opts cols${Math.min(tiles.length, 6)}">${tiles.map((t, k) => `<button class="opt pop-in lt" data-k="${k}">${t.c}</button>`).join('')}</div></div>`;
      const slots = $$('.slot'), btns = $$('.opt'); let next = 0, err = 0;
      const want = () => btns.find(b => !b.disabled && tiles[+b.dataset.k].c === L[next]);
      $('#hintBtn').onclick = () => Hand.drag(want(), slots[next], 1);
      if (first && r === 0) setTimeout(() => alive(tok) && Hand.drag(want(), slots[0], 2), 700);
      btns.forEach(b => b.onclick = async () => {
        if (b.disabled) return; Hand.stop();
        if (tiles[+b.dataset.k].c === L[next]) { b.disabled = true; b.classList.add('used'); slots[next].textContent = L[next]; slots[next].classList.add('filled', 'pop-in'); sfx.pop();
          if (++next === L.length) { sfx.ok(); Confetti.at(slots[L.length - 1], 50); stat(me.id, !err); if (!err) { score++; addStar(1, me.brain); } await sleep(1200); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); } }
        else { err++; sfx.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); if (err >= 2) Hand.drag(want(), slots[next], 1); }
      });
    }
    round();
  } });

/* Sắp xếp câu */
const SENT = [['Bé', 'đi', 'học'], ['Mẹ', 'nấu', 'cơm'], ['Bố', 'đọc', 'báo'], ['Con', 'mèo', 'bắt', 'chuột'], ['Bé', 'tưới', 'cây', 'hoa'], ['Trâu', 'cày', 'ruộng'], ['Em', 'yêu', 'bà', 'nội'], ['Chim', 'hót', 'trên', 'cành'], ['Cá', 'bơi', 'dưới', 'nước'], ['Bé', 'chơi', 'thả', 'diều'], ['Trời', 'mưa', 'rất', 'to'], ['Ông', 'đọc', 'truyện', 'cho', 'bé'], ['Chúng', 'em', 'chào', 'cô', 'giáo'], ['Mùa', 'thu', 'lá', 'vàng', 'rơi'], ['Tết', 'đến', 'nhà', 'nhà', 'gói', 'bánh', 'chưng'], ['Bé', 'rửa', 'tay', 'trước', 'khi', 'ăn']];
act({ id: 'sentence', zone: 'L', brain: 'L', ages: [2, 3], ic: '💬', name: 'Sắp xếp câu', sub: 'Xếp từ thành câu đúng',
  run() {
    runSequence(this, { q: '💬 1 ➜ 2 ➜ 3', tip: 'Chạm các từ theo đúng thứ tự để thành câu', rounds: 8, seqs: SENT.filter(s => s.length <= byAge(3, 4, 7)).map(s => ({ items: s.map(w => `__${w}`) })) });
  } });

act({ id: 'alpha', zone: 'L', brain: 'L', ages: [1, 2], ic: '🔤', name: 'Bảng chữ cái', sub: 'Chữ nào còn thiếu?',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const k = rnd(0, LETTERS.length - 5); const seq = LETTERS.slice(k, k + 5); const miss = rnd(1, 3); const ans = seq[miss];
      return { q: `<div class="seqrow">${seq.map((c, i) => i === miss ? '<span class="it qslot">?</span>' : `<span class="it">${txt(c, 'tile')}</span>`).join('')}</div>`, tip: 'Chữ cái nào còn thiếu?', cols: 3,
        options: shuffle([ans, ...sample(LETTERS.filter(c => c !== ans), 2)]).map(c => ({ html: `<span class="letter">${c}</span>`, ok: c === ans })),
        after: async ok => { if (ok) { const q = $('.qslot'); q.textContent = ans; q.classList.add('filled'); await sleep(400); } } };
    } });
  } });

const EN = [['🐱', 'cat'], ['🐶', 'dog'], ['🐟', 'fish'], ['🐦', 'bird'], ['🐘', 'elephant'], ['🐄', 'cow'], ['🦆', 'duck'], ['🐒', 'monkey'], ['🍎', 'apple'], ['🍌', 'banana'], ['🥭', 'mango'], ['🍊', 'orange'], ['🚗', 'car'], ['🚌', 'bus'], ['✈️', 'plane'], ['🚲', 'bike'], ['☀️', 'sun'], ['🌙', 'moon'], ['⭐', 'star'], ['🌳', 'tree'], ['🌸', 'flower'], ['🏠', 'house'], ['📚', 'book'], ['✏️', 'pencil'], ['🎒', 'bag'], ['⚽', 'ball'], ['🥛', 'milk'], ['🍚', 'rice'], ['🍞', 'bread'], ['🥚', 'egg'], ['👁️', 'eye'], ['👂', 'ear'], ['👃', 'nose'], ['✋', 'hand'], ['🦶', 'foot'], ['🔴', 'red'], ['🔵', 'blue'], ['🟢', 'green'], ['🟡', 'yellow'], ['🖤', 'black'], ['🤍', 'white'], ['1️⃣', 'one'], ['2️⃣', 'two'], ['3️⃣', 'three'], ['🔟', 'ten'], ['🏫', 'school'], ['👩‍🏫', 'teacher'], ['👨‍⚕️', 'doctor'], ['🌧️', 'rain'], ['❄️', 'snow']];
act({ id: 'english', zone: 'L', brain: 'L', ages: [2, 3], ic: '🇬🇧', name: 'Tiếng Anh vui', sub: 'Nghe, đọc, chọn hình tiếng Anh',
  run() {
    const en = w => Voice.say('[en]' + w);
    runQuiz(this, { rounds: 12, make(i) {
      const [p, w] = pick(EN); const mode = i % 3;
      if (mode === 2) { setTimeout(() => en(w), 900); return { q: `<button class="big enplay" onclick="Voice.say('[en]${w}')">🔊</button>`, tip: 'Nghe từ tiếng Anh rồi chọn hình đúng. Chạm loa để nghe lại.', cols: byAge(3, 3, 4),
        options: choices(p, EN.map(x => x[0]), byAge(3, 3, 4)).map(o => ({ html: I(o.v), ok: o.ok })), after: ok => ok && en(w) }; }
      if (mode === 1) { setTimeout(() => en(w), 900); return { q: txt(w, 'read en'), tip: 'Từ tiếng Anh này là hình nào?', cols: byAge(3, 3, 4), options: choices(p, EN.map(x => x[0]), byAge(3, 3, 4)).map(o => ({ html: I(o.v), ok: o.ok })), after: ok => ok && en(w) }; }
      return { q: `<span class="big">${I(p)}</span>`, tip: 'Hình này tiếng Anh là gì?', cols: byAge(3, 3, 4), options: choices(w, EN.map(x => x[1]), byAge(3, 3, 4)).map(o => ({ html: txt(o.v, 'word2 en'), ok: o.ok })), after: ok => ok && en(w) };
    } });
  } });
window.EXTRA_SAY = (window.EXTRA_SAY || []).concat(EN.map(x => '[en]' + x[1]));

/* ---------------- CUỘC SỐNG & THẾ GIỚI ---------------- */
function clockSVG(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return `<svg class="clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#ff8fab" stroke-width="10"/>
    ${Array.from({ length: 60 }, (_, k) => { const a = k * 6 * Math.PI / 180, r1 = k % 5 ? 82 : 76; return `<line x1="${100 + Math.sin(a) * r1}" y1="${100 - Math.cos(a) * r1}" x2="${100 + Math.sin(a) * 86}" y2="${100 - Math.cos(a) * 86}" stroke="#283044" stroke-width="${k % 5 ? 1.5 : 3}"/>`; }).join('')}
    ${Array.from({ length: 12 }, (_, k) => { const a = (k + 1) * 30 * Math.PI / 180; return `<text x="${100 + Math.sin(a) * 63}" y="${100 - Math.cos(a) * 63 + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#283044">${k + 1}</text>`; }).join('')}
    <line x1="100" y1="100" x2="${100 + Math.sin(ha * Math.PI / 180) * 44}" y2="${100 - Math.cos(ha * Math.PI / 180) * 44}" stroke="#e63946" stroke-width="8" stroke-linecap="round"/>
    <line x1="100" y1="100" x2="${100 + Math.sin(ma * Math.PI / 180) * 70}" y2="${100 - Math.cos(ma * Math.PI / 180) * 70}" stroke="#219ebc" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="7" fill="#283044"/></svg>`;
}
const tfmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
act({ id: 'clock', zone: 'W', brain: 'L', ages: [1, 3], ic: '🕐', name: 'Xem đồng hồ', sub: 'Giờ đúng, giờ rưỡi, phút',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const h = rnd(1, 12); const m = byAge(0, pick([0, 30, 15, 45]), rnd(0, 11) * 5);
      const opts = new Set([tfmt(h, m)]); while (opts.size < 3) { const hh = Math.random() < .5 ? h : rnd(1, 12), mm = AGE() === 1 ? 0 : Math.random() < .5 ? m : byAge(0, pick([0, 15, 30, 45]), rnd(0, 11) * 5); opts.add(tfmt(hh, mm)); }
      return { q: clockSVG(h, m), tip: 'Đồng hồ chỉ mấy giờ? (kim ngắn đỏ chỉ giờ, kim dài xanh chỉ phút)', cols: 3, options: shuffle([...opts]).map(t => ({ html: `<span class="digital">${t}</span>`, ok: t === tfmt(h, m) })) };
    } });
  } });

const NOTES = [[1000, '#b7b7a4'], [2000, '#a98467'], [5000, '#5e60ce'], [10000, '#d4a373'], [20000, '#4895ef'], [50000, '#e56b6f'], [100000, '#52b788'], [200000, '#e76f51'], [500000, '#4cc9f0']];
const money = v => { const n = NOTES.find(x => x[0] === v); return `<span class="note" style="--c:${n[1]}"><b>${v.toLocaleString('vi-VN')}</b><small>đồng</small></span>`; };
const vnd = v => v.toLocaleString('vi-VN') + 'đ';
act({ id: 'money', zone: 'W', brain: 'L', ages: [2, 3], ic: '💵', name: 'Tiền Việt Nam', sub: 'Đếm tiền, mua hàng',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      const pool = NOTES.map(n => n[0]).filter(v => v <= byAge(10000, 20000, 500000));
      if (AGE() === 3 && i % 2) { // tính tiền thừa
        const item = pick([['🥖', 15000], ['🍜', 45000], ['🧸', 85000], ['📚', 120000], ['🍦', 8000], ['🥤', 12000], ['🎒', 250000]]); const pay = [10000, 20000, 50000, 100000, 200000, 500000].find(v => v > item[1]);
        const ch = pay - item[1]; const opts = new Set([ch]); while (opts.size < 3) opts.add(Math.max(1000, ch + pick([-10000, -5000, 5000, 10000, 2000, -2000])));
        return { q: `<span class="big">${I(item[0])}</span>${txt(vnd(item[1]), 'price')} ⬅️ ${money(pay)}`, tip: 'Mua món này, đưa tờ tiền này, được trả lại bao nhiêu?', cols: 3, options: shuffle([...opts]).map(v => ({ html: txt(vnd(v), 'price'), ok: v === ch })) };
      }
      const k = byAge(2, 3, 4); const notes = Array.from({ length: k }, () => pick(pool)).sort((a, b) => b - a); const sum = notes.reduce((a, b) => a + b, 0);
      const opts = new Set([sum]); while (opts.size < 3) opts.add(sum + pick([-1, 1]) * pick(pool));
      return { q: `<div class="notes">${notes.map(money).join('')}</div>`, tip: 'Tất cả có bao nhiêu tiền?', cols: 3, options: shuffle([...opts].filter(v => v > 0)).map(v => ({ html: txt(vnd(v), 'price'), ok: v === sum })) };
    } });
  } });

const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
const MONTHS = Array.from({ length: 12 }, (_, k) => 'Tháng ' + (k + 1));
act({ id: 'calendar', zone: 'W', brain: 'L', ages: [1, 3], ic: '📅', name: 'Thứ, ngày, tháng', sub: 'Hôm nay, ngày mai, hôm qua',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const useM = AGE() === 3 && Math.random() < .5; const arr = useM ? MONTHS : DAYS; const i = rnd(0, arr.length - 1);
      const kind = pick(byAge(['mai'], ['mai', 'qua'], ['mai', 'qua', 'kia'])); const d = { mai: 1, qua: -1, kia: 2 }[kind];
      const ans = arr[(i + d + arr.length) % arr.length];
      const lbl = useM ? { mai: 'Tháng sau', qua: 'Tháng trước', kia: 'Hai tháng nữa' }[kind] : { mai: 'Ngày mai', qua: 'Hôm qua', kia: 'Ngày kia' }[kind];
      return { q: `${txt((useM ? 'Tháng này: ' : 'Hôm nay: ') + arr[i], 'tile')} ➜ ${txt(lbl, 'tile y')} = <span class="qmark">?</span>`, tip: 'Chọn đáp án đúng', cols: 3,
        options: shuffle([ans, ...sample(arr.filter(x => x !== ans), 2)]).map(x => ({ html: txt(x, 'word2'), ok: x === ans })) };
    } });
  } });

const SEASONS = [['xuan', '🌸', 'Mùa xuân', ['🌸', '🧧', 'banhchung', '🐝', '🌱']], ['ha', '☀️', 'Mùa hè', ['🏖️', '🍉', '🍦', '🏊', '🌻']], ['thu', '🍂', 'Mùa thu', ['🍂', 'denongsao', '🥮', '🏮', '🍁']], ['dong', '❄️', 'Mùa đông', ['🧣', 'aolen', '🧤', '🔥', '🥶']]];
act({ id: 'seasons', zone: 'W', brain: 'R', ages: [1, 2], ic: '🍂', name: 'Bốn mùa', sub: 'Xuân, hạ, thu, đông',
  run() {
    runSort(this, { q: '🌸 ☀️ 🍂 ❄️', tip: 'Kéo mỗi hình vào đúng mùa', rounds: 3, perRound: 6,
      bins: SEASONS.map(s => ({ key: s[0], html: s[1], label: s[2], cls: 'b-' + s[0] })), items: SEASONS.flatMap(s => s[3].map(k => ({ k, bin: s[0] }))) });
  } });

const SAFE = [
  ['🔥🏠', 'Nhà bị cháy, gọi số nào?', '<b class="sos r">114</b>', ['<b class="sos">113</b>', '<b class="sos">115</b>']],
  ['🤒🚑', 'Có người ốm nặng, gọi số nào?', '<b class="sos g">115</b>', ['<b class="sos">113</b>', '<b class="sos">114</b>']],
  ['🦹🚓', 'Gặp kẻ xấu, cần công an, gọi số nào?', '<b class="sos b">113</b>', ['<b class="sos">114</b>', '<b class="sos">115</b>']],
  ['🧑🍬', 'Người lạ cho kẹo, rủ đi chơi', card('🙅', 'Từ chối, báo bố mẹ'), [card('🏃', 'Đi theo'), card('😋', 'Nhận kẹo')]],
  ['🔌✋', 'Ổ cắm điện', card('🚫', 'Không chạm'), [card('👉', 'Thò ngón tay'), card('🥄', 'Cắm thìa')]],
  ['🌊🧒', 'Ao hồ, sông suối', card('👨‍👩‍👧', 'Chỉ bơi khi có người lớn'), [card('🏊', 'Tự bơi một mình'), card('🤸', 'Nhảy xuống chơi')]],
  ['⛈️⚡', 'Trời có sấm sét', card('🏠', 'Vào trong nhà'), [card('🌳', 'Đứng dưới gốc cây'), card('🪁', 'Ra thả diều')]],
  ['🛵🧒', 'Ngồi sau xe máy', card('mubaohiem', 'Đội mũ bảo hiểm'), [card('🧢', 'Đội mũ lưỡi trai'), card('🤳', 'Đứng lên chụp ảnh')]],
  ['😵🧒', 'Bị lạc bố mẹ ở chợ', card('👮', 'Tìm chú công an, cô bán hàng'), [card('🚶', 'Tự đi về một mình'), card('🧑', 'Đi theo người lạ')]],
  ['💊🍬', 'Thấy thuốc trong tủ', card('🙅', 'Không tự uống'), [card('😋', 'Ăn thử như kẹo'), card('🎁', 'Chia cho bạn')]],
  ['🚸🛣️', 'Qua đường', card('<span class="zebra"></span>', 'Đi vạch kẻ, nắm tay người lớn'), [card('🏃', 'Chạy thật nhanh'), card('📱', 'Vừa đi vừa xem điện thoại')]],
  ['🔪🧒', 'Dao, kéo nhọn', card('👨‍👩‍👧', 'Chỉ dùng khi có người lớn'), [card('🤺', 'Cầm chạy nhảy'), card('🎯', 'Ném chơi')]]];
act({ id: 'safety', zone: 'W', brain: 'L', ages: [1, 3], ic: '🆘', name: 'Kỹ năng an toàn', sub: '113, 114, 115 và cách xử lý',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const [sc, tip, ok, bad] = pick(SAFE);
      return { q: `<span class="big">${sc}</span>`, tip, cols: 3, options: shuffle([{ html: ok, ok: true }, ...bad.map(h => ({ html: h, ok: false }))]) };
    } });
  } });

act({ id: 'recycle', zone: 'W', brain: 'L', ages: [1, 3], ic: '♻️', name: 'Phân loại rác', sub: 'Tái chế, hữu cơ, rác khác',
  run() {
    runSort(this, { q: '🗑️ ♻️ 🍂', tip: 'Kéo rác vào đúng thùng', rounds: 3, perRound: 6,
      bins: [{ key: 'tc', html: '♻️', label: 'Tái chế', cls: 'b-sky' }, { key: 'hc', html: '🍂', label: 'Hữu cơ', cls: 'b-forest' }, { key: 'k', html: '🗑️', label: 'Rác khác', cls: 'b-plain' }],
      items: [...['📰', '📦', '🥫', '🍾', '🧴', '🥤'].map(k => ({ k, bin: 'tc' })), ...['🍌', '🍂', '🥬', '🦴', '🍎', '🥚', '🍉'].map(k => ({ k, bin: 'hc' })), ...['😷', '🔋', '🧻', '🍬', '🩹', '💡'].map(k => ({ k, bin: 'k' }))] });
  } });

const FLAGS = [['🇻🇳', 'Việt Nam'], ['🇱🇦', 'Lào'], ['🇰🇭', 'Cam-pu-chia'], ['🇹🇭', 'Thái Lan'], ['🇨🇳', 'Trung Quốc'], ['🇯🇵', 'Nhật Bản'], ['🇰🇷', 'Hàn Quốc'], ['🇸🇬', 'Xin-ga-po'], ['🇮🇳', 'Ấn Độ'], ['🇺🇸', 'Mỹ'], ['🇬🇧', 'Anh'], ['🇫🇷', 'Pháp'], ['🇩🇪', 'Đức'], ['🇷🇺', 'Nga'], ['🇦🇺', 'Úc'], ['🇧🇷', 'Bra-xin'], ['🇨🇦', 'Ca-na-đa'], ['🇮🇹', 'Ý'], ['🇪🇸', 'Tây Ban Nha'], ['🇲🇾', 'Ma-lai-xi-a'], ['🇮🇩', 'In-đô-nê-xi-a'], ['🇵🇭', 'Phi-líp-pin'], ['🇦🇷', 'Ác-hen-ti-na'], ['🇪🇬', 'Ai Cập']];
act({ id: 'flags', zone: 'W', brain: 'R', ages: [2, 3], ic: '🇻🇳', name: 'Cờ các nước', sub: 'Nhận biết quốc kỳ',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const pool = FLAGS.slice(0, byAge(8, 12, FLAGS.length)); const [f, n] = pick(pool);
      return { q: `<span class="big flag">${f}</span>`, tip: 'Đây là cờ của nước nào?', cols: 3, options: choices(n, pool.map(x => x[1])).map(o => ({ html: txt(o.v, 'word2'), ok: o.ok })) };
    } });
  } });

/* ---------------- KHOA HỌC BỔ SUNG ---------------- */
const PLANETS = [['Sao Thủy', '#b0a8a0', 14], ['Sao Kim', '#e9c46a', 20], ['Trái Đất', '#4895ef', 21], ['Sao Hỏa', '#e76f51', 17], ['Sao Mộc', '#d4a373', 44], ['Sao Thổ', '#e9d8a6', 38], ['Sao Thiên Vương', '#90e0ef', 28], ['Sao Hải Vương', '#4361ee', 27]];
const planet = (i, lbl = true) => { const [n, c, r] = PLANETS[i]; return `<span class="planet"><svg viewBox="-50 -50 100 100" width="${r * 2.2}" height="${r * 2.2}"><defs><radialGradient id="pg${i}" cx=".35" cy=".35"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".4" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".7"/></radialGradient></defs>${i === 5 ? '<ellipse rx="48" ry="12" fill="none" stroke="#c9a227" stroke-width="5"/>' : ''}<circle r="${i === 5 ? 30 : 44}" fill="url(#pg${i})"/>${i === 2 ? '<path d="M-20 -10 q10 -14 22 -4 q8 10 -4 16 q-14 4 -18 -12Z M10 14 q10 -4 16 6 q-8 10 -16 -6Z" fill="#52b788"/>' : ''}</svg>${lbl ? `<small>${n}</small>` : ''}</span>`; };
const SPACEQ = [['Hành tinh lớn nhất?', 4], ['Hành tinh có vành đai đẹp nhất?', 5], ['Hành tinh màu đỏ?', 3], ['Hành tinh chúng ta đang sống?', 2], ['Hành tinh gần Mặt Trời nhất?', 0], ['Hành tinh nóng nhất?', 1], ['Hành tinh xa Mặt Trời nhất?', 7]];
act({ id: 'space', zone: 'S', brain: 'L', ages: [2, 3], ic: '🪐', name: 'Hệ Mặt Trời', sub: 'Các hành tinh quanh Mặt Trời',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      if (i % 2 === 0) { const [q, a] = pick(SPACEQ); const opts = shuffle([a, ...sample([0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== a), 2)]);
        return { q: `☀️ ${txt(q, 'read sm')}`, tip: 'Chọn hành tinh đúng', cols: 3, options: opts.map(k => ({ html: planet(k), ok: k === a })) }; }
      const k = rnd(1, 6); const before = Math.random() < .5;
      const ans = before ? k - 1 : k + 1; const opts = shuffle([ans, ...sample([0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== ans && x !== k), 2)]);
      return { q: `☀️ … ${before ? '<span class="qmark">?</span> ➜ ' + planet(k) : planet(k) + ' ➜ <span class="qmark">?</span>'}`, tip: before ? 'Hành tinh nào ở ngay trước (gần Mặt Trời hơn)?' : 'Hành tinh nào ở ngay sau (xa Mặt Trời hơn)?', cols: 3, options: opts.map(x => ({ html: planet(x), ok: x === ans })) };
    } });
  } });

const ORGANS = [['🫀', 'Tim', '🩸', 'Bơm máu'], ['🫁', 'Phổi', '🌬️', 'Thở'], ['🧠', 'Não', '💭', 'Suy nghĩ'], ['🦷', 'Răng', '🍖', 'Nhai'], ['👀', 'Mắt', '🌈', 'Nhìn'], ['🦴', 'Xương', '🧍', 'Nâng đỡ cơ thể'], ['💪', 'Cơ', '🏋️', 'Vận động'], ['👂', 'Tai', '🎵', 'Nghe'], ['👃', 'Mũi', '🌸', 'Ngửi'], ['👅', 'Lưỡi', '🍋', 'Nếm']];
act({ id: 'body', zone: 'S', brain: 'L', ages: [1, 3], ic: '🫀', name: 'Cơ thể em', sub: 'Bộ phận và việc nó làm',
  run() {
    runQuiz(this, { rounds: 10, make() {
      const o = pick(ORGANS.slice(0, byAge(10, 10, 10)));
      return { q: card(o[0], o[1]) + ' ➜ <span class="qmark">?</span>', tip: 'Bộ phận này giúp em làm gì?', cols: 3, options: shuffle([o, ...sample(ORGANS.filter(x => x !== o), 2)]).map(x => ({ html: card(x[2], x[3]), ok: x === o })) };
    } });
  } });

act({ id: 'states', zone: 'S', brain: 'L', ages: [2, 3], ic: '🧊', name: 'Rắn – lỏng – khí', sub: 'Ba thể của vật chất',
  run() {
    runSort(this, { q: '🧊 💧 💨', tip: 'Kéo vào đúng thể: rắn, lỏng hay khí', rounds: 3, perRound: 6,
      bins: [{ key: 'ran', html: '🧊', label: 'Thể rắn', cls: 'b-plain' }, { key: 'long', html: '💧', label: 'Thể lỏng', cls: 'b-water' }, { key: 'khi', html: '💨', label: 'Thể khí', cls: 'b-sky' }],
      items: [...['🪨', '🧊', '🪵', '🔑', '🧱', '🍎', '🪙'].map(k => ({ k, bin: 'ran' })), ...['💧', '🥛', '🧃', '☕', '🛢️', '🍯', '🌧️'].map(k => ({ k, bin: 'long' })), ...['💨', '♨️', '🌬️', '☁️', '🫧'].map(k => ({ k, bin: 'khi' }))] });
  } });

act({ id: 'diet', zone: 'S', brain: 'L', ages: [1, 3], ic: '🦁', name: 'Con vật ăn gì?', sub: 'Ăn cỏ, ăn thịt, ăn tạp',
  run() {
    runSort(this, { q: '🌿 🍖 🍽️', tip: 'Kéo con vật vào nhóm thức ăn của nó', rounds: 3, perRound: 6,
      bins: [{ key: 'co', html: '🌿', label: 'Ăn cỏ, lá', cls: 'b-forest' }, { key: 'thit', html: '🍖', label: 'Ăn thịt', cls: 'b-magnet' }, { key: 'tap', html: '🍽️', label: 'Ăn tạp', cls: 'b-farm' }],
      items: [...['🐄', '🐃', '🐇', '🦒', '🐘', '🐐', '🐑', '🦓', '🐎'].map(k => ({ k, bin: 'co' })), ...['🐅', '🦁', '🦈', '🦅', '🐊', '🐺', '🐍'].map(k => ({ k, bin: 'thit' })), ...['🐻', '🐖', '🐒', '🐓', '🐀', '🦝'].map(k => ({ k, bin: 'tap' }))] });
  } });

act({ id: 'living', zone: 'S', brain: 'L', ages: [1, 2], ic: '🌱', name: 'Vật sống – không sống', sub: 'Cái gì lớn lên, thở, ăn?',
  run() {
    runSort(this, { q: '🌱 💓 / 🪨', tip: 'Kéo vào nhóm vật sống hoặc không sống', rounds: 2, perRound: 6,
      bins: [{ key: 's', html: '🌱💓', label: 'Vật sống', cls: 'b-forest' }, { key: 'k', html: '🪨', label: 'Không sống', cls: 'b-plain' }],
      items: [...['🐃', '🌳', '🐟', '🌻', '🐝', '🧒', '🍄', '🐦'].map(k => ({ k, bin: 's' })), ...['🪨', '🚗', '🧸', '✏️', '⚽', '💡', '🪑', '📱'].map(k => ({ k, bin: 'k' }))] });
  } });

act({ id: 'conduct', zone: 'S', brain: 'L', ages: [2, 3], ic: '⚡', name: 'Dẫn điện hay không?', sub: 'Kim loại và vật cách điện',
  run() {
    runSort(this, { q: '🔋 ➜ 💡 ?', tip: 'Vật nào cho dòng điện đi qua?', rounds: 2, perRound: 6,
      bins: [{ key: 'd', html: '⚡💡', label: 'Dẫn điện', cls: 'b-day' }, { key: 'c', html: '🚫', label: 'Cách điện', cls: 'b-plain' }],
      items: [...['🔑', '🪙', '📎', '🔩', '🥄', '✂️', '🧷'].map(k => ({ k, bin: 'd' })), ...['🪵', '🧸', '📄', '🧤', '🎈', '🧽', '🪶', '🖍️'].map(k => ({ k, bin: 'c' }))] });
  } });

act({ id: 'process', zone: 'S', brain: 'L', ages: [2, 3], ic: '🔄', name: 'Chu trình tự nhiên', sub: 'Nước, cây, bướm, ếch…',
  run() {
    runSequence(this, { q: '🔄 1 ➜ 2 ➜ 3 ➜ 4', tip: 'Chạm theo thứ tự trước – sau', rounds: 7, seqs: [
      { items: ['☀️', '♨️', '☁️', '🌧️', '🌊'], cap: 'Vòng tuần hoàn của nước' }, { items: ['🥚', '🐛', '🫛', '🦋'], cap: 'Trứng → sâu → nhộng → bướm' },
      { items: ['🫘', '🌱', '🪴', '🌻', '🌰'], cap: 'Hạt → mầm → cây → hoa → hạt mới' }, { items: ['🐄', '🥛', '🧈', '🧀'], cap: 'Từ con bò đến sữa, bơ, phô mai' },
      { items: ['luami', '⚙️', '🥣', '🍞'], cap: 'Lúa mì → xay → bột → bánh mì' }, { items: ['🌳', '🪓', '🪵', '📄'], cap: 'Cây → gỗ → giấy' },
      { items: ['🌑', '🌒', '🌓', '🌔', '🌕'], cap: 'Trăng non đến trăng tròn' }, { items: ['🫛', '🌱', '🌾', '🍚'], cap: 'Hạt thóc → mạ → lúa → cơm' },
      { items: ['🥚', '🐣', '🐥', '🐔'], cap: 'Vòng đời con gà' }, { items: ['🌅', '☀️', '🌇', '🌃'], cap: 'Một ngày trôi qua' }] });
  } });
