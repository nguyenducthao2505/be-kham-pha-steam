/* ==== Trò chơi sáng tạo và tư duy (ý tưởng từ Khan Academy Kids và GCompris) ==== */
'use strict';
const saveToGallery = url => { const g = store.get('gallery', []); g.unshift(url); store.set('gallery', g.slice(0, 12)); toast('🖼️ Đã cất vào Phòng tranh'); };
const svgImg = (k, size = 200) => { const g = window.gfxImg && gfxImg(k); if (g) return g; const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SVGI(k).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" `)); return im; };
const EMOJI_FONT = '"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';

/* ---------------- 1. DỰNG CẢNH TỰ DO ---------------- */
const BGS = {
  que: x => { const g = x.createLinearGradient(0, 0, 0, x.canvas.height); g.addColorStop(0, '#8ecae6'); g.addColorStop(.6, '#e0f7ff'); g.addColorStop(.61, '#95d5b2'); g.addColorStop(1, '#52b788'); return g; },
  bien: x => { const g = x.createLinearGradient(0, 0, 0, x.canvas.height); g.addColorStop(0, '#ffd6a5'); g.addColorStop(.5, '#ffafcc'); g.addColorStop(.51, '#48cae4'); g.addColorStop(.8, '#0077b6'); g.addColorStop(.81, '#ffe8a3'); g.addColorStop(1, '#e9c46a'); return g; },
  dem: x => { const g = x.createLinearGradient(0, 0, 0, x.canvas.height); g.addColorStop(0, '#10002b'); g.addColorStop(.75, '#3c096c'); g.addColorStop(.76, '#1b4332'); g.addColorStop(1, '#081c15'); return g; },
  vutru: x => { const g = x.createRadialGradient(x.canvas.width * .7, x.canvas.height * .3, 10, x.canvas.width / 2, x.canvas.height / 2, x.canvas.width); g.addColorStop(0, '#5a189a'); g.addColorStop(1, '#03001c'); return g; },
  tuyet: x => { const g = x.createLinearGradient(0, 0, 0, x.canvas.height); g.addColorStop(0, '#caf0f8'); g.addColorStop(.65, '#ffffff'); g.addColorStop(.66, '#e9ecef'); g.addColorStop(1, '#dee2e6'); return g; }
};
const BG_CSS = { que: 'linear-gradient(#8ecae6,#e0f7ff 60%,#95d5b2 61%,#52b788)', bien: 'linear-gradient(#ffd6a5,#ffafcc 50%,#48cae4 51%,#0077b6 80%,#ffe8a3 81%,#e9c46a)', dem: 'linear-gradient(#10002b,#3c096c 75%,#1b4332 76%,#081c15)', vutru: 'radial-gradient(circle at 70% 30%,#5a189a,#03001c 80%)', tuyet: 'linear-gradient(#caf0f8,#fff 65%,#e9ecef 66%,#dee2e6)' };
const STK = {
  '🐾': ['🐃', '🐓', '🐕', '🐈', '🐘', '🦒', '🐒', '🐟', '🐬', '🦋', '🐝', '🦜', '🐢', '🦀', '🐇', '🦆', '🐉', '🦄'],
  '🌳': ['🌳', '🌴', '🌲', '🌸', '🌻', '🌷', 'hoasen', '🍄', '🌾', '🌵', '🍁', '☀️', '🌙', '⭐', '☁️', '🌈', '❄️', '🔥'],
  '🧒': ['👧', '🧒', '👦', '👩', '👨', '👵', '👴', '👶', '🧑‍🚀', '🧑‍🌾', '👮', '🧑‍🍳', '🧚', '🦸', '🤖', '👽', '⛄', '🎅'],
  '🏠': ['🏠', '🏡', '🏫', 'chuamotcot', '🏰', '⛺', '🚗', 'xemay', '🚲', '⛵', '🚀', '✈️', '🎈', 'dieu', '🛸', '🚂', '⚽', '🎁'],
  '🇻🇳': ['nonla', 'aodai', 'banhchung', 'denongsao', 'trongdong', '🏮', '🥮', '🍜', '🥭', '🍉', 'quat', '🧧', '🎋', '🪷', '🐲', '🥢', '🍚', '🎐']
};
act({ id: 'scene', zone: 'A', brain: 'R', ages: [1, 3], ic: '🏞️', name: 'Dựng cảnh tự do', sub: 'Chọn nền, thả hình, sáng tạo',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let bg = 'que', tab = '🐾', sel = null, items = [];
    $('#app').innerHTML = `<div class="studio">
      <div class="stage2" id="stg" style="background:${BG_CSS[bg]}"></div>
      <div class="sside">
        <div class="bgs">${Object.keys(BG_CSS).map(k => `<button class="bgb ${k === bg ? 'sel' : ''}" data-b="${k}" style="background:${BG_CSS[k]}"></button>`).join('')}</div>
        <div class="tabs">${Object.keys(STK).map(t => `<button class="tabb ${t === tab ? 'sel' : ''}" data-t="${t}">${t}</button>`).join('')}</div>
        <div class="stkgrid" id="sg"></div>
        <div class="selbar" id="sb"><button data-a="big">➕</button><button data-a="small">➖</button><button data-a="rot">↻</button><button data-a="flip">🪞</button><button data-a="front">⬆️</button><button data-a="del">🗑️</button></div>
        <div class="row"><button class="btn red" id="clr">🧹</button><button class="btn green" id="sv">💾</button></div>
      </div></div>`;
    const stg = $('#stg');
    const fill = () => { $('#sg').innerHTML = STK[tab].map(k => `<button class="st" data-k="${k}">${I(k)}</button>`).join(''); $$('#sg .st').forEach(b => b.onclick = () => add(b.dataset.k)); };
    const draw = it => { it.el.style.left = it.x + '%'; it.el.style.top = it.y + '%'; it.el.style.transform = `translate(-50%,-50%) rotate(${it.r}deg) scale(${it.s * (it.f ? -1 : 1)},${it.s})`; };
    const select = it => { sel = it; $$('.it2', stg).forEach(e => e.classList.toggle('sel', it && e === it.el)); $('#sb').classList.toggle('show', !!it); };
    function add(k, x = rnd(25, 75), y = rnd(30, 70)) {
      const el = document.createElement('div'); el.className = 'it2 pop-in'; el.innerHTML = I(k); stg.appendChild(el);
      const it = { k, x, y, s: 1, r: 0, f: false, el }; items.push(it); draw(it); select(it); sfx.pop(); Hand.stop();
      let sx, sy, ox, oy, mv = false; el.style.touchAction = 'none';
      el.addEventListener('pointerdown', e => { e.stopPropagation(); select(it); el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; ox = it.x; oy = it.y; mv = true; el.classList.remove('pop-in'); });
      el.addEventListener('pointermove', e => { if (!mv) return; const b = stg.getBoundingClientRect(); it.x = Math.max(0, Math.min(100, ox + (e.clientX - sx) / b.width * 100)); it.y = Math.max(0, Math.min(100, oy + (e.clientY - sy) / b.height * 100)); draw(it); });
      el.addEventListener('pointerup', () => mv = false);
    }
    stg.addEventListener('pointerdown', () => select(null));
    $$('.bgb').forEach(b => b.onclick = () => { bg = b.dataset.b; stg.style.background = BG_CSS[bg]; $$('.bgb').forEach(x => x.classList.toggle('sel', x === b)); sfx.flip(); });
    $$('.tabb').forEach(b => b.onclick = () => { tab = b.dataset.t; $$('.tabb').forEach(x => x.classList.toggle('sel', x === b)); fill(); sfx.pop(); });
    $$('#sb button').forEach(b => b.onclick = () => { if (!sel) return; const a = b.dataset.a; sfx.tick();
      if (a === 'big') sel.s = Math.min(3, sel.s * 1.2); if (a === 'small') sel.s = Math.max(.4, sel.s / 1.2); if (a === 'rot') sel.r += 30; if (a === 'flip') sel.f = !sel.f;
      if (a === 'front') stg.appendChild(sel.el); if (a === 'del') { sel.el.remove(); items = items.filter(i => i !== sel); select(null); return; } draw(sel); });
    $('#clr').onclick = () => { items.forEach(i => i.el.remove()); items = []; select(null); sfx.splash(); };
    $('#sv').onclick = async () => {
      const b = stg.getBoundingClientRect(); const cv = document.createElement('canvas'); cv.width = 900; cv.height = Math.round(900 * b.height / b.width); const x = cv.getContext('2d');
      x.fillStyle = BGS[bg](x); x.fillRect(0, 0, cv.width, cv.height);
      if (bg === 'dem' || bg === 'vutru') for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,255,255,${Math.random()})`; x.fillRect(Math.random() * cv.width, Math.random() * cv.height * .7, 2, 2); }
      const order = $$('.it2', stg).map(e => items.find(i => i.el === e)).filter(Boolean);
      for (const it of order) { const r = it.el.getBoundingClientRect(); const sz = (r.width / Math.abs(it.s) / b.width) * cv.width * .9;
        x.save(); x.translate(it.x / 100 * cv.width, it.y / 100 * cv.height); x.rotate(it.r * Math.PI / 180); x.scale(it.s * (it.f ? -1 : 1), it.s);
        if (ART[it.k] || (window.Gfx && Gfx.url(it.k))) { const im = svgImg(it.k); await new Promise(res => { im.complete ? res() : (im.onload = res, im.onerror = res); }); x.drawImage(im, -sz / 2, -sz / 2, sz, sz); }
        else { x.font = `${sz * .85}px ${EMOJI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(it.k, 0, 0); } x.restore(); }
      saveToGallery(cv.toDataURL('image/jpeg', .75)); addStar(2, me.brain); stat(me.id, true); Confetti.at($('#sv'), 40); sfx.win();
    };
    fill(); ['🐃', '🌴', '🧒', '☀️'].forEach((k, i) => add(k, [30, 75, 45, 82][i], [72, 55, 65, 18][i])); select(null);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('#sg .st'), stg, 2), 700);
    $('#app').insertAdjacentHTML('afterbegin', ''); // không có nút gợi ý: trò tự do
  } });

/* ---------------- 2. SÁNG TÁC NHẠC ---------------- */
act({ id: 'composer', zone: 'A', brain: 'R', ages: [1, 3], ic: '🎼', name: 'Sáng tác nhạc', sub: 'Chạm ô, tạo giai điệu riêng',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const C = 16, R = 8; let on = store.get('song', null) || Array.from({ length: R }, () => Array(C).fill(false)); let playing = false, step = 0, timer = null, tempo = 300;
    const rows = KEYS.slice().reverse();
    $('#app').innerHTML = `<div class="composer">
      <div class="cbar"><button class="btn green" id="pl">▶️</button><button class="btn blue" id="demo">🦋</button><button class="btn red" id="cl">🧹</button>
        <label class="tempo">🐢 <input type="range" id="tp" min="150" max="500" value="${650 - tempo}"> 🐇</label></div>
      <div class="seq" style="--c:${C}">${rows.map((k, r) => `<div class="srow"><span class="sani" style="background:${k[2]}">${k[3]}</span>${Array.from({ length: C }, (_, c) => `<button class="sc ${c % 4 === 0 ? 'beat' : ''}" data-r="${r}" data-c="${c}" style="--c2:${k[2]}"></button>`).join('')}</div>`).join('')}<div class="playhead" id="ph"></div></div></div>`;
    const cells = $$('.sc'); const paint = () => cells.forEach(b => b.classList.toggle('on', on[+b.dataset.r][+b.dataset.c]));
    paint();
    cells.forEach(b => b.addEventListener('pointerdown', () => { const r = +b.dataset.r, c = +b.dataset.c; on[r][c] = !on[r][c]; paint(); store.set('song', on); if (on[r][c]) note(rows[r][1], .4); Hand.stop(); }));
    const tick = () => { if (!alive(tok)) return stop(); $('#ph').style.transform = `translateX(${step * 100}%)`; let any = false;
      for (let r = 0; r < R; r++) if (on[r][step]) { note(rows[r][1], .5, .25); any = true; const a = $$('.sani')[r]; a.classList.remove('bounce'); void a.offsetWidth; a.classList.add('bounce'); }
      step = (step + 1) % C; };
    const stop = () => { clearInterval(timer); timer = null; playing = false; $('#pl').textContent = '▶️'; };
    $('#pl').onclick = () => { if (playing) return stop(); playing = true; $('#pl').textContent = '⏸️'; step = 0; tick(); timer = setInterval(tick, tempo); if (on.flat().filter(Boolean).length >= 6) { addStar(1, me.brain); stat(me.id, true); } };
    $('#tp').oninput = e => { tempo = 650 - +e.target.value; if (playing) { clearInterval(timer); timer = setInterval(tick, tempo); } };
    $('#cl').onclick = () => { on = on.map(r => r.map(() => false)); paint(); store.set('song', on); };
    $('#demo').onclick = () => { on = on.map(r => r.map(() => false)); const s = [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, -1, 2, 3, 4, -1]; s.forEach((n, c) => { if (n >= 0) on[R - 1 - n][c] = true; }); paint(); store.set('song', on); };
    onLeave(stop);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.sweep([cells[7 * C], cells[5 * C + 2], cells[3 * C + 4], $('#pl')]), 600);
  } });

/* ---------------- 3. VẼ VẠN HOA ---------------- */
act({ id: 'mandala', zone: 'A', brain: 'R', ages: [1, 3], ic: '❄️', name: 'Vẽ vạn hoa', sub: 'Một nét vẽ thành hoa văn đối xứng',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let n = 8, mirror = true, color = 'rainbow', size = 6, hue = 0;
    $('#app').innerHTML = `<div class="paint"><div class="ptools"><div class="palette v">${['rainbow', ...PAL.slice(0, 12)].map((c, k) => `<button class="sw ${k ? '' : 'sel'} ${c === 'rainbow' ? 'rb' : ''}" data-c="${c}" style="${c === 'rainbow' ? '' : 'background:' + c}">${c === 'rainbow' ? '🌈' : ''}</button>`).join('')}</div></div>
      <div class="pcanvas dark"><canvas id="mc"></canvas></div>
      <div class="ptools right">${[6, 8, 12].map(v => `<button class="tool ${v === n ? 'sel' : ''}" data-n="${v}">✳️${v}</button>`).join('')}<button class="tool sel" id="mir">🪞</button>
        <button class="tool" data-s="4">•</button><button class="tool sel" data-s="8">●</button><button class="tool" data-s="16">⬤</button><button class="tool" id="mclr">🗑️</button><button class="tool" id="msv">💾</button></div></div>`;
    const cv = $('#mc'), x = cv.getContext('2d'); const r = cv.parentElement.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr; x.scale(dpr, dpr); const W = r.width, H = r.height, cx = W / 2, cy = H / 2;
    const bgd = () => { x.fillStyle = '#10002b'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(255,255,255,.08)'; x.lineWidth = 1; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * W, cy + Math.sin(a) * W); x.stroke(); } };
    bgd(); x.lineCap = x.lineJoin = 'round';
    let last = null;
    const seg = (a, b) => { const col = color === 'rainbow' ? `hsl(${hue = (hue + 3) % 360},95%,60%)` : color; x.strokeStyle = col; x.lineWidth = size; x.shadowColor = col; x.shadowBlur = 8;
      for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2; for (const m of mirror ? [1, -1] : [1]) { x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(1, m); x.beginPath(); x.moveTo(a[0] - cx, a[1] - cy); x.lineTo(b[0] - cx, b[1] - cy); x.stroke(); x.restore(); } } x.shadowBlur = 0; };
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); last = pos(e); seg(last, [last[0] + .1, last[1] + .1]); Hand.stop(); });
    cv.addEventListener('pointermove', e => { if (!last) return; const p = pos(e); seg(last, p); last = p; });
    cv.addEventListener('pointerup', () => last = null);
    $$('.sw').forEach(b => b.onclick = () => { color = b.dataset.c; $$('.sw').forEach(y => y.classList.toggle('sel', y === b)); sfx.pop(); });
    $$('.tool[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; $$('.tool[data-n]').forEach(y => y.classList.toggle('sel', y === b)); bgd(); sfx.flip(); });
    $$('.tool[data-s]').forEach(b => b.onclick = () => { size = +b.dataset.s; $$('.tool[data-s]').forEach(y => y.classList.toggle('sel', y === b)); });
    $('#mir').onclick = () => { mirror = !mirror; $('#mir').classList.toggle('sel', mirror); };
    $('#mclr').onclick = () => { bgd(); sfx.splash(); };
    $('#msv').onclick = () => { saveToGallery(cv.toDataURL('image/jpeg', .8)); addStar(2, me.brain); stat(me.id, true); sfx.win(); Confetti.at($('#msv'), 40); };
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag(cv, $('.ptools.right'), 1), 600);
  } });

/* ---------------- 4. TRANG PHỤC CHO NGHÉ ---------------- */
act({ id: 'dressup', zone: 'A', brain: 'R', ages: [1, 2], ic: '🎩', name: 'Trang phục cho Mít', sub: 'Chọn mũ, kính, khăn, đồ chơi',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    const OPT = { hat: ['', 'nonla', '🎩', '👑', '🧢', 'mubaohiem', '🎓', '🎀'], eye: ['', '🕶️', '👓', '🥽'], hold: ['', '🎈', 'dieu', 'denongsao', '🌸', '⚽', '🍦', '📚'], scarf: ['#e63946', '#ffb703', '#219ebc', '#52b788', '#8e44ad', '#ff8fab', '#212529'], bg: ['#bde0fe', '#ffd6e8', '#d8f3dc', '#fff3bf', '#e0c3fc'] };
    const st = store.get('dress2', { hat: '', eye: '', hold: '', scarf: '#e63946', bg: '#bde0fe' });
    $('#app').innerHTML = `<div class="dress"><div class="dstage" id="ds"></div><div class="dpanel">${['hat', 'eye', 'hold', 'scarf', 'bg'].map(k => `<div class="drow"><span class="dlb">${{ hat: '👒', eye: '👀', hold: '✋', scarf: '🧣', bg: '🖼️' }[k]}</span>${OPT[k].map(v => `<button class="dopt" data-k="${k}" data-v="${v}" ${k === 'scarf' || k === 'bg' ? `style="background:${v}"` : ''}>${k === 'scarf' || k === 'bg' ? '' : v ? I(v) : '🚫'}</button>`).join('')}</div>`).join('')}
      <div class="row"><button class="btn pink" id="dance">💃</button><button class="btn green" id="dok">✅</button></div></div></div>`;
    const render = () => {
      const svg = NGHE_SVG.replace('#e63946', st.scarf).replace('#d62828', st.scarf).replace('<g class="body">', '<g class="body">');
      $('#ds').style.background = st.bg;
      $('#ds').innerHTML = `<div class="dwrap"><div class="mascot big dm">${svg}</div>${st.hat ? `<span class="acc hat">${I(st.hat)}</span>` : ''}${st.eye ? `<span class="acc eye">${I(st.eye)}</span>` : ''}${st.hold ? `<span class="acc hold">${I(st.hold)}</span>` : ''}</div>`;
      $$('.dopt').forEach(b => b.classList.toggle('sel', st[b.dataset.k] === b.dataset.v)); store.set('dress2', st);
    };
    $$('.dopt').forEach(b => b.onclick = () => { st[b.dataset.k] = b.dataset.v; sfx.pop(); render(); const a = $('.dwrap'); a.classList.add('pop-in'); Hand.stop(); });
    $('#dance').onclick = () => { $('.dwrap').classList.remove('dancing'); void $('.dwrap').offsetWidth; $('.dwrap').classList.add('dancing'); sfx.win(); Confetti.at($('#ds'), 30); };
    $('#dok').onclick = () => { addStar(1, me.brain); stat(me.id, true); finish(me, 0, 0, `<div class="dwrap small">${$('.dwrap').innerHTML}</div>`); };
    render(); if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.sweep($$('.dopt[data-k="hat"]').slice(1, 4)), 600);
  } });

/* ---------------- 5. TRUYỆN CỦA BÉ ---------------- */
const ST_HERO = [['👧', 'bé Na'], ['👦', 'bé Bin'], ['🐱', 'Mèo Mít'], ['🐰', 'Thỏ Trắng'], ['🦸', 'Siêu nhân nhí'], ['🤖', 'Rô-bốt Bíp']];
const ST_PLACE = [['🌾', 'cánh đồng lúa', 'linear-gradient(#bde0fe,#b5e48c)'], ['🏖️', 'bãi biển', 'linear-gradient(#ffd6a5,#48cae4)'], ['🌳', 'khu rừng xanh', 'linear-gradient(#d8f3dc,#2d6a4f)'], ['🌙', 'đêm Trung thu', 'linear-gradient(#10002b,#5a189a)'], ['🚀', 'vũ trụ bao la', 'radial-gradient(#5a189a,#03001c)']];
const ST_FRIEND = [['🐢', 'cụ Rùa'], ['🦜', 'chị Vẹt'], ['🐒', 'chú Khỉ'], ['🐟', 'bạn Cá'], ['🐝', 'cô Ong']];
const ST_PROB = [['😢', 'bị lạc đường', 'chỉ đường về nhà'], ['🌧️', 'bị ướt mưa', 'che ô cho bạn'], ['🎈', 'làm bay mất quả bóng', 'trèo lên lấy lại quả bóng'], ['🍎', 'bị đói bụng', 'chia đồ ăn cho bạn'], ['🌋', 'gặp con sông rất rộng', 'cùng nhau làm một chiếc bè']];
const ST_END = [['🎉', 'mở một bữa tiệc thật vui'], ['🌈', 'ngắm cầu vồng rực rỡ'], ['🏮', 'rước đèn ông sao'], ['🎶', 'cùng hát một bài hát'], ['🤗', 'trở thành bạn thân']];
function storyPages(H, P, F, Q, E) {
  const Hn = H[1][0].toUpperCase() + H[1].slice(1), Fn = F[1][0].toUpperCase() + F[1].slice(1);
  return [
    { pic: `${I(H[0])}`, t: `Ngày xửa ngày xưa, ở ${P[1]} có ${H[1]} rất tò mò và tốt bụng.` },
    { pic: `${I(F[0])}<span class="sad">${Q[0]}</span>`, t: `Một hôm, ${Hn} gặp ${F[1]}. ${Fn} đang buồn vì ${Q[1]}.` },
    { pic: `${I(H[0])}💡${I(F[0])}`, t: `${Hn} nghĩ một lúc rồi nói: "Đừng lo, mình sẽ giúp bạn!" Thế là ${H[1]} ${Q[2]}.` },
    { pic: `${I(H[0])}${I(F[0])}${I(E[0])}`, t: `Hai bạn vui lắm. Rồi cả hai cùng nhau ${E[1]}. Từ đó, ${H[1]} và ${F[1]} luôn giúp đỡ nhau. Hết!` }];
}
act({ id: 'story', zone: 'L', brain: 'LR', ages: [1, 3], ic: '📚', name: 'Truyện của bé', sub: 'Chọn nhân vật, tự làm truyện tranh',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const ch = {}; const steps = [['hero', ST_HERO, '🦸 Ai là nhân vật chính?'], ['place', ST_PLACE, '🗺️ Câu chuyện ở đâu?'], ['friend', ST_FRIEND, '🐾 Gặp người bạn nào?'], ['prob', ST_PROB, '⚡ Chuyện gì xảy ra?'], ['end', ST_END, '🎬 Kết thúc thế nào?']];
    let i = 0;
    function ask() {
      const [k, list, t] = steps[i];
      $('#app').innerHTML = `<div class="quiz">${topBar(t, t.replace(/^\S+ /, ''), steps.length, i)}<div class="opts cols${Math.min(list.length, 5)}">${list.map((x, j) => `<button class="opt pop-in" style="animation-delay:${j * 70}ms" data-j="${j}">${card(x[0], x[1])}</button>`).join('')}</div></div>`;
      $('#hintBtn').onclick = () => Hand.sweep($$('.opt'));
      $$('.opt').forEach(b => b.onclick = () => { ch[k] = list[+b.dataset.j]; sfx.pop(); b.classList.add('right'); setTimeout(() => { if (!alive(tok)) return; if (++i < steps.length) ask(); else show(); }, 350); });
    }
    function show() {
      const H = ch.hero, P = ch.place, F = ch.friend, Q = ch.prob, E = ch.end; const pages = storyPages(H, P, F, Q, E);
      let p = 0;
      const pg = () => { $('#app').innerHTML = `<div class="book"><div class="page pop-in" style="background:${P[2]}"><div class="ppic">${pages[p].pic}</div><div class="ptext">${pages[p].t}</div><div class="pno">${p + 1}/4</div></div>
        <div class="row"><button class="btn blue" id="pv" ${p ? '' : 'disabled'}>⬅️</button><button class="btn green" id="nx">${p < 3 ? '➡️' : '⭐'}</button></div></div>`;
        Voice.say(pages[p].t); $('.page').onclick = () => Voice.say(pages[p].t);
        $('#pv').onclick = () => { p--; sfx.flip(); pg(); };
        $('#nx').onclick = () => { if (p < 3) { p++; sfx.flip(); pg(); } else { addStar(3, me.brain); stat(me.id, true); const lib = store.get('stories', []); lib.unshift(pages.map(x => x.t).join(' ')); store.set('stories', lib.slice(0, 10)); finish(me, 0, 0, `<div class="score">📚 ${H[0]}${F[0]}${E[0]}</div>`); } }; };
      pg(); sfx.win();
    }
    ask();
  } });

/* ---------------- 6. CẢM XÚC CỦA EM ---------------- */
const FEEL = [['😊', 'Vui'], ['😢', 'Buồn'], ['😨', 'Sợ'], ['😠', 'Tức giận'], ['😲', 'Ngạc nhiên'], ['🥰', 'Yêu thương'], ['😳', 'Xấu hổ'], ['🥳', 'Tự hào']];
const SITU = [['🎁', 'Bé được tặng quà', 0], ['🧸💔', 'Đồ chơi yêu thích bị hỏng', 1], ['🐕‍🦺🔊', 'Chú chó lạ sủa rất to', 2], ['👦🤚🧸', 'Bạn giật đồ chơi của bé', 3], ['🎂🎉', 'Bất ngờ có tiệc sinh nhật', 4], ['👩‍👧🤗', 'Mẹ ôm bé thật chặt', 5], ['🥛💦', 'Bé làm đổ sữa trước mọi người', 6], ['🏆', 'Bé tự làm xong bài khó', 7], ['⛈️🌩️', 'Sấm sét ầm ầm lúc nửa đêm', 2], ['👵🍬', 'Bà về quê thăm bé', 0], ['🐟🫙', 'Chú cá cảnh không còn bơi nữa', 1], ['🧩✅', 'Bé tự ghép xong bức tranh 100 mảnh', 7]];
const HELP = [['😢', 'Bạn đang buồn', '🤗', 'Ôm, hỏi han bạn', ['😂', 'Cười bạn'], ['🙈', 'Bỏ đi chỗ khác']], ['😠', 'Bé đang rất tức giận', '🌬️', 'Hít thở sâu, đếm đến 10', ['👊', 'Đánh bạn'], ['🧸💥', 'Ném đồ chơi']], ['😨', 'Bé thấy sợ', '👩‍👧', 'Nói với bố mẹ, thầy cô', ['🤐', 'Giấu kín một mình'], ['🏃', 'Chạy ra đường']], ['🤕', 'Bạn bị ngã', '🩹', 'Đỡ bạn dậy, gọi người lớn', ['😂', 'Cười bạn'], ['📱', 'Chụp ảnh']], ['🥺', 'Bạn mới chưa có ai chơi cùng', '🤝', 'Rủ bạn chơi cùng', ['🙅', 'Không cho chơi'], ['🤫', 'Nói xấu bạn']]];
act({ id: 'feelings', zone: 'W', brain: 'LR', ages: [1, 3], ic: '😊', name: 'Cảm xúc của em', sub: 'Nhận biết và xử lý cảm xúc',
  run() {
    runQuiz(this, { rounds: 10, make(i) {
      if (i % 3 === 2) { const [f, t, r, rt, w1, w2] = pick(HELP); return { q: `<span class="big">${f}</span>`, tip: t + ' — em nên làm gì?', cols: 3, options: shuffle([{ html: card(r, rt), ok: true }, { html: card(w1[0], w1[1]), ok: false }, { html: card(w2[0], w2[1]), ok: false }]) }; }
      const [e, t, k] = pick(SITU); const opts = shuffle([k, ...sample([0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== k), byAge(2, 3, 3))]);
      return { q: `<span class="big">${e}</span>`, tip: t + ' — bé cảm thấy thế nào?', cols: opts.length, options: opts.map(j => ({ html: `<span class="face">${FEEL[j][0]}</span><span class="lb">${FEEL[j][1]}</span>`, ok: j === k })) };
    } });
  } });

/* ---------------- 7. VẬN ĐỘNG CÙNG NGHÉ ---------------- */
const POSES = [['🧍➡️🙆', 'Vươn tay lên cao như cây tre', 'stretch'], ['🦩', 'Đứng một chân như con cò', 'wobble'], ['🐸', 'Nhảy ếch 5 lần', 'jump'], ['⭐', 'Dang tay chân thành ngôi sao', 'star'], ['🐢', 'Bò chậm như cụ rùa', 'crawl'], ['🐈', 'Cong lưng như mèo', 'arch'], ['🏃', 'Chạy tại chỗ thật nhanh', 'run'], ['🌳', 'Tư thế cái cây, chắp tay trên đầu', 'wobble'], ['👏', 'Vỗ tay 10 cái', 'clap'], ['🦋', 'Ngồi vỗ cánh bướm bằng hai chân', 'flap'], ['🙇', 'Cúi người chạm ngón chân', 'bend'], ['🤸', 'Xoay người sang trái, sang phải', 'twist']];
act({ id: 'move', zone: 'W', brain: 'R', ages: [1, 3], ic: '🤸', name: 'Vận động cùng Mít', sub: 'Nghỉ giải lao, khởi động cơ thể',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const list = sample(POSES, 6); let k = 0;
    const show = () => {
      const [e, t, a] = list[k]; const sec = 10;
      $('#app').innerHTML = `<div class="moveg"><div class="dots">${list.map((_, j) => `<span class="dot ${j < k ? 'done' : j === k ? 'now' : ''}"></span>`).join('')}</div>
        <div class="pose ${a}">${e}</div><div class="ptxt">${t}</div>
        <div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="rbg"/><circle cx="50" cy="50" r="44" class="rfg" id="rf"/></svg><b id="cd">${sec}</b></div>
        <div class="row"><button class="btn green" id="nxt">✅</button></div></div>`;
      let s = sec; const rf = $('#rf'); rf.style.strokeDashoffset = 0; setTimeout(() => Voice.say(t), k ? 0 : 3500);
      const t2 = setInterval(() => { if (!alive(tok)) return clearInterval(t2); s--; if (s >= 0) { $('#cd').textContent = s; rf.style.strokeDashoffset = (1 - s / sec) * 276; sfx.tick(); } if (s === 0) { sfx.ok(); $('#nxt').classList.add('glowb'); } }, 1000);
      onLeave(() => clearInterval(t2));
      $('#nxt').onclick = () => { clearInterval(t2); addStar(1, me.brain); Confetti.burst(); if (++k >= list.length) { stat(me.id, true); finish(me, 0, 0); } else show(); };
    };
    show();
  } });

/* ---------------- 8. TẬP TÔ CHỮ VÀ SỐ ---------------- */
act({ id: 'trace', zone: 'L', brain: 'R', ages: [1, 2], ic: '✏️', name: 'Tập tô chữ và số', sub: 'Dùng ngón tay tô theo nét mờ',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const R = 8; let r = 0, score = 0;
    const pool = [...'0123456789', ...'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY', ...'aăâbcdđeêghiklmnoôơpqrstuưvxy'];
    function round() {
      const ch = AGE() === 1 && r < 4 ? pick([...'0123456789']) : pick(pool);
      $('#app').innerHTML = `<div class="quiz">${topBar(`✏️ ${txt(ch, 'tile')}`, 'Dùng ngón tay tô kín nét chữ màu xám', R, r)}<div class="tracebox"><canvas id="tc"></canvas><div class="tbar"><i id="tf"></i></div></div><div class="row"><button class="btn red" id="tr">🧽</button></div></div>`;
      const cv = $('#tc'), x = cv.getContext('2d'); const W = Math.min(innerWidth * .8, innerHeight * .55, 460); cv.width = cv.height = W; cv.style.width = cv.style.height = W + 'px';
      const LO = 80; const mask = document.createElement('canvas'); mask.width = mask.height = LO; const mx = mask.getContext('2d');
      const font = s => `900 ${s}px "Nunito",Roboto,sans-serif`;
      mx.font = font(LO * .8); mx.textAlign = 'center'; mx.textBaseline = 'middle'; mx.fillText(ch, LO / 2, LO * .55);
      const md = mx.getImageData(0, 0, LO, LO).data; const glyph = []; for (let i = 0; i < LO * LO; i++) if (md[i * 4 + 3] > 120) glyph.push(i);
      const done = new Set(); let outside = 0, ink = 0;
      const base = () => { x.clearRect(0, 0, W, W); x.font = font(W * .8); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#dee2e6'; x.fillText(ch, W / 2, W * .55); x.setLineDash([6, 8]); x.strokeStyle = '#adb5bd'; x.lineWidth = 3; x.strokeText(ch, W / 2, W * .55); x.setLineDash([]); };
      base(); let last = null, finished = false; const hueBase = rnd(0, 360);
      const mark = (px, py) => { const gx = Math.floor(px / W * LO), gy = Math.floor(py / W * LO); let hit = false;
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const a = gx + dx, b = gy + dy; if (a < 0 || b < 0 || a >= LO || b >= LO) continue; const id = b * LO + a; if (md[id * 4 + 3] > 120) { done.add(id); hit = true; } }
        ink++; if (!hit) outside++; const c = done.size / glyph.length; $('#tf').style.width = Math.min(100, c / .7 * 100) + '%'; return c; };
      const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      cv.style.touchAction = 'none';
      const drawSeg = (a, b) => { x.strokeStyle = `hsl(${(hueBase + ink * 2) % 360},85%,55%)`; x.lineWidth = W / 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); };
      cv.addEventListener('pointerdown', e => { if (finished) return; cv.setPointerCapture(e.pointerId); last = pos(e); drawSeg(last, last); mark(...last); Hand.stop(); });
      cv.addEventListener('pointermove', async e => { if (!last || finished) return; const p = pos(e); drawSeg(last, p); const c = mark(...p); last = p;
        if (c > .7) { finished = true; last = null; const ok = outside / ink < .45; sfx.win(); Confetti.at(cv, 60); stat(me.id, ok); if (ok) { score++; addStar(1, me.brain); }
          x.font = font(W * .8); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#52b788'; x.fillText(ch, W / 2, W * .55); await sleep(1200); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); } });
      cv.addEventListener('pointerup', () => last = null);
      $('#tr').onclick = () => { done.clear(); outside = ink = 0; base(); $('#tf').style.width = '0'; };
      $('#hintBtn').onclick = () => Hand.tap(cv, 2);
      if (r === 0 && firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag(cv, cv, 1), 500);
    }
    round();
  } });

/* ---------------- 9. NỐI SỐ THÀNH HÌNH ---------------- */
const heartPts = n => Array.from({ length: n }, (_, i) => { const t = Math.PI - i / n * Math.PI * 2; return [50 + 2.4 * 16 * Math.sin(t) ** 3, 46 - 2.4 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; });
const starPts = () => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 18 : 42; return [50 + Math.cos(a) * r, 52 + Math.sin(a) * r]; });
const DOTPICS = [
  { n: 'Ngôi sao', e: '⭐', c: '#ffd60a', p: starPts() },
  { n: 'Trái tim', e: '❤️', c: '#ff4d6d', p: heartPts(14) },
  { n: 'Ngôi nhà', e: '🏠', c: '#f4a261', p: [[20, 88], [20, 48], [50, 16], [80, 48], [80, 88], [60, 88], [60, 64], [40, 64], [40, 88]] },
  { n: 'Con cá', e: '🐟', c: '#4cc9f0', p: [[12, 50], [26, 34], [46, 26], [64, 32], [76, 44], [92, 30], [88, 50], [92, 70], [76, 56], [64, 68], [46, 74], [26, 66]] },
  { n: 'Thuyền buồm', e: '⛵', c: '#e63946', p: [[50, 10], [78, 60], [52, 60], [52, 66], [88, 66], [76, 84], [24, 84], [12, 66], [48, 66], [48, 12]] },
  { n: 'Cánh diều', e: '🪁', c: '#219ebc', p: [[50, 8], [80, 40], [50, 78], [20, 40]] },
  { n: 'Nón lá', e: '👒', c: '#e9c46a', p: [[50, 14], [62, 34], [74, 54], [90, 70], [70, 78], [50, 80], [30, 78], [10, 70], [26, 54], [38, 34]] },
  { n: 'Tên lửa', e: '🚀', c: '#adb5bd', p: [[50, 6], [62, 24], [62, 60], [76, 78], [62, 76], [58, 88], [42, 88], [38, 76], [24, 78], [38, 60], [38, 24]] },
  { n: 'Con bướm', e: '🦋', c: '#c77dff', p: [[50, 30], [62, 14], [86, 12], [90, 34], [70, 50], [86, 70], [74, 88], [56, 76], [50, 60], [44, 76], [26, 88], [14, 70], [30, 50], [10, 34], [14, 12], [38, 14]] }];
act({ id: 'dots', zone: 'M', brain: 'LR', ages: [1, 3], ic: '✴️', name: 'Nối số thành hình', sub: 'Chạm số theo thứ tự để hiện hình',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const list = shuffle(DOTPICS); let r = 0; const R = 6;
    function round() {
      const P = list[r % list.length]; const stepV = byAge(1, pick([1, 2]), pick([2, 5, 10, 3])); const start = byAge(1, stepV, pick([stepV, 10, 20]));
      const lab = i => start + i * stepV; let nx = 0;
      $('#app').innerHTML = `<div class="quiz">${topBar(`1 ➜ 2 ➜ 3 ➜ ${P.e}?`, stepV > 1 ? `Đếm thêm ${stepV}: ${lab(0)}, ${lab(1)}, ${lab(2)}…` : 'Chạm các số theo thứ tự từ nhỏ đến lớn', R, r)}
        <div class="dotboard"><svg viewBox="0 0 100 100" id="dsv"><polygon id="fillp" points="${P.p.map(q => q.join(',')).join(' ')}" fill="${P.c}" opacity="0"/><polyline id="ln" fill="none" stroke="#283044" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" points=""/>
        ${P.p.map((q, i) => `<g class="dp" data-i="${i}"><circle cx="${q[0]}" cy="${q[1]}" r="4.2" fill="#fff" stroke="#4361ee" stroke-width="1"/><text x="${q[0]}" y="${q[1] + 1.4}" text-anchor="middle" font-size="${lab(i) > 99 ? 2.6 : 3.4}" font-weight="900" fill="#4361ee">${lab(i)}</text></g>`).join('')}</svg><div class="reveal" id="rv">${P.e}</div></div></div>`;
      const dps = $$('.dp'); const pts = [];
      $('#hintBtn').onclick = () => Hand.tap(dps[nx], 2);
      if (r === 0 && firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap(dps[0], 2), 600);
      dps.forEach(g => g.addEventListener('pointerdown', async () => {
        const i = +g.dataset.i; Hand.stop();
        if (i !== nx) { sfx.bad(); g.classList.add('shake'); setTimeout(() => g.classList.remove('shake'), 400); return; }
        g.classList.add('hit'); pts.push(P.p[i].join(',')); $('#ln').setAttribute('points', pts.join(' ')); sfx.pop(); nx++;
        if (nx === P.p.length) { pts.push(P.p[0].join(',')); $('#ln').setAttribute('points', pts.join(' ')); $('#fillp').style.transition = 'opacity .8s'; $('#fillp').setAttribute('opacity', '1'); $('#rv').classList.add('show');
          sfx.win(); Confetti.burst(); addStar(1, me.brain); stat(me.id, true); toast(P.e + ' ' + P.n); await sleep(1800); if (!alive(tok)) return; if (++r >= R) finish(me, 0, 0); else round(); }
      }));
    }
    round();
  } });

/* ---------------- 10. TÔ MÀU BẢN ĐỒ ---------------- */
act({ id: 'mapcolor', zone: 'B', brain: 'LR', ages: [2, 3], ic: '🗺️', name: 'Tô màu bản đồ', sub: 'Hai vùng cạnh nhau phải khác màu',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let lv = 0; const LV = byAge([5, 6, 7], [6, 7, 8, 9], [8, 10, 12, 14]);
    const COLS = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7'];
    function level() {
      const N = 12, K = LV[lv]; const seeds = []; while (seeds.length < K) { const s = [rnd(0, N - 1), rnd(0, N - 1)]; if (!seeds.some(q => Math.abs(q[0] - s[0]) + Math.abs(q[1] - s[1]) < 3)) seeds.push(s); }
      const reg = Array.from({ length: N * N }, (_, k) => { const x = k % N, y = (k / N) | 0; let b = 0, bd = 1e9; seeds.forEach((s, i) => { const d = (s[0] - x) ** 2 + (s[1] - y) ** 2 + Math.random() * .6; if (d < bd) { bd = d; b = i; } }); return b; });
      const adj = Array.from({ length: K }, () => new Set()); for (let k = 0; k < N * N; k++) { const x = k % N; [[1, 0], [0, 1]].forEach(([dx, dy]) => { const j = k + dx + dy * N; if ((dx && x === N - 1) || j >= N * N) return; if (reg[j] !== reg[k]) { adj[reg[k]].add(reg[j]); adj[reg[j]].add(reg[k]); } }); }
      const col = Array(K).fill(-1); let cur = 0;
      $('#app').innerHTML = `<div class="quiz">${topBar('🗺️ 🟥🟨🟩🟦', `Màn ${lv + 1}/${LV.length}: chọn màu rồi chạm vào vùng. Hai vùng sát nhau không được cùng màu`)}
        <div class="mapg" style="--n:${N}">${reg.map((g, k) => { const x = k % N, y = (k / N) | 0; const b = [y > 0 && reg[k - N] !== g, x < N - 1 && reg[k + 1] !== g, y < N - 1 && reg[k + N] !== g, x > 0 && reg[k - 1] !== g]; return `<div class="mcell" data-g="${g}" style="border-width:${b.map(v => v ? '3px' : '0').join(' ')}"></div>`; }).join('')}</div>
        <div class="palette">${COLS.map((c, k) => `<button class="sw ${k ? '' : 'sel'}" data-c="${k}" style="background:${c}"></button>`).join('')}</div></div>`;
      const cells = $$('.mcell');
      const paint = () => { const bad = new Set(); for (let g = 0; g < K; g++) adj[g].forEach(h => { if (col[g] >= 0 && col[g] === col[h]) { bad.add(g); bad.add(h); } });
        cells.forEach(c => { const g = +c.dataset.g; c.style.background = col[g] >= 0 ? COLS[col[g]] : '#fff'; c.classList.toggle('bad', bad.has(g)); }); return bad.size === 0 && col.every(v => v >= 0); };
      paint();
      $$('.sw').forEach(b => b.onclick = () => { cur = +b.dataset.c; $$('.sw').forEach(x => x.classList.toggle('sel', x === b)); sfx.pop(); });
      $('#hintBtn').onclick = () => { // tìm một cách tô hợp lệ bằng quay lui rồi chỉ vùng đầu tiên chưa đúng
        const sol = col.slice().map(() => -1); const order = [...Array(K).keys()].sort((a, b) => adj[b].size - adj[a].size);
        const bt = i => { if (i === K) return true; const g = order[i]; for (let c = 0; c < 4; c++) if (![...adj[g]].some(h => sol[h] === c)) { sol[g] = c; if (bt(i + 1)) return true; } sol[g] = -1; return false; }; bt(0);
        const g = [...Array(K).keys()].find(g => col[g] < 0 || [...adj[g]].some(h => col[h] === col[g])); if (g == null) return; Hand.tap(cur === sol[g] ? cells[reg.indexOf(g)] : $(`.sw[data-c="${sol[g]}"]`), 1); };
      if (lv === 0 && firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap(cells[reg.indexOf(0)], 2), 600);
      cells.forEach(c => c.onclick = async () => { Hand.stop(); const g = +c.dataset.g; col[g] = cur; sfx.flip(); $$(`.mcell[data-g="${g}"]`).forEach(e => { e.classList.remove('pop-in'); void e.offsetWidth; e.classList.add('pop-in'); });
        if (paint()) { sfx.win(); Confetti.burst(); stat(me.id, true); addStar(2, me.brain); await sleep(1400); if (!alive(tok)) return; if (++lv >= LV.length) finish(me, 0, 0); else level(); } });
    }
    level();
  } });

/* ---------------- 11. THÁM TỬ NHÍ ---------------- */
const KIDS = [['👧', 'Na'], ['👦', 'Bin'], ['🧒', 'Su'], ['👱', 'Tí']];
const THINGS = [[['🐱', 'mèo'], ['🐶', 'chó'], ['🐰', 'thỏ'], ['🐟', 'cá']], [['🥭', 'xoài'], ['🍌', 'chuối'], ['🍉', 'dưa hấu'], ['🍊', 'cam']], [['🚲', 'xe đạp'], ['🪁', 'diều'], ['⚽', 'bóng'], ['🎸', 'đàn']]];
const clueText = (k, t, yes) => `${k[0]} <b>${k[1]}</b> ${yes ? 'thích' : 'không thích'} ${t[0]} ${t[1]}.`;
act({ id: 'detective', zone: 'B', brain: 'L', ages: [2, 3], ic: '🕵️', name: 'Thám tử nhí', sub: 'Đọc manh mối, tìm ra đáp án',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 5;
    const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
    function round() {
      const n = byAge(3, 3, r < 2 ? 3 : 4); const kids = KIDS.slice(0, n); const things = sample(pick(THINGS), n); const sol = shuffle([...Array(n).keys()]);
      const all = perms([...Array(n).keys()]); const clues = []; let cand = all;
      const pool = shuffle([...kids.keys()].flatMap(i => [{ t: 'yes', i }, ...[...things.keys()].filter(j => j !== sol[i]).map(j => ({ t: 'no', i, j }))]));
      for (const c of pool.filter(c => c.t === 'no').concat(pool.filter(c => c.t === 'yes'))) { if (cand.length <= 1) break; const f = c.t === 'no' ? p => p[c.i] !== c.j : p => p[c.i] === sol[c.i]; const nc = cand.filter(f); if (nc.length < cand.length) { clues.push(c); cand = nc; } }
      const ctext = c => c.t === 'no' ? clueText(kids[c.i], things[c.j], false) : clueText(kids[c.i], things[sol[c.i]], true);
      const pickd = Array(n).fill(-1);
      $('#app').innerHTML = `<div class="quiz">${topBar('🕵️ 🔍', 'Mỗi bạn thích một thứ khác nhau. Đọc manh mối rồi chọn cho đúng', R, r)}
        <div class="clues">${shuffle(clues).map(c => `<div class="clue pop-in">🔎 ${ctext(c)}</div>`).join('')}</div>
        <div class="dgrid">${kids.map((k, i) => `<div class="drow2"><span class="kid">${k[0]}<small>${k[1]}</small></span>${things.map((t, j) => `<button class="dopt2" data-i="${i}" data-j="${j}">${I(t[0])}</button>`).join('')}</div>`).join('')}</div>
        <div class="row"><button class="btn green" id="chk">✅</button></div></div>`;
      const shown = $$('.clue').map(c => c.textContent); setTimeout(() => Voice.say(...shown), 80); $$('.clue').forEach(c => c.onclick = () => Voice.say(c.textContent));
      const btns = $$('.dopt2');
      const paint = () => btns.forEach(b => { const i = +b.dataset.i, j = +b.dataset.j; b.classList.toggle('sel', pickd[i] === j); b.classList.toggle('dim', pickd[i] !== j && pickd.includes(j)); });
      btns.forEach(b => b.onclick = () => { const i = +b.dataset.i, j = +b.dataset.j; pickd[i] = pickd[i] === j ? -1 : j; sfx.pop(); paint(); Hand.stop(); });
      $('#hintBtn').onclick = () => { const i = pickd.findIndex((v, k) => v !== sol[k]); if (i >= 0) Hand.tap(btns[i * n + sol[i]], 1); };
      let tries = 0;
      $('#chk').onclick = async () => {
        if (pickd.every((v, i) => v === sol[i])) { sfx.win(); Confetti.burst(); stat(me.id, !tries); if (!tries) { score++; addStar(2, me.brain); } await sleep(1300); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); }
        else { tries++; sfx.bad(); Mascot.mood('sad'); btns.forEach(b => { const i = +b.dataset.i; if (pickd[i] === +b.dataset.j && pickd[i] !== sol[i]) { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 700); } }); }
      };
    }
    round();
  } });

/* ---------------- 12. ĐỌC MÃ ĐƯỜNG ĐI ---------------- */
act({ id: 'pathcode', zone: 'B', brain: 'LR', ages: [2, 3], ic: '🧭', name: 'Đọc mã đường đi', sub: 'Làm theo mũi tên, Mít dừng ở đâu?',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 8;
    const D = { u: [0, -1, '⬆️'], d: [0, 1, '⬇️'], l: [-1, 0, '⬅️'], r: [1, 0, '➡️'] };
    function round() {
      const N = byAge(5, 5, 6), L = byAge(3, 3 + Math.min(r, 3), 4 + Math.min(r, 4)); let x = rnd(0, N - 1), y = rnd(0, N - 1); const sx = x, sy = y; const cmds = [];
      while (cmds.length < L) { const k = pick(Object.keys(D)); const times = AGE() === 3 ? rnd(1, 3) : 1; const nx = x + D[k][0] * times, ny = y + D[k][1] * times; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; x = nx; y = ny; cmds.push([k, times]); }
      $('#app').innerHTML = `<div class="quiz">${topBar(`<div class="cmds">${cmds.map(([k, t]) => `<span class="cmd">${D[k][2]}${t > 1 ? `<sub>×${t}</sub>` : ''}</span>`).join('')}</div>`, 'Mít đi theo các mũi tên. Chạm vào ô Mít dừng lại', R, r)}
        <div class="grid pathg" style="--n:${N}">${Array.from({ length: N * N }, (_, k) => `<div class="cell" data-k="${k}">${k === sy * N + sx ? Mascot.html('tiny') : ''}</div>`).join('')}</div></div>`;
      const cells = $$('.pathg .cell'); let tries = 0;
      $('#hintBtn').onclick = () => Hand.tap(cells[y * N + x], 1);
      cells.forEach(c => c.onclick = async () => {
        const k = +c.dataset.k; if (k === sy * N + sx) return;
        if (k === y * N + x) { // chạy lại đường đi cho bé xem
          c.innerHTML = '🐟'; sfx.ok(); let cx = sx, cy = sy;
          for (const [d, t] of cmds) for (let s = 0; s < t; s++) { cx += D[d][0]; cy += D[d][1]; cells[cy * N + cx].classList.add('trail'); await sleep(140); }
          Confetti.at(c, 40); stat(me.id, !tries); if (!tries) { score++; addStar(1, me.brain); } await sleep(900); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round();
        } else { tries++; sfx.bad(); c.classList.add('wrong2'); setTimeout(() => c.classList.remove('wrong2'), 500); }
      });
    }
    round();
  } });

/* ---------------- 13. ĐOÀN TÀU TRÍ NHỚ ---------------- */
act({ id: 'train', zone: 'B', brain: 'R', ages: [1, 3], ic: '🚂', name: 'Đoàn tàu trí nhớ', sub: 'Nhớ toa tàu rồi xếp lại',
  run() {
    const tok = ++screenTok, me = this; played(me.id); let r = 0, score = 0; const R = 6;
    const CARS = [['#e63946', '🐃'], ['#ffb703', '🥭'], ['#52b788', '🌸'], ['#219ebc', '🐟'], ['#8e44ad', '⭐'], ['#ff8fab', '🎈'], ['#fb8500', '🍉']];
    const car = (k, cls = '') => `<span class="car ${cls}" style="--c:${CARS[k][0]}">${CARS[k][1]}<i></i><i></i></span>`;
    async function round() {
      const n = byAge(3, 4, 5) + (r >= 3 ? 1 : 0); const seq = Array.from({ length: n }, () => rnd(0, byAge(4, 5, 7) - 1)); const pal = [...Array(byAge(4, 5, 7)).keys()]; let got = [];
      $('#app').innerHTML = `<div class="quiz">${topBar('🚂 👀 ➜ 🔁', 'Nhìn kỹ đoàn tàu. Tàu chạy đi rồi, bé xếp lại các toa cho giống', R, r)}
        <div class="rail"><div class="trainl" id="tl"><span class="loco">🚂</span>${seq.map(k => car(k)).join('')}</div></div><div class="timer"><i id="tt"></i></div>
        <div class="rail mine"><div class="trainl" id="tm"><span class="loco">🚂</span></div></div><div class="palette" id="tp"></div></div>`;
      const tt = $('#tt'); const sec = 2 + n * .6; tt.style.transition = 'none'; tt.style.width = '100%'; void tt.offsetWidth; tt.style.transition = `width ${sec}s linear`; tt.style.width = '0';
      await sleep(sec * 1000); if (!alive(tok)) return; $('#tl').classList.add('leave'); sfx.boing(); await sleep(900); if (!alive(tok)) return;
      $('#tp').innerHTML = pal.map(k => `<button class="sw carb" data-k="${k}">${car(k, 'mini')}</button>`).join('') + '<button class="sw er" data-k="-1">⌫</button>';
      let errs = 0;
      $('#hintBtn').onclick = () => Hand.tap($(`.carb[data-k="${seq[got.length]}"]`), 1);
      $$('#tp .sw').forEach(b => b.onclick = async () => {
        const k = +b.dataset.k; if (k < 0) { got.pop(); $('#tm').lastElementChild.classList.contains('car') && $('#tm').lastElementChild.remove(); return; }
        if (got.length >= n) return; got.push(k); $('#tm').insertAdjacentHTML('beforeend', car(k, 'pop-in')); sfx.pop();
        if (got.length === n) { const ok = got.every((v, i) => v === seq[i]);
          if (ok) { sfx.win(); Confetti.burst(); stat(me.id, !errs); if (!errs) { score++; addStar(1, me.brain); } $('#tm').classList.add('leave'); await sleep(1300); if (!alive(tok)) return; if (++r >= R) finish(me, score, R); else round(); }
          else { errs++; sfx.bad(); $('#tl').classList.remove('leave'); $('#tl').classList.add('back'); $$('#tm .car').forEach((c, i) => { if (got[i] !== seq[i]) c.classList.add('bad'); }); await sleep(1800); if (!alive(tok)) return; $('#tl').classList.remove('back'); $('#tl').classList.add('leave'); $$('#tm .car').forEach(c => c.remove()); got = []; } }
      });
    }
    round();
  } });

/* ---------------- 14. BỐN QUÂN THẲNG HÀNG ---------------- */
act({ id: 'connect4', zone: 'B', brain: 'L', ages: [2, 3], ic: '🔴', name: 'Bốn quân thẳng hàng', sub: 'Thả quân, xếp 4 quân liền nhau',
  run() {
    const tok = ++screenTok, me = this; played(me.id); const W = 7, H = 6; let wins = 0, games = 0;
    const lines = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) [[1, 0], [0, 1], [1, 1], [1, -1]].forEach(([dx, dy]) => { const L = [0, 1, 2, 3].map(k => [x + dx * k, y + dy * k]); if (L.every(([a, b]) => a >= 0 && b >= 0 && a < W && b < H)) lines.push(L.map(([a, b]) => b * W + a)); });
    const win = (b, p) => lines.find(L => L.every(i => b[i] === p));
    const drop = (b, c) => { for (let y = H - 1; y >= 0; y--) if (!b[y * W + c]) return y * W + c; return -1; };
    const score = b => { let s = 0; for (const L of lines) { const a = L.filter(i => b[i] === 2).length, h = L.filter(i => b[i] === 1).length; if (a && h) continue; s += [0, 1, 4, 20, 1000][a] - [0, 1, 5, 30, 1000][h]; } for (let y = 0; y < H; y++) if (b[y * W + 3] === 2) s += 2; return s; };
    const mm = (b, d, ai) => { if (win(b, 2)) return 10000; if (win(b, 1)) return -10000; if (!d) return score(b); let best = ai ? -1e9 : 1e9; let any = false;
      for (let c = 0; c < W; c++) { const i = drop(b, c); if (i < 0) continue; any = true; b[i] = ai ? 2 : 1; const v = mm(b, d - 1, !ai); b[i] = 0; best = ai ? Math.max(best, v) : Math.min(best, v); } return any ? best : 0; };
    function game() {
      const b = Array(W * H).fill(0); let busy = false;
      $('#app').innerHTML = `<div class="quiz">${topBar(`🔴 🧒 vs ${Mascot.html('tiny')} 🟡`, 'Chạm vào một cột để thả quân đỏ. Ai xếp 4 quân liền nhau (ngang, dọc, chéo) sẽ thắng!')}<div class="hudbar"><span>🏆 <b>${wins}</b> / ${games}</span></div>
        <div class="c4" id="c4" style="--w:${W};--h:${H}">${b.map((_, i) => `<div class="hole" data-c="${i % W}"><i></i></div>`).join('')}</div></div>`;
      const holes = $$('.hole');
      const put = (i, p) => { b[i] = p; const d = holes[i].firstElementChild; d.className = p === 1 ? 'red drop' : 'yel drop'; d.style.setProperty('--fall', (-((i / W) | 0) - 1) * 110 + '%'); sfx.tick(); };
      const end = async (p, L) => { busy = true; games++; if (L) L.forEach(i => holes[i].classList.add('win')); if (p === 1) { wins++; sfx.win(); Confetti.burst(); addStar(3, me.brain); toast('🎉 Bé thắng!'); } else if (p === 2) { sfx.bad(); toast('🐱 Mít thắng!'); } else toast('🤝 Hòa!');
        stat(me.id, p !== 2); await sleep(2000); if (!alive(tok)) return; if (games >= 3) finish(me, wins, games); else game(); };
      $('#hintBtn').onclick = () => { let bc = 3, bv = -1e9; for (let c = 0; c < W; c++) { const i = drop(b, c); if (i < 0) continue; b[i] = 1; const v = -mm(b, 2, true); b[i] = 0; if (v > bv) { bv = v; bc = c; } } Hand.tap(holes[bc], 1); };
      holes.forEach(h => h.onclick = async () => {
        if (busy) return; const i = drop(b, +h.dataset.c); if (i < 0) return; Hand.stop(); put(i, 1); let L = win(b, 1); if (L) return end(1, L); if (b.every(Boolean)) return end(0);
        busy = true; await sleep(550); if (!alive(tok)) return;
        const depth = byAge(1, 2, 4); let bc = -1, bv = -1e9; for (const c of shuffle([...Array(W).keys()])) { const j = drop(b, c); if (j < 0) continue; b[j] = 2; const v = mm(b, depth - 1, false) + (Math.random() * byAge(400, 40, 2)); b[j] = 0; if (v > bv) { bv = v; bc = c; } }
        const j = drop(b, bc); put(j, 2); busy = false; L = win(b, 2); if (L) return end(2, L); if (b.every(Boolean)) end(0);
      });
    }
    game();
  } });

/* ---------------- 15. Ô ĂN QUAN ---------------- */
/* Bàn 12 ô theo vòng: 0 = quan trái, 1–5 hàng trên (Nghé), 6 = quan phải, 7–11 hàng dưới (bé, từ phải sang trái). Quân dân = 1 điểm, quan = 10 điểm. */
act({ id: 'oanquan', zone: 'B', brain: 'L', ages: [2, 3], ic: '🪨', name: 'Ô ăn quan', sub: 'Trò chơi dân gian, đấu trí với Mít',
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    const B = { d: Array(12).fill(5), q: Array(12).fill(false) }; [0, 6].forEach(i => { B.d[i] = 0; B.q[i] = true; });
    const sc = [0, 0]; // 0 = bé, 1 = Nghé
    const own = p => p === 0 ? [7, 8, 9, 10, 11] : [1, 2, 3, 4, 5];
    const val = (b, i) => b.d[i] + (b.q[i] ? 10 : 0);
    const isQ = i => i === 0 || i === 6;
    let busy = false, sel = null;
    // mô phỏng một nước đi; trả về điểm ăn được và danh sách bước để vẽ
    const sim = (b, from, dir, steps) => {
      const s = { d: b.d.slice(), q: b.q.slice() }; let i = from, hand = s.d[i]; s.d[i] = 0; let got = 0; const nx = k => (k + dir + 12) % 12;
      for (let guard = 0; guard < 200; guard++) {
        while (hand > 0) { i = nx(i); s.d[i]++; hand--; steps && steps.push(['sow', i]); }
        const n1 = nx(i);
        if (isQ(n1)) break;                                  // gặp ô quan: mất lượt
        if (s.d[n1] > 0) { hand = s.d[n1]; s.d[n1] = 0; i = n1; steps && steps.push(['pick', n1]); continue; } // bốc tiếp
        let e = n1; let ate = false;                         // ô trống: ăn ô kế tiếp, có thể ăn liên tiếp
        while (true) { const t = nx(e); if (val(s, t) === 0) break; got += val(s, t); s.d[t] = 0; s.q[t] = false; steps && steps.push(['eat', t]); ate = true; const e2 = nx(t); if (val(s, e2) !== 0) break; e = e2; }
        break;
      }
      return { s, got };
    };
    const over = () => !B.q[0] && !B.q[6] && B.d[0] === 0 && B.d[6] === 0;
    const refill = p => { if (own(p).some(i => B.d[i] > 0)) return true; if (sc[p] < 5) return false; sc[p] -= 5; own(p).forEach(i => B.d[i] = 1); toast(p === 0 ? '🧒 Bé rải 5 dân ra bàn' : '🐱 Mít rải 5 dân ra bàn'); return true; };
    const cellHtml = i => `<div class="oq ${isQ(i) ? 'quan' : 'dan'} ${own(0).includes(i) ? 'mine' : ''}" data-i="${i}">${B.q[i] ? '<span class="bigstone"></span>' : ''}<span class="stones">${Array.from({ length: Math.min(B.d[i], 15) }, (_, k) => `<i style="--r:${(k * 47) % 360}deg;--d:${4 + (k % 5) * 5}px"></i>`).join('')}</span><b>${val(B, i) || ''}</b></div>`;
    function render() {
      $('#app').innerHTML = `<div class="quiz">${topBar(`🧒 <b>${sc[0]}</b> : <b>${sc[1]}</b> ${Mascot.html('tiny')}`, 'Chọn một ô của bé (hàng dưới) rồi chọn hướng rải ⬅️ ➡️. Quan = 10 điểm, dân = 1 điểm')}
        <div class="oboard"><div class="oq-side">${cellHtml(0)}</div><div class="orows"><div class="orow">${[1, 2, 3, 4, 5].map(cellHtml).join('')}</div><div class="orow">${[11, 10, 9, 8, 7].map(cellHtml).join('')}</div></div><div class="oq-side">${cellHtml(6)}</div></div>
        <div class="row" id="dirs" style="visibility:hidden"><button class="btn blue" id="dl">⬅️</button><button class="btn blue" id="dr">➡️</button></div></div>`;
      $$('.oq.mine').forEach(c => c.onclick = () => { if (busy || !B.d[+c.dataset.i]) return; sel = +c.dataset.i; $$('.oq').forEach(x => x.classList.toggle('sel', x === c)); $('#dirs').style.visibility = 'visible'; sfx.pop(); Hand.stop(); });
      // hàng dưới hiển thị từ trái sang phải là 11 → 7: sang phải là giảm chỉ số
      $('#dl').onclick = () => sel != null && play(0, sel, +1); $('#dr').onclick = () => sel != null && play(0, sel, -1);
      $('#hintBtn').onclick = () => { const m = best(0); if (m) { Hand.tap($(`.oq[data-i="${m[0]}"]`), 1); } };
    }
    const best = p => { let bm = null, bv = -1; for (const i of own(p)) if (B.d[i]) for (const dir of [1, -1]) { const v = sim(B, i, dir).got + Math.random() * .5; if (v > bv) { bv = v; bm = [i, dir]; } } return bm; };
    async function play(p, i, dir) {
      busy = true; $('#dirs') && ($('#dirs').style.visibility = 'hidden'); const steps = []; const res = sim(B, i, dir, steps);
      // hoạt cảnh từng bước
      const cur = { d: B.d.slice(), q: B.q.slice() }; cur.d[i] = 0; draw(cur, i);
      for (const [t, k] of steps) { if (!alive(tok)) return; if (t === 'sow') { cur.d[k]++; sfx.tick(); } if (t === 'pick') { cur.d[k] = 0; sfx.flip(); } if (t === 'eat') { cur.d[k] = 0; cur.q[k] = false; sfx.ok(); } draw(cur, k, t); await sleep(t === 'sow' ? 170 : 420); }
      B.d = res.s.d; B.q = res.s.q; sc[p] += res.got; if (res.got) Confetti.burst(innerWidth / 2, p === 0 ? innerHeight * .7 : innerHeight * .3, 30);
      await sleep(300); if (!alive(tok)) return;
      if (over()) return end();
      const q = 1 - p; if (!refill(q)) return end();
      render();
      if (q === 1) { await sleep(700); if (!alive(tok)) return; const m = byAge(null, Math.random() < .35 ? [pick(own(1).filter(k => B.d[k])), pick([1, -1])] : best(1), best(1)) || best(1); play(1, m[0], m[1]); }
      else busy = false;
    }
    function draw(cur, hi, t) { const save = { d: B.d, q: B.q }; B.d = cur.d; B.q = cur.q; $$('.oq').forEach(c => { const i = +c.dataset.i; c.outerHTML = cellHtml(i); }); B.d = save.d; B.q = save.q; const c = $(`.oq[data-i="${hi}"]`); if (c) c.classList.add(t === 'eat' ? 'eat' : 'hl'); }
    async function end() {
      own(0).forEach(i => { sc[0] += B.d[i]; B.d[i] = 0; }); own(1).forEach(i => { sc[1] += B.d[i]; B.d[i] = 0; });
      const w = sc[0] > sc[1] ? 0 : sc[0] < sc[1] ? 1 : -1; stat(me.id, w !== 1); if (w === 0) { addStar(5, me.brain); sfx.win(); } else if (w === -1) addStar(2, me.brain);
      finish(me, 0, 0, `<div class="score">${w === 0 ? '🎉 Bé thắng!' : w === 1 ? '🐱 Mít thắng!' : '🤝 Hòa!'}<br>🧒 ${sc[0]} : ${sc[1]} 🐱</div>`);
    }
    render(); if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('.oq.mine'), 2), 700);
  } });
