/* ==== Khung trò chơi dùng chung: câu đố chọn hình, kéo thả phân loại, sắp thứ tự ==== */
'use strict';

/* Thanh trên cùng của mỗi màn: linh vật + câu hỏi bằng hình + nút gợi ý */
function topBar(qHtml, tip, rounds, i) {
  if (tip) setTimeout(() => Voice.tip(tip), 0);
  const dots = rounds ? `<div class="dots">${Array.from({ length: rounds }, (_, k) => `<span class="dot ${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')}</div>` : '';
  return `<div class="quiz-top">${Mascot.html('small')}<div class="qbox"><div class="qpic">${qHtml}</div>${tip ? `<div class="tip">${tip}</div>` : ''}</div>
    <button class="icon-btn" onclick="Voice.say(Voice.lastTip)" aria-label="Nghe lại">🔊</button><button class="icon-btn hint" id="hintBtn" aria-label="Gợi ý">💡</button></div>${dots}`;
}

/* ---------- 1. Câu đố chọn hình ----------
   make(i) → { q: hình câu hỏi, tip: chữ nhỏ cho bố mẹ, visual, options:[{html, ok}], cols, after(ok, btn), explain(html) } */
async function runQuiz(act, opt) {
  const tok = ++screenTok;
  const rounds = opt.rounds || 8;
  let score = 0;
  const app = $('#app');
  played(act.id);
  /* tự nâng độ khó khi bé đã làm tốt trò này */
  { const s = progress.stats[act.id] || {}; const acc = s.total ? s.ok / s.total : 0; window.__boost = s.total >= 40 && acc >= .92 ? 2 : s.total >= 16 && acc >= .85 ? 1 : 0;
    if (window.__boost && (settings.age || 1) < 3) setTimeout(() => alive(tok) && toast('⬆️ Na giỏi quá, Mít tăng độ khó lên nhé!'), 900); }
  let streak = 0;
  const first = firstTime(act.id);
  for (let i = 0; i < rounds; i++) {
    if (!alive(tok)) return;
    const q = opt.make(i, rounds);
    app.innerHTML = `<div class="quiz">${topBar(q.q, q.tip, rounds, i)}
      ${q.visual ? `<div class="visual">${q.visual}</div>` : ''}
      <div class="opts cols${q.cols || Math.min(q.options.length, 4)}">${q.options.map((o, k) => `<button class="opt pop-in" style="animation-delay:${k * 80}ms" data-k="${k}">${o.html}</button>`).join('')}</div>
      <div class="explain" id="explain"></div></div>`;
    const btns = $$('.opt', app);
    const good = btns[q.options.findIndex(o => o.ok)];
    $('#hintBtn').onclick = () => Hand.tap(good, 2);
    if (first && i === 0) setTimeout(() => alive(tok) && Hand.sweep(btns), 700);
    let tries = 0;
    const res = await new Promise(resolve => {
      btns.forEach(b => b.onclick = async () => {
        if (!alive(tok) || b.disabled) return;
        Hand.stop();
        const o = q.options[+b.dataset.k];
        if (o.ok) {
          btns.forEach(x => x.disabled = true);
          b.classList.add('right'); sfx.ok(); Confetti.at(b, 40); Mascot.mood('happy'); Voice.praise();
          if (q.after) await q.after(true, b);
          if (q.explain) { const ex = $('#explain'); ex.innerHTML = q.explain; ex.classList.add('show'); await sleep(1500); }
          await sleep(700);
          resolve(tries === 0);
        } else {
          tries++; b.classList.add('wrong'); b.disabled = true; sfx.bad(); Mascot.mood('sad'); Voice.retry();
          if (q.after) q.after(false, b);
          if (tries >= 2) setTimeout(() => Hand.tap(good, 2), 500);
        }
      });
    });
    if (!alive(tok)) return;
    stat(act.id, res);
    if (res) { score++; addStar(1, act.brain); streak++; if (streak >= 3 && streak % 3 === 0) { toast(`🔥 ${streak} câu đúng liên tiếp!`); if (streak % 6 === 0) addStar(1, act.brain); } } else streak = 0;
  }
  if (alive(tok)) finish(act, score, rounds);
}

/* Màn hình kết thúc chung */
function finish(act, score, total, extra = '') {
  Hand.stop();
  const app = $('#app');
  const stars = total ? (score >= total * .85 ? 3 : score >= total * .5 ? 2 : 1) : 3;
  sfx.win(); Confetti.burst(null, null, 140);
  app.innerHTML = `<div class="finish">
    <div class="finpair">${Mascot.html()}${window.naImg ? naImg('vui', 'nafin') : ''}</div>
    <div class="big-stars">${Array.from({ length: 3 }, (_, k) => `<span class="${k < stars ? 'on' : 'off'}" style="animation-delay:${k * 250}ms">⭐</span>`).join('')}</div>
    ${total ? `<div class="score">✅ ${score} / ${total}</div>` : ''}${extra}
    <div class="row">
      <button class="btn green" id="replay">🔁</button>
      <button class="btn blue" onclick="go('#/')">🏠</button>
    </div></div>`;
  Mascot.mood('happy'); setTimeout(() => Voice.say(pick(stars === 3 ? FINISH3 : stars === 2 ? FINISH2 : FINISH1)), 300);
  $('#replay').onclick = () => { const h = location.hash; location.hash = '#/x'; setTimeout(() => location.hash = h, 0); };
}

/* ---------- 2. Kéo thả phân loại ----------
   bins: [{key, html, label}], items: [{k: hình, bin: key}], perRound: số đồ mỗi lượt, rounds */
async function runSort(act, opt) {
  const tok = ++screenTok;
  const app = $('#app');
  const rounds = opt.rounds || 3, per = opt.perRound || 6;
  let score = 0, total = 0;
  played(act.id);
  const first = firstTime(act.id);
  for (let r = 0; r < rounds; r++) {
    if (!alive(tok)) return;
    const bins = typeof opt.bins === 'function' ? opt.bins(r) : opt.bins;
    const pool = opt.items.filter(it => bins.some(b => b.key === it.bin));
    const items = sample(pool, Math.min(per, pool.length));
    app.innerHTML = `<div class="quiz sort">${topBar(opt.q, opt.tip, rounds, r)}
      <div class="tray">${items.map((it, k) => `<div class="chip pop-in" style="animation-delay:${k * 70}ms" data-k="${k}">${I(it.k)}</div>`).join('')}</div>
      <div class="bins cols${bins.length}">${bins.map(b => `<div class="bin ${b.cls || ''}" data-key="${b.key}"><div class="bin-head">${b.html}</div>${b.label ? `<div class="bin-lb">${b.label}</div>` : ''}<div class="bin-in"></div></div>`).join('')}</div></div>`;
    const binEls = $$('.bin', app);
    let left = items.length, missed = new Set();
    $('#hintBtn').onclick = () => { const c = $('.chip:not(.placed)', app); if (c) Hand.drag(c, binEls.find(b => b.dataset.key === items[+c.dataset.k].bin)); };
    if (first && r === 0) setTimeout(() => { if (!alive(tok)) return; const c = $('.chip', app); Hand.drag(c, binEls.find(b => b.dataset.key === items[0].bin), 2); }, 800);
    await new Promise(resolve => {
      $$('.chip', app).forEach(c => draggable(c, {
        targets: () => binEls,
        drop: (t, el) => {
          const it = items[+el.dataset.k];
          if (t.dataset.key === it.bin) {
            el.classList.add('placed'); el.style.transform = ''; $('.bin-in', t).appendChild(el); sfx.ok(); Confetti.at(t, 18);
            t.classList.add('glow'); setTimeout(() => t.classList.remove('glow'), 500);
            if (opt.onPlace) opt.onPlace(it, el, t);
            if (!missed.has(el.dataset.k)) { score++; addStar(1, act.brain); }
            total++; stat(act.id, !missed.has(el.dataset.k));
            if (--left === 0) { Voice.praise(); setTimeout(resolve, 1300); }
            return true;
          }
          missed.add(el.dataset.k); sfx.bad(); Voice.retry(); t.classList.add('shake'); setTimeout(() => t.classList.remove('shake'), 500); Mascot.mood('sad');
          if (missed.size && [...missed].includes(el.dataset.k)) setTimeout(() => Hand.drag(el, binEls.find(b => b.dataset.key === it.bin), 1), 400);
          return false;
        }
      }));
    });
  }
  if (alive(tok)) finish(act, score, total);
}

/* ---------- 3. Sắp xếp theo thứ tự ----------
   seqs: [[hình1, hình2, ...], ...] — chạm lần lượt theo đúng thứ tự để điền vào các ô trống */
async function runSequence(act, opt) {
  const tok = ++screenTok;
  const app = $('#app');
  const list = sample(opt.seqs, Math.min(opt.rounds || 6, opt.seqs.length));
  let score = 0;
  played(act.id);
  const first = firstTime(act.id);
  for (let r = 0; r < list.length; r++) {
    if (!alive(tok)) return;
    const seq = list[r].items || list[r], cap = list[r].cap || '';
    const order = shuffle(seq.map((_, k) => k));
    app.innerHTML = `<div class="quiz seqg">${topBar(opt.q, cap || opt.tip, list.length, r)}
      <div class="slots">${seq.map((_, k) => `<div class="slot"><span class="num">${k + 1}</span></div>${k < seq.length - 1 ? '<span class="arrow">➜</span>' : ''}`).join('')}</div>
      <div class="opts cols${seq.length}">${order.map(k => `<button class="opt pop-in" data-k="${k}">${I(seq[k])}</button>`).join('')}</div></div>`;
    const slots = $$('.slot', app), btns = $$('.opt', app);
    let next = 0, err = 0;
    const want = () => btns.find(b => +b.dataset.k === next);
    $('#hintBtn').onclick = () => Hand.drag(want(), slots[next], 1);
    if (first && r === 0) setTimeout(() => alive(tok) && Hand.drag(want(), slots[0], 2), 800);
    await new Promise(resolve => btns.forEach(b => b.onclick = () => {
      if (b.disabled) return; Hand.stop();
      if (+b.dataset.k === next) {
        b.disabled = true; b.classList.add('used'); slots[next].innerHTML = I(seq[next]); slots[next].classList.add('filled', 'pop-in'); sfx.pop();
        if (++next === seq.length) { sfx.ok(); Confetti.at(slots[seq.length - 1], 50); Mascot.mood('happy'); Voice.praise(); setTimeout(resolve, 1400); }
      } else { err++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); sfx.bad(); Voice.retry(); if (err >= 2) Hand.drag(want(), slots[next], 1); }
    }));
    stat(act.id, err === 0);
    if (err === 0) { score++; addStar(1, act.brain); }
  }
  if (alive(tok)) finish(act, score, list.length);
}

/* Nút lớn có hình + chữ ngắn */
const card = (icon, label) => `<span class="ic">${I(icon)}</span>${label ? `<span class="lb">${label}</span>` : ''}`;
