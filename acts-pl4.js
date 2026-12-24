/* ==== Phòng chơi của Na (phần 4) ====
   Tiệm tóc của Na (búp bê 3D, 16 kiểu tóc, nhuộm màu, phụ kiện), Thế giới nàng tiên cá, Lớp mẫu giáo. */
'use strict';

/* =====================================================================
   TIỆM TÓC CỦA NA
   ===================================================================== */
const SL_COL = [
  ['nau', '#8a5a34', 'none', 'nâu hạt dẻ'], ['den', '#2b211c', 'brightness(.42) saturate(.6) contrast(1.1)', 'đen'],
  ['vang', '#e9c46a', 'sepia(.35) saturate(1.5) brightness(1.6) hue-rotate(6deg)', 'vàng óng'], ['bach', '#f1ece2', 'grayscale(.85) brightness(2) contrast(.9)', 'bạch kim'],
  ['do', '#b8442b', 'saturate(2.3) hue-rotate(-16deg) brightness(1.05)', 'đỏ'], ['hong', '#f49ac1', 'hue-rotate(-48deg) saturate(1.7) brightness(1.55)', 'hồng'],
  ['tim', '#a98bd8', 'hue-rotate(-100deg) saturate(1.3) brightness(1.45)', 'tím'], ['xanh', '#6cc5d9', 'hue-rotate(165deg) saturate(1.3) brightness(1.5)', 'xanh biển'],
  ['cauvong', 'conic-gradient(red,orange,yellow,lime,cyan,blue,magenta,red)', 'rainbow', 'cầu vồng']
];
const SL_ACC = ['no', 'vuongmien', 'bangdo', 'kepsao', 'kepbuom', 'hoasen', 'mulen', 'murong', 'kinh', 'taitho'];
const SL_TOOL = [['luoc', 'Lược'], ['maysay', 'Máy sấy'], ['keo', 'Kéo'], ['uon', 'Máy uốn'], ['xit', 'Kim tuyến'], ['phan', 'Phấn má']];
const MK = [['lip', '#e5486a', '#e5486a', 'Son hồng'], ['lip', '#c1121f', '#c1121f', 'Son đỏ'], ['lip', '#f4845f', '#f4845f', 'Son cam đào'], ['lip', '#9d4edd', '#9d4edd', 'Son tím'],
  ['blush', '#ff6fa0', '#ff8fab', 'Má hồng'], ['blush', '#ff9f7a', '#ffb38a', 'Má đào'], ['eye', '#b388eb', '#b388eb', 'Phấn mắt tím'], ['eye', '#72c6ef', '#72c6ef', 'Phấn mắt xanh'], ['eye', '#ffb3c6', '#ffb3c6', 'Phấn mắt hồng'], ['eye', '#ffd166', 'linear-gradient(135deg,#ffd166,#fff3b0,#e9c46a)', 'Nhũ vàng'],
  ['lash', '1', '#fff', 'Lông mi', '👁️'], ['lash', '2', '#fff', 'Mi cong dài', '🦋'], ['spark', '1', '#fff', 'Kim tuyến mặt', '✨'], ['clear', '', '#fff', 'Tẩy trang', '🧽']];
const SL_SHORT = [1, 9, 12, 16, 5, 11, 14], SL_CURL = [6, 12, 8, 16, 4];
Object.assign(PLAY_SAY, {
  mkLip: ['Tô son xinh quá!', 'Môi hồng xinh xinh!'], mkBlush: ['Đánh má hồng nào!'], mkEye: ['Thoa phấn mắt lấp lánh!'], mkLash: ['Thêm lông mi cong vút!'], mkSpark: ['Kim tuyến lấp lánh trên má!'], mkClear: ['Tẩy trang sạch sẽ rồi!'],
  slOpen: ['Chào mừng đến tiệm tóc của Na! Hôm nay bạn muốn kiểu tóc nào nhỉ?'],
  slStyle: ['Kiểu tóc mới xinh quá!', 'Ôi, đẹp ghê!', 'Mình thích kiểu này lắm!', 'Trông thật đáng yêu!'],
  slColor: ['Nhuộm màu mới nào!', 'Màu tóc này đẹp quá!'],
  slComb: ['Chải tóc mượt mà nào!'], slDry: ['Vù vù! Sấy tóc cho khô nào!'], slCut: ['Xoẹt xoẹt! Cắt tóc ngắn gọn gàng!'],
  slCurl: ['Uốn tóc xoăn bồng bềnh nè!'], slGlit: ['Lấp lánh lấp lánh!'], slBlush: ['Má hồng xinh xinh!'],
  slAcc: ['Cài thêm cho xinh nào!', 'Đẹp như công chúa!'], slPhoto: ['Cười thật tươi nào! Tách!'], slTick: ['Hi hi, nhột quá!']
});
SL_COL.forEach(c => { PLAY_SAY['slc_' + c[0]] = ['Tóc màu ' + c[3] + '!']; });
act({ id: 'salon', zone: 'P', brain: 'R', ic: '💇‍♀️', name: 'Tiệm tóc của Na', sub: '16 kiểu tóc, nhuộm màu, cài nơ',
  run() {
    const me = this; const ST = store.get('salonAll', null) || [Object.assign({ w: 2, c: 'nau', glit: 0, blush: 0 }, store.get('salon2', {})), { w: 7, c: 'den', glit: 0, blush: 0 }, { w: 11, c: 'vang', glit: 0, blush: 0 }];
    const MKS = store.get('salonMkAll', null) || [Object.assign({ lip: '', blush: '', eye: '', lash: '', spark: '' }, store.get('salonMk', {})), {}, {}];
    let nD = Math.min(3, Math.max(1, store.get('salonN', 1))), st = ST[0], mk, doll, body;
    const S = 'gfx/salon/';
    const DOLL = `<div class="sdoll" data-z="doll"><img class="wb" alt="" draggable="false"><img class="dbody" src="${S}b0.webp" alt="" draggable="false"><img class="cap" src="${S}cap.webp" alt="" draggable="false">
        <div class="sface"><img alt="" draggable="false"></div><img class="wf" alt="" draggable="false"><i class="sblush"></i><i class="sglit"></i><i class="mkshadow l"></i><i class="mkshadow r"></i><i class="mklip"></i>
        <svg class="mklash" viewBox="0 0 678 700"><g class="ls1"><path d="M232 266l-12-10M244 260l-8-12M258 256l-4-12M274 255l0-12M288 258l4-11"/><path d="M392 258l-4-11M406 255l0-12M422 256l4-12M436 260l8-12M448 266l12-10"/></g></svg>
        <i class="mkspark"></i></div>`;
    const { tok, root } = pStage(me, '💇‍♀️', 'Chạm kiểu tóc bên trái để đổi tóc, chạm màu để nhuộm. Đưa lược, máy sấy, cây kéo, máy uốn lên tóc bạn nhỏ. Cài phụ kiện lên tóc, bấm ➕ để thêm bạn.', 'salon',
      `<div class="slstyles">${Array.from({ length: 16 }, (_, i) => `<button class="slw" data-w="${i + 1}"><img src="${S}w${i + 1}.webp" alt="" draggable="false"></button>`).join('')}</div>
      <div class="sdolls"></div><div class="slppl"><button data-p="-1">➖</button><span>👭</span><button data-p="1">➕</button></div>
      <div class="sfacebar"><input type="range" min="50" max="300" value="100" class="sfzoom"><button class="sfdone">✅ Xong</button><button class="sfdel">🗑️</button></div>
      <div class="slright"><div class="slcols">${SL_COL.map(c => `<button class="slc" data-c="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div>
        <div class="sltools">${SL_TOOL.map(t => `<div class="psp sltool" data-t="${t[0]}">${pG('sl-' + t[0], '✂️')}<small>${t[1]}</small></div>`).join('')}</div>
        <button class="slface">🙂<small>Mặt của Na</small></button><input type="file" accept="image/*" class="sffile" hidden><button class="slphoto">📸</button></div>
      <div class="slacc">${SL_ACC.map(a => `<div class="psp slac" data-a="${a}">${pG('sl-' + a, '🎀')}</div>`).join('')}${['⭐', '💖', '🌸', '🦋'].map(e => `<div class="psp slac sticker" data-a="st">${e}</div>`).join('')}</div>
      <div class="slmk">${MK.map(m => `<button class="mkb" data-k="${m[0]}" data-v="${m[1]}" style="--c:${m[2]}" title="${m[3]}">${m[4] || ''}</button>`).join('')}</div>
      <div class="sltabs"><button class="on" data-t="acc">🎀<small>Phụ kiện</small></button><button data-t="mk">💄<small>Trang điểm</small></button></div><div class="pkflash"></div>`);
    const box = $('.sdolls', root);
    const mkDolls = () => { box.innerHTML = ''; for (let i = 0; i < nD; i++) { box.insertAdjacentHTML('beforeend', DOLL); const d = box.lastElementChild; d.dataset.i = i; ST[i] = ST[i] || { w: 1 + rnd(0, 15), c: 'nau', glit: 0, blush: 0 }; MKS[i] = MKS[i] || {}; } };
    const layout = () => { const r = box.getBoundingClientRect(); if (!r.width) return; const h = Math.min(r.height * (nD === 1 ? .86 : .8), r.width / nD * 700 / 678 * .98); $$('.sdoll', box).forEach(d => d.style.height = h + 'px'); };
    const sel = i => { doll = $$('.sdoll', box)[i] || $$('.sdoll', box)[0]; body = $('.dbody', doll); st = ST[+doll.dataset.i]; mk = Object.assign({ lip: '', blush: '', eye: '', lash: '', spark: '' }, MKS[+doll.dataset.i]); MKS[+doll.dataset.i] = mk; $$('.sdoll', box).forEach(d => d.classList.toggle('slcur', d === doll && nD > 1)); };
    const dollAt = ev => $$('.sdoll', box).find(d => { const r = d.getBoundingClientRect(); return ev.clientX > r.left - r.width * .08 && ev.clientX < r.right + r.width * .08 && ev.clientY > r.top - r.height * .25 && ev.clientY < r.bottom; });
    let exprT = 0;
    const expr = (i, ms = 1400) => { const b = body; b.src = S + 'b' + i + '.webp'; clearTimeout(b._t); if (i) b._t = setTimeout(() => b.src = S + 'b0.webp', ms); };
    const save = () => { store.set('salonAll', ST); store.set('salon2', ST[0]); };
    const paint = () => {
      $('.wb', doll).src = S + 'w' + st.w + '.webp'; $('.wf', doll).src = S + 'f' + st.w + '.webp';
      const c = SL_COL.find(q => q[0] === st.c); doll.classList.toggle('rainbow', c[2] === 'rainbow'); doll.style.setProperty('--hf', c[2] === 'rainbow' ? 'none' : c[2]);
      doll.classList.toggle('glit', !!st.glit); doll.classList.toggle('blush', !!st.blush);
      $$('.slw', root).forEach(b => b.classList.toggle('on', +b.dataset.w === st.w)); $$('.slc', root).forEach(b => b.classList.toggle('on', b.dataset.c === st.c));
    };
    const pop = () => { doll.classList.remove('slnew'); void doll.offsetWidth; doll.classList.add('slnew'); const r = pRel(root, doll); for (let i = 0; i < 6; i++) setTimeout(() => pFloat(root, pick(['✨', '💖', '⭐']), r.x + r.w * (.2 + Math.random() * .6), r.y + r.h * .25, 'up'), i * 90); };
    const setW = (w, say = 'slStyle') => { st.w = w; paint(); save(); pop(); expr(2, 900); setTimeout(() => alive(tok) && expr(1, 1500), 900); tone([660, 880, 1100], .07, 'triangle', .12); PSay.say(say, true); pTick(me); };
    $$('.slw', root).forEach(b => pTap(b, () => setW(+b.dataset.w)));
    $$('.slc', root).forEach(b => pTap(b, () => { st.c = b.dataset.c; paint(); save(); pop(); expr(1); sfx.splash(); PSay.say('slc_' + st.c, true); pTick(me); }));
    box.addEventListener('pointerdown', e => { const d = e.target.closest('.sdoll'); if (d && d !== doll) { sel(+d.dataset.i); paint(); } }, true);
    pTap(box, () => { expr(pick([1, 3]), 1200); doll.classList.remove('sltk'); void doll.offsetWidth; doll.classList.add('sltk'); sfx.boing(); PSay.say('slTick'); });
    pTap($('.slphoto', root), () => { PSay.say('slPhoto', true); setTimeout(() => { if (!alive(tok)) return; const f = $('.pkflash', root); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); tone([1600, 900], .05, 'square', .08); expr(3, 2000); Confetti.burst(innerWidth / 2, innerHeight / 3, 26); pTick(me); }, 1800); });
    /* dụng cụ: kéo vào tóc */
    let lastFx = 0;
    const toolFx = (t, ev) => {
      const now = Date.now(); if (now - lastFx < 160) return; lastFx = now; const r = root.getBoundingClientRect(); const x = ev.clientX - r.left, y = ev.clientY - r.top;
      if (t === 'luoc') { pFloat(root, '✨', x + rnd(-20, 20), y, 'up'); tone([1200 + rnd(0, 400)], .03, 'sine', .05); doll.classList.add('comb'); PSay.say('slComb'); }
      if (t === 'maysay') { doll.classList.add('blow'); pFloat(root, '💨', x - 40, y, 'up'); tone([180 + rnd(0, 40)], .06, 'sawtooth', .02); PSay.say('slDry'); }
      if (t === 'xit') { for (let i = 0; i < 3; i++) pFloat(root, pick(['✨', '⭐', '💫']), x + rnd(-40, 40), y + rnd(-30, 30), 'up'); tone([1800 + rnd(0, 600)], .02, 'sine', .04); }
      if (t === 'phan') { pFloat(root, '🌸', x, y, 'up'); }
      if (t === 'keo') { tone([2400, 1800], .02, 'square', .04); pFloat(root, '✂️', x, y, 'down'); }
      if (t === 'uon') { pFloat(root, '🌀', x, y, 'up'); }
    };
    const toolDone = (t, z) => {
      doll.classList.remove('comb', 'blow'); if (!z || z !== doll) return;
      if (t === 'keo') setW(pick(SL_SHORT.filter(w => w !== st.w)), 'slCut');
      if (t === 'uon') setW(pick(SL_CURL.filter(w => w !== st.w)), 'slCurl');
      if (t === 'xit') { st.glit = !st.glit; paint(); save(); PSay.say('slGlit', true); expr(1); }
      if (t === 'phan') { st.blush = !st.blush; paint(); save(); PSay.say('slBlush', true); expr(3); }
      if (t === 'luoc' || t === 'maysay') { expr(1); pTick(me); }
    };
    const inDoll = ev => { const d = dollAt(ev); if (d && d !== doll) { $$('.sdoll', box).forEach(q => q.classList.remove('blow', 'pover', 'comb')); sel(+d.dataset.i); paint(); paintMk(1); } return !!d; };
    $$('.sltool', root).forEach(sp => pSpawner(sp, root, s => pItem(root, pG('sl-' + s.dataset.t, '✂️'), 0, 0, 'sltoolp nosz', { t: s.dataset.t }),
      { move: (el, ev) => { el._over = inDoll(ev); if (el._over) { doll.classList.add('pover'); toolFx(el.dataset.t, ev); const n = performance.now(); el._rub = (el._rub || 0) + Math.min(80, n - (el._lt || n)); el._lt = n;
          if (!el._done && el._rub > 650) { el._done = 1; toolDone(el.dataset.t, doll); } } else { el._lt = 0; $$('.sdoll', box).forEach(q => q.classList.remove('blow', 'pover')); } },
        drop: (el, z, x, y, ev) => { $$('.sdoll', box).forEach(q => q.classList.remove('pover')); if (!el._done) toolDone(el.dataset.t, el._over ? doll : null); else doll.classList.remove('comb', 'blow'); el.classList.add('pgone'); setTimeout(() => el.remove(), 300); } }));
    /* phụ kiện: kéo cài lên tóc, phóng to thu nhỏ được */
    const accOpt = { drop: (el, z, x, y) => { const tr = $('.slacc', root).getBoundingClientRect(), rr = root.getBoundingClientRect(); if (y + rr.top > tr.top - 10 && !el._over) { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); return; } if (el._over) { sfx.ok(); PSay.say('slAcc'); expr(1); pTick(me); } } };
    accOpt.move = (el, ev) => { el._over = inDoll(ev); };
    $$('.slac', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'slaccp', {}), accOpt));
    /* trang điểm: son, má hồng, phấn mắt, lông mi, kim tuyến mặt */
        const paintMk = q => { doll.style.setProperty('--lip', mk.lip || 'transparent'); doll.style.setProperty('--blush', mk.blush || '#ff6fa0'); doll.style.setProperty('--eye', mk.eye || 'transparent');
      doll.classList.toggle('blush', !!mk.blush || !!st.blush); doll.classList.toggle('mklashon', !!mk.lash); doll.classList.toggle('lash2', mk.lash === '2'); doll.classList.toggle('mksparkon', !!mk.spark); if (!q) { store.set('salonMkAll', MKS); store.set('salonMk', MKS[0]); } };
    $$('.sltabs button', root).forEach(b => pTap(b, () => { $$('.sltabs button', root).forEach(x => x.classList.toggle('on', x === b)); root.classList.toggle('mkmode', b.dataset.t === 'mk'); sfx.flip(); }));
    $$('.mkb', root).forEach(b => pTap(b, () => { const k = b.dataset.k, v = b.dataset.v;
      if (k === 'clear') { Object.keys(mk).forEach(q => mk[q] = ''); st.blush = 0; save(); PSay.say('mkClear', true); for (let i = 0; i < 6; i++) setTimeout(() => { const r = pRel(root, doll); pFloat(root, '🫧', r.x + r.w * (.3 + Math.random() * .4), r.y + r.h * .45, 'up'); }, i * 90); }
      else { mk[k] = mk[k] === v ? '' : v; PSay.say({ lip: 'mkLip', blush: 'mkBlush', eye: 'mkEye', lash: 'mkLash', spark: 'mkSpark' }[k], true); }
      paintMk(); expr(pick([1, 3]), 1200); tone([880, 1175], .06, 'triangle', .1); const r = pRel(root, doll); pFloat(root, '✨', r.x + r.w / 2, r.y + r.h * .5, 'up'); pTick(me); }));
    /* khuôn mặt thật của bé: ảnh chỉ lưu trong máy (bộ nhớ của app), không gửi đi đâu */
    let d0, face, fimg; const fb = $('.sfacebar', root); let F = store.get('salonFaceT', { x: 0, y: 0, s: 100 });
    const showFace = () => { d0 = $$('.sdoll', box)[0]; face = $('.sface', d0); fimg = $('img', face); const d = store.get('salonFace', ''); d0.classList.toggle('hasface', !!d); if (d) fimg.src = d; fimg.style.transform = `translate(${F.x}%,${F.y}%) scale(${F.s / 100})`; $('.sfzoom', root).value = F.s; };
    const editFace = on => { d0.classList.toggle('fedit', on); fb.classList.toggle('on', on); };
    pTap($('.slface', root), () => { if (store.get('salonFace', '')) editFace(!d0.classList.contains('fedit')); else $('.sffile', root).click(); });
    $('.sffile', root).onchange = e => { const f = e.target.files[0]; if (!f) return; const im = new Image(); im.onload = () => { const c = document.createElement('canvas'), k = Math.min(1, 640 / Math.max(im.width, im.height)); c.width = im.width * k; c.height = im.height * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); try { store.set('salonFace', c.toDataURL('image/jpeg', .85)); } catch (_) { toast('Ảnh lớn quá, thử ảnh khác nhé'); } F = { x: 0, y: 0, s: 200 }; store.set('salonFaceT', F); showFace(); editFace(true);
      Voice.say('Kéo ảnh cho khuôn mặt nằm gọn trong khung, rồi bấm xong nhé!'); URL.revokeObjectURL(im.src); }; im.src = URL.createObjectURL(f); e.target.value = ''; };
    let fd = null; const faceEv = () => { face.addEventListener('pointerdown', e => { if (!d0.classList.contains('fedit')) return; e.stopPropagation(); fd = [e.clientX, e.clientY, F.x, F.y]; face.setPointerCapture(e.pointerId); });
    face.addEventListener('pointermove', e => { if (!fd) return; const r = face.getBoundingClientRect(); F.x = fd[2] + (e.clientX - fd[0]) / r.width * 100 / (F.s / 100); F.y = fd[3] + (e.clientY - fd[1]) / r.height * 100 / (F.s / 100); showFace(); });
    face.addEventListener('pointerup', () => { if (fd) { fd = null; store.set('salonFaceT', F); } }); };
    $('.sfzoom', root).oninput = e => { F.s = +e.target.value; showFace(); store.set('salonFaceT', F); };
    pTap($('.sfdone', root), () => { editFace(false); store.set('salonFaceT', F); expr(1); PSay.say('slStyle', true); });
    pTap($('.sfdel', root), () => { store.set('salonFace', ''); editFace(false); showFace(); });
    const build = () => { mkDolls(); layout(); showFace(); faceEv(); for (let i = nD - 1; i >= 0; i--) { sel(i); paint(); paintMk(1); } $('.slppl span', root).textContent = ['🧒', '👭', '👨‍👩‍👧'][nD - 1]; };
    $$('.slppl button', root).forEach(b => pTap(b, () => { const n = Math.min(3, Math.max(1, nD + +b.dataset.p)); if (n === nD) { sfx.boing(); return; } nD = n; store.set('salonN', nD); build(); sfx.pop(); if (+b.dataset.p > 0) { pop(); Voice.say('Có thêm bạn đến tiệm tóc rồi!'); } }));
    const ro = new ResizeObserver(() => alive(tok) && layout()); ro.observe(box);
    build(); PSay.say('slOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.sltool', root), $('.sdoll', box)), 1500);
    $('#hintBtn').onclick = () => Hand.tap($$('.slw', root)[rnd(0, 15)]);
  } });

/* =====================================================================
   THẾ GIỚI NÀNG TIÊN CÁ
   ===================================================================== */
const MR = 'gfx/mer/';
const mrFrames = (p, ks) => ks.map(k => `${MR}${p}-${k}.webp`).join(',');
const MR_FR = {
  na: mrFrames('cswim', ['00', '01', '02', '03', '10', '11', '12', '13', '20', '21', '22', '23', '30', '31', '32', '33']),
  dolphin: mrFrames('pals', ['00', '01', '02', '03']), ride: mrFrames('pals', ['10', '11', '12', '13']),
  turtle: mrFrames('baby', ['20', '21', '22', '23', '30', '31', '32', '33']), puffer: mrFrames('fr2', ['00', '01', '02', '03']),
  seahorse: mrFrames('fr2', ['20', '21', '22', '23']), crab: mrFrames('mn1', ['20', '21', '22', '23']), jelly: mrFrames('mn1', ['10', '11', '12', '13'])
};
const MR_PALS = [['na', 'Tiên cá Na'], ['ride', 'Na cưỡi cá heo'], ['dolphin', 'Cá heo'], ['turtle', 'Rùa biển'], ['puffer', 'Cá nóc'], ['seahorse', 'Cá ngựa'],
  ['crab', 'Bạn cua'], ['jelly', 'Sứa'], ['clown', 'Cá hề', 'baby-12'], ['octo', 'Bạch tuộc', 'baby-13'], ['baby', 'Rùa con', 'baby-11'], ['crusty', 'Ông ốc mượn hồn', 'crusty-00']];
const MR_DECOR = [['00', 'bed'], ['01', 'sofa'], ['02', ''], ['03', ''], ['10', ''], ['11', ''], ['12', 'mirror'], ['13', ''], ['20', 'swing'], ['21', 'slide'], ['22', ''], ['23', 'chest'], ['30', ''], ['31', ''], ['32', ''], ['33', '']];
const MR_ITEMS = [['00', 'pearl'], ['01', 'pearl'], ['02', 'shell'], ['20', 'star'], ['23', 'key'], ['03', 'box'], ['33', 'gift']];
const MR_BG = ['reef', 'palace', 'kelp', 'castle', 'lagoon', 'room-palace', 'dolphin'];
MR_PALS.forEach(p => { PLAY_SAY['mr_' + p[0]] = ['Chào Na! Mình là ' + p[1].toLowerCase() + ' đây!']; });
Object.assign(PLAY_SAY, {
  mrOpen: ['Chào mừng Na đến thế giới dưới đáy biển! Cùng nàng tiên cá trang trí lâu đài và chơi với các bạn nhé!'],
  mrBg: ['Mình bơi đến nơi mới nào!', 'Ôi, chỗ này đẹp quá!'],
  mrBed: ['Nằm trên giường vỏ sò êm quá! Chúc ngủ ngon!'], mrSwing: ['Đu đưa, đu đưa! Vui quá!'], mrSlide: ['Trượt nào! Vèo!'],
  mrChest: ['Thêm ngọc trai vào rương báu nào!'], mrOpenBox: ['Rương báu mở ra rồi! Nhiều ngọc trai quá!'], mrGift: ['Quà bất ngờ nè!'],
  mrMirror: ['Soi gương nào! Ai mà xinh thế nhỉ?'], mrBubble: ['Bong bóng bay lên kìa!'], mrSofa: ['Ngồi nghỉ một chút nhé!']
});
act({ id: 'mermaid', zone: 'P', brain: 'R', ic: '🧜‍♀️', name: 'Thế giới tiên cá', sub: 'Lâu đài dưới biển, cá heo, rùa biển',
  run() {
    const me = this; let bgi = 0;
    const palHtml = p => p[2] ? `<img class="mrimg" src="${MR}${p[2]}.webp" alt="" draggable="false">` : `<img class="mrimg mfr" src="${MR_FR[p[0]].split(',')[0]}" data-fr="${MR_FR[p[0]]}" alt="" draggable="false">`;
    const { tok, root } = pStage(me, '🧜‍♀️', 'Kéo các bạn dưới biển và đồ trang trí vào lâu đài. Đặt bạn lên xích đu, cầu trượt, giường vỏ sò. Chạm rương báu và hộp quà. Chạm nút sóng để đổi cảnh.', 'mermaid',
      `<div class="mrbubs">${Array.from({ length: 12 }, (_, i) => `<i style="left:${rnd(2, 98)}%;animation-delay:-${rnd(0, 80) / 10}s;animation-duration:${rnd(60, 110) / 10}s;scale:${rnd(4, 12) / 10}"></i>`).join('')}</div>
      <div class="mrtray mrpals">${MR_PALS.map((p, i) => `<div class="psp mrp" data-i="${i}">${palHtml(p).replace('mfr', '')}</div>`).join('')}</div>
      <div class="mrtray mrdec">${MR_DECOR.map(d => `<div class="psp mrd" data-d="${d[0]}"><img src="${MR}decor-${d[0]}.webp" alt="" draggable="false"></div>`).join('')}
        ${MR_ITEMS.map(d => `<div class="psp mri" data-d="${d[0]}"><img src="${MR}items-${d[0]}.webp" alt="" draggable="false"></div>`).join('')}</div>
      <button class="mrbg">🌊</button>`);
    const setBg = () => { root.style.backgroundImage = `url(${MR}bg-${MR_BG[bgi]}.webp)`; };
    setBg();
    pTap($('.mrbg', root), () => { bgi = (bgi + 1) % MR_BG.length; root.classList.remove('mrfade'); void root.offsetWidth; root.classList.add('mrfade'); setTimeout(setBg, 250); sfx.splash(); PSay.say('mrBg', true); pTick(me); });
    /* hoạt hình từng khung cho các bạn biết bơi */
    const anim = setInterval(() => { if (!root.isConnected) return clearInterval(anim);
      $$('img.mfr', root).forEach(im => { const L = im.dataset.fr.split(','); im._f = ((im._f || 0) + 1) % L.length; im.src = L[im._f]; }); }, 110);
    $$('img.mfr', root).forEach(im => im.classList.remove('mfr'));
    /* tải trước các khung hình */
    Object.values(MR_FR).join(',').split(',').forEach(u => { const i = new Image(); i.src = u; });
    const onPal = (el, z, x, y) => {
      el.classList.remove('mrsit', 'mrswing', 'mrsleep');
      if (!z) return; const t = z.dataset.z;
      if (t === 'bed') { pOn(el, root, z, .5, .35); el.classList.add('mrsleep'); pFloat(root, '💤', x, y - 30, 'up'); PSay.say('mrBed', true); }
      else if (t === 'swing') { pOn(el, root, z, .5, .55); el.classList.add('mrswing'); PSay.say('mrSwing', true); }
      else if (t === 'slide') { const zr = pRel(root, z); el.style.transition = 'left 1s ease-in, top 1s ease-in'; pPut(el, root, zr.x + zr.w * .2, zr.y + zr.h * .2);
        requestAnimationFrame(() => pPut(el, root, zr.x + zr.w * .95, zr.y + zr.h * .9)); setTimeout(() => el.style.transition = '', 1050); tone([900, 700, 500, 300], .08, 'sine', .12); PSay.say('mrSlide', true); }
      else if (t === 'sofa') { pOn(el, root, z, .5, .3); el.classList.add('mrsit'); PSay.say('mrSofa'); }
      else if (t === 'mirror') { PSay.say('mrMirror', true); pFloat(root, '💖', x, y - 20, 'up'); }
      else return; sfx.boing(); pTick(me);
    };
    const palOpt = { drop: onPal };
    const mkPal = (i, x, y) => { const p = MR_PALS[i]; const el = pItem(root, palHtml(p), x, y, 'char mrpal', { k: 'pal', role: 'mer_' + p[0] }); pDrag(el, root, palOpt);
      el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); PSay.say('mr_' + p[0], true); const r = pRel(root, el);
        for (let k = 0; k < 4; k++) setTimeout(() => pFloat(root, '🫧', r.x + r.w / 2 + rnd(-20, 20), r.y, 'up'), k * 100); sfx.pop(); }); return el; };
    $$('.mrp', root).forEach(sp => pSpawner(sp, root, s => { const i = +s.dataset.i; PSay.say('mr_' + MR_PALS[i][0], true);
      const el = pItem(root, palHtml(MR_PALS[i]), 0, 0, 'char mrpal', { k: 'pal', role: 'mer_' + MR_PALS[i][0] });
      el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); PSay.say('mr_' + MR_PALS[i][0], true); sfx.pop(); }); return el; }, palOpt));
    const decOpt = { drop: (el, z, x, y) => {
      if (el.dataset.it === 'pearl' && z && z.dataset.z === 'chest') { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); pFloat(root, '✨', x, y, 'up'); sfx.ok(); PSay.say('mrChest', true); pTick(me); return; }
      sfx.pop(); pTick(me); } };
    $$('.mrd', root).forEach(sp => pSpawner(sp, root, s => { const d = MR_DECOR.find(q => q[0] === s.dataset.d); const el = pItem(root, s.innerHTML, 0, 0, 'mrdeco', d[1] ? { z: d[1] } : {}); return el; }, decOpt));
    $$('.mri', root).forEach(sp => pSpawner(sp, root, s => { const d = MR_ITEMS.find(q => q[0] === s.dataset.d); const el = pItem(root, s.innerHTML, 0, 0, 'small mritem', { it: d[1] });
      if (d[1] === 'box') pTap(el, () => {}) || el.addEventListener('click', () => { if (el._open) return; el._open = 1; el.innerHTML = `<img src="${MR}items-10.webp" alt="" draggable="false">`; tone([523, 659, 784, 1047], .1, 'triangle', .14);
        PSay.say('mrOpenBox', true); const r = pRel(root, el); for (let k = 0; k < 4; k++) setTimeout(() => { const p = pItem(root, `<img src="${MR}items-0${k % 2}.webp" alt="" draggable="false">`, (r.x + r.w / 2) / r.W * 100 + rnd(-8, 8), (r.y) / r.H * 100 - rnd(4, 12), 'small mritem', { it: 'pearl' }); pDrag(p, root, decOpt); }, k * 150); pTick(me); });
      if (d[1] === 'gift') el.addEventListener('click', () => { el.classList.add('pgone'); setTimeout(() => el.remove(), 350); Confetti.burst(innerWidth / 2, innerHeight / 2, 24); PSay.say('mrGift', true);
        const r = pRel(root, el); setTimeout(() => { const k = pick([3, 6, 9, 11]); const p = mkPal(k, r.x / r.W * 100, r.y / r.H * 100); p.classList.add('pwave'); }, 300); pTick(me); });
      return el; }, decOpt));
    /* cảnh ban đầu */
    const d0 = pItem(root, `<img src="${MR}decor-00.webp" alt="" draggable="false">`, 66, 48, 'mrdeco', { z: 'bed' }); pDrag(d0, root, decOpt);
    const d1 = pItem(root, `<img src="${MR}decor-20.webp" alt="" draggable="false">`, 40, 30, 'mrdeco', { z: 'swing' }); pDrag(d1, root, decOpt);
    const d2 = pItem(root, `<img src="${MR}decor-23.webp" alt="" draggable="false">`, 16, 58, 'mrdeco', { z: 'chest' }); pDrag(d2, root, decOpt);
    mkPal(0, 22, 26); mkPal(2, 56, 14); mkPal(3, 74, 26);
    /* cá heo bơi ngang qua */
    const swim = setInterval(() => { if (!root.isConnected) return clearInterval(swim); if (Math.random() < .5) return;
      const f = document.createElement('div'); f.className = 'mrswim'; const k = pick(['dolphin', 'turtle', 'puffer']);
      f.innerHTML = `<img class="mfr" src="${MR_FR[k].split(',')[0]}" data-fr="${MR_FR[k]}" alt="">`; f.style.top = rnd(8, 40) + '%'; root.appendChild(f); setTimeout(() => f.remove(), 12000); }, 7000);
    root.addEventListener('pointerdown', e => { if (e.target !== root && !e.target.closest('.mrbubs')) return; const r = root.getBoundingClientRect();
      for (let k = 0; k < 5; k++) setTimeout(() => pFloat(root, '🫧', e.clientX - r.left + rnd(-20, 20), e.clientY - r.top, 'up'), k * 90); sfx.pop(); PSay.say('mrBubble'); });
    PSay.say('mrOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.mrp', root), d1), 1500);
    $('#hintBtn').onclick = () => Hand.drag($$('.mrp', root)[1], d0);
  } });

/* =====================================================================
   LỚP MẪU GIÁO CỦA NA
   ===================================================================== */
const KG_LET = 'A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y'.split(' ');
const KG_ITEMS = [['ban', '🪑'], ['ghe', '🪑'], ['butsap', '🖍️'], ['sach', '📖'], ['khoi', '🧩'], ['dan', '🎹'], ['trong', '🥁'], ['bang', '📝'],
  ['tranh', '🖼️'], ['cap', '🎒'], ['chau', '🪴'], ['diacau', '🌍'], ['tham', '🟣'], ['bat', '🍚'], ['goi', '🛏️'], ['dongho', '🕰️']];
KG_LET.forEach(l => { PLAY_SAY['kg_' + l] = ['Chữ ' + l + '!']; });
Object.assign(PLAY_SAY, {
  kgOpen: ['Chào mừng Na đến lớp mẫu giáo! Cô giáo và các bạn đang chờ Na đó!'],
  kgLetters: ['Cả lớp cùng học chữ nào! Na chạm vào bảng để đổi chữ nhé.'], kgSing: ['Cả lớp cùng hát nào!'],
  kgGym: ['Tập thể dục nào! Một, hai, ba, bốn!'], kgLunch: ['Đến giờ ăn trưa rồi! Na kéo bát cơm mời các bạn nhé.'],
  kgNap: ['Giờ ngủ trưa rồi. Các bạn ngủ ngoan nhé. Khò khò…'], kgWake: ['Reng reng! Dậy thôi các bạn ơi!'],
  kgPlay: ['Chơi cùng nhau vui quá!', 'Mình chơi xếp hình nhé!', 'Bạn ơi, chơi với tớ đi!', 'Đồ chơi của lớp mình nhiều ghê!'],
  kgDraw: ['Na vẽ lên bảng nhé! Chọn màu phấn rồi vẽ thật đẹp!'], kgEat: ['Cảm ơn Na! Cơm ngon quá!'], kgGood: ['Giỏi lắm, cô khen cả lớp!']
});
act({ id: 'school', zone: 'P', brain: 'LR', ic: '🏫', name: 'Lớp mẫu giáo', sub: 'Học chữ, hát, vẽ, ăn trưa, ngủ trưa',
  run() {
    const me = this; let li = 0, mode = 'letters';
    const KID = [['cogiao', 'teacher'], ['bin'], ['su'], ['tun'], ['na'], ['mit']];
    const kidHtml = k => k[0] === 'na' ? naImg('dung', 'kgna') : k[0] === 'mit' ? pmit() : pPplHtml(PPL.find(p => p[0] === k[0]));
    const { tok, root } = pStage(me, '🏫', 'Chạm các nút trên bảng: Học chữ, Hát, Thể dục, Vẽ, Ăn trưa, Ngủ trưa. Kéo các bạn và đồ dùng khắp lớp. Mọi thứ đều phóng to thu nhỏ được.', 'school',
      `<div class="kgwall"><div class="kgwin"></div><div class="kgwin r"></div></div><div class="kgfloor"></div>
      <div class="kgboard" data-z="board"><div class="kgletter">A</div><canvas class="kgcv"></canvas></div>
      <div class="kgbtns">${[['letters', '🔤'], ['sing', '🎵'], ['gym', '🤸'], ['draw', '🖍️'], ['lunch', '🍚'], ['nap', '😴']].map(b => `<button data-m="${b[0]}">${b[1]}</button>`).join('')}</div>
      <div class="kgchalk">${['#ffffff', '#ffd166', '#ef476f', '#06d6a0', '#4cc9f0', '#c77dff'].map(c => `<i data-c="${c}" style="background:${c}"></i>`).join('')}<b data-clr>🧽</b></div>
      <div class="kgitems">${KG_ITEMS.map(t => `<div class="psp kgi" data-k="${t[0]}">${pG('kg-' + t[0], t[1])}</div>`).join('')}</div><div class="kgkids">${Array.from({ length: 16 }, (_, i) => `<div class="psp kgk" data-k="${i + 1}">${pG('kb-' + (i + 1), '🧒')}</div>`).join('')}</div><button class="kgkb">🧸<small>Bạn & đồ chơi</small></button><div class="kgdark"></div>`);
    if (window.gBg && gBg('bg-class')) root.classList.add('kgbg');
    const kOpt = { drop: (el, z, x, y) => { if (el.dataset.k === 'food' && z && z.dataset.z === 'who') { el.classList.add('eaten'); setTimeout(() => el.remove(), 700); pFloat(root, '😋', x, y - 20, 'up'); PSay.say('kgEat', true); pTick(me); } } };
    root.pplOpt = kOpt;
    pTap($('.kgkb', root), () => { $('.kgkids', root).classList.toggle('on'); sfx.flip(); });
    $('.kgkids', root).addEventListener('pointerdown', e => e.stopPropagation());
    $$('.kgk', root).forEach(sp => pSpawner(sp, root, s => { $('.kgkids', root).classList.remove('on'); const el = pItem(root, s.innerHTML, 0, 0, 'char kgplay', { k: 'char', z: 'who', role: 'kid' });
      el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); tone([523 + rnd(0, 5) * 60, 784], .08, 'triangle', .1); PSay.say('kgPlay'); }); PSay.say('kgPlay', true); return el; }, kOpt));
    KID.forEach((k, i) => { const el = pItem(root, kidHtml(k), i === 0 ? 62 : 12 + i * 13, i === 0 ? 30 : 58 + (i % 2) * 6, 'char ppl kgkid' + (i === 0 ? ' kgteach' : ''), { k: 'char', z: 'who', role: k[0] });
      pDrag(el, root, kOpt); el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); sfx.boing(); if (k[0] !== 'na' && k[0] !== 'mit') PSay.say('ppl_' + k[0], true); }); });
    $$('.kgi', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, s.dataset.k === 'bat' ? 'small' : '', s.dataset.k === 'bat' ? { k: 'food' } : {}), kOpt));
    /* bảng: chữ cái hoặc vẽ phấn */
    const cv = $('.kgcv', root), ctx = cv.getContext('2d'); let col = '#ffffff';
    const fitCv = () => { const r = cv.getBoundingClientRect(); if (!r.width) return; const img = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null; cv.width = r.width; cv.height = r.height; img && ctx.putImageData(img, 0, 0); };
    setTimeout(fitCv, 50);
    let drawing = false, lx = 0, ly = 0;
    cv.addEventListener('pointerdown', e => { if (mode !== 'draw') return; e.stopPropagation(); drawing = true; const r = cv.getBoundingClientRect(); lx = e.clientX - r.left; ly = e.clientY - r.top; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!drawing) return; const r = cv.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
      ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke(); lx = x; ly = y; });
    cv.addEventListener('pointerup', () => { if (drawing) { drawing = false; pTick(me); } });
    $$('.kgchalk i', root).forEach(c => pTap(c, () => { col = c.dataset.c; sfx.tick(); $$('.kgchalk i', root).forEach(q => q.classList.toggle('on', q === c)); }));
    pTap($('[data-clr]', root), () => { ctx.clearRect(0, 0, cv.width, cv.height); sfx.splash(); });
    const letter = $('.kgletter', root);
    pTap($('.kgboard', root), () => { if (mode !== 'letters') return; li = (li + 1) % KG_LET.length; letter.textContent = KG_LET[li]; letter.classList.remove('kgpop'); void letter.offsetWidth; letter.classList.add('kgpop');
      PSay.say('kg_' + KG_LET[li], true); const t = $('.kgteach', root); t && (t.classList.remove('pwave'), void t.offsetWidth, t.classList.add('pwave')); pTick(me); });
    const kids = () => $$('.pi.char', root);
    const setMode = m => {
      mode = m; root.dataset.mode = m; root.classList.remove('kgnap'); kids().forEach(k => k.classList.remove('lying'));
      if (m === 'letters') { letter.textContent = KG_LET[li]; PSay.say('kgLetters', true); }
      if (m === 'draw') { fitCv(); PSay.say('kgDraw', true); }
      if (m === 'sing') { PSay.say('kgSing', true); root.classList.add('pksing'); const M = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523];
        M.forEach((f, i) => setTimeout(() => { if (!alive(tok)) return; note(f, .3, .12); const c = kids()[i % Math.max(1, kids().length)]; if (c) { const r = pRel(root, c); pFloat(root, pick(['🎵', '🎶']), r.x + r.w / 2, r.y, 'up'); } }, 1500 + i * 380));
        setTimeout(() => { root.classList.remove('pksing'); alive(tok) && PSay.say('kgGood', true); }, 1500 + M.length * 380 + 300); }
      if (m === 'gym') { PSay.say('kgGym', true); for (let b = 0; b < 8; b++) setTimeout(() => { if (!alive(tok)) return; tone([b % 2 ? 660 : 880], .06, 'square', .06);
        kids().forEach(k => { k.classList.remove('phop'); void k.offsetWidth; k.classList.add('phop'); }); }, 1800 + b * 650); }
      if (m === 'lunch') { PSay.say('kgLunch', true); for (let i = 0; i < 5; i++) { const el = pItem(root, pG('kg-bat', '🍚'), 30 + i * 9, 82, 'small', { k: 'food' }); pDrag(el, root, kOpt); } }
      if (m === 'nap') { root.classList.add('kgnap'); kids().filter(k => !k.classList.contains('kgteach')).forEach(k => k.classList.add('lying')); PSay.say('kgNap', true);
        [392, 330, 349, 294].forEach((f, i) => setTimeout(() => note(f, .8, .08), i * 700));
        setTimeout(() => { if (!alive(tok) || mode !== 'nap') return; root.classList.remove('kgnap'); kids().forEach(k => k.classList.remove('lying')); tone([1000, 1300, 1000, 1300], .08, 'square', .06); PSay.say('kgWake', true); mode = 'letters'; root.dataset.mode = 'letters'; }, 12000); }
      $$('.kgbtns button', root).forEach(b => b.classList.toggle('on', b.dataset.m === m)); pTick(me);
    };
    $$('.kgbtns button', root).forEach(b => pTap(b, () => { sfx.flip(); setMode(b.dataset.m); }));
    root.dataset.mode = 'letters'; PSay.say('kgOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('.kgboard', root)), 1600);
    $('#hintBtn').onclick = () => Hand.tap($$('.kgbtns button', root)[rnd(0, 5)]);
  } });

Object.assign(NARR, {
  salon: 'Tiệm tóc của Na! Na chọn kiểu tóc, nhuộm màu thật đẹp, rồi dùng lược, máy sấy, kéo và máy uốn làm tóc cho bạn nhỏ. Đừng quên cài nơ và vương miện nhé!',
  mermaid: 'Thế giới nàng tiên cá dưới đáy biển! Na kéo cá heo, rùa biển và các bạn nhỏ vào lâu đài, cho các bạn chơi xích đu, cầu trượt, và mở rương báu nhé.',
  school: 'Lớp mẫu giáo của Na! Cô giáo và các bạn cùng học chữ, hát, tập thể dục, vẽ tranh, ăn trưa và ngủ trưa. Na chọn hoạt động trên bảng nhé.'
});
window.EXTRA_SAY = (window.EXTRA_SAY || []).concat(['Có thêm bạn đến tiệm tóc rồi!']);
