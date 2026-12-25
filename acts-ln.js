/* ===== Đợt D – Ngôn ngữ: Đánh vần cùng Mít, Tô chữ chấm điểm, Truyện tranh lật trang ===== */

/* ---------- 1. ĐÁNH VẦN CÙNG MÍT ---------- */
const DV_AM = { b: 'bờ', c: 'cờ', ch: 'chờ', d: 'dờ', đ: 'đờ', g: 'gờ', gh: 'gờ', h: 'hờ', k: 'ca', kh: 'khờ', l: 'lờ', m: 'mờ', n: 'nờ', ng: 'ngờ', nh: 'nhờ', p: 'pờ', ph: 'phờ', qu: 'quờ', r: 'rờ', s: 'sờ', t: 'tờ', th: 'thờ', tr: 'trờ', v: 'vờ', x: 'xờ' };
const DV_DAU = [['', 'ngang', '—'], ['h', 'huyền', '`'], ['s', 'sắc', '´'], ['r', 'hỏi', '?'], ['x', 'ngã', '~'], ['j', 'nặng', '•']];
/* [từ, hình, âm đầu, vần, tiếng không dấu, dấu] */
const DV = [['bà', '👵', 'b', 'a', 'ba', 'h'], ['mẹ', '👩', 'm', 'e', 'me', 'j'], ['bố', '👨', 'b', 'ô', 'bô', 's'], ['cá', '🐟', 'c', 'a', 'ca', 's'], ['gà', '🐔', 'g', 'a', 'ga', 'h'],
  ['hổ', '🐯', 'h', 'ô', 'hô', 'r'], ['nhà', '🏠', 'nh', 'a', 'nha', 'h'], ['xe', '🚗', 'x', 'e', 'xe', ''], ['hoa', '🌸', 'h', 'oa', 'hoa', ''], ['chó', '🐶', 'ch', 'o', 'cho', 's'],
  ['mèo', '🐱', 'm', 'eo', 'meo', 'h'], ['bò', '🐄', 'b', 'o', 'bo', 'h'], ['dê', '🐐', 'd', 'ê', 'dê', ''], ['cờ', '🚩', 'c', 'ơ', 'cơ', 'h'], ['lá', '🍃', 'l', 'a', 'la', 's'],
  ['quả', '🍎', 'qu', 'a', 'qua', 'r'], ['ngựa', '🐴', 'ng', 'ưa', 'ngưa', 'j'], ['vịt', '🦆', 'v', 'it', 'vit', 'j'], ['thỏ', '🐰', 'th', 'o', 'tho', 'r'], ['trăng', '🌙', 'tr', 'ăng', 'trăng', ''],
  ['sao', '⭐', 's', 'ao', 'sao', ''], ['mưa', '🌧️', 'm', 'ưa', 'mưa', ''], ['nến', '🕯️', 'n', 'ên', 'nên', 's'], ['kẹo', '🍬', 'k', 'eo', 'keo', 'j'], ['phở', '🍜', 'ph', 'ơ', 'phơ', 'r'],
  ['ghế', '🪑', 'gh', 'ê', 'ghê', 's'], ['tàu', '🚢', 't', 'au', 'tau', 'h'], ['rùa', '🐢', 'r', 'ua', 'rua', 'h'], ['bút', '✏️', 'b', 'ut', 'but', 's'], ['sách', '📖', 's', 'ach', 'sach', 's'],
  ['đèn', '💡', 'đ', 'en', 'đen', 'h'], ['trống', '🥁', 'tr', 'ông', 'trông', 's'], ['chuối', '🍌', 'ch', 'uôi', 'chuôi', 's'], ['voi', '🐘', 'v', 'oi', 'voi', ''], ['gấu', '🐻', 'g', 'âu', 'gâu', 's'],
  ['ong', '🐝', '', 'ong', 'ong', ''], ['khỉ', '🐒', 'kh', 'i', 'khi', 'r'], ['nho', '🍇', 'nh', 'o', 'nho', ''], ['dưa', '🍉', 'd', 'ưa', 'dưa', ''], ['tôm', '🦐', 't', 'ôm', 'tôm', '']];
const dvSpell = w => { const [word, , a, v, base, d] = w; const dn = DV_DAU.find(x => x[0] === d)[1]; const p = []; if (a) p.push(DV_AM[a]); p.push(v); if (a) p.push(base); if (d) p.push(dn, word); return p.join(', '); };
act({ id: 'danhvan', zone: 'L', brain: 'L', ages: [1, 2], ic: '🗣️', name: 'Đánh vần cùng Mít', sub: 'Ghép âm, vần, dấu rồi nghe đánh vần',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const R = byAge(6, 8, 10); let r = 0, score = 0; const pool = shuffle(DV.filter(w => AGE() > 1 || w[3].length <= 2)).slice(0, R);
    function round() {
      if (r >= R) return finish(me, score, R); const w = pool[r], [word, pic, a, v, , d] = w; let step = a ? 0 : 1, err = false;
      const vans = shuffle([v, ...sample([...new Set(DV.map(x => x[3]).filter(x => x !== v))], 2)]);
      const ams = shuffle([a, ...sample(Object.keys(DV_AM).filter(x => x !== a && DV_AM[x] !== DV_AM[a]), 2)]);
      $('#app').innerHTML = `<div class="quiz">${topBar(`<span class="dvpic">${pic}</span>`, `Từ ${r + 1}/${R}: ghép âm đầu, vần và dấu để được tiếng "${word}"`, R, r)}
        <div class="dvbuild"><span class="dvs" data-s="0">${a ? '?' : '∅'}</span><b>+</b><span class="dvs" data-s="1">?</span><b>+</b><span class="dvs" data-s="2">?</span><b>=</b><span class="dvw">${word}</span><button class="dvhear">🔊</button></div>
        <div class="dvrow ${a ? '' : 'off'}" data-s="0"><small>Âm đầu</small>${ams.map(x => `<button data-v="${x}">${x}</button>`).join('')}</div>
        <div class="dvrow" data-s="1"><small>Vần</small>${vans.map(x => `<button data-v="${x}">${x}</button>`).join('')}</div>
        <div class="dvrow" data-s="2"><small>Dấu</small>${DV_DAU.map(x => `<button data-v="${x[0]}"><i>${x[2]}</i>${x[1]}</button>`).join('')}</div></div>`;
      const ok = [a, v, d]; const mark = () => $$('.dvrow').forEach((row, k) => row.classList.toggle('cur', k === step));
      Voice.say(word); mark(); $('.dvhear').onclick = () => Voice.say(word);
      $$('.dvrow button').forEach(b => b.onclick = async () => { const s = +b.closest('.dvrow').dataset.s; if (s !== step) return; Hand.stop();
        if (b.dataset.v !== ok[s]) { err = true; sfx.bad(); b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 450); if (s === 0) Voice.say(DV_AM[b.dataset.v]); else if (s === 1) Voice.say(b.dataset.v); else Voice.say('dấu ' + DV_DAU.find(x => x[0] === b.dataset.v)[1]); return; }
        sfx.ok(); b.classList.add('good'); const slot = $$('.dvs')[s]; slot.textContent = s === 2 ? DV_DAU.find(x => x[0] === d)[2] : b.dataset.v; slot.classList.add('on');
        if (s === 0) Voice.say(DV_AM[a]); else if (s === 1) Voice.say(v);
        step++; mark(); if (step < 3) return;
        /* đọc đánh vần, tô sáng từng phần */
        $('.dvw').classList.add('on'); Voice.say(dvSpell(w)); const parts = $$('.dvs'); for (const [k, el] of parts.entries()) { if (!a && k === 0) continue; el.classList.add('read'); await sleep(650); el.classList.remove('read'); }
        if (!alive(tok)) return; $('.dvw').classList.add('pop'); if (!err) score++; stat(me.id, !err); addStar(err ? 1 : 2, me.brain); Confetti.at($('.dvw'), 30); await sleep(1700); if (!alive(tok)) return; r++; round(); });
      $('#hintBtn').onclick = () => { const b = $$(`.dvrow[data-s="${step}"] button`).find(q => q.dataset.v === ok[step]); if (b) Hand.tap(b, 1); };
    }
    round();
  } });

/* ---------- 2. TÔ CHỮ CHẤM ĐIỂM ---------- */
act({ id: 'tracestar', zone: 'L', brain: 'R', ic: '🖍️', name: 'Tô chữ chấm điểm', sub: 'Tô đẹp, đều nét để được 3 sao',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const R = 8; let r = 0, score = 0;
    const SETS = byAge(['0123456789', 'oaăâecơô', 'Na'], ['abcdđeêghiklmnoôơpqrstuưvxy', '0123456789', 'Na'], ['abdđghklpqy', 'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY', 'Na', 'mẹ', 'bố', 'bà']);
    const list = []; for (let k = 0; k < R; k++) { const s = SETS[k % SETS.length]; list.push(s.length <= 3 && /[A-Za-zÀ-ỹ]{2}/.test(s) ? s : pick([...s])); }
    const COLS = ['#ff6fae', '#3a86ff', '#52b788', '#fb8500', '#8e44ad'];
    function round() {
      if (r >= R) return finish(me, score, R * 3); const ch = list[r]; let col = COLS[r % COLS.length];
      $('#app').innerHTML = `<div class="quiz">${topBar(`🖍️ <b class="tsch">${ch}</b>`, `Chữ ${r + 1}/${R}: tô kín chữ, cố giữ nét trong đường viền rồi bấm ✔`, R, r)}
        <div class="tsbox"><canvas class="tsc"></canvas><div class="tsres"></div></div><div class="tsbar"><button class="tsclr">🧽 Xóa</button>${COLS.map(c => `<button class="tscol" data-c="${c}" style="background:${c}"></button>`).join('')}<button class="tsok">✔ Chấm điểm</button></div></div>`;
      const cv = $('.tsc'), box = $('.tsbox'), dpr = Math.min(2, devicePixelRatio || 1); const W = box.clientWidth, H = box.clientHeight; cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
      const fs = Math.min(H * .78, W * .78 / Math.max(1, ch.length * .62)); const font = `900 ${fs}px Nunito, "Be Vietnam Pro", system-ui, sans-serif`;
      const mask = document.createElement('canvas'); mask.width = W; mask.height = H; const mg = mask.getContext('2d'); mg.font = font; mg.textAlign = 'center'; mg.textBaseline = 'middle'; mg.fillText(ch, W / 2, H * .54);
      const md = mg.getImageData(0, 0, W, H).data; let total = 0; for (let i = 3; i < md.length; i += 4) if (md[i] > 128) total++;
      const ink = document.createElement('canvas'); ink.width = W; ink.height = H; const ig = ink.getContext('2d'); ig.lineCap = ig.lineJoin = 'round'; const lw = Math.max(14, fs * .11);
      const guide = () => { g.clearRect(0, 0, W, H); g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#eef1f7'; g.fillText(ch, W / 2, H * .54); g.setLineDash([10, 9]); g.lineWidth = 3; g.strokeStyle = '#9aa6bf'; g.strokeText(ch, W / 2, H * .54); g.setLineDash([]); g.drawImage(ink, 0, 0); };
      guide(); Voice.say(ch.length > 1 ? 'Tô chữ ' + ch : 'Tô ' + (/\d/.test(ch) ? 'số ' : 'chữ ') + ch);
      let last = null; cv.style.touchAction = 'none';
      const pt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      cv.addEventListener('pointerdown', e => { Hand.stop(); cv.setPointerCapture(e.pointerId); last = pt(e); ig.strokeStyle = col; ig.lineWidth = lw; ig.beginPath(); ig.arc(last[0], last[1], lw / 2, 0, 7); ig.fillStyle = col; ig.fill(); guide(); });
      cv.addEventListener('pointermove', e => { if (!last) return; const p = pt(e); ig.beginPath(); ig.moveTo(...last); ig.lineTo(...p); ig.stroke(); last = p; guide(); });
      cv.addEventListener('pointerup', () => last = null);
      $$('.tscol').forEach(b => b.onclick = () => { col = b.dataset.c; sfx.pop(); });
      $('.tsclr').onclick = () => { ig.clearRect(0, 0, W, H); guide(); $('.tsres').innerHTML = ''; };
      $('.tsok').onclick = async () => {
        const id = ig.getImageData(0, 0, W, H).data; let cov = 0, inkN = 0, out = 0;
        for (let i = 3; i < id.length; i += 4) { const inL = md[i] > 128; if (id[i] > 60) { inkN++; if (!inL) out++; if (inL) cov++; } }
        /* nét ra ngoài sát viền vẫn tính là đẹp: chỉ phạt phần ra xa */
        const c = total ? cov / total : 0, sp = inkN ? out / inkN : 1; const st = c > .78 && sp < .5 ? 3 : c > .55 && sp < .62 ? 2 : c > .3 ? 1 : 0;
        $('.tsres').innerHTML = `<div class="tsstars">${'⭐'.repeat(st)}${'☆'.repeat(3 - st)}</div><small>Tô kín ${Math.round(c * 100)}% · ra ngoài ${Math.round(sp * 100)}%</small>`;
        if (!st) { sfx.bad(); Voice.say('Tô thêm cho kín chữ nhé!'); return; }
        sfx.win(); Confetti.at($('.tsres'), 30); score += st; stat(me.id, st >= 2); addStar(st, me.brain); Voice.say(st === 3 ? 'Tuyệt vời, chữ rất đẹp!' : st === 2 ? 'Giỏi lắm! Lần sau tô gọn trong viền hơn nhé.' : 'Được rồi! Cố tô kín hơn nhé.');
        await sleep(2000); if (!alive(tok)) return; r++; round(); };
      $('#hintBtn').onclick = () => { box.classList.remove('tshint'); void box.offsetWidth; box.classList.add('tshint'); Voice.say('Tô thêm cho kín chữ nhé!'); };
    }
    round();
  } });

/* ---------- 3. TRUYỆN TRANH LẬT TRANG ---------- */
const TALES = [
  ['Mít và hạt giống nhỏ', '🌻', [['🐱🌰', 'Mít tìm thấy một hạt giống nhỏ trong vườn.'], ['🕳️💧', 'Mít gieo hạt xuống đất và tưới nước mỗi ngày.'], ['☀️🌱', 'Trời nắng ấm, hạt nảy mầm thành cây non xanh.'],
    ['🌬️🎋', 'Gió thổi mạnh, Mít cắm que tre giữ cho cây đứng vững.'], ['🌻', 'Ít lâu sau, cây nở một bông hoa hướng dương thật to.'], ['🐱🐶🐰', 'Mít vui lắm, Mít mời các bạn đến ngắm hoa.']],
    [['Mít tìm thấy gì trong vườn?', 'Hạt giống', 'Quả bóng', 'Con cá'], ['Mít làm gì để cây đứng vững?', 'Cắm que tre', 'Hát thật to', 'Đi ngủ'], ['Cây nở hoa gì?', 'Hoa hướng dương', 'Hoa sen', 'Hoa đào']]],
  ['Chú vịt con đi lạc', '🦆', [['🦆🦋', 'Vịt con mải đuổi theo chú bướm vàng.'], ['🦆❓', 'Vịt con đi xa quá, không thấy mẹ đâu.'], ['🦆🐢', 'Vịt con gặp bác rùa và hỏi đường về ao.'],
    ['🐢👉🏞️', 'Bác rùa chỉ: đi theo con suối nhỏ là tới ao.'], ['🦆🎶', 'Vịt con đi theo con suối và nghe thấy tiếng mẹ gọi.'], ['🦆💕', 'Vịt mẹ ôm vịt con. Vịt con hứa không đi xa một mình nữa.']],
    [['Vì sao vịt con bị lạc?', 'Mải đuổi theo bướm', 'Đi ngủ quên', 'Đi học muộn'], ['Ai chỉ đường cho vịt con?', 'Bác rùa', 'Chú hổ', 'Cô mèo'], ['Vịt con hứa điều gì?', 'Không đi xa một mình', 'Ăn thật nhiều kẹo', 'Không tắm nữa']]],
  ['Chiếc bánh chia đôi', '🍰', [['👧🍰', 'Mẹ cho Na một chiếc bánh thật thơm.'], ['👦👀', 'Em Bin nhìn chiếc bánh, mắt tròn xoe.'], ['👧🤔', 'Na nghĩ một lúc rồi bẻ chiếc bánh làm đôi.'],
    ['👦😄', 'Na đưa cho Bin một nửa. Bin cười tít mắt.'], ['👧👦😋', 'Hai chị em cùng ăn, bánh ngon hơn hẳn.'], ['👩👏', 'Mẹ khen: Na biết chia sẻ, mẹ rất vui.']],
    [['Mẹ cho Na cái gì?', 'Chiếc bánh', 'Con búp bê', 'Quả bóng'], ['Na đã làm gì với chiếc bánh?', 'Chia đôi cho em', 'Ăn một mình', 'Cất vào tủ'], ['Mẹ khen Na điều gì?', 'Biết chia sẻ', 'Chạy rất nhanh', 'Hát rất hay']]],
  ['Giọt nước đi du lịch', '💧', [['💧🌊', 'Giọt nước nhỏ sống dưới biển xanh.'], ['☀️💨', 'Mặt trời sưởi ấm, giọt nước bay lên trời thành hơi nước.'], ['☁️', 'Trên cao lạnh, giọt nước gặp các bạn và thành đám mây.'],
    ['🌧️', 'Mây nặng quá, giọt nước rơi xuống thành mưa.'], ['🏞️', 'Giọt nước chảy theo dòng sông.'], ['🌊💧', 'Rồi giọt nước lại về với biển, sẵn sàng chuyến du lịch mới.']],
    [['Nhờ ai mà giọt nước bay lên trời?', 'Mặt trời', 'Con chim', 'Chiếc diều'], ['Mây nặng quá thì sao?', 'Rơi xuống thành mưa', 'Biến thành đá', 'Bay mất'], ['Cuối cùng giọt nước về đâu?', 'Về với biển', 'Lên núi', 'Vào nhà']]],
  ['Thỏ con không vứt rác', '🐰', [['🐰🍬', 'Thỏ con ăn xong cái kẹo, tay cầm vỏ kẹo.'], ['🐰🌳', 'Quanh công viên không thấy thùng rác nào.'], ['🐰👜', 'Thỏ con cất vỏ kẹo vào túi áo.'],
    ['🐻🗑️', 'Đến cổng công viên, thỏ thấy bác gấu cạnh thùng rác.'], ['🐰🗑️', 'Thỏ con bỏ vỏ kẹo vào thùng. Bác gấu gật đầu khen.'], ['🌳✨', 'Công viên luôn sạch đẹp vì có những bạn như thỏ con.']],
    [['Thỏ con cầm cái gì?', 'Vỏ kẹo', 'Bông hoa', 'Củ cà rốt'], ['Khi chưa thấy thùng rác, thỏ làm gì?', 'Cất vỏ vào túi', 'Vứt xuống cỏ', 'Ném lên cây'], ['Vì sao công viên sạch đẹp?', 'Mọi người bỏ rác đúng chỗ', 'Trời mưa to', 'Không ai đến chơi']]],
  ['Bé Na đi khám răng', '🦷', [['👧😣', 'Sáng nay Na thấy hơi ê răng.'], ['👩🏥', 'Mẹ đưa Na đến gặp cô nha sĩ.'], ['👩‍⚕️🔦', 'Cô nha sĩ soi răng và bảo: răng có một chấm sâu nhỏ.'],
    ['🦷✨', 'Cô làm sạch răng cho Na, không đau chút nào.'], ['🪥🕐', 'Cô dặn: đánh răng sáng và tối, ăn ít kẹo ngọt.'], ['👧😁', 'Từ hôm đó, Na đánh răng mỗi ngày, nụ cười thật xinh.']],
    [['Na đi gặp ai?', 'Cô nha sĩ', 'Chú công an', 'Bác nông dân'], ['Cô nha sĩ dặn đánh răng khi nào?', 'Sáng và tối', 'Một tuần một lần', 'Không cần đánh'], ['Để răng khỏe, nên làm gì?', 'Ăn ít kẹo ngọt', 'Ăn thật nhiều kẹo', 'Không súc miệng']]]
];
act({ id: 'tales', zone: 'L', brain: 'LR', ic: '📖', name: 'Truyện tranh lật trang', sub: 'Nghe kể chuyện, lật trang, trả lời câu hỏi',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    const shelf = () => { $('#app').innerHTML = `<div class="quiz">${topBar('📚', 'Chọn một cuốn truyện để đọc nhé')}<div class="tlshelf">${TALES.map((t, k) => `<button class="tlbook pop-in" style="--h:${k * 57};animation-delay:${k * 70}ms" data-k="${k}"><span>${t[1]}</span><b>${t[0]}</b>${progress.stats['tale' + k] ? '<i>⭐</i>' : ''}</button>`).join('')}</div></div>`;
      $$('.tlbook').forEach(b => b.onclick = () => read(+b.dataset.k)); };
    function read(k) {
      const [title, ic, pages, qs] = TALES[k]; let p = -1;
      $('#app').innerHTML = `<div class="quiz">${topBar(`📖 ${title}`, 'Vuốt hoặc bấm mũi tên để lật trang')}<div class="tlbk"><div class="tlpage"></div></div><div class="tlnav"><button class="tlprev">◀</button><span class="tldots">${['', ...pages].map((_, j) => `<i data-j="${j}"></i>`).join('')}</span><button class="tlread">🔊</button><button class="tlnext">▶</button></div></div>`;
      const pg = $('.tlpage');
      const show = (dir = 1) => { pg.classList.remove('flipL', 'flipR'); void pg.offsetWidth; pg.classList.add(dir > 0 ? 'flipL' : 'flipR'); tone([dir > 0 ? 660 : 520], .05, 'triangle', .05);
        if (p < 0) { pg.innerHTML = `<div class="tlcover"><span>${ic}</span><h2>${title}</h2><small>Truyện của Mít kể</small></div>`; Voice.say(title); }
        else { const [pic, t] = pages[p]; pg.innerHTML = `<div class="tlpic">${pic}</div><p class="tltxt">${t}</p><small class="tlno">${p + 1}/${pages.length}</small>`; Voice.say(t); }
        $$('.tldots i').forEach((d, j) => d.classList.toggle('on', j === p + 1)); $('.tlprev').disabled = p < 0; $('.tlnext').textContent = p === pages.length - 1 ? '❓' : '▶'; };
      const next = () => { Hand.stop(); if (p === pages.length - 1) return quiz(k, 0, 0); p++; show(1); }, prev = () => { if (p < 0) return; p--; show(-1); };
      $('.tlnext').onclick = next; $('.tlprev').onclick = prev; $('.tlread').onclick = () => Voice.say(p < 0 ? title : pages[p][1]);
      let sx = null; pg.addEventListener('pointerdown', e => sx = e.clientX); pg.addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (d < -50) next(); else if (d > 50) prev(); });
      $('#hintBtn').onclick = () => Hand.tap($('.tlnext'), 1); show(1);
    }
    function quiz(k, j, sc) {
      const qs = TALES[k][3]; if (j >= qs.length) { progress.stats['tale' + k] = { ok: sc, total: qs.length, plays: 1 }; save(); return finish(me, sc, qs.length, `<p>Đã đọc xong truyện “${TALES[k][0]}”.</p>`); }
      const [q, a, ...w] = qs[j]; let first = true;
      $('#app').innerHTML = `<div class="quiz">${topBar(`❓ ${TALES[k][1]}`, `Câu ${j + 1}/${qs.length}`, qs.length, j)}<div class="lsk"><div class="lskq">${q}</div><div class="lsko">${shuffle([a, ...w]).map(o => `<button data-ok="${o === a ? 1 : 0}">${o}</button>`).join('')}</div></div></div>`;
      Voice.say(q);
      $$('.lsko button').forEach(b => b.onclick = async () => { if (b.dataset.ok !== '1') { first = false; b.classList.add('bad'); sfx.bad(); return; } b.classList.add('good'); sfx.ok(); stat(me.id, first); addStar(first ? 2 : 1, me.brain); await sleep(1000); if (alive(tok)) quiz(k, j + 1, sc + (first ? 1 : 0)); });
      $('#hintBtn').onclick = () => Hand.tap($('.lsko button[data-ok="1"]'), 1);
    }
    shelf();
  } });

window.EXTRA_SAY = (window.EXTRA_SAY || []).concat(DV.map(w => w[0]), DV.map(dvSpell), Object.values(DV_AM), [...new Set(DV.map(w => w[3]))], DV_DAU.map(x => 'dấu ' + x[1]),
  TALES.flatMap(t => [t[0], ...t[2].map(p => p[1]), ...t[3].map(q => q[0])]),
  ['Tô thêm cho kín chữ nhé!', 'Tuyệt vời, chữ rất đẹp!', 'Giỏi lắm! Lần sau tô gọn trong viền hơn nhé.', 'Được rồi! Cố tô kín hơn nhé.', 'Tô chữ Na', 'Tô chữ mẹ', 'Tô chữ bố', 'Tô chữ bà',
    ...[...'0123456789'].map(c => 'Tô số ' + c), ...[...'aăâbcdđeêghiklmnoôơpqrstuưvxyAĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY'].map(c => 'Tô chữ ' + c)]);
