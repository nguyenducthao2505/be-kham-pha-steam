/* ==== Bé Khám Phá STEAM — trang chủ, các khu, góc bố mẹ, điều hướng ==== */
'use strict';
const ZONES = {
  S: { n: 'Khoa học', ic: '🔬', c1: '#52b788', c2: '#2d6a4f', em: ['🌱', '🐃', '🧲'] },
  T: { n: 'Công nghệ', ic: '🤖', c1: '#4cc9f0', c2: '#1d70a2', em: ['💡', '🚦', '✈️'] },
  E: { n: 'Kỹ thuật', ic: '🏗️', c1: '#fb8500', c2: '#b85c00', em: ['🧱', '🧩', '⚖️'] },
  A: { n: 'Nghệ thuật', ic: '🎨', c1: '#ff70a6', c2: '#c9184a', em: ['🎹', '🖍️', '🦋'] },
  M: { n: 'Toán học', ic: '🔢', c1: '#9d4edd', c2: '#5a189a', em: ['🥭', '🔺', '➕'] },
  L: { n: 'Ngôn ngữ', ic: '🔤', c1: '#06d6a0', c2: '#078c68', em: ['📖', '✍️', '🇬🇧'] },
  W: { n: 'Cuộc sống', ic: '🌏', c1: '#ef476f', c2: '#a4133c', em: ['🕐', '💵', '🆘'] },
  B: { n: 'Trí não', ic: '🧠', c1: '#ffbe0b', c2: '#c48a00', em: ['🃏', '🌀', '✨'] },
  P: { n: 'Phòng chơi của Na', ic: '🧸', c1: '#80c3a8', c2: '#3a7d6b', em: ['🏡', '🍲', '🚦'] }
};
const BRAIN = { L: ['🧩', 'Não trái', 'Logic, số, chữ, trình tự'], R: ['🌈', 'Não phải', 'Sáng tạo, hình ảnh, âm nhạc, không gian'], LR: ['⚖️', 'Cả hai', 'Phối hợp hai bên'] };
const AGES = { 1: ['🌱', '5–6 tuổi'], 2: ['🌿', '7–8 tuổi'], 3: ['🌳', '9–10 tuổi'] };
// trò cũ thiên về bé nhỏ: chỉ hiện ở cấp 5–8 tuổi
const OLD_AGES = { habitat: [1, 2], senses: [1, 2], weather: [1, 2], daynight: [1, 2], healthy: [1, 2], vehicle: [1, 2], more: [1, 2], size: [1, 2], addsub: [1, 2], count: [1, 2], shapes: [1, 2], letter: [1, 2], feed: [1, 1], life: [1, 2], origin: [1, 2], traffic: [1, 3], mix: [1, 2], shadow: [1, 2], balance: [1, 2], copy: [1, 3], float: [1, 2], magnet: [1, 3] };
ACTS.forEach(a => { a.ages = a.ages || OLD_AGES[a.id] || [1, 3]; });
const forAge = a => AGE() >= a.ages[0] && AGE() <= a.ages[1];
const ageTag = a => a.ages[0] === 1 && a.ages[1] === 3 ? '' : `<span class="agetag">${a.ages[0] === a.ages[1] ? AGES[a.ages[0]][1] : AGES[a.ages[0]][1].split(' ')[0].split('–')[0] + '–' + AGES[a.ages[1]][1]}</span>`;
function setAge(n) { settings.age = n; save(); toast(AGES[n][0] + ' ' + AGES[n][1]); route(); }
const brainBadge = b => `<span class="bb ${b}">${BRAIN[b][0]}</span>`;
const accuracy = id => { const s = progress.stats[id]; return s && s.total ? s.ok / s.total : null; };

/* ---- Cảnh nền chuyển động (vẽ một lần, chạy bằng CSS) ---- */
function scenery() {
  const hb = (window.GFX_BG || []).includes('bg-home');
  document.body.classList.toggle('ghome', hb);
  $('#scene').innerHTML = (hb ? '<div class="homebg"></div>' : '') + `
    <div class="sun"></div>
    ${[0, 1, 2, 3].map(i => `<div class="cloud c${i}"><i></i><i></i><i></i></div>`).join('')}
    <div class="birds"><span>🕊️</span><span>🕊️</span></div>
    <svg class="hills" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 160 Q150 60 320 140 T640 130 T960 120 T1200 140 V300 H0Z" fill="#8fc9a3"/><path d="M0 200 Q200 120 420 190 T840 180 T1200 190 V300 H0Z" fill="#6fb38a"/></svg>
    <div class="field">${Array.from({ length: 26 }, (_, k) => `<span class="rice" style="left:${k * 4}%;animation-delay:${-k * .23}s">🌾</span>`).join('')}</div>`;
}

/* ---- Trang chủ ---- */
function home() {
  setTitle('Bé Khám Phá STEAM'); document.body.dataset.zone = '';
  const L = progress.left, R = progress.right, T = Math.max(1, L + R);
  $('#app').innerHTML = `<div class="home">
    <div class="hero">${window.naImg ? naImg('chao', 'nahero') : ''}${Mascot.html('big', 'wave')}<div class="bubble">👋 ${settings.childName ? escapeHtml(settings.childName) + ' ơi, ' : ''}${settings.childName ? '' : 'Bé ơi, '}cùng Mít <b>khám phá</b> nào!</div></div>
    <div class="agesel">${[1, 2, 3].map(n => `<button class="agebtn ${AGE() === n ? 'sel' : ''}" onclick="setAge(${n})">${AGES[n][0]} ${AGES[n][1]}</button>`).join('')}</div>
    <div class="brainbar" onclick="go('#/brain')">
      <span class="side l">🧩 <b>${L}</b></span>
      <div class="meter"><i class="l" style="width:${L / T * 100}%"></i><i class="r" style="width:${R / T * 100}%"></i><span class="brain-ic">🧠</span></div>
      <span class="side r"><b>${R}</b> 🌈</span>
    </div>
    <div class="zones">${Object.entries(ZONES).map(([k, z], i) => `<button class="zone pop-in z-${k}" style="--c1:${z.c1};--c2:${z.c2};animation-delay:${i * 90}ms" onclick="go('#/z/${k}')">
        <span class="zl">${k === 'B' ? '🧠' : k === 'P' ? '🧸' : k}</span><span class="zic">${z.ic}</span><span class="zn">${z.n}</span>
        <span class="zem">${z.em.map((e, j) => `<i style="animation-delay:${-j * .7}s">${e}</i>`).join('')}</span>
        <span class="zcount">${ACTS.filter(a => a.zone === k && forAge(a)).length} trò</span></button>`).join('')}</div>
    <div class="dock">
      <button class="dk" onclick="go('#/b/L')">🧩<small>Não trái</small></button>
      <button class="dk" onclick="go('#/b/R')">🌈<small>Não phải</small></button>
      <button class="dk djour" onclick="go('#/journey')">🗺️<small>Hành trình</small></button>
      <button class="dk" onclick="go('#/random')">🎲<small>Ngẫu nhiên</small></button>
      <button class="dk" onclick="go('#/stickers')">🏅<small>Hình dán</small></button>
      <button class="dk" onclick="go('#/gallery')">🖼️<small>Phòng tranh</small></button>
      <button class="dk" onclick="parentGate(()=>go('#/parent'))">👨‍👩‍👧<small>Bố mẹ</small></button>
    </div></div>`;
}

/* ---- Danh sách trò trong một khu / theo não ---- */
function list(title, acts, z) {
  Voice.say(z && NARR_ZONE[z] ? NARR_ZONE[z] : '');
  setTitle(title); document.body.dataset.zone = z || '';
  const zc = z && ZONES[z] ? `--c1:${ZONES[z].c1};--c2:${ZONES[z].c2}` : '';
  $('#app').innerHTML = `<div class="alist" style="${zc}">
    <div class="ahead">${z && ZONES[z] ? `<span class="hic">${ZONES[z].ic}</span>` : ''}<h2>${title}</h2></div>
    <div class="agrid">${acts.map((a, i) => { const acc = accuracy(a.id); const st = acc == null ? 0 : acc > .85 ? 3 : acc > .6 ? 2 : 1;
      return `<button class="acard pop-in" style="--c1:${ZONES[a.zone].c1};--c2:${ZONES[a.zone].c2};animation-delay:${i * 60}ms" onclick="go('#/a/${a.id}')">
        <span class="aic">${I(a.ic)}</span><span class="an">${a.name}</span><span class="as">${a.sub}</span>
        ${brainBadge(a.brain)}${ageTag(a)}<span class="ast">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span></button>`; }).join('')}</div></div>`;
}

/* ---- Giải thích não trái / não phải ---- */
function brainPage() {
  setTitle('Não trái – Não phải');
  const L = progress.left, R = progress.right;
  const tip = L + R < 6 ? '🎈' : L > R * 1.6 ? '🌈 ➜' : R > L * 1.6 ? '🧩 ➜' : '⚖️ 👍';
  $('#app').innerHTML = `<div class="brainp">
    <div class="bigbrain"><div class="half l" onclick="go('#/b/L')"><span>🧩</span><b>${L}</b><small>Não trái</small></div><div class="half r" onclick="go('#/b/R')"><span>🌈</span><b>${R}</b><small>Não phải</small></div></div>
    <div class="advice">${tip}</div>
    <div class="note">🧩 <b>Não trái</b>: đếm, so sánh, quy luật, chữ cái, lập trình, phân loại.<br>🌈 <b>Não phải</b>: vẽ, tô màu, âm nhạc, ghép hình, không gian, trí nhớ hình ảnh.<br>
    <small>Cách chia "não trái – não phải" ở đây là để nhóm trò chơi cho dễ chọn. Thực tế hai bán cầu não luôn phối hợp với nhau; điều quan trọng là bé được chơi đều cả hai nhóm.</small></div></div>`;
}

/* ---- Hình dán & phòng tranh ---- */
function stickers() {
  setTitle('Bộ hình dán');
  $('#app').innerHTML = `<div class="stk"><div class="stkhead">⭐ ${progress.stars} &nbsp;→&nbsp; 🎁 mỗi 10 ⭐</div>
    <div class="stgrid">${STICKERS.map((s, i) => { const has = progress.stickers.includes(s.k);
      return `<div class="stc ${has ? 'has pop-in' : ''}" style="animation-delay:${i * 50}ms">${has ? I(s.k) : '<span class="lock">🔒</span>'}<small>${has ? s.n : (i + 1) * 10 + '⭐'}</small></div>`; }).join('')}</div></div>`;
}
function gallery() {
  setTitle('Phòng tranh của bé'); const g = store.get('gallery', []);
  $('#app').innerHTML = `<div class="gal">${g.length ? g.map((src, i) => `<div class="frame pop-in" style="animation-delay:${i * 70}ms"><img src="${src}"><button class="del" data-i="${i}">✖</button></div>`).join('') : `<div class="empty-g">🖍️ ➜ 💾 ➜ 🖼️<br><button class="btn pink" onclick="go('#/a/draw')">🖍️</button></div>`}</div>`;
  $$('.del').forEach(b => b.onclick = () => parentGate(() => { g.splice(+b.dataset.i, 1); store.set('gallery', g); gallery(); }));
}

/* ---- Cổng bố mẹ: phép tính để bé không tự vào ---- */
function parentGate(ok) {
  const a = rnd(6, 9), b = rnd(5, 9), s = a + b; const opts = numOpts(s, 10, 18, 4);
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="mbox"><h3>👨‍👩‍👧 Dành cho bố mẹ</h3><p>${a} + ${b} = ?</p><div class="row">${opts.map(v => `<button class="btn blue" data-v="${v}">${v}</button>`).join('')}</div><button class="btn grey" data-x>✖</button></div>`;
  document.body.appendChild(m);
  m.onclick = e => { const v = e.target.dataset.v; if (e.target.dataset.x !== undefined || e.target === m) m.remove(); if (v) { m.remove(); if (+v === s) ok(); else toast('❌'); } };
}

/* ---- Góc bố mẹ ---- */
function parent() {
  setTitle('Góc bố mẹ');
  const rows = ACTS.map(a => { const s = progress.stats[a.id] || { ok: 0, total: 0, plays: 0 }; return `<tr><td>${I(a.ic)}</td><td>${a.name}</td><td>${ZONES[a.zone].n}</td><td>${BRAIN[a.brain][1]}</td><td>${AGES[a.ages[0]][1].split(' ')[0].split('–')[0]}–${AGES[a.ages[1]][1]}</td><td>${s.plays}</td><td>${s.total ? Math.round(s.ok / s.total * 100) + '%' : '–'}</td></tr>`; }).join('');
  $('#app').innerHTML = `<div class="parent">
    <section><h3>Thiết lập</h3>
      <label>Tên của bé <input id="pName" value="${escapeHtml(settings.childName)}" maxlength="20" placeholder="VD: Na"></label>
      <label>Lứa tuổi của bé <select id="pAge">${[1, 2, 3].map(n => `<option value="${n}">${AGES[n][0]} ${AGES[n][1]}</option>`).join('')}</select></label>
      <label>Lời dẫn của Mèo Mít <select id="pVoice"><option value="1">Bật</option><option value="0">Tắt</option></select></label>
      <label>Phụ đề lời dẫn <select id="pSubs"><option value="1">Hiện</option><option value="0">Ẩn</option></select></label>
      <label>Câu chưa có giọng thu sẵn thì dùng giọng đọc của máy <select id="pDev"><option value="0">Không</option><option value="1">Có</option></select></label>
      <label>Nhạc nền <select id="pMusic"><option value="1">Bật</option><option value="0">Tắt</option></select></label>
      <label>Hiệu ứng âm thanh <select id="pSfx"><option value="1">Bật</option><option value="0">Tắt</option></select></label>
      <label>Giới hạn thời gian chơi mỗi lượt <select id="pLimit">${[0, 10, 15, 20, 30, 45].map(v => `<option value="${v}">${v ? v + ' phút' : 'Không giới hạn'}</option>`).join('')}</select></label>
      <p class="mut">Hết giờ, app hiện màn hình "Mít đi ngủ" và cần bố mẹ mở khoá. Thời gian tính lại khi mở lại app.</p>
    </section>
    <section><h3>Tiến bộ của bé</h3>
      <p>⭐ Tổng sao: <b>${progress.stars}</b> · 🧩 Não trái: <b>${progress.left}</b> · 🌈 Não phải: <b>${progress.right}</b> · ⏱️ Hôm nay: <b>${Math.round(Timer.today() / 60)}</b> phút</p>
      <div class="tbl"><table><tr><th></th><th>Trò chơi</th><th>Khu</th><th>Nhóm</th><th>Tuổi</th><th>Lượt</th><th>Đúng</th></tr>${rows}</table></div>
    </section>
    <section><h3>Về ứng dụng</h3>
      <p>${ACTS.length} hoạt động theo 5 lĩnh vực STEAM (Khoa học, Công nghệ, Kỹ thuật, Nghệ thuật, Toán) cùng các khu Ngôn ngữ, Cuộc sống và Trí não, dành cho trẻ 5–10 tuổi, chia 3 cấp tuổi. Mỗi cấp chỉ hiện các trò phù hợp và độ khó tự điều chỉnh. Không dùng giọng nói: mọi hướng dẫn bằng hình ảnh và bàn tay chỉ mẫu; nút 💡 ở mỗi trò cho bé xem gợi ý. Chạy hoàn toàn không cần mạng, không quảng cáo.</p>
      <p class="mut">Mỗi hoạt động gắn nhãn 🧩 (thiên về logic, ngôn ngữ, con số) hoặc 🌈 (thiên về hình ảnh, sáng tạo, âm nhạc, không gian). Đây là cách phân nhóm để cân bằng hoạt động, không phải chẩn đoán năng lực của trẻ.</p>
      <button class="btn red" id="pReset">Xoá toàn bộ tiến trình</button>
    </section></div>`;
  $('#pVoice').value = settings.voice ? '1' : '0'; $('#pSubs').value = settings.subs ? '1' : '0'; $('#pDev').value = settings.deviceTts ? '1' : '0';
  $('#pVoice').onchange = e => { settings.voice = e.target.value === '1'; save(); if (!settings.voice) Voice.stop(); };
  $('#pSubs').onchange = e => { settings.subs = e.target.value === '1'; save(); };
  $('#pDev').onchange = e => { settings.deviceTts = e.target.value === '1'; save(); };
  $('#pAge').value = AGE(); $('#pAge').onchange = e => { settings.age = +e.target.value; save(); };
  $('#pSfx').value = settings.sfx ? '1' : '0'; $('#pMusic').value = settings.music ? '1' : '0';
  $('#pMusic').onchange = e => { settings.music = e.target.value === '1'; save(); $('#btnMusic').classList.toggle('off', !settings.music); settings.music ? Music.start() : Music.stop(); }; $('#pLimit').value = settings.limit;
  $('#pName').oninput = e => { settings.childName = e.target.value.trim(); save(); };
  $('#pSfx').onchange = e => { settings.sfx = e.target.value === '1'; save(); };
  $('#pLimit').onchange = e => { settings.limit = +e.target.value; save(); };
  $('#pReset').onclick = () => { if (confirm('Xoá toàn bộ sao, hình dán và thống kê?')) { Object.assign(progress, { stars: 0, left: 0, right: 0, stats: {}, stickers: [] }); save(); $('#starCount').textContent = 0; parent(); } };
}

/* ---- Hẹn giờ nghỉ ---- */
const Timer = {
  start: Date.now(), unlocked: false,
  today() { const d = new Date().toDateString(); const t = store.get('time', { d, s: 0 }); return t.d === d ? t.s : 0; },
  tick() {
    const d = new Date().toDateString(); const t = store.get('time', { d, s: 0 }); if (t.d !== d) { t.d = d; t.s = 0; } t.s += 15; store.set('time', t);
    if (settings.limit && !this.unlocked && (Date.now() - this.start) / 60000 >= settings.limit && !$('.sleep')) this.rest();
  },
  rest() {
    ++screenTok; runCleanups(); Hand.stop(); window.__boost = 0;
    const m = document.createElement('div'); m.className = 'sleep';
    Voice.say(NARR_MISC.sleep);
    m.innerHTML = `<div class="moon">🌙</div>${Array.from({ length: 12 }, (_, k) => `<i class="tw" style="left:${rnd(2, 96)}%;top:${rnd(2, 60)}%;animation-delay:${k * .3}s">✦</i>`).join('')}
      <div class="sleeper">${window.naImg ? naImg('ngu', 'nasleep') : ''}${Mascot.html('big mslp')}<span class="zz">💤</span></div><div class="slmsg">😴 👀 🏃‍♀️ 🌳</div><button class="btn grey" id="unl">👨‍👩‍👧</button>`;
    document.body.appendChild(m);
    $('#unl').onclick = () => parentGate(() => { this.unlocked = true; m.remove(); route(); });
  }
};

/* ---- Điều hướng ---- */
function route() {
  ++screenTok; runCleanups(); Hand.stop(); window.__boost = 0;
  const h = location.hash || '#/'; const app = $('#app');
  app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); app.scrollTop = 0;
  const p = h.slice(2).split('/');
  if (p[0] === 'z' && ZONES[p[1]]) return list(ZONES[p[1]].n, ACTS.filter(a => a.zone === p[1] && forAge(a)), p[1]);
  if (p[0] === 'b' && BRAIN[p[1]]) { setTimeout(() => Voice.say(NARR_BRAIN[p[1]] || ''), 30); } if (p[0] === 'b' && BRAIN[p[1]]) return list(BRAIN[p[1]][0] + ' ' + BRAIN[p[1]][1], ACTS.filter(a => (a.brain === p[1] || a.brain === 'LR') && forAge(a)));
  if (p[0] === 'a' && p[1] === 'music') Music.stop(); else if (settings.music && !$('.intro')) Music.start();
  if (p[0] === 'a') { const a = ACTS.find(x => x.id === p[1]); if (a) { setTitle(a.name); document.body.dataset.zone = a.zone; Voice.stop(); Voice.lastTip = ''; Voice.introPending = NARR[a.id] || null; a.run(); setTimeout(() => { if (Voice.introPending) { const t = Voice.introPending; Voice.introPending = null; Voice.say(t); } }, 60); return; } }
  if (p[0] === 'random') { const a = pick(ACTS.filter(a => a.id !== 'breathe' && forAge(a))); return go('#/a/' + a.id); }
  if (p[0] === 'brain') return brainPage();
  if (p[0] === 'journey') return journeyPage();
  if (p[0] === 'report') return reportPage();
  if (NARR_MISC[p[0]]) setTimeout(() => Voice.say(NARR_MISC[p[0]]), 30);
  if (p[0] === 'stickers') return stickers();
  if (p[0] === 'gallery') return gallery();
  if (p[0] === 'parent') return parent();
  if (p[0] === 'x') return;
  if (!$('.intro')) Voice.say(pick(NARR_HOME));
  home();
}

window.addEventListener('hashchange', route);
window.addEventListener('load', () => {
  scenery();
  $('#starCount').textContent = progress.stars;
  $('#btnHome').onclick = () => { if (location.hash.startsWith('#/a/')) { const a = ACTS.find(x => x.id === location.hash.slice(4)); go(a ? '#/z/' + a.zone : '#/'); } else go('#/'); };
  $('#btnFull').onclick = () => { const d = document; if (!d.fullscreenElement) d.documentElement.requestFullscreen?.().catch(() => {}); else d.exitFullscreen?.(); };
  const mb = $('#btnMusic'); mb.classList.toggle('off', !settings.music);
  mb.onclick = () => { settings.music = !settings.music; save(); mb.classList.toggle('off', !settings.music); settings.music ? Music.start() : Music.stop(); };
  // màn chào: chạm ▶️ để vào (đồng thời mở khoá âm thanh)
  const intro = document.createElement('div'); intro.className = 'intro';
  const SC = [['S', '#52b788'], ['T', '#4cc9f0'], ['E', '#fb8500'], ['A', '#ff70a6'], ['M', '#9d4edd']];
  intro.innerHTML = `${Mascot.html('', 'wave')}<div class="logo">${'Bé Khám Phá'.split(' ').map((w, i) => `<span style="animation-delay:${.6 + i * .15}s">${w}</span>`).join(' ')}</div>
    <div class="steam">${SC.map(([l, c], i) => `<b style="background:${c};animation-delay:${1 + i * .12}s">${l}</b>`).join('')}</div><button class="play">▶</button>`;
  document.body.appendChild(intro);
  $('.play', intro).onclick = () => { ac(); sfx.win(); Music.start(); setTimeout(() => Voice.say(pick(NARR_HOME)), 400); intro.classList.add('out'); setTimeout(() => intro.remove(), 700); };
  setInterval(() => Timer.tick(), 15000);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => {});
  // nút Back của Android: quay lại màn trước, ở trang chủ thì thoát
  const C = window.Capacitor; if (C && C.Plugins && C.Plugins.App) C.Plugins.App.addListener('backButton', () => { if ((location.hash || '#/') === '#/') C.Plugins.App.exitApp(); else $('#btnHome').click(); });
  Voice.load().then(route);
});
