/* ==== Bé Khám Phá STEAM — phần lõi: tiện ích, giọng nói, âm thanh, linh vật, khung câu đố ==== */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sample = (a, n) => shuffle(a).slice(0, n);

/* ---- Lưu trữ ---- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('bkps_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('bkps_' + k, JSON.stringify(v)); } catch (e) {} }
};
const settings = Object.assign({ rate: 0.9, voice: true, sfx: true, music: true, childName: 'Na', limit: 20, age: 1, subs: false, deviceTts: false }, store.get('settings', {}));
/* v1.10: phụ đề mặc định ẩn (đã có giọng đọc) */
if (!settings.childName) { settings.childName = 'Na'; store.set('settings', settings); }
if (!store.get('subsOff1')) { settings.subs = false; store.set('settings', settings); store.set('subsOff1', 1); }
const progress = Object.assign({ stars: 0, left: 0, right: 0, stats: {}, stickers: [] }, store.get('progress', {}));
/* Cấp tuổi: 1 = 5–6 tuổi, 2 = 7–8 tuổi, 3 = 9–10 tuổi */
const AGE = () => Math.min(3, (settings.age || 1) + (window.__boost || 0));
const byAge = (a, b, c) => [a, b, c === undefined ? b : c][AGE() - 1];
function save() { store.set('settings', settings); store.set('progress', progress); }

/* Cộng sao + điểm não trái/phải */
function addStar(n = 1, brain) {
  progress.stars += n;
  if (brain === 'L' || brain === 'LR') progress.left += n;
  if (brain === 'R' || brain === 'LR') progress.right += n;
  // cứ 10 sao mở một hình dán
  while (progress.stickers.length < Math.floor(progress.stars / 10) && progress.stickers.length < STICKERS.length) {
    const s = STICKERS[progress.stickers.length]; progress.stickers.push(s.k);
    setTimeout(() => toast('🎁 Bé nhận được hình dán mới: ' + s.n + '!'), 600);
  }
  save();
  const el = $('#starCount'); if (el) { el.textContent = progress.stars; const b = el.parentElement; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
}
function stat(id, ok) { const s = progress.stats[id] || (progress.stats[id] = { ok: 0, total: 0, plays: 0 }); s.total++; if (ok) s.ok++; save(); }
function played(id) { const s = progress.stats[id] || (progress.stats[id] = { ok: 0, total: 0, plays: 0 }); s.plays++; save(); }

/* ---- Màn hình hiện tại (huỷ việc cũ khi chuyển màn) ---- */
let screenTok = 0;
const alive = tok => tok === screenTok;
const cleanups = [];
function onLeave(f) { cleanups.push(f); }
function runCleanups() { while (cleanups.length) { try { cleanups.pop()(); } catch (e) {} } }

/* ---- Số thành chữ ---- */
const UNITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function numWord(n) {
  if (n < 10) return UNITS[n];
  if (n === 10) return 'mười';
  if (n < 20) { const u = n % 10; return 'mười ' + (u === 5 ? 'lăm' : UNITS[u]); }
  const t = Math.floor(n / 10), u = n % 10;
  return UNITS[t] + ' mươi' + (u ? ' ' + (u === 5 ? 'lăm' : u === 1 ? 'mốt' : UNITS[u]) : '');
}

/* ---- Âm thanh tạo bằng WebAudio (không cần tệp) ---- */
let actx;
function ac() { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); return actx; }
function tone(freqs, dur = .12, type = 'sine', vol = .2) {
  if (!settings.sfx) return;
  try {
    const a = ac(), t0 = a.currentTime;
    freqs.forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t0 + i * dur); g.gain.exponentialRampToValueAtTime(.001, t0 + (i + 1) * dur);
      o.connect(g).connect(a.destination); o.start(t0 + i * dur); o.stop(t0 + (i + 1) * dur + .02);
    });
  } catch (e) {}
}
/* Nốt nhạc kiểu đàn gõ (dùng cho Đàn vui) — luôn kêu, kể cả khi tắt hiệu ứng */
function note(freq, dur = .6, vol = .35) {
  try {
    const a = ac(), t0 = a.currentTime;
    [1, 2.01, 3.98].forEach((m, i) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = i ? 'sine' : 'triangle'; o.frequency.value = freq * m;
      const v = vol / (i * 2.5 + 1);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur / (i + 1));
      o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + .05);
    });
  } catch (e) {}
}
const sfx = {
  ok: () => tone([523, 659, 784], .1, 'triangle'),
  bad: () => tone([260, 200], .15, 'square', .06),
  pop: () => tone([880, 1320], .05, 'sine', .15),
  flip: () => tone([660], .06, 'triangle', .12),
  boing: () => tone([300, 450, 600], .07, 'sine', .15),
  splash: () => tone([400, 300, 200, 150], .05, 'sawtooth', .05),
  tick: () => tone([1200], .03, 'square', .05),
  win: () => tone([523, 659, 784, 1047, 784, 1047], .13, 'triangle')
};

/* ---- Pháo giấy ---- */
const Confetti = (() => {
  let cv, cx, parts = [], running = false;
  const COLS = ['#e63946', '#ffb703', '#2a9d8f', '#219ebc', '#8e44ad', '#fb8500', '#ff006e'];
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => { p.vy += .25; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); });
    parts = parts.filter(p => p.life > 0 && p.y < cv.height + 20);
    if (parts.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }
  return {
    burst(x, y, n = 60) {
      cv = cv || $('#confetti'); cx = cx || cv.getContext('2d');
      cv.width = innerWidth; cv.height = innerHeight;
      if (x == null) { x = innerWidth / 2; y = innerHeight / 3; }
      for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 4, r: 0, vr: (Math.random() - .5) * .4, s: rnd(8, 16), c: pick(COLS), life: 120 });
      if (!running) { running = true; loop(); }
    },
    at(el, n) { const b = el.getBoundingClientRect(); this.burst(b.left + b.width / 2, b.top + b.height / 2, n); }
  };
})();

/* ---- Linh vật: Mèo Mít — mèo con lông vàng kiểu mèo quê Việt Nam, quàng khăn đỏ ---- */
const NGHE_SVG = `<svg viewBox="0 0 120 120"><g class="body">
<ellipse cx="60" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>
<g class="tail"><path d="M84 96 Q112 92 106 64 Q103 52 94 56 Q100 66 96 78 Q92 88 80 88Z" fill="#f2a53a"/><path d="M104 70 q-6 2 -10 -2 M100 82 q-6 1 -9 -4" stroke="#c97a1c" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<ellipse cx="60" cy="88" rx="27" ry="22" fill="#f2a53a"/>
<path d="M46 74 Q60 70 74 74 Q72 100 60 104 Q48 100 46 74Z" fill="#fff3dc"/>
<path d="M38 82 q5 2 7 0 M36 92 q6 2 8 -1 M82 82 q-5 2 -7 0 M84 92 q-6 2 -8 -1" stroke="#c97a1c" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="48" cy="108" rx="8" ry="5" fill="#fff3dc"/><ellipse cx="72" cy="108" rx="8" ry="5" fill="#fff3dc"/>
<g class="earL"><path d="M28 40 L30 8 L54 26Z" fill="#f2a53a"/><path d="M33 33 L34 16 L47 27Z" fill="#ffb3c1"/></g>
<g class="earR"><path d="M92 40 L90 8 L66 26Z" fill="#f2a53a"/><path d="M87 33 L86 16 L73 27Z" fill="#ffb3c1"/></g>
<ellipse cx="60" cy="46" rx="33" ry="28" fill="#f6b04a"/>
<path d="M60 20 l-4 10 M52 21 l-2 8 M68 21 l2 8" stroke="#c97a1c" stroke-width="3.2" stroke-linecap="round"/>
<path d="M28 44 l8 2 M28 52 l8 0 M92 44 l-8 2 M92 52 l-8 0" stroke="#c97a1c" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="60" cy="60" rx="17" ry="12" fill="#fff3dc"/>
<ellipse cx="47" cy="45" rx="7.5" ry="8.5" fill="#fff"/><ellipse cx="73" cy="45" rx="7.5" ry="8.5" fill="#fff"/>
<ellipse cx="48" cy="46" rx="5.2" ry="6.4" fill="#5fae4f"/><ellipse cx="72" cy="46" rx="5.2" ry="6.4" fill="#5fae4f"/>
<ellipse cx="48" cy="46.5" rx="2.2" ry="4.8" fill="#1d2a1a"/><ellipse cx="72" cy="46.5" rx="2.2" ry="4.8" fill="#1d2a1a"/>
<circle cx="50" cy="43" r="1.8" fill="#fff"/><circle cx="74" cy="43" r="1.8" fill="#fff"/>
<g class="eyelid" style="transform-box:fill-box"><ellipse cx="47" cy="45" rx="8" ry="9" fill="#f6b04a"/><ellipse cx="73" cy="45" rx="8" ry="9" fill="#f6b04a"/></g>
<circle cx="36" cy="56" r="4.5" fill="#ff8fab" opacity=".55"/><circle cx="84" cy="56" r="4.5" fill="#ff8fab" opacity=".55"/>
<path d="M56 55 L64 55 L60 60Z" fill="#ff7b93"/>
<path d="M60 60 q-4 5 -9 2 M60 60 q4 5 9 2" stroke="#8a5a2b" stroke-width="2" fill="none" stroke-linecap="round"/>
<path class="mouth" style="transform-box:fill-box;transform-origin:50% 0" d="M55 64 Q60 70 65 64 Q60 66 55 64Z" fill="#d6455f"/>
<path d="M40 58 L22 54 M40 61 L22 62 M80 58 L98 54 M80 61 L98 62" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<path d="M36 70 Q60 82 84 70 L82 78 Q60 88 38 78Z" fill="#e63946"/>
<path d="M68 78 L78 94 L70 92 L66 98 L62 81Z" fill="#d62828"/>
<circle cx="60" cy="80" r="3" fill="#ffb703"/>
</g></svg>`;
/* Mèo Mít: ảnh 3D (Gemini) – thân + miệng nói, đổi tư thế theo cảm xúc */
const MIT = { stand: 'gfx/mit-dung.webp', talk: 'gfx/mit-noi.webp', wave: 'gfx/mit-chao.webp', happy: ['gfx/mit-vui.webp', 'gfx/mit-khen.webp'], sad: 'gfx/mit-dongvien.webp',
  think: 'gfx/mit-nghi.webp', point: 'gfx/mit-chi.webp', sleep: 'gfx/mit-ngu.webp', sit: 'gfx/mit-ngoi.webp', face: 'gfx/mit-mat.webp' };
const Mascot = {
  html(cls = '', pose) {
    if (/\btiny\b/.test(cls)) return `<div class="mascot mimg ${cls}" onclick="Mascot.poke()"><img class="m0" src="${MIT.face}" alt="Mít" draggable="false"></div>`;
    const base = MIT[pose] || (/\bmslp\b/.test(cls) ? MIT.sleep : MIT.stand);
    return `<div class="mascot mimg ${cls}" onclick="Mascot.poke()"><div class="mb"><img class="m0" src="${base}" alt="Mít" draggable="false">${base === MIT.stand ? `<img class="m1" src="${MIT.talk}" alt="" draggable="false">` : ''}<img class="mp" alt="" draggable="false"></div></div>`;
  },
  each(f) { $$('.mascot').forEach(f); },
  mood(m) { this.each(o => { o.classList.remove('happy', 'sad', 'posing'); void o.offsetWidth; o.classList.add(m);
    const mp = o.querySelector('.mp'); if (mp) { const src = m === 'happy' ? pick(MIT.happy) : m === 'sad' ? MIT.sad : MIT[m]; if (src) { mp.src = src; o.classList.add('posing'); } }
    clearTimeout(o._mt); o._mt = setTimeout(() => o.classList.remove(m, 'posing'), 1700); }); },
  pose(p, ms = 2000) { this.mood(p); },
  talk(on) { this.each(o => o.classList.toggle('talk', on)); },
  poke() { sfx.boing(); this.mood('happy'); if (window.Voice) Voice.say(pick(MEOW)); }
};
/* tải trước ảnh Mít */
setTimeout(() => Object.values(MIT).flat().forEach(u => { const i = new Image(); i.src = u; }), 500);
const PRAISE = ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Con làm tốt lắm!', 'Hoan hô!', 'Xuất sắc!', 'Thông minh quá!', 'Chính xác!'];
const RETRY = ['Chưa đúng rồi, con thử lại nhé!', 'Gần đúng rồi, thử lần nữa nào!', 'Không sao, con nghĩ thêm chút nữa nhé!'];

function toast(msg) { if (window.Voice && Voice.has(msg)) Voice.say(msg); const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
function setTitle(t) { $('#title').textContent = t; document.title = t + ' – Bé Khám Phá STEAM'; }
function go(h) { location.hash = h; }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function childName() { return settings.childName ? settings.childName : 'con'; }

/* ---- Bàn tay hướng dẫn: chỉ cách chơi bằng hình động, không cần lời ---- */
const Hand = {
  el: null, anim: null, timer: null,
  ensure() { if (!this.el) { this.el = document.createElement('div'); this.el.className = 'hand'; this.el.textContent = '👆'; document.body.appendChild(this.el); } return this.el; },
  center(t) { const b = t.getBoundingClientRect(); return [b.left + b.width / 2 - 10, b.top + b.height / 2]; },
  stop() { clearTimeout(this.timer); if (this.anim) { this.anim.cancel(); this.anim = null; } if (this.el) this.el.style.display = 'none'; },
  /* chạm nhẹ vào một ô (lặp lại vài lần) */
  tap(t, times = 3) {
    this.stop(); if (!t) return; const h = this.ensure(); h.style.display = 'block';
    const [x, y] = this.center(t);
    this.anim = h.animate([
      { transform: `translate(${x}px,${y + 60}px) scale(1)`, opacity: 0 },
      { transform: `translate(${x}px,${y + 10}px) scale(1)`, opacity: 1, offset: .3 },
      { transform: `translate(${x}px,${y + 10}px) scale(.8)`, opacity: 1, offset: .5 },
      { transform: `translate(${x}px,${y + 10}px) scale(1)`, opacity: 1, offset: .7 },
      { transform: `translate(${x}px,${y + 60}px) scale(1)`, opacity: 0 }], { duration: 1400, iterations: times });
    this.anim.onfinish = () => this.stop();
  },
  /* kéo từ ô này sang ô kia */
  drag(a, b, times = 2) {
    this.stop(); if (!a || !b) return; const h = this.ensure(); h.style.display = 'block';
    const [x1, y1] = this.center(a), [x2, y2] = this.center(b);
    this.anim = h.animate([
      { transform: `translate(${x1}px,${y1 + 10}px) scale(1)`, opacity: 0 },
      { transform: `translate(${x1}px,${y1 + 10}px) scale(.8)`, opacity: 1, offset: .2 },
      { transform: `translate(${x2}px,${y2 + 10}px) scale(.8)`, opacity: 1, offset: .75 },
      { transform: `translate(${x2}px,${y2 + 10}px) scale(1)`, opacity: 0 }], { duration: 2000, iterations: times, easing: 'ease-in-out' });
    this.anim.onfinish = () => this.stop();
  },
  /* lướt qua lần lượt các ô: "chọn một trong các ô này" */
  sweep(list) {
    this.stop(); list = list.filter(Boolean); if (!list.length) return; const h = this.ensure(); h.style.display = 'block';
    const frames = list.map((t, i) => { const [x, y] = this.center(t); return { transform: `translate(${x}px,${y + 20}px)`, opacity: 1, offset: (i + .5) / (list.length + 1) }; });
    this.anim = h.animate([{ transform: frames[0].transform, opacity: 0, offset: 0 }, ...frames, { transform: frames[frames.length - 1].transform, opacity: 0, offset: 1 }], { duration: 900 * list.length, iterations: 1, easing: 'ease-in-out' });
    this.anim.onfinish = () => this.stop();
  }
};
/* Lần đầu chơi một hoạt động thì tự chỉ cách chơi */
function firstTime(id) { const k = 'seen_' + id; if (store.get(k, false)) return false; store.set(k, true); return true; }

/* ---- Kéo thả bằng ngón tay ----
   el: phần tử kéo; opt.targets(): danh sách ô nhận; opt.drop(target) → true nếu hợp lệ (phần tử nằm lại), false thì bay về chỗ cũ */
function draggable(el, opt) {
  let sx, sy, dx = 0, dy = 0, drag = false;
  el.style.touchAction = 'none';
  el.addEventListener('pointerdown', e => {
    if (el.classList.contains('placed')) return;
    Hand.stop(); drag = true; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('dragging'); sfx.pop();
  });
  el.addEventListener('pointermove', e => {
    if (!drag) return; dx = e.clientX - sx; dy = e.clientY - sy; el.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
    const t = hit(e); (opt.targets() || []).forEach(x => x.classList.toggle('over', x === t));
  });
  const hit = e => { el.style.visibility = 'hidden'; const u = document.elementFromPoint(e.clientX, e.clientY); el.style.visibility = ''; return (opt.targets() || []).find(t => t.contains(u)) || null; };
  const end = e => {
    if (!drag) return; drag = false; el.classList.remove('dragging');
    (opt.targets() || []).forEach(x => x.classList.remove('over'));
    const t = hit(e);
    const ok = t ? opt.drop(t, el) : false;
    if (!ok) { el.style.transition = 'transform .3s'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 320); }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}

/* ---- Nhạc nền nhẹ nhàng (tự sinh bằng thang ngũ cung, không cần tệp) ---- */
const Music = {
  on: false, timer: null, step: 0,
  SC: [392, 440, 523.25, 587.33, 659.25, 783.99, 880],
  start() {
    if (this.timer || !settings.music) return; this.on = true;
    const chords = [[0, 2, 4], [1, 3, 5], [2, 4, 6], [0, 3, 5]];
    this.timer = setInterval(() => {
      if (document.hidden) return;
      const ch = chords[Math.floor(this.step / 8) % chords.length]; const i = this.step % 8;
      const f = this.SC[ch[[0, 1, 2, 1, 0, 2, 1, 2][i]]];
      if (i % 2 === 0 || Math.random() < .6) this.pluck(f * (i === 0 ? .5 : 1), i === 0 ? .05 : .035);
      this.step++;
    }, 360);
  },
  stop() { clearInterval(this.timer); this.timer = null; this.on = false; },
  pluck(f, v) {
    try { const a = ac(), t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 1.2);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + 1.3); } catch (e) {}
  }
};
