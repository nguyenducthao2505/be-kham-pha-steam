/* ==== Xưởng máy của Na (mới) ====
   5 trạm: Mạch điện, Dây chuyền phân loại, Cần cẩu, Domino – bóng lăn, Nam châm. */
'use strict';
Object.assign(PLAY_SAY, {
  wsOpen: ['Chào mừng Na đến xưởng máy! Chọn một trạm máy ở trên để chơi nhé!'],
  wsCirc: ['Lắp pin và đồ dùng vào mạch điện, rồi bật công tắc nhé!'], wsOn: ['Có điện rồi! Máy chạy rồi!'], wsNoPin: ['Mạch chưa có pin, chưa có điện đâu!'], wsNoDev: ['Lắp thêm bóng đèn, quạt hay chuông vào ô bên phải nhé!'],
  wsBelt: ['Bấm nút đỏ cho băng chuyền chạy. Gạt cần để hộp rơi đúng thùng cùng màu nhé!'], wsRight: ['Đúng thùng rồi! Giỏi quá!'], wsWrong: ['Ôi, nhầm thùng rồi!'], wsTruck: ['Xe chở hàng đầy rồi, đi giao hàng nào!'],
  wsCrane: ['Điều khiển cần cẩu: sang trái, sang phải, hạ móc để gắp thùng, rồi thả lên xe tải nhé!'], wsGrab: ['Gắp được rồi!'], wsDrop: ['Thả hàng lên xe!'],
  wsDomino: ['Kéo các quân domino xếp thành hàng, rồi chạm quả bóng cho lăn xuống nhé!'], wsBell: ['Kính coong! Domino đổ hết rồi, chuông kêu rồi!'], wsGap: ['Ôi, có chỗ xa quá nên domino không đổ tiếp được. Na xếp gần lại nhé!'],
  wsMag: ['Kéo nam châm lại gần các đồ vật. Đồ bằng sắt sẽ bị hút dính vào đó!'], wsStick: ['Hút dính rồi! Cái này làm bằng sắt!'], wsNot: ['Cái này không bị nam châm hút đâu!']
});
act({ id: 'workshop', zone: 'P', brain: 'LR', ic: '🏭', name: 'Xưởng máy của Na', sub: 'Mạch điện, băng chuyền, cần cẩu, domino, nam châm',
  run() {
    const me = this; const W = (k, e) => pG('w-' + k, e);
    const ST = [['circ', '⚡', 'Mạch điện'], ['belt', '📦', 'Băng chuyền'], ['crane', '🏗️', 'Cần cẩu'], ['domino', '🎳', 'Domino'], ['mag', '🧲', 'Nam châm']];
    const { tok, root } = pStage(me, '🏭', 'Chọn trạm máy ở trên: lắp mạch điện, cho băng chuyền phân loại hộp, lái cần cẩu, xếp domino, thử nam châm.', 'wshop',
      `<div class="wstabs">${ST.map(s => `<button data-s="${s[0]}">${s[1]}<small>${s[2]}</small></button>`).join('')}</div><div class="wsstage"></div>`);
    const stage = $('.wsstage', root); let timers = [];
    const later = (f, ms) => { const t = setTimeout(() => alive(tok) && f(), ms); timers.push(t); return t; };
    const every = (f, ms) => { const t = setInterval(() => { if (!alive(tok)) return clearInterval(t); f(); }, ms); timers.push(t); return t; };
    const clear = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; $$('.pi', root).forEach(e => e.remove()); stage.innerHTML = ''; root.dataset.st = ''; };

    /* ---------- 1. MẠCH ĐIỆN ---------- */
    const circ = () => {
      stage.innerHTML = `<div class="cboard"><svg class="cwire" viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M18 30 H40 M60 30 H82 M18 30 V52 H82 V30" /></svg>
        <div class="cslot pin" data-z="pin"><small>Pin</small></div><div class="cslot pin2" data-z="pin"><small>Pin</small></div>
        <button class="cswitch"><i></i></button><div class="cslot dev" data-z="dev"><small>Đồ dùng</small></div><div class="cslot dev2" data-z="dev"><small>Đồ dùng</small></div></div>
        <div class="wtray">${[['pin', '🔋'], ['den', '💡'], ['quat', '🌀'], ['chuong', '🔔'], ['coixay', '🌬️']].map(p => `<div class="psp wpart" data-p="${p[0]}">${p[0] === 'den' ? '💡' : W(p[0], p[1])}</div>`).join('')}</div>`;
      let on = false; const sw = $('.cswitch', stage);
      const parts = slot => $$('.pi.cpart', root).filter(e => e._slot && e._slot.classList.contains(slot));
      const update = () => { const pins = $$('.pi.cpart', root).filter(e => e._slot && e._slot.dataset.z === 'pin').length, devs = $$('.pi.cpart', root).filter(e => e._slot && e._slot.dataset.z === 'dev');
        const live = on && pins > 0; root.classList.toggle('clive', live); root.style.setProperty('--pow', pins);
        $$('.pi.cpart', root).forEach(e => e.classList.remove('run')); if (live) devs.forEach(d => d.classList.add('run'));
        if (live && devs.some(d => d.dataset.p === 'chuong')) { [0, 1, 2].forEach(i => later(() => tone([1568, 1319], .12, 'triangle', .12), i * 300)); }
        return { pins, devs }; };
      const opt = { drop: (el, z) => { el._slot = null; if (z && z.dataset.z === (el.dataset.p === 'pin' ? 'pin' : 'dev') && !$$('.pi.cpart', root).some(e => e !== el && e._slot === z)) { el._slot = z; pOn(el, root, z, .5, .5); sfx.pop(); pTick(me); } update(); } };
      $$('.wpart', stage).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'cpart', { p: s.dataset.p }), opt));
      pTap(sw, () => { on = !on; sw.classList.toggle('on', on); tone([on ? 900 : 500], .05, 'square', .08); const { pins, devs } = update();
        if (on) PSay.say(!pins ? 'wsNoPin' : !devs.length ? 'wsNoDev' : 'wsOn', true); if (on && pins && devs.length) pTick(me); });
      PSay.say('wsCirc', true); if (firstTime('ws_circ')) later(() => Hand.drag($('.wpart', stage), $('.cslot.pin', stage)), 1500);
    };

    /* ---------- 2. BĂNG CHUYỀN PHÂN LOẠI ---------- */
    const belt = () => {
      const COL = [['do', '#e63946'], ['xanh', '#219ebc'], ['vang', '#ffb703']];
      stage.innerHTML = `<div class="bline">${W('bangchuyen', '')}<i class="bmove"></i></div><button class="bbtn">${W('nut', '🔴')}</button>
        <div class="blever"><i></i></div><div class="bbins">${COL.map(c => `<div class="bbin" data-c="${c[0]}" style="--c:${c[1]}"><b>0</b></div>`).join('')}</div>
        <div class="btruck">${W('xenang', '🚚')}<span>0</span></div>`;
      let run = false, gate = 0, done = 0; const boxes = []; const bl = $('.bline', stage);
      const lever = $('.blever', stage); const bins = $$('.bbin', stage);
      const setGate = () => { lever.style.setProperty('--g', gate); bins.forEach((b, i) => b.classList.toggle('sel', i === gate)); };
      setGate(); pTap(lever, () => { gate = (gate + 1) % 3; setGate(); tone([500 + gate * 120], .05, 'square', .08); });
      pTap($('.bbtn', stage), () => { run = !run; bl.classList.toggle('run', run); $('.bbtn', stage).classList.toggle('on', run); tone([run ? 880 : 440], .08, 'square', .08); if (run) PSay.say('wsBelt'); });
      every(() => { if (!run) return; const c = pick(COL); const b = document.createElement('div'); b.className = 'bbox'; b.style.setProperty('--c', c[1]); b.dataset.c = c[0]; b._x = -8; stage.appendChild(b); boxes.push(b); }, 1800);
      every(() => { if (!run) return; boxes.slice().forEach(b => { b._x += .55; b.style.left = b._x + '%';
        if (b._x > 66) { boxes.splice(boxes.indexOf(b), 1); const bin = bins[gate]; b.classList.add('fall'); b.style.left = (12 + gate * 21) + '%';
          later(() => { b.remove(); const ok = bin.dataset.c === b.dataset.c; const n = bin.querySelector('b'); n.textContent = +n.textContent + 1; bin.classList.remove('bump'); void bin.offsetWidth; bin.classList.add('bump');
            if (ok) { sfx.ok(); PSay.say('wsRight'); pTick(me); done++; $('.btruck span', stage).textContent = done; if (done % 6 === 0) { $('.btruck', stage).classList.add('go'); PSay.say('wsTruck', true); addStar(1, me.brain); later(() => $('.btruck', stage).classList.remove('go'), 2600); } }
            else { sfx.boing(); PSay.say('wsWrong'); } }, 600); } }); }, 40);
      PSay.say('wsBelt', true); if (firstTime('ws_belt')) later(() => Hand.tap($('.bbtn', stage)), 1500);
    };

    /* ---------- 3. CẦN CẨU ---------- */
    const crane = () => {
      stage.innerHTML = `<div class="crbase">${W('cancau', '')}</div><div class="crrail"></div><div class="crtrol"><i class="crrope"></i><div class="crhook">🪝</div></div>
        <div class="crtruck">${pG('t-xe', '🚛')}<div class="crbed" data-z="bed"></div></div><div class="crbtns"><button data-d="-1">◀</button><button data-d="0">⬇️</button><button data-d="1">▶</button></div>`;
      const trol = $('.crtrol', stage), rope = $('.crrope', stage), hook = $('.crhook', stage); let x = 30, len = 10, held = null, busy = false; const crates = [];
      const CR = ['📦', '🧱', '🪵', '🛢️', '🎁'];
      for (let i = 0; i < 5; i++) { const c = document.createElement('div'); c.className = 'crate'; c.innerHTML = CR[i]; c._x = 26 + i * 8; c._y = 86; c.style.left = c._x + '%'; c.style.top = c._y + '%'; stage.appendChild(c); crates.push(c); }
      const draw = () => { trol.style.left = x + '%'; rope.style.height = len + '%'; hook.style.top = len + '%'; if (held) { held.style.left = (x - 3) + '%'; held.style.top = (len + 14) + '%'; } };
      draw();
      const move = d => { if (busy) return; const t0 = performance.now(); const step = () => { if (!alive(tok)) return; x = Math.max(8, Math.min(88, x + d * .6)); draw(); if (performance.now() - t0 < 420) requestAnimationFrame(step); }; step(); tone([300], .04, 'sawtooth', .04); };
      const lower = () => { if (busy) return; busy = true; let down = true;
        const tick = () => { if (!alive(tok)) return; len += down ? 1.4 : -1.4;
          if (down && len >= 68) { down = false; const hx = x;
            if (!held) { const c = crates.find(c => Math.abs(c._x + 3 - hx) < 5 && !c._on); if (c) { held = c; c.classList.add('held'); sfx.pop(); PSay.say('wsGrab'); } }
            else { const bed = pRel(root, $('.crbed', stage)), st = pRel(root, stage); const bx = (bed.x - st.x) / st.w * 100, bw = bed.w / st.w * 100;
              const onBed = hx > bx && hx < bx + bw; held.classList.remove('held'); held._x = hx - 3; const stack = crates.filter(c => c._on && Math.abs(c._x - held._x) < 6).length;
              held._y = onBed ? 62 - stack * 9 : 86; held._on = onBed; held.style.left = held._x + '%'; held.style.top = held._y + '%';
              if (onBed) { sfx.ok(); PSay.say('wsDrop'); pTick(me); if (crates.filter(c => c._on).length === crates.length) { $('.crtruck', stage).classList.add('go'); addStar(1, me.brain); Confetti.burst(innerWidth / 2, innerHeight / 2, 20);
                later(() => { $('.crtruck', stage).classList.remove('go'); crates.forEach((c, i) => { c._on = false; c._x = 26 + i * 8; c._y = 86; c.style.left = c._x + '%'; c.style.top = c._y + '%'; }); }, 3000); } } else wood(); held = null; } }
          if (!down && len <= 10) { len = 10; busy = false; draw(); return; } draw(); requestAnimationFrame(tick); }; tick(); };
      $$('.crbtns button', stage).forEach(b => { const d = +b.dataset.d; if (!d) pTap(b, lower); else { let iv = null; b.addEventListener('pointerdown', e => { e.preventDefault(); move(d); iv = setInterval(() => move(d), 400); timers.push(iv); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => clearInterval(iv))); } });
      PSay.say('wsCrane', true);
    };

    /* ---------- 4. DOMINO – BÓNG LĂN ---------- */
    const domino = () => {
      stage.innerHTML = `<div class="dmramp">${W('mang', '')}</div><div class="dmball">${W('bong', '🔴')}</div><div class="dmfloor"></div><div class="dmbell">${W('chuong', '🔔')}</div><button class="dmreset">↺</button>`;
      const ball = $('.dmball', stage); let rolling = false;
      const mk = x => { const d = pItem(root, `<i class="dmface">${W('domino', '')}</i>`, x, 55, 'dmino nosz', {}); pDrag(d, root, { drop: el => { const r = pRel(root, el); pPut(el, root, r.x + r.w / 2, pRel(root, $('.dmfloor', stage)).y - r.h / 2); } }); return d; };
      const place = () => { $$('.dmino', root).forEach(e => e.remove()); for (let i = 0; i < 7; i++) mk(30 + i * 7); later(() => $$('.dmino', root).forEach(el => { const r = pRel(root, el); pPut(el, root, r.x + r.w / 2, pRel(root, $('.dmfloor', stage)).y - r.h / 2); }), 50); };
      place();
      pTap($('.dmreset', stage), () => { place(); ball.className = 'dmball'; rolling = false; sfx.flip(); });
      pTap(ball, () => { if (rolling) return; rolling = true; ball.classList.add('roll'); tone([300, 260, 220], .1, 'sine', .08);
        later(() => { const ds = $$('.dmino', root).filter(d => !d.classList.contains('down')).sort((a, b) => pRel(root, a).x - pRel(root, b).x); let i = 0;
          const fall = () => { const d = ds[i]; if (!d) { const last = ds[ds.length - 1], bell = $('.dmbell', stage);
              if (last && pRel(root, bell).x - (pRel(root, last).x + pRel(root, last).w) < pRel(root, last).h * .95) { bell.classList.add('ring'); [0, 1, 2, 3].forEach(k => later(() => tone([1568, 2093], .15, 'triangle', .12), k * 250)); PSay.say('wsBell', true); Confetti.burst(innerWidth * .8, innerHeight * .6, 24); addStar(1, me.brain); later(() => bell.classList.remove('ring'), 1800); }
              else PSay.say('wsGap', true); return; }
            d.classList.add('down'); wood(.3); pTick(me); i++; const nx = ds[i];
            if (nx) { const a = pRel(root, d), b = pRel(root, nx); if (b.x - (a.x + a.w) < a.h * .95) later(fall, 160); else PSay.say('wsGap', true); } else later(fall, 160); };
          const first = ds[0]; if (first && pRel(root, first).x < pRel(root, stage).x + pRel(root, stage).w * .4) fall(); else PSay.say('wsGap', true); }, 1100); });
      PSay.say('wsDomino', true); if (firstTime('ws_dom')) later(() => Hand.tap(ball), 1500);
    };

    /* ---------- 5. NAM CHÂM ---------- */
    const mag = () => {
      const IT = [['dinh', '📍', 1], ['oc', '🔩', 1], ['chiakhoa', '🔑', 1], ['kep', '📎', 1], ['keo', '✂️', 1], ['thia', '🥄', 1], ['but', '✏️', 0], ['la', '🍃', 0], ['tay', '🧽', 0], ['bong', '🎈', 0], ['go', '🪵', 0], ['giay', '📄', 0]];
      stage.innerHTML = `<div class="mgtable"></div><div class="mgcount">🧲 <b>0</b></div>`;
      IT.forEach((t, i) => { const el = pItem(root, t[1], 12 + (i % 6) * 13, 52 + Math.floor(i / 6) * 18, 'mgit nosz', { m: t[2], k: t[0] }); pDrag(el, root, {}); });
      const m = pItem(root, W('namcham', '🧲'), 44, 18, 'mgmag nosz', {}); let n = 0;
      const pull = () => { const r = pRel(root, m); const cx = r.x + r.w / 2, cy = r.y + r.h; $$('.mgit', root).forEach(it => { if (it._stuck) return; const q = pRel(root, it); const d = Math.hypot(q.x + q.w / 2 - cx, q.y + q.h / 2 - cy);
        if (d < r.w * 1.2) { if (+it.dataset.m) { it._stuck = 1; it.classList.add('stuck'); it._off = [q.x + q.w / 2 - cx, 10 + Math.random() * 10]; sfx.pop(); PSay.say('wsStick'); n++; $('.mgcount b', stage).textContent = n; pTick(me); if (n === 6) { Confetti.burst(innerWidth / 2, innerHeight / 3, 20); addStar(1, me.brain); } }
          else if (!it._said) { it._said = 1; iaPop(it, 'pwave'); PSay.say('wsNot'); later(() => it._said = 0, 3000); } } });
        $$('.mgit', root).forEach(it => { if (it._stuck) pPut(it, root, cx + Math.max(-r.w * .5, Math.min(r.w * .5, it._off[0] * .4)), cy + it._off[1]); }); };
      pDrag(m, root, { move: pull, drop: pull });
      const unstick = document.createElement('button'); unstick.className = 'mgdrop'; unstick.textContent = '⬇️ Thả'; stage.appendChild(unstick);
      pTap(unstick, () => { $$('.mgit.stuck', root).forEach(it => { it._stuck = 0; it.classList.remove('stuck'); const q = pRel(root, it); iaMove(it, root, q.x + q.w / 2, q.H * .7, 500); }); n = 0; $('.mgcount b', stage).textContent = 0; sfx.flip(); });
      PSay.say('wsMag', true); if (firstTime('ws_mag')) later(() => Hand.drag(m, $('.mgit', root)), 1500);
    };
    const RUN = { circ, belt, crane, domino, mag };
    const open = k => { clear(); root.dataset.st = k; $$('.wstabs button', root).forEach(b => b.classList.toggle('on', b.dataset.s === k)); RUN[k](); };
    $$('.wstabs button', root).forEach(b => pTap(b, () => { sfx.flip(); open(b.dataset.s); }));
    open('circ'); PSay.say('wsOpen');
    $('#hintBtn').onclick = () => { const k = root.dataset.st; if (k === 'circ') Hand.drag($('.wpart', root), $('.cslot.pin', root)); else if (k === 'belt') Hand.tap($('.blever', root)); else if (k === 'crane') Hand.tap($('.crbtns [data-d="0"]', root)); else if (k === 'domino') Hand.tap($('.dmball', root)); else Hand.drag($('.mgmag', root), $('.mgit', root)); };
  } });
NARR.workshop = 'Xưởng máy của Na! Có năm trạm máy: mạch điện, băng chuyền phân loại hộp, cần cẩu, domino bóng lăn và nam châm. Na chọn trạm ở trên để chơi nhé!';
