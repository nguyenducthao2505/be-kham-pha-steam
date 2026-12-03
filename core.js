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
const settings = Object.assign({ rate: 0.9, voice: true, sfx: true, music: true, childName: '', limit: 20, age: 1 }, store.get('settings', {}));
const progress = Object.assign({ stars: 0, left: 0, right: 0, stats: {}, stickers: [] }, store.get('progress', {}));
/* Cấp tuổi: 1 = 5–6 tuổi, 2 = 7–8 tuổi, 3 = 9–10 tuổi */
const AGE = () => settings.age || 1;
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

/* ---- Linh vật: Nghé Tò Mò (chú trâu con quàng khăn đỏ) ---- */
const NGHE_SVG = `<svg viewBox="0 0 120 120"><g class="body">
<ellipse cx="60" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>
<rect x="38" y="84" width="10" height="24" rx="5" fill="#5c6b73"/><rect x="72" y="84" width="10" height="24" rx="5" fill="#5c6b73"/>
<ellipse cx="60" cy="82" rx="30" ry="22" fill="#6d7f88"/>
<ellipse cx="60" cy="88" rx="18" ry="12" fill="#8fa3ad"/>
<g class="earL"><ellipse cx="22" cy="44" rx="12" ry="6" transform="rotate(-20 22 44)" fill="#6d7f88"/><ellipse cx="22" cy="44" rx="7" ry="3" transform="rotate(-20 22 44)" fill="#f4a3b4"/></g>
<g class="earR"><ellipse cx="98" cy="44" rx="12" ry="6" transform="rotate(20 98 44)" fill="#6d7f88"/><ellipse cx="98" cy="44" rx="7" ry="3" transform="rotate(20 98 44)" fill="#f4a3b4"/></g>
<path d="M34 34 Q18 26 22 10 Q30 22 42 26Z" fill="#f1e3c8" stroke="#c9b48a" stroke-width="1.5"/>
<path d="M86 34 Q102 26 98 10 Q90 22 78 26Z" fill="#f1e3c8" stroke="#c9b48a" stroke-width="1.5"/>
<ellipse cx="60" cy="46" rx="28" ry="25" fill="#7b8f99"/>
<path d="M50 24 Q60 16 70 24 Q64 22 60 28 Q56 22 50 24Z" fill="#4f5d64"/>
<ellipse cx="60" cy="60" rx="18" ry="12" fill="#c9d6dc"/>
<ellipse cx="53" cy="60" rx="3" ry="2.2" fill="#4f5d64"/><ellipse cx="67" cy="60" rx="3" ry="2.2" fill="#4f5d64"/>
<circle cx="48" cy="42" r="6" fill="#fff"/><circle cx="72" cy="42" r="6" fill="#fff"/>
<circle cx="49" cy="43" r="3.6" fill="#222"/><circle cx="71" cy="43" r="3.6" fill="#222"/>
<circle cx="50" cy="41.5" r="1.3" fill="#fff"/><circle cx="72" cy="41.5" r="1.3" fill="#fff"/>
<g class="eyelid" style="transform-box:fill-box"><rect x="41" y="35" width="14" height="14" rx="7" fill="#7b8f99"/><rect x="65" y="35" width="14" height="14" rx="7" fill="#7b8f99"/></g>
<circle cx="38" cy="54" r="4" fill="#ff8fab" opacity=".6"/><circle cx="82" cy="54" r="4" fill="#ff8fab" opacity=".6"/>
<path class="mouth" style="transform-box:fill-box;transform-origin:50% 0" d="M54 66 Q60 71 66 66 Q60 68 54 66Z" fill="#c1121f"/>
<path d="M36 68 Q60 80 84 68 L82 76 Q60 86 38 76Z" fill="#e63946"/>
<path d="M70 76 L80 92 L72 90 L68 96 L64 79Z" fill="#d62828"/>
<circle cx="60" cy="78" r="3" fill="#ffb703"/>
</g></svg>`;
const Mascot = {
  html(cls = '') { return `<div class="mascot ${cls}" onclick="Mascot.poke()">${NGHE_SVG}</div>`; },
  each(f) { $$('.mascot').forEach(f); },
  mood(m) { this.each(o => { o.classList.remove('happy', 'sad'); void o.offsetWidth; o.classList.add(m); setTimeout(() => o.classList.remove(m), 1600); }); },
  poke() { sfx.boing(); this.mood('happy'); }
};
const PRAISE = ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Con làm tốt lắm!', 'Hoan hô!', 'Xuất sắc!', 'Thông minh quá!', 'Chính xác!'];
const RETRY = ['Chưa đúng rồi, con thử lại nhé!', 'Gần đúng rồi, thử lần nữa nào!', 'Không sao, con nghĩ thêm chút nữa nhé!'];

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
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
