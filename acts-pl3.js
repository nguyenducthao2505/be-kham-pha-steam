/* ==== Phòng chơi của Na (phần 3) ====
   Bạn bè - hàng xóm - các nghề (khay nhân vật dùng chung cho mọi trò), Siêu thị của Na, Picnic cuối tuần. */
'use strict';

const pG = (k, e) => (window.GFX_P || []).includes(k) ? `<img class="pimg" src="gfx/p/${k}.webp" alt="" draggable="false">` : e;
const pSL = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Nhân vật: nghề nghiệp, bạn bè, hàng xóm ---------- */
const PPL = [
  ['bacsi', '👩‍⚕️', 'Cô bác sĩ', 'Chào Na! Cô là bác sĩ, cô khám bệnh cho mọi người.'],
  ['cogiao', '👩‍🏫', 'Cô giáo', 'Chào Na! Cô là cô giáo, cô dạy các bạn đọc và viết.'],
  ['congan', '👮', 'Chú công an', 'Chú là công an, chú giữ cho mọi người được an toàn.'],
  ['cuuhoa', '🧑‍🚒', 'Chú lính cứu hỏa', 'Chú là lính cứu hỏa, chú dập lửa và cứu người.'],
  ['nongdan', '👨‍🌾', 'Bác nông dân', 'Bác là nông dân, bác trồng lúa, trồng rau.'],
  ['daubep', '🧑‍🍳', 'Chú đầu bếp', 'Chú là đầu bếp, chú nấu nhiều món ngon lắm.'],
  ['banhang', '💁‍♀️', 'Cô bán hàng', 'Cô là cô bán hàng ở siêu thị, Na cần gì cứ hỏi cô nhé.'],
  ['duathu', '🧑‍💼', 'Chú đưa thư', 'Chú là chú đưa thư, chú mang thư đến từng nhà.'],
  ['thoxay', '👷', 'Chú thợ xây', 'Chú là thợ xây, chú xây những ngôi nhà thật cao.'],
  ['phicong', '🧑‍✈️', 'Chị phi công', 'Chị là phi công, chị lái máy bay bay trên bầu trời.'],
  ['bin', '🧒', 'Bạn Bin', 'Chào Na! Tớ là Bin, mình chơi cùng nhau nhé!'],
  ['su', '👱‍♀️', 'Bạn Su', 'Na ơi, tớ là Su đây! Mình làm bạn nhé!'],
  ['tun', '👦', 'Bạn Tũn', 'Tớ là Tũn! Lát nữa mình đá bóng nhé!'],
  ['batu', '👵', 'Bà Tư hàng xóm', 'Bà là bà Tư hàng xóm đây. Cháu Na ngoan quá!'],
  ['ongsau', '👴', 'Ông Sáu hàng xóm', 'Ông Sáu chào cháu Na nhé!'],
  ['colan', '👩‍🍼', 'Cô Lan hàng xóm', 'Cô Lan với em bé sang chơi với Na nè!']
];
const pPplHtml = p => `<span class="pplp">${pG('ng-' + p[0], p[1])}</span>`;
PPL.forEach(p => { PLAY_SAY['ppl_' + p[0]] = [p[3]]; });

/* Khay "Bạn bè" ở góc mỗi trò chơi: kéo nhân vật vào cảnh, chạm vào để nghe chào */
function pPplTalk(el) {
  el.addEventListener('pointerdown', e => { el._dn = [e.clientX, e.clientY]; }, true);
  el.addEventListener('click', e => {
    if (e.target.closest('.prz') || !el._dn || Math.hypot(e.clientX - el._dn[0], e.clientY - el._dn[1]) > 8) return;
    el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); sfx.boing(); PSay.say('ppl_' + el.dataset.ppl, true);
  });
}
function pPeople(root) {
  if (root.querySelector('.pplb')) return;
  const b = document.createElement('button'); b.className = 'pplb'; b.innerHTML = '👫<small>Bạn bè</small>';
  const t = document.createElement('div'); t.className = 'pplt';
  t.innerHTML = PPL.map(p => `<div class="psp pplsp" data-ppl="${p[0]}" title="${p[2]}">${pPplHtml(p)}<small>${p[2]}</small></div>`).join('');
  root.append(b, t);
  pTap(b, () => { t.classList.toggle('on'); b.classList.toggle('on'); sfx.flip(); });
  t.addEventListener('pointerdown', e => e.stopPropagation());
  $$('.pplsp', t).forEach(sp => pSpawner(sp, root, s => {
    const p = PPL.find(q => q[0] === s.dataset.ppl); const el = pItem(root, pPplHtml(p), 0, 0, 'char ppl', { k: 'char', z: 'who', ppl: p[0] });
    pPplTalk(el); PSay.say('ppl_' + p[0], true); setTimeout(() => { t.classList.remove('on'); b.classList.remove('on'); }, 150);
    return el;
  }, root.pplOpt || { drop: (el, z) => { if (z && /sofa|mat|seat/.test(z.dataset.z)) el.classList.add('sitting'); else el.classList.remove('sitting'); sfx.boing(); } }));
}

/* =====================================================================
   SIÊU THỊ CỦA NA — bày hàng, khách tự chọn, Na tính tiền
   ===================================================================== */
const SGOODS = [
  ['sua', '🥛', 'sữa tươi', 8], ['banhquy', '🍪', 'bánh quy', 12], ['nuoccam', '🧃', 'nước cam', 10], ['mi', '🍜', 'mì gói', 5],
  ['tao', '🍎', 'táo', 10], ['chuoi', '🍌', 'chuối', 8], ['banhmi', '🍞', 'bánh mì', 6], ['trung', '🥚', 'trứng', 4],
  ['phomai', '🧀', 'phô mai', 15], ['carot', '🥕', 'cà rốt', 5], ['bongcai', '🥦', 'súp lơ', 9], ['cachua', '🍅', 'cà chua', 6],
  ['dau', '🍓', 'dâu tây', 20], ['duahau', '🍉', 'dưa hấu', 25], ['kem', '🍦', 'kem', 7], ['ngo', '🌽', 'ngô', 5],
  ['nuocngot', '🥤', 'nước ngọt', 10], ['nuoc', '💧', 'nước lọc', 6], ['suachua', '🍨', 'sữa chua', 7],
  ['gao', '🌾', 'gạo', 30], ['nuocmam', '🍶', 'nước mắm', 20], ['dauan', '🫗', 'dầu ăn', 25], ['raumuong', '🥬', 'rau muống', 5],
  ['thanhlong', '🐉', 'thanh long', 15], ['thit', '🥩', 'thịt', 40], ['ca', '🐟', 'cá', 35], ['banhgao', '🍘', 'bánh gạo', 12],
  ['keo', '🍬', 'kẹo', 10], ['matong', '🍯', 'mật ong', 45], ['daugoi', '🧴', 'dầu gội', 30], ['kemdr', '🪥', 'kem đánh răng', 18],
  ['giay', '🧻', 'giấy vệ sinh', 15], ['hoa', '💐', 'bó hoa', 20]
];
const sgHtml = g => pG('sg-' + g[0], g[1]);
SGOODS.forEach(g => { PLAY_SAY['sw_' + g[0]] = ['Cho mình mua ' + g[2] + ' nhé!']; PLAY_SAY['sn_' + g[0]] = ['Hết ' + g[2] + ' rồi! Na bày thêm ' + g[2] + ' lên kệ nhé!']; });
Object.assign(PLAY_SAY, {
  sOpen: ['Siêu thị của Na mở cửa rồi! Na mở thùng hàng và bày lên kệ nhé!'],
  sBox: ['Thùng hàng mới về! Na bày lên kệ nào!', 'Nhiều hàng quá! Xếp lên kệ cho đẹp nhé!'],
  sShelf: ['Kệ hàng đẹp quá!', 'Xếp gọn gàng ghê!'],
  sCome: ['Có khách vào siêu thị kìa!', 'Xin chào quý khách!'],
  sPick: ['Lấy cái này!', 'Ngon quá, mua cái này!'],
  sQueue: ['Na ơi, tính tiền giúp nhé!', 'Na kéo từng món qua máy quét nhé!'],
  sBeep: ['Tít!'],
  sPaid: ['Cảm ơn Na! Hẹn gặp lại nhé!', 'Siêu thị của Na tuyệt quá! Cảm ơn nhé!', 'Cảm ơn cháu, lần sau bà lại đến!'],
  sClean: ['Lau sàn cho sạch nào!'],
  sDeliver: ['Hàng mới về rồi! Chú xếp giúp Na vài món nhé!', 'Giao hàng đây! Siêu thị của Na đông khách quá!'],
  sDeliverDone: ['Còn một thùng nữa, Na mở ra xếp lên kệ nhé!']
});

act({ id: 'super', zone: 'P', brain: 'LR', ic: '🛒', name: 'Siêu thị của Na', sub: 'Bày hàng, đón khách, tính tiền',
  run() {
    const me = this;
    const shelf = (n, cls) => `<div class="sshelf ${cls}">${pG(cls === 's3' ? 'sm-ke3' : 'shelf', '')}<div class="sslots">${Array.from({ length: n }, () => '<div class="sslot" data-z="slot"></div>').join('')}</div></div>`;
    const { tok, root } = pStage(me, '🛒', 'Chạm thùng hàng để mở, kéo hàng lên kệ. Khách tự chọn đồ rồi ra quầy: Na kéo từng món qua máy quét để tính tiền.', 'super',
      `<div class="sdoor"></div>${shelf(6, 's1')}${shelf(6, 's2')}<div class="sfridge" data-fr>${pG('sm-tumat', '')}<div class="sslots">${Array.from({ length: 4 }, () => '<div class="sslot" data-z="slot"></div>').join('')}</div></div>
      <button class="sfixb">🛠️</button><div class="sfix">${[['sm-ke3', 6], ['sm-kebanh', 6], ['sm-quaytraicay', 3], ['sm-tumat', 4], ['sm-pallet', 0]].map(f => `<div class="psp sfx" data-f="${f[0]}" data-n="${f[1]}">${pG(f[0], '🗄️')}</div>`).join('')}</div>
      <div class="scarton psp" data-box>${pG('carton', '📦')}</div><div class="scart">${pG('cart', '🛒')}</div><div class="sfridge2"></div>
      <div class="scounter">${pG('cashier', '')}<div class="sscr"><b>0</b><small>nghìn</small></div><div class="sscan" data-z="scan">🔦</div><div class="sbelt" data-belt></div><div class="sbag" data-z="bag">🛍️</div></div>`);
    let counterBusy = false, custN = 0;
    const slots = () => $$('.sslot', root);
    const onShelf = k => slots().find(s => s.dataset.has === k);
    const shelfKeys = () => slots().map(s => s.dataset.has).filter(Boolean);
    /* Hàng hóa kéo tự do; thả lên ô kệ thì nằm gọn vào ô */
    const gOpt = {
      start: el => { if (el._slot) { el._slot.dataset.has = ''; el._slot = null; } },
      drop: (el, z) => {
        if (z && z.dataset.z === 'slot' && !z.dataset.has) {
          el.style.transition = 'left .2s, top .2s'; pOn(el, root, z, .5, .55); setTimeout(() => el.style.transition = '', 220);
          z.dataset.has = el.dataset.g; el._slot = z; z.classList.add('sfill'); setTimeout(() => z.classList.remove('sfill'), 400);
          tone([700, 900], .05, 'triangle', .12); PSay.say('sShelf'); pTick(me);
        }
      }
    };
    const mkGood = (g, x, y) => { const el = pItem(root, sgHtml(g), x, y, 'small sgood', { k: 'good', g: g[0] }); pDrag(el, root, gOpt); return el; };
    pTap($('[data-box]', root), () => {
      const box = $('[data-box]', root); box.classList.remove('sopen'); void box.offsetWidth; box.classList.add('sopen'); sfx.boing(); PSay.say('sBox');
      const n = $$('.sgood', root).filter(e => !e._slot).length; if (n > 14) return;
      const b = pRel(root, box); const pool = [...SGOODS].sort(() => Math.random() - .5).slice(0, 6);
      pool.forEach((g, i) => setTimeout(() => { if (!alive(tok)) return; const el = mkGood(g, (b.x + b.w / 2) / b.W * 100 - 3, (b.y) / b.H * 100);
        el.classList.add('spop'); el.style.transition = 'left .5s cubic-bezier(.3,1.4,.6,1), top .5s cubic-bezier(.3,1.4,.6,1)';
        requestAnimationFrame(() => { el.style.left = (b.x / b.W * 100 + 2 + i * 6) + '%'; el.style.top = (b.y / b.H * 100 - 14 - (i % 2) * 8) + '%'; });
        setTimeout(() => el.style.transition = '', 520); sfx.pop(); }, i * 120));
    });
    /* bày sẵn vài món cho kệ khỏi trống */
    setTimeout(() => { if (!alive(tok)) return; slots().slice(0, 9).forEach((s, i) => { const el = mkGood(SGOODS[(i * 5) % SGOODS.length], 0, 0); pOn(el, root, s, .5, .55); s.dataset.has = el.dataset.g; el._slot = s; }); }, 60);

    /* ---- Khách hàng ---- */
    const FAM = [[pmit(), 'Mít'], ['👩', 'mẹ'], ['👨', 'ba']];
    async function walk(c, x, y, ms = 1600) {
      const cur = parseFloat(c.style.left); c.classList.toggle('flip', x > cur); c.classList.add('walk');
      c.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out`; c.style.left = x + '%'; c.style.top = y + '%';
      await pSL(ms + 30); c.classList.remove('walk');
    }
    function bubble(c, html) { let b = c.querySelector('.sbub'); if (!b) { b = document.createElement('div'); b.className = 'sbub'; c.appendChild(b); } b.innerHTML = html; return b; }
    async function customer() {
      custN++; const useP = Math.random() < .75; const p = useP ? pick(PPL) : null;
      const c = pItem(root, useP ? pPplHtml(p) : FAM[custN % 3][0], 104, 46, 'char scust fixed nosz', {});
      const basket = document.createElement('div'); basket.className = 'sbasket'; basket.innerHTML = pG('basket', '🧺'); c.appendChild(basket);
      PSay.say('sCome');
      const have = shelfKeys(); const want = [];
      while (want.length < 2 + (Math.random() < .4)) { const k = have.length && Math.random() < .75 ? pick(have) : pick(SGOODS)[0]; if (!want.includes(k)) want.push(k); }
      const got = [];
      for (const k of want) {
        if (!alive(tok)) return; const g = SGOODS.find(q => q[0] === k);
        bubble(c, sgHtml(g)); PSay.say('sw_' + k);
        let s = onShelf(k), waited = 0;
        if (!s) { await walk(c, rnd(10, 50), 46, 1400); bubble(c, sgHtml(g) + '<b>?</b>').classList.add('sask'); PSay.say('sn_' + k, true); }
        while (!s && waited < 14000) { await pSL(800); waited += 800; if (!alive(tok)) return; s = onShelf(k); }
        if (!s) continue;
        const sr = pRel(root, s); await walk(c, Math.max(0, Math.min(80, (sr.x + sr.w / 2) / sr.W * 100 - 4)), 46, 1300); if (!alive(tok)) return;
        s = onShelf(k) || s; const it = $$('.sgood', root).find(e => e._slot === s);
        if (it && s.dataset.has === k) { s.dataset.has = ''; it._slot = null; it.classList.add('sgrab'); setTimeout(() => it.remove(), 350);
          const m = document.createElement('i'); m.innerHTML = sgHtml(g); basket.appendChild(m); got.push(g); sfx.pop(); PSay.say('sPick'); }
        await pSL(400);
      }
      bubble(c, '').remove();
      if (!got.length) { await walk(c, 104, 46, 1800); c.remove(); return; }
      while (counterBusy) { await pSL(700); if (!alive(tok)) return; }
      counterBusy = true; { const cr = pRel(root, $('.scounter', root)); await walk(c, Math.max(0, Math.min(88, cr.x / cr.W * 100 - 9)), Math.max(10, Math.min(60, (cr.y + cr.h * .1) / cr.H * 100 - 12)), 1500); } if (!alive(tok)) return;
      PSay.say('sQueue', true); basket.innerHTML = pG('basket', '🧺');
      const belt = pRel(root, $('[data-belt]', root)); let total = 0, left = got.length; const scr = $('.sscr b', root); scr.textContent = '0';
      await new Promise(done => {
        got.forEach((g, i) => {
          const el = pItem(root, sgHtml(g), (belt.x + belt.w * (.1 + i * .28)) / belt.W * 100, (belt.y - belt.h * .2) / belt.H * 100, 'small sbuy', { k: 'buy' });
          pDrag(el, root, { drop: (e2, z) => {
            if (!z || !/scan|bag/.test(z.dataset.z) || e2._paid) return;
            e2._paid = 1; tone([1800], .09, 'square', .08); PSay.say('sBeep'); total += g[3]; scr.textContent = total; scr.parentNode.classList.remove('sblink'); void scr.offsetWidth; scr.parentNode.classList.add('sblink');
            const bag = pRel(root, $('[data-z=bag]', root)); e2.style.transition = 'left .4s, top .4s, opacity .4s'; e2.style.left = (bag.x / bag.W * 100) + '%'; e2.style.top = (bag.y / bag.H * 100) + '%'; e2.style.opacity = 0;
            setTimeout(() => e2.remove(), 420); pTick(me); if (--left === 0) done();
          } });
        });
        if (firstTime('super_scan')) setTimeout(() => { const b1 = $('.sbuy', root); b1 && alive(tok) && Hand.drag(b1, $('[data-z=scan]', root)); }, 900);
      });
      if (!alive(tok)) return;
      await pSL(400); for (let i = 0; i < 5; i++) setTimeout(() => pFloat(root, '🪙', pRel(root, c).x + 40 + rnd(-10, 30), pRel(root, c).y + 20, 'up'), i * 110);
      tone([1319, 1568, 2093], .08, 'triangle', .14); PSay.say('sPaid', true); c.classList.add('pwave'); basket.innerHTML = '🛍️';
      Confetti.burst(innerWidth * .7, innerHeight * .5, 12); addStar(1, me.brain);
      await pSL(900); counterBusy = false; await walk(c, 104, 46, 1800); c.remove();
    }
    /* người giao hàng mang thùng hàng tới, tự xếp vài món lên kệ */
    async function deliver() {
      const p = PPL.find(q => q[0] === pick(['duathu', 'thoxay', 'bin', 'nongdan']));
      const c = pItem(root, pPplHtml(p), -12, 46, 'char scust fixed nosz', {}); const bx = document.createElement('div'); bx.className = 'sbasket scarry'; bx.innerHTML = pG('carton', '📦'); c.appendChild(bx);
      PSay.say('sDeliver', true); await walk(c, 8, 46, 1800); if (!alive(tok)) return;
      const empty = slots().filter(s => !s.dataset.has).slice(0, 3);
      for (const s of empty) { const sr = pRel(root, s); await walk(c, Math.max(0, Math.min(80, (sr.x + sr.w / 2) / sr.W * 100 - 4)), 46, 900); if (!alive(tok)) return;
        if (s.dataset.has) continue; const g = pick(SGOODS); const el = mkGood(g, 0, 0); pOn(el, root, s, .5, .62); s.dataset.has = g[0]; el._slot = s; el.classList.add('spop'); sfx.pop(); await pSL(300); }
      bx.remove(); const box = pItem(root, pG('carton', '📦'), 2 + rnd(0, 10), 70, 'sbox', {}); pDrag(box, root, {});
      pClick(box, () => { box.classList.add('pgone'); setTimeout(() => box.remove(), 300); const b = pRel(root, box); SGOODS.slice().sort(() => Math.random() - .5).slice(0, 5).forEach((g, i) => setTimeout(() => { const el = mkGood(g, (b.x / b.W * 100) + i * 5, b.y / b.H * 100 - 12); el.classList.add('spop'); sfx.pop(); }, i * 120)); PSay.say('sBox'); });
      PSay.say('sDeliverDone'); await walk(c, -14, 46, 2000); c.remove();
    }
    let lastD = Date.now();
    let lastC = Date.now() + 4000;
    const loop = setInterval(() => {
      if (!alive(tok) || !root.isConnected) return clearInterval(loop);
      if ($$('.scust', root).length < 3 && shelfKeys().length && Date.now() - lastC > 9000) { lastC = Date.now(); customer(); }
      if (Date.now() - lastD > (shelfKeys().length < 6 ? 15000 : 32000)) { lastD = Date.now(); deliver(); }
    }, 1000);
    /* kệ, tủ, quầy kéo được, đổi cỡ được; hàng trên kệ đi theo kệ */
    const follow = sh => $$('.sgood', root).forEach(g => { if (g._slot && sh.contains(g._slot)) { pOn(g, root, g._slot, .5, .62); g.style.setProperty('--ps', getComputedStyle(sh).getPropertyValue('--ps') || 1); } });
    setTimeout(() => alive(tok) && pFreeAll(['.sshelf.s1', '.sshelf.s2', '.sfridge', '.scounter', '.scart'].map(q => $(q, root)), root,
      { move: el => follow(el), drop: el => follow(el), start: el => follow(el) }), 150);
    root.addEventListener('presize', e => follow(e.target));
    const fixOpt = { move: el => follow(el), drop: el => follow(el), start: el => follow(el) };
    pTap($('.sfixb', root), () => { $('.sfix', root).classList.toggle('on'); sfx.flip(); });
    $$('.sfx', root).forEach(sp => pSpawner(sp, root, s => { $('.sfix', root).classList.remove('on'); const n = +s.dataset.n;
      const el = pItem(root, `${s.innerHTML}${n ? `<div class="sslots n${n}">${'<div class="sslot" data-z="slot"></div>'.repeat(n)}</div>` : ''}`, 0, 0, 'sfixi f-' + s.dataset.f, {}); sfx.boing(); return el; }, fixOpt));
    PSay.say('sOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('[data-box]', root)), 1500);
    $('#hintBtn').onclick = () => { const g = $$('.sgood', root).find(e => !e._slot); const s = slots().find(s => !s.dataset.has); g && s ? Hand.drag(g, s) : Hand.tap($('[data-box]', root)); };
  } });

/* =====================================================================
   PICNIC CUỐI TUẦN — trải thảm, nướng xiên, nấu lẩu, mời bạn bè, chụp ảnh
   ===================================================================== */
const PFOOD = [['banhmi', '🥖'], ['comnam', '🍙'], ['garan', '🍗'], ['duahau', '🍉'], ['xoi', '🍚'], ['nem', '🌯'], ['traicay', '🍇'], ['banhsn', '🎂'], ['coc', '🥤'], ['kem', '🍦'], ['pho', '🍜'], ['bento', '🍱']];
const PRAW = [['xien', '🍢'], ['ngo', '🌽'], ['khoai', '🍠'], ['trung', '🥚']];
const PFUN = [['cho', '🐶', 1], ['meo', '🐱', 1], ['vit', '🐥', 1], ['bong', '⚽'], ['dieu', '🪁'], ['xedap', '🚲'], ['leu', '⛺'], ['ban', '🪑'], ['o', '⛱️'], ['ghe', '🪑'], ['ghita', '🎸'], ['bongbong', '🫧'], ['chumbong', '🎈'], ['mayanh', '📷'], ['loa', '📻'], ['thungda', '🧊']];
const PHOT = [['rau', '🥬'], ['nam', FDI('nam')], ['thit', '🥩'], ['ca', '🐟'], ['dauhu', '🧈']];
Object.assign(PLAY_SAY, {
  pkOpen: ['Cuối tuần rồi! Cả nhà và các bạn đi picnic nào!'],
  pkSit: ['Ngồi lên thảm nào!', 'Thảm picnic êm quá!'],
  pkEat: ['Ngon quá! Cảm ơn Na!', 'Măm măm! Na nấu ngon thật!', 'Ôi, món này ngon tuyệt!'],
  pkGrill: ['Đặt lên bếp nướng nào! Xèo xèo!'],
  pkDone: ['Chín vàng thơm phức rồi! Na mời mọi người ăn nhé!'],
  pkPot: ['Cho vào nồi lẩu nào!'],
  pkPotDone: ['Lẩu sôi rồi! Mời cả nhà cùng ăn!'],
  pkPhoto: ['Cười lên nào! Một, hai, ba… tách!'],
  pkSing: ['Cả nhà cùng hát nào!'],
  pkKite: ['Diều bay cao quá!'],
  pkBall: ['Bóng bay bay lên trời rồi!'],
  pkFun: ['Thêm đồ chơi cho buổi picnic nào!', 'Vui quá đi!'],
  pkKem: ['Kem mát lạnh đây! Na mời ai ăn kem nào?']
});
act({ id: 'picnic', zone: 'P', brain: 'R', ic: '🧺', name: 'Picnic cuối tuần', sub: 'Nướng xiên, nấu lẩu, mời bạn bè',
  run() {
    const me = this;
    const { tok, root } = pStage(me, '🧺', 'Kéo mọi người ngồi lên thảm. Đặt xiên lên bếp nướng, thả rau thịt vào nồi lẩu. Kéo món ăn vào từng người để mời. Chạm khay Bạn bè để mời thêm khách.', 'picnic',
      `<div class="pksky"><i class="pkcloud"></i><i class="pkcloud c2"></i><i class="pkfly">🦋</i><i class="pkfly f2">🦋</i></div>
      <div class="pkmat" data-z="mat">${pG('mat', '')}</div>
      <div class="pkchao" data-z="grill">${pG('chao', '🍳')}</div><div class="pkkem" data-kem>${pG('kemxe', '🍦')}</div><div class="pkgrill" data-z="grill">${pG('grill', '<b class="pkg0"></b>')}<i class="pksmk"></i></div>
      <div class="pkpot" data-z="pot" data-n="0">${pG('hotpot', pG('noi', '🍲'))}<i class="pkbub"></i></div>
      <div class="pkfood">${PFOOD.map(f => `<div class="psp pkf" data-f="${f[0]}">${pG('pf-' + f[0], f[1])}</div>`).join('')}</div>
      <div class="pkraw">${PRAW.map(f => `<div class="psp pkr" data-f="${f[0]}">${pG('pr-' + f[0], f[1])}</div>`).join('')}<span>|</span>${PHOT.map(f => `<div class="psp pkh" data-f="${f[0]}">${f[1]}</div>`).join('')}</div>
      <div class="pkfun">${PFUN.map(f => `<div class="psp pkfu" data-f="${f[0]}">${pG('pk-' + f[0], f[1])}</div>`).join('')}</div><div class="pkbtns"><button data-act="fun">🎁</button><button data-act="photo">📷</button><button data-act="sing">🎵</button><button data-act="ball">🎈</button></div>
      <div class="pkflash"></div>`);
    const feed = (el, z, x, y) => {
      if (z && z.dataset.z === 'who') {
        const who = z; el.style.transition = 'all .35s'; pOn(el, root, who, .5, .4);
        setTimeout(() => { el.classList.add('eaten'); tone([300, 360, 300, 360], .08, 'triangle', .15); pFloat(root, pick(['😋', '❤️', '😊']), x, y - 30, 'up');
          who.classList.remove('pwave'); void who.offsetWidth; who.classList.add('pwave'); setTimeout(() => el.remove(), 700); }, 300);
        PSay.say('pkEat', true); pTick(me); return true;
      }
      return false;
    };
    const cOpt = { drop: (el, z) => { if (z && z.dataset.z === 'mat') { el.classList.add('sitting'); sfx.boing(); PSay.say('pkSit'); pTick(me); } else el.classList.remove('sitting'); } };
    root.pplOpt = cOpt;
    const fOpt = { drop: (el, z, x, y) => feed(el, z, x, y) };
    const grillOpt = { start: el => { clearTimeout(el._t); el.classList.remove('pkcooking'); },
      drop: (el, z, x, y) => {
        if (feed(el, z, x, y)) return;
        if (z && z.dataset.z === 'grill' && !el.classList.contains('pkcooked')) {
          el.classList.add('pkcooking'); tone([200, 180, 220, 190], .06, 'sawtooth', .04); PSay.say('pkGrill'); $('.pkgrill', root).classList.add('hot');
          el._t = setTimeout(() => { if (!el.isConnected) return; el.classList.remove('pkcooking'); el.classList.add('pkcooked');
            const k = el.dataset.f; if ((window.GFX_P || []).includes('prc-' + k)) el.innerHTML = pG('prc-' + k, ''); else if (k === 'trung') el.innerHTML = '🍳';
            sfx.ok(); pFloat(root, '✨', x, y - 20, 'up'); PSay.say('pkDone', true); pTick(me); }, 3500);
        }
      } };
    const potOpt = { drop: (el, z, x, y) => {
      if (z && z.dataset.z === 'pot') { const pot = z; el.classList.add('pgone'); setTimeout(() => el.remove(), 350); sfx.splash(); PSay.say('pkPot');
        const n = +pot.dataset.n + 1; pot.dataset.n = n; pot.classList.add('boil'); pTick(me);
        if (n === 3) setTimeout(() => { sfx.ok(); PSay.say('pkPotDone', true); for (let i = 0; i < 4; i++) setTimeout(() => pFloat(root, '♨️', x + rnd(-20, 20), y - 30, 'up'), i * 200);
          const b = pRel(root, pot); const bowl = pItem(root, '🍜', (b.x + b.w) / b.W * 100, b.y / b.H * 100, 'small', { k: 'food' }); pDrag(bowl, root, fOpt); }, 800);
        if (n >= 3) pot.dataset.n = 0;
      } } };
    $$('.pkf', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'small', { k: 'food' }), fOpt));
    $$('.pkr', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'small pkrawi', { k: 'raw', f: s.dataset.f }), grillOpt));
    $$('.pkfu', root).forEach(sp => pSpawner(sp, root, s => { const f = PFUN.find(q => q[0] === s.dataset.f); $('.pkfun', root).classList.remove('on');
      const el = pItem(root, s.innerHTML, 0, 0, f[2] ? 'char pkpet' : 'pkfi', f[2] ? { k: 'char', z: 'who', role: f[0] } : { f: f[0] });
      if (f[0] === 'bongbong') el.addEventListener('click', () => { const r = pRel(root, el); for (let i = 0; i < 8; i++) setTimeout(() => pFloat(root, '🫧', r.x + r.w + rnd(-20, 40), r.y + rnd(-10, 20), 'up'), i * 120); sfx.pop(); });
      if (f[0] === 'loa' || f[0] === 'ghita') el.addEventListener('click', () => { [523, 659, 784, 659, 523].forEach((n, i) => setTimeout(() => note(n, .25, .1), i * 200)); const r = pRel(root, el); pFloat(root, '🎶', r.x + r.w / 2, r.y, 'up'); });
      if (f[2]) el.addEventListener('click', () => { el.classList.remove('pwave'); void el.offsetWidth; el.classList.add('pwave'); tone(f[0] === 'cho' ? [500, 420] : f[0] === 'meo' ? [700, 900, 650] : [900, 1000], .09, 'triangle', .12); });
      PSay.say('pkFun'); return el; }, cOpt));
    $$('.pkh', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'small', { k: 'hot' }), potOpt));
    pClick($('[data-kem]', root), e => { const r = root.getBoundingClientRect(); const el = pItem(root, pG('pf-kem', '🍦'), 0, 0, 'small', { k: 'food' }); pPut(el, root, e.clientX - r.left, e.clientY - r.top - 60);
      pDrag(el, root, fOpt); tone([784, 988, 1175, 988, 784], .09, 'triangle', .1); PSay.say('pkKem', true); });
    /* cả nhà + Mít có mặt sẵn */
    const START = [[pmit(), 'mit'], ['👧', 'na'], ['👩', 'me'], ['👨', 'ba'], ['👵', 'ba2']];
    START.forEach(([h, id], i) => { const el = pItem(root, h, 30 + i * 9, 50 + (i % 2) * 4, 'char', { k: 'char', z: 'who', role: id }); pDrag(el, root, cOpt); });
    /* diều */
    const kite = pItem(root, '🪁', 72, 8, 'pkkite', { k: 'kite' }); pDrag(kite, root, { drop: () => { PSay.say('pkKite'); pTick(me); } });
    $$('.pkbtns button', root).forEach(b => pTap(b, () => {
      const a = b.dataset.act, chars = $$('.pi.char', root);
      if (a === 'fun') { $('.pkfun', root).classList.toggle('on'); sfx.flip(); }
      if (a === 'photo') { PSay.say('pkPhoto', true); setTimeout(() => { if (!alive(tok)) return; const f = $('.pkflash', root); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
        tone([1600, 900], .05, 'square', .08); chars.forEach((c, i) => setTimeout(() => { c.classList.remove('phop'); void c.offsetWidth; c.classList.add('phop'); }, i * 60)); Confetti.burst(innerWidth / 2, innerHeight / 3, 20); pTick(me); }, 2200); }
      if (a === 'sing') { PSay.say('pkSing', true); root.classList.add('pksing'); const M = [523, 523, 587, 523, 698, 659, 523, 523, 587, 523, 784, 698];
        M.forEach((f, i) => setTimeout(() => { if (!alive(tok)) return; note(f, .3, .12); const c = chars[i % Math.max(1, chars.length)]; if (c) { const r = pRel(root, c); pFloat(root, pick(['🎵', '🎶']), r.x + r.w / 2, r.y, 'up'); } }, 1200 + i * 380));
        setTimeout(() => root.classList.remove('pksing'), 1200 + M.length * 380 + 400); pTick(me); }
      if (a === 'ball') { const x = rnd(10, 85); const bl = document.createElement('div'); bl.className = 'pkballoon'; bl.textContent = '🎈';
        bl.style.left = x + '%'; bl.style.filter = `hue-rotate(${rnd(0, 360)}deg)`; root.appendChild(bl); setTimeout(() => bl.remove(), 6000); sfx.boing(); PSay.say('pkBall'); }
    }));
    setTimeout(() => alive(tok) && pFreeAll(['.pkmat', '.pkgrill', '.pkchao', '.pkpot', '.pkkem'].map(q => $(q, root)), root, {}), 150);
    PSay.say('pkOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag($('.pi.char', root), $('.pkmat', root)), 1500);
    $('#hintBtn').onclick = () => Hand.drag($('.pkr', root), $('.pkgrill', root));
  } });

Object.assign(NARR, {
  super: 'Siêu thị của Na! Na mở thùng hàng, bày lên kệ thật đẹp. Khách vào chọn đồ rồi ra quầy, Na kéo từng món qua máy quét để tính tiền nhé.',
  picnic: 'Cuối tuần đi picnic thôi! Na trải thảm, nướng xiên, nấu lẩu, rồi mời cả nhà và các bạn cùng ăn. Nhớ chụp ảnh kỷ niệm nhé!'
});
NARR.PLAY_PPL = 'Na chạm khay Bạn bè ở góc màn hình để mời cô giáo, bác sĩ, chú cứu hỏa, các bạn và hàng xóm đến chơi nhé.';
