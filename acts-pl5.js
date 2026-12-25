/* ==== Phòng chơi: các nhân vật tương tác với nhau ====
   1. Thả người này lên người kia: ôm, đập tay, nắm tay (kèm lời thoại)
   2. Đứng gần nhau thì tự trò chuyện theo vai
   3. Cặp đặc biệt: thú cưng / bạn dưới biển đi theo chủ, tiên cá cưỡi cá heo, chú công an dắt bé qua đường, cô bán hàng nhận tiền…
   4. Kéo một món từ bên cạnh bạn A sang bạn B: A tặng B
   5. Từ 3 bạn đứng gần nhau: nắm tay thành vòng tròn, cùng nhảy */
'use strict';

const IA_TALK = {
  bacsi: [['Để cô khám cho cháu nào!', 'Dạ, cháu cảm ơn cô ạ!', '🩺'], ['Nhớ rửa tay sạch sẽ nhé!', 'Vâng ạ, cháu nhớ rồi!', '🧼']],
  cogiao: [['Hôm nay con học có vui không?', 'Vui lắm cô ạ!', '📚'], ['Cô khen con ngoan lắm!', 'Con cảm ơn cô ạ!', '⭐']],
  congan: [['Chú dắt cháu qua đường nhé! Nhìn trái, nhìn phải rồi mới đi.', 'Cháu cảm ơn chú ạ!', '🚦']],
  cuuhoa: [['Gặp đám cháy thì gọi một một bốn nhé!', 'Dạ, cháu nhớ rồi ạ!', '🚒']],
  nongdan: [['Bác mới hái rau tươi, cho cháu một bó nè!', 'Cháu cảm ơn bác ạ!', '🥬']],
  daubep: [['Chú nấu món gì cho cháu ăn nhé?', 'Cháu thích ăn phở ạ!', '🍜']],
  banhang: [['Chào quý khách! Hôm nay mua gì ạ?', 'Cho tôi gửi tiền nhé!', '🪙']],
  duathu: [['Có thư của nhà cháu đây!', 'Cháu cảm ơn chú ạ!', '✉️']],
  thoxay: [['Chú đang xây một ngôi nhà thật đẹp!', 'Ôi, cao quá chú ơi!', '🏠']],
  phicong: [['Chị vừa bay một vòng trên trời đấy!', 'Ước gì cháu được bay cùng chị!', '✈️']],
  batu: [['Bà cho cháu cái kẹo này!', 'Cháu cảm ơn bà ạ!', '🍬']],
  ongsau: [['Ông kể cháu nghe chuyện cổ tích nhé!', 'Hay quá ông ơi!', '📖']],
  colan: [['Em bé chào anh chị đi nào!', 'Em bé dễ thương quá!', '👶']],
  me: [['Con yêu của mẹ!', 'Con yêu mẹ nhiều lắm!', '💗']],
  ba: [['Hai ba con mình đi chơi nhé!', 'Đi thôi ba ơi!', '🎈']],
  ba2: [['Cháu ngoan của bà!', 'Cháu yêu bà ạ!', '💗']],
  mit: [['Meo meo! Chơi với Mít nhé!', 'Ừ, chơi thôi Mít ơi!', '🐾']],
  cho: [['Gâu gâu!', 'Ngoan quá, cún ơi!', '🦴']], meo: [['Meo meo!', 'Mèo con dễ thương quá!', '🐟']], vit: [['Cạp cạp!', 'Vịt con đáng yêu ghê!', '💦']],
  kid: [['Chào bạn! Mình chơi cùng nhau nhé!', 'Ừ, vui quá!', '😊'], ['Bạn ơi, mình làm bạn nhé!', 'Đồng ý luôn!', '💛'], ['Mình cùng xếp hình đi!', 'Hay đó!', '🧩'], ['Bạn có muốn chơi trốn tìm không?', 'Có chứ!', '🙈']],
  mer: [['Chào bạn! Cùng bơi với mình nhé!', 'Bơi thôi!', '🫧'], ['Dưới biển đẹp quá phải không?', 'Đẹp lắm!', '🐚']]
};
const IA_TOUCH = [['Ôm một cái nào!', 'Thương bạn quá!', '🤗', 'hug'], ['Đập tay nào! Yeah!', 'Yeah!', '👏', 'five'], ['Mình nắm tay nhau nhé!', 'Ừ, nắm tay nào!', '🤝', 'hand']];
const IA_MISC = { gift: 'Tặng bạn nè!', thanks: 'Cảm ơn bạn nhé!', thanksNa: 'Cảm ơn Na nhé!', follow: 'Đi theo mình nào!', pet: 'Cún con đi theo chủ kìa!', sea: 'Các bạn bơi theo tiên cá kìa!',
  ride: 'Tiên cá cưỡi cá heo! Vèo vèo!', ring: 'Nắm tay nhau thành vòng tròn nào!', dance: 'Cả nhóm cùng nhảy nào!', walk: 'Mình cùng đi nào!' };
/* đăng ký mọi câu để có sẵn giọng đọc */
{ let n = 0; const reg = t => { PLAY_SAY['ia_' + (n++)] = [t]; };
  Object.values(IA_TALK).flat().forEach(d => { reg(d[0]); reg(d[1]); }); IA_TOUCH.forEach(d => { reg(d[0]); reg(d[1]); }); Object.values(IA_MISC).forEach(reg); }

const IA_KIDS = ['na', 'bo', 'bin', 'su', 'tun', 'kid'], IA_PETS = ['cho', 'meo', 'vit'];
const iaRole = el => el.dataset.role || el.dataset.ppl || 'kid';
const iaCat = r => r.startsWith('mer_') ? 'mer' : IA_TALK[r] ? r : 'kid';
const iaKid = r => IA_KIDS.includes(r);
const iaRect = (root, el) => { const r = pRel(root, el); return { ...r, cx: r.x + r.w / 2, cy: r.y + r.h / 2 }; };
function iaBubble(root, el, text, delay = 0) {
  setTimeout(() => {
    if (!el.isConnected) return; const r = iaRect(root, el); const b = document.createElement('div'); b.className = 'iabub'; b.textContent = text;
    b.style.left = r.cx + 'px'; b.style.top = Math.max(4, r.y - 8) + 'px'; root.appendChild(b); setTimeout(() => b.classList.add('out'), 2300); setTimeout(() => b.remove(), 2700);
    PSay.t = Date.now(); Voice.say(text);
  }, delay);
}
function iaPop(el, cls = 'pwave') { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function iaIcon(root, x, y, ic, n = 4) { for (let i = 0; i < n; i++) setTimeout(() => pFloat(root, ic, x + rnd(-24, 24), y - rnd(0, 20), 'up'), i * 130); }
function iaMove(el, root, cx, cy, ms = 450) {
  el.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out`; el.classList.add('walk'); pPut(el, root, cx, cy);
  clearTimeout(el._mt); el._mt = setTimeout(() => { el.style.transition = ''; el.classList.remove('walk'); }, ms + 30);
}
function iaFace(a, b, root) { const ra = iaRect(root, a), rb = iaRect(root, b); const d = rb.cx > ra.cx ? 1 : -1;
  a.style.setProperty('--tilt', 7 * d + 'deg'); b.style.setProperty('--tilt', -7 * d + 'deg'); setTimeout(() => { a.style.setProperty('--tilt', '0deg'); b.style.setProperty('--tilt', '0deg'); }, 2600); }
function iaTalk(root, a, b, d) {
  iaFace(a, b, root); iaPop(a); iaBubble(root, a, d[0]); setTimeout(() => b.isConnected && iaPop(b), 1700); iaBubble(root, b, d[1], 1800);
  const rb = iaRect(root, b); if (d[2]) setTimeout(() => iaIcon(root, rb.cx, rb.y, d[2], 3), 600);
  if (d[2] === '🪙') setTimeout(() => { const ra = iaRect(root, a); iaIcon(root, ra.cx, ra.y, '🪙', 5); tone([1319, 1568, 2093], .08, 'triangle', .12); }, 2000);
  a._chat = b._chat = Date.now();
}
const iaChars = root => $$('.pi.char', root).filter(c => c.isConnected && !c.classList.contains('scust') && !c.classList.contains('pgone'));
function iaCharAt(root, x, y, skip) {
  skip.style.visibility = 'hidden'; const els = document.elementsFromPoint(x, y); skip.style.visibility = '';
  for (const e of els) { const c = e.closest && e.closest('.pi.char'); if (c && c !== skip && root.contains(c) && !c.classList.contains('scust')) return c; } return null;
}
/* ---- đi theo chủ ---- */
function pFollowMove(owner, root) {
  const n = performance.now(); if (owner._ft && n - owner._ft < 140) return; owner._ft = n;
  const fs = $$('.pi', root).filter(f => f._owner === owner); if (!fs.length) return; const r = iaRect(root, owner);
  fs.forEach((f, i) => iaMove(f, root, r.cx - (i % 2 ? -1 : 1) * r.w * (.75 + Math.floor(i / 2) * .6), r.cy + r.h * .18, 650));
}
function iaFollow(root, pet, owner, msg) {
  pet._owner = owner; const r = iaRect(root, owner); const k = $$('.pi', root).filter(f => f._owner === owner).length - 1;
  iaMove(pet, root, r.cx - (k % 2 ? -1 : 1) * r.w * (.75 + Math.floor(k / 2) * .6), r.cy + r.h * .18, 400); iaPop(pet); iaIcon(root, r.cx, r.y, '💖', 3); iaBubble(root, pet, msg);
}
/* ---- vòng tròn nắm tay, cùng nhảy ---- */
let iaRingT = 0;
function iaRing(root, group) {
  if (Date.now() - iaRingT < 15000) return false; iaRingT = Date.now();
  const rs = group.map(g => iaRect(root, g)); const cx = rs.reduce((s, r) => s + r.cx, 0) / rs.length, cy = rs.reduce((s, r) => s + r.cy, 0) / rs.length;
  const W = root.getBoundingClientRect(); const R = Math.min(W.width * .22, Math.max(70, rs[0].w * group.length / 3.2)), Ry = R * .45;
  const ccx = Math.max(R + 40, Math.min(W.width - R - 40, cx)), ccy = Math.max(Ry + 60, Math.min(W.height - Ry - 60, cy));
  iaBubble(root, group[0], IA_MISC.ring); const n = group.length; const M = [523, 587, 659, 523, 659, 698, 784, 784];
  for (let step = 0; step < 7; step++) setTimeout(() => { if (!root.isConnected) return;
    group.forEach((g, i) => { if (!g.isConnected) return; const a = (i + step * .5) / n * Math.PI * 2; iaMove(g, root, ccx + Math.cos(a) * R, ccy + Math.sin(a) * Ry, 520); });
    note(M[step], .3, .1); if (step % 2) iaIcon(root, ccx, ccy - Ry, pick(['🎵', '🎶', '💃']), 1); }, 600 + step * 560);
  setTimeout(() => { if (!root.isConnected) return; iaBubble(root, group[n - 1], IA_MISC.dance); group.forEach((g, i) => setTimeout(() => iaPop(g, 'phop'), i * 90)); Confetti.burst(innerWidth / 2, innerHeight / 2, 18); }, 600 + 7 * 560);
  return true;
}
function iaGroupOf(root, el) {
  const r0 = iaRect(root, el), R = Math.max(80, r0.w * 1.7); const all = iaChars(root).filter(c => !c.classList.contains('lying'));
  const g = [el]; let grow = true;
  while (grow) { grow = false; for (const c of all) if (!g.includes(c)) { const rc = iaRect(root, c); if (g.some(x => { const rx = iaRect(root, x); return Math.hypot(rx.cx - rc.cx, rx.cy - rc.cy) < R; })) { g.push(c); grow = true; } } }
  return g;
}
/* ---- khi thả một thứ ---- */
function pInteract(el, root, ev) {
  if (!el.isConnected || el.classList.contains('pfree') || el.classList.contains('pgone') || el.classList.contains('eaten') || el.classList.contains('sltoolp')) return;
  const isChar = el.classList.contains('char');
  if (!isChar) { /* tặng quà: kéo đồ vật lên một bạn */
    if (/^(food|buy|raw|hot|good|kite)$/.test(el.dataset.k || '') || el.dataset.it === 'pearl') return;
    const b = iaCharAt(root, ev.clientX, ev.clientY, el); if (!b) return;
    const rr = root.getBoundingClientRect(); const fx = (el._from || [0, 0])[0] - rr.left, fy = (el._from || [0, 0])[1] - rr.top;
    let giver = null, best = 1e9; iaChars(root).forEach(c => { if (c === b) return; const rc = iaRect(root, c); const d = Math.hypot(rc.cx - fx, rc.cy - fy); if (d < Math.max(90, rc.w * 1.4) && d < best) { best = d; giver = c; } });
    const rb = iaRect(root, b); iaMove(el, root, rb.x + rb.w * .95, rb.y + rb.h * .65, 300); setTimeout(() => el.isConnected && pScale(el, Math.min(pScaleOf(el), .7)), 320);
    if (giver) { iaFace(giver, b, root); iaPop(giver); iaBubble(root, giver, IA_MISC.gift); iaBubble(root, b, IA_MISC.thanks, 1500); } else iaBubble(root, b, IA_MISC.thanksNa);
    setTimeout(() => b.isConnected && iaPop(b), 300); iaIcon(root, rb.cx, rb.y, '🎁', 2); iaIcon(root, rb.cx, rb.y, '💖', 3); sfx.ok(); return;
  }
  const b = iaCharAt(root, ev.clientX, ev.clientY, el);
  if (!b) { const g = iaGroupOf(root, el); if (g.length >= 3) iaRing(root, g.slice(0, 8)); return; }
  const ra = iaRole(el), rb = iaRole(b);
  /* tiên cá cưỡi cá heo */
  const mer = ra === 'mer_na' ? el : rb === 'mer_na' ? b : null, dol = ra === 'mer_dolphin' ? el : rb === 'mer_dolphin' ? b : null;
  if (mer && dol && typeof MR_FR !== 'undefined') { const im = $('img', dol); im.dataset.fr = MR_FR.ride; im.src = MR_FR.ride.split(',')[0]; dol.dataset.role = 'mer_ride'; mer.classList.add('pgone'); setTimeout(() => mer.remove(), 350);
    iaPop(dol); iaBubble(root, dol, IA_MISC.ride); const r = iaRect(root, dol); iaIcon(root, r.cx, r.y, '🫧', 6); tone([523, 784, 1047], .1, 'triangle', .14); return; }
  /* thú cưng, bạn dưới biển đi theo chủ */
  const petA = IA_PETS.includes(ra) || (ra.startsWith('mer_') && !['mer_na', 'mer_ride'].includes(ra)), petB = IA_PETS.includes(rb) || (rb.startsWith('mer_') && !['mer_na', 'mer_ride'].includes(rb));
  if (petA !== petB) { const pet = petA ? el : b, own = petA ? b : el; iaFollow(root, pet, own, IA_PETS.includes(iaRole(pet)) ? IA_MISC.pet : IA_MISC.sea); tone([700, 900], .06, 'triangle', .1); return; }
  /* đặt hai bạn cạnh nhau */
  const r = iaRect(root, b); const side = iaRect(root, el).cx >= r.cx ? 1 : -1; iaMove(el, root, r.cx + side * r.w * .78, r.cy, 300);
  /* chú công an dắt bé qua đường */
  const pol = ra === 'congan' ? el : rb === 'congan' ? b : null, kid = pol && (pol === el ? b : el);
  if (pol && kid && (iaKid(iaRole(kid)) || iaRole(kid) === 'mit')) { setTimeout(() => {
    iaTalk(root, pol, kid, IA_TALK.congan[0]); const W = root.getBoundingClientRect().width; const dx = (iaRect(root, pol).cx < W / 2 ? 1 : -1) * W * .3;
    setTimeout(() => { [pol, kid].forEach(c => { const rc = iaRect(root, c); iaMove(c, root, rc.cx + dx, rc.cy, 2200); }); iaIcon(root, iaRect(root, kid).cx, iaRect(root, kid).y, '🤝', 2); }, 1200); }, 320); return; }
  /* người có nghề / người lớn nói chuyện theo vai */
  const ca = iaCat(ra), cb = iaCat(rb);
  if (ca !== 'kid' && ca !== 'mer') return setTimeout(() => iaTalk(root, el, b, pick(IA_TALK[ca])), 320);
  if (cb !== 'kid' && cb !== 'mer') return setTimeout(() => iaTalk(root, b, el, pick(IA_TALK[cb])), 320);
  /* hai bạn nhỏ: ôm, đập tay, nắm tay */
  const t = pick(IA_TOUCH);
  setTimeout(() => { iaFace(el, b, root); el.classList.add('ia' + t[3]); b.classList.add('ia' + t[3]); setTimeout(() => { el.classList.remove('ia' + t[3]); b.classList.remove('ia' + t[3]); }, 1600);
    iaBubble(root, el, t[0]); iaBubble(root, b, t[1], 1500); const rr2 = iaRect(root, b); iaIcon(root, (rr2.cx + iaRect(root, el).cx) / 2, rr2.y, t[2], t[3] === 'hug' ? 4 : 2);
    if (t[3] === 'five') tone([1500, 900], .05, 'square', .08); else tone([660, 880], .08, 'triangle', .1);
    const g = iaGroupOf(root, el); if (g.length >= 3) setTimeout(() => iaRing(root, g.slice(0, 8)), 3000); }, 320);
}
/* ---- đứng gần nhau thì tự trò chuyện ---- */
function pChatLoop(root) {
  const iv = setInterval(() => {
    if (!root.isConnected) return clearInterval(iv);
    if (Date.now() - PSay.t < 8000 || Voice.cur || document.hidden || Math.random() < .5) return;
    const cs = iaChars(root).filter(c => !c.classList.contains('pgrab') && !c.classList.contains('lying') && !c.classList.contains('walk') && Date.now() - (c._chat || 0) > 20000);
    const pairs = [];
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = iaRect(root, cs[i]), b = iaRect(root, cs[j]); if (Math.hypot(a.cx - b.cx, a.cy - b.cy) < Math.max(a.w, b.w) * 1.5) pairs.push([cs[i], cs[j]]); }
    if (!pairs.length) return; let [a, b] = pick(pairs);
    if (iaCat(iaRole(a)) === 'kid' && iaCat(iaRole(b)) !== 'kid') [a, b] = [b, a];
    if (IA_PETS.includes(iaRole(b)) && !IA_PETS.includes(iaRole(a))) [a, b] = [b, a];
    iaTalk(root, a, b, pick(IA_TALK[iaCat(iaRole(a))]));
  }, 9000);
}
window.pInteract = pInteract; window.pChatLoop = pChatLoop; window.pFollowMove = pFollowMove;
NARR.PLAY_IA = 'Na thả bạn này lên bạn kia để hai bạn ôm nhau, đập tay hay nắm tay. Ba bạn đứng gần nhau sẽ nắm tay nhảy vòng tròn đó!';

/* ===== Nhân vật tự cử động như phim hoạt hình ===== */
(() => {
  const EMO = ['💕', '🎵', '😄', '❓', '✨', '💤', '😋', '👋', '⭐', '❗'];
  const skip = el => el.matches('.pgrab, .psel, .fixed, .scust, .fanim, .ped, .pgone, .mride') || el.dataset.busy;
  const stopWalk = el => { if (!el._aw) return; const cs = getComputedStyle(el); el.style.transition = ''; el.style.left = cs.left; el.style.top = cs.top; const root = el.parentElement, r = root.getBoundingClientRect(); el.style.left = parseFloat(cs.left) / r.width * 100 + '%'; el.style.top = parseFloat(cs.top) / r.height * 100 + '%'; clearTimeout(el._aw); el._aw = 0; el.classList.remove('walk', 'awalk'); };
  const act = (el, root) => {
    const r = root.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight; if (!r.width) return;
    const x = el.offsetLeft, y = el.offsetTop, roll = Math.random();
    if (roll < .42) { /* đi dạo */
      const dx = (Math.random() < .5 ? -1 : 1) * r.width * (.06 + Math.random() * .14), dy = (Math.random() - .5) * r.height * .08;
      let x0 = 0, x1 = r.width - w, y0 = r.height * .12, y1 = r.height - h;
      const er = el.getBoundingClientRect(), cx = er.left + er.width / 2, cy = er.top + er.height / 2, rm = $$('.room', root).find(q => { const b = q.getBoundingClientRect(); return cx > b.left && cx < b.right && cy > b.top && cy < b.bottom; });
      if (rm) { const b = rm.getBoundingClientRect(); x0 = Math.max(0, b.left - r.left - w * .2); x1 = Math.min(r.width - w, b.right - r.left - w * .8); y0 = b.top - r.top + b.height * .25; y1 = b.bottom - r.top - h * .95; }
      const nx = Math.max(x0, Math.min(x1, x + dx)), ny = Math.max(y0, Math.min(Math.max(y0, y1), y + dy)); if (Math.abs(nx - x) < 10) return;
      const d = Math.hypot(nx - x, ny - y), ms = Math.max(900, d / (r.width * .12) * 1000);
      el.classList.toggle('aflip', nx < x); el.classList.add('walk', 'awalk');
      el.style.transition = `left ${ms}ms linear, top ${ms}ms linear`; el.style.left = nx / r.width * 100 + '%'; el.style.top = ny / r.height * 100 + '%';
      el._aw = setTimeout(() => { el._aw = 0; el.style.transition = ''; el.classList.remove('walk', 'awalk'); el.classList.add('aland'); setTimeout(() => el.classList.remove('aland'), 350); }, ms);
    } else if (roll < .55) { el.classList.add('ahop'); setTimeout(() => el.classList.remove('ahop'), 700); }
    else if (roll < .63) { el.classList.add('aspin'); setTimeout(() => el.classList.remove('aspin'), 900); }
    else if (roll < .73) { el.classList.add('awave'); setTimeout(() => el.classList.remove('awave'), 1200); }
    else if (roll < .83) { el.classList.toggle('aflip'); }
    else { const b = document.createElement('i'); b.className = 'aemo'; b.textContent = EMO[Math.floor(Math.random() * EMO.length)]; el.appendChild(b); setTimeout(() => b.remove(), 1600); }
  };
  window.pLife = (root, tok) => {
    root.addEventListener('pointerdown', e => { const c = e.target.closest && e.target.closest('.pi.awalk'); if (c) stopWalk(c); }, true);
    const loop = () => {
      if (!document.body.contains(root) || tok !== screenTok) return;
      if (!document.hidden) { const L = $$('.pi.char', root).filter(el => !skip(el) && !el._aw && root.contains(el)); for (let n = Math.min(L.length, 1 + (L.length > 4)); n > 0; n--) { const i = Math.floor(Math.random() * L.length); act(L.splice(i, 1)[0], root); } }
      setTimeout(loop, 1300 + Math.random() * 1200);
    };
    setTimeout(loop, 2500);
  };
})();
