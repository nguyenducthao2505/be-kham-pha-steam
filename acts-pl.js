/* ==== Phòng chơi của Na ====
   6 "đồ chơi số" chơi tự do: không đúng sai, không thua, bé tự khám phá (tinh thần Montessori),
   bối cảnh Việt Nam: Nhà của Mít, Bếp Việt, Chợ quê, Phố phường, Khối gỗ, Xưởng máy. */
'use strict';

/* ---------- Câu Mít nói trong phòng chơi (đều có sẵn giọng đọc) ---------- */
const PLAY_SAY = {
  star: ['Na chơi chăm quá, Mít tặng Na một ngôi sao nè!', 'Thưởng cho Na một ngôi sao! Chơi tiếp nào!'],
  // Nhà của Mít
  sofa: ['Ngồi sô pha êm quá!', 'Cả nhà ngồi xem ti vi nào!'],
  bed: ['Chúc ngủ ngon nhé! Khò khò…', 'Đi ngủ thôi, mai dậy sớm nào!'],
  tub: ['Tắm thôi! Bong bóng xà phòng nhiều quá!', 'Tắm xong là thơm tho sạch sẽ!'],
  eat: ['Măm măm, ngon quá!', 'Ăn hoa quả cho khỏe nào!'],
  water: ['Tưới nước cho cây mau lớn nhé!', 'Cây uống nước rồi, cây lớn lên kìa!'],
  bloom: ['Ôi, hoa nở đẹp quá!'],
  hang: ['Phơi quần áo cho khô nào!'],
  tv: ['Xem ti vi một chút thôi nhé!'],
  night: ['Trời tối rồi, bật đèn lên nào!'],
  day: ['Ông mặt trời mọc rồi! Chào buổi sáng!'],
  // Bếp Việt
  fireOn: ['Bật bếp lên nào! Cẩn thận nóng nhé!'],
  inPot: ['Cho vào nồi nào!', 'Thêm nữa không Na?'],
  cooked: ['Thơm quá! Món ăn chín rồi, Na chạm vào nồi để múc ra nhé!'],
  chop: ['Thái nhỏ ra nào! Cộp cộp cộp!'],
  bcReady: ['Đủ lá dong, gạo nếp, đỗ xanh và thịt rồi! Na chạm nút Gói bánh nhé!'],
  bcDone: ['Bánh chưng xanh gói xong rồi! Tết đến nơi rồi!'],
  yum: ['Mít ăn đây! Ngon tuyệt cú mèo!', 'Ngon quá Na ơi, Mít ăn hết rồi!'],
  spicy: ['Ối, cay quá! Nhưng mà ngon lắm!'],
  wash: ['Rửa sạch sẽ nào!'],
  splat: ['Ối, rơi mất rồi! Na lấy miếng bọt biển lau đi nhé!'],
  clean: ['Sạch bong rồi! Na giỏi quá!'],
  // Chợ quê
  shopOpen: ['Sạp hàng của Na mở cửa rồi! Khách đến kìa!'],
  thanks: ['Cảm ơn cháu nhé! Hàng ngon lắm!', 'Cảm ơn Na! Lần sau bà lại mua!', 'Cảm ơn nhé, mua được đúng thứ cần rồi!'],
  notThis: ['Cái này khách không cần, Na xem lại bong bóng nhé!'],
  weigh: ['Để lên cân xem nặng bao nhiêu nào!'],
  // Phố phường
  honk: ['Bíp bíp! Tránh đường nào!'],
  siren: ['Xe cứu thương đang làm nhiệm vụ, các xe nhường đường nhé!', 'Xe cứu hỏa đi chữa cháy đây!', 'Xe công an đang tuần tra!'],
  red: ['Đèn đỏ rồi, các xe dừng lại!'],
  green: ['Đèn xanh, các xe được đi rồi!'],
  walk: ['Đi bộ qua đường ở vạch kẻ trắng nhé!'],
  // Khối gỗ
  tall: ['Tháp cao quá! Na xếp giỏi thật!'],
  shake: ['Ầm ầm! Đổ hết rồi! Mình xếp lại nhé!'],
  // Xưởng máy
  gears: ['Bánh răng nhỏ quay nhanh hơn bánh răng to đấy!'],
  wheel: ['Nước chảy làm guồng quay, chày giã gạo thình thịch!'],
  pulley: ['Kéo dây xuống thì thùng đi lên. Đó là ròng rọc!'],
  lamp0: ['Tắt hết đèn rồi, tối om!']
};
const FDI = k => `<img class="pimg fdi" src="gfx/p/fd-${k}.webp" alt="" draggable="false">`;
const PLAY_DISH = {
  phobo: ['Phở bò', FDI('phobo')], phoga: ['Phở gà', FDI('phobo')], canhchua: ['Canh chua cá', FDI('canh')], comrang: ['Cơm rang trứng', FDI('trung')], com: ['Cơm trắng', FDI('com')],
  canhtom: ['Canh rau nấu tôm', FDI('canh')], trung: ['Trứng luộc', '🥚'], rau: ['Rau luộc', '🥗'], lau: ['Lẩu thập cẩm', FDI('lau')]
};
Object.keys(PLAY_DISH).forEach(k => { PLAY_SAY['dish_' + k] = ['Xong rồi! Món ' + PLAY_DISH[k][0] + ' đây!']; });
const PLAY_GOODS = [
  ['xoai', '🥭', 'xoài', 15000, 500], ['chuoi', '🍌', 'chuối', 10000, 1000], ['dua', '🍉', 'dưa hấu', 20000, 3000], ['cam', '🍊', 'cam', 12000, 800],
  ['ca', '🐟', 'cá', 30000, 1000], ['trung', '🥚', 'trứng', 5000, 100], ['ngo', '🌽', 'ngô', 5000, 400], ['khoai', '🍠', 'khoai lang', 8000, 500],
  ['dua2', '🥥', 'dừa', 15000, 1500], ['rau', '🥬', 'rau cải', 5000, 300], ['tao', '🍎', 'táo', 10000, 300], ['nho', '🍇', 'nho', 25000, 500]
];
PLAY_GOODS.forEach(g => { PLAY_SAY['want_' + g[0]] = ['Khách muốn mua ' + g[2] + '.']; });
const PLAY_LAMP = { '100': 'màu đỏ', '010': 'màu xanh lá', '001': 'màu xanh dương', '110': 'màu vàng', '101': 'màu hồng tím', '011': 'màu xanh lơ', '111': 'màu trắng' };
Object.entries(PLAY_LAMP).forEach(([k, v]) => { PLAY_SAY['lamp' + k] = ['Đèn sáng ' + v + '!']; });
const PLAY_BLD = { school: ['🏫', 'Trường học', 'Đây là trường học, nơi các bạn nhỏ đến học.'], hosp: ['🏥', 'Bệnh viện', 'Đây là bệnh viện, nơi bác sĩ chữa bệnh.'],
  post: ['🏤', 'Bưu điện', 'Đây là bưu điện, nơi gửi thư và bưu phẩm.'], shop: ['🏪', 'Tạp hóa', 'Đây là cửa hàng tạp hóa.'], home: ['🏠', 'Nhà Na', 'Đây là nhà của Na và Mít!'],
  gas: ['⛽', 'Cây xăng', 'Đây là cây xăng, xe hết xăng thì vào đây.'] };
Object.entries(PLAY_BLD).forEach(([k, v]) => { PLAY_SAY['bld_' + k] = [v[2]]; });

/* ---------- Hình vẽ riêng cho phòng chơi ---------- */
const PA = {
  can: `<svg viewBox="0 0 100 80"><path d="M18 30 h46 l-4 44 h-38Z" fill="#4cc9f0" stroke="#1d70a2" stroke-width="3"/><path d="M64 38 L92 18" stroke="#1d70a2" stroke-width="7" stroke-linecap="round"/><circle cx="93" cy="17" r="6" fill="#1d70a2"/><path d="M24 30 q18 -26 34 0" fill="none" stroke="#1d70a2" stroke-width="5"/></svg>`,
  pho: `<svg viewBox="0 0 100 80"><rect x="10" y="22" width="80" height="40" rx="12" fill="#fffdf2" stroke="#d6ccc2" stroke-width="3"/><path d="M16 32 q10 6 20 0 t20 0 t20 0 t12 0 M16 42 q10 6 20 0 t20 0 t20 0 t12 0 M16 52 q10 6 20 0 t20 0 t20 0 t12 0" stroke="#e9dcc9" stroke-width="3" fill="none"/></svg>`,
  la: `<svg viewBox="0 0 100 100"><path d="M50 6 C86 24 92 70 50 96 C8 70 14 24 50 6Z" fill="#2d6a4f"/><path d="M50 10 V92" stroke="#95d5b2" stroke-width="3"/><path d="M50 30 l-18 -8 M50 46 l-22 -8 M50 62 l-20 -6 M50 30 l18 -8 M50 46 l22 -8 M50 62 l20 -6" stroke="#52b788" stroke-width="2"/></svg>`,
  dau: `<svg viewBox="0 0 100 80"><path d="M10 50 q40 -50 80 0 q-40 30 -80 0Z" fill="#c9a227"/>${[20, 32, 44, 56, 68, 80].map((x, i) => `<ellipse cx="${x}" cy="${46 + (i % 2) * 6}" rx="6" ry="4" fill="#ffd60a"/>`).join('')}</svg>`,
  nep: `<svg viewBox="0 0 100 80"><path d="M10 50 q40 -50 80 0 q-40 30 -80 0Z" fill="#e9ecef" stroke="#adb5bd" stroke-width="2"/>${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${20 + (i * 9) % 60}" cy="${38 + (i * 7) % 18}" rx="4" ry="2.5" fill="#fff" stroke="#ced4da"/>`).join('')}</svg>`,
  bchung: `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="6" fill="#40916c" stroke="#1b4332" stroke-width="3"/><path d="M10 37 h80 M10 63 h80 M37 10 v80 M63 10 v80" stroke="#f1dca7" stroke-width="5"/><path d="M14 14 l20 20 M86 14 l-20 20" stroke="#74c69d" stroke-width="2"/></svg>`,
  splat: `<svg viewBox="0 0 100 70"><path d="M20 40 q-14 -16 6 -22 q6 -14 22 -6 q16 -10 26 4 q18 0 12 18 q10 14 -8 18 q-10 12 -26 4 q-16 8 -24 -4 q-16 0 -8 -12Z" fill="#fff8e1" stroke="#e9c46a" stroke-width="2"/><circle cx="50" cy="38" r="13" fill="#ffb703"/></svg>`,
  nam: `<svg viewBox="0 0 100 100"><path d="M40 52 Q38 80 34 88 Q50 94 66 88 Q62 80 60 52Z" fill="#f3e3c3" stroke="#c9a77c" stroke-width="3"/><path d="M8 56 Q12 18 50 14 Q88 18 92 56 Q70 64 50 62 Q30 64 8 56Z" fill="#7a4a2a" stroke="#4e2c17" stroke-width="3"/><path d="M22 40 Q34 30 44 34M58 26 Q70 30 76 42M40 22 Q50 18 60 20" stroke="#a9744c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 54 Q50 66 86 54" stroke="#e8cfa6" stroke-width="4" fill="none"/></svg>`,
  sponge: `<svg viewBox="0 0 100 70"><rect x="10" y="14" width="80" height="44" rx="10" fill="#ffd60a"/><rect x="10" y="44" width="80" height="14" rx="5" fill="#52b788"/>${[24, 44, 64, 80, 34, 56].map((x, i) => `<circle cx="${x}" cy="${24 + (i % 3) * 7}" r="3" fill="#e9c46a"/>`).join('')}</svg>`,
  spoon: `<svg viewBox="0 0 100 100"><ellipse cx="30" cy="30" rx="20" ry="14" transform="rotate(-40 30 30)" fill="#adb5bd" stroke="#6c757d" stroke-width="3"/><path d="M44 44 L88 88" stroke="#6c757d" stroke-width="9" stroke-linecap="round"/></svg>`
};
const pcan = () => (window.GFX_P || []).includes('can') ? `<img class="pimg" src="gfx/p/can.webp" alt="" draggable="false">` : PA.can;
const pmit = () => `<span class="pmit"><img src="gfx/mit-dung.webp" alt="Mít" draggable="false"></span>`;

/* ---------- Bộ máy chung ---------- */
const PSay = {
  t: 0, last: {},
  say(k, force) {
    const now = Date.now(); if (!force && now - this.t < 4500) return; const L = [].concat(PLAY_SAY[k] || []); if (!L.length) return;
    this.t = now; let s = pick(L); if (L.length > 1 && s === this.last[k]) s = L[(L.indexOf(s) + 1) % L.length]; this.last[k] = s; Voice.say(s);
  }
};
function pTick(me) { me._n = (me._n || 0) + 1; if (me._n % 18 === 0) { addStar(1, me.brain); PSay.say('star', true); } }
function pStage(me, icon, tip, cls, inner) {
  const tok = ++screenTok; played(me.id); me._n = 0; PSay.t = Date.now() + 2500;
  $('#app').innerHTML = `<div class="quiz pl">${topBar(icon, tip)}<div class="pr ${cls}" id="pr">${inner}</div></div>`;
  const root = $('#pr'); root.addEventListener('contextmenu', e => e.preventDefault());
  setTimeout(() => window.pLife && window.pLife(root, tok), 0);
  /* ngón thứ hai đặt ở bất kỳ đâu trên màn chơi cũng chụm/xòe/xoay được đồ đang cầm */
  root.addEventListener('pointerdown', e => { const g = $('.pi.pgrab', root); if (!g || g.contains(e.target) || !g._pts || g._pts.size !== 1) return;
    e.stopPropagation(); e.preventDefault(); try { g.setPointerCapture(e.pointerId); } catch (_) {} g._pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); g._pin = null; }, true);
  /* khung chơi lấp đầy phần màn hình còn lại */
  const app = $('#app'); app.scrollTop = 0;
  const fitH = () => { if (!root.isConnected) return removeEventListener('resize', fitH); const pb = parseFloat(getComputedStyle(app).paddingBottom) || 0;
    root.style.height = Math.max(400, innerHeight - root.getBoundingClientRect().top - Math.min(pb, 14)) + 'px'; };
  fitH(); addEventListener('resize', fitH);
  root.addEventListener('pointerdown', e => { if (!e.target.closest('.pi')) pUnsel(root); });
  if (window.gfxDress) setTimeout(() => gfxDress(root), 0);
  if (window.pChatLoop) setTimeout(() => root.isConnected && pChatLoop(root), 0);
  if (window.pPeople && !/naroom|band|tet|pond|salon|mermaid/.test(cls)) setTimeout(() => root.isConnected && pPeople(root), 0);
  return { tok, root };
}
/* vị trí theo % của khung chơi */
function pRel(root, el) { const r = root.getBoundingClientRect(), b = el.getBoundingClientRect(); return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height, W: r.width, H: r.height }; }
function pPut(el, root, cx, cy) { /* đặt TÂM phần tử tại (cx, cy) px trong khung */
  const r = root.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
  el.style.left = Math.max(0, Math.min(r.width - w, cx - w / 2)) / r.width * 100 + '%';
  el.style.top = Math.max(0, Math.min(r.height - h, cy - h / 2)) / r.height * 100 + '%';
}
function pOn(el, root, zone, fx = .5, fy = .5) { const z = pRel(root, zone); pPut(el, root, z.x + z.w * fx, z.y + z.h * fy); }
function pItem(root, html, x, y, cls = '', data = {}) {
  const el = document.createElement('div'); el.className = 'pi ' + cls; el.innerHTML = html;
  Object.entries(data).forEach(([k, v]) => el.dataset[k] = v);
  el.style.left = x + '%'; el.style.top = y + '%'; root.appendChild(el);
  const all = $$('.pi:not(.fixed)', root); if (all.length > 70) { const old = all[0]; old.classList.add('pgone'); setTimeout(() => old.remove(), 400); }
  return el;
}
function pZoneAt(root, x, y, skip) {
  if (skip) skip.style.visibility = 'hidden'; const u = document.elementFromPoint(x, y); if (skip) skip.style.visibility = '';
  const z = u && u.closest('[data-z]'); return z && root.contains(z) && z !== skip ? z : null;
}
/* Kéo tự do: thả ở đâu nằm ở đó; o.drop(el, zone, x, y) xử lý khi thả lên một vùng */
/* Phóng to / thu nhỏ: món đang chọn có nút kéo ở góc; hai ngón tay chụm/xòe cũng được */
function pScale(el, s) { s = Math.max(.45, Math.min(2.8, s)); el.style.setProperty('--ps', s.toFixed(3)); el.dataset.ps = s.toFixed(2); return s; }
const pScaleOf = el => +(el.dataset.ps || 1);
function pUnsel(root) { $$('.pi.psel', root).forEach(x => x.classList.remove('psel')); }
function pSel(el, root) {
  if (el.classList.contains('fixed') || el.classList.contains('nosz')) return;
  if (!el.classList.contains('psel')) { pUnsel(root); el.classList.add('psel'); }
  if (el.querySelector(':scope > .prz')) return;
  const h = document.createElement('i'); h.className = 'prz'; h.setAttribute('aria-label', 'Phóng to thu nhỏ'); el.appendChild(h); h.addEventListener('click', e => e.stopPropagation());
  /* nút xoay */
  const ro = document.createElement('i'); ro.className = 'prz prot'; el.appendChild(ro); ro.addEventListener('click', e => e.stopPropagation());
  ro.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); Hand.stop(); try { ro.setPointerCapture(e.pointerId); } catch (_) {}
    const b = el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2, a0 = Math.atan2(e.clientY - cy, e.clientX - cx), r0 = parseFloat(el.style.getPropertyValue('--rot')) || 0; let lt = 0;
    const mv = ev => { let r = r0 + (Math.atan2(ev.clientY - cy, ev.clientX - cx) - a0) * 180 / Math.PI; for (const s of [0, 90, 180, 270, -90, -180, 360]) if (Math.abs(r - s) < 6) r = s; el.style.setProperty('--rot', r.toFixed(1) + 'deg'); const n = performance.now(); if (n - lt > 90) { lt = n; tone([500], .02, 'sine', .04); } };
    const up = () => { ro.removeEventListener('pointermove', mv); ro.removeEventListener('pointerup', up); ro.removeEventListener('pointercancel', up); el.dispatchEvent(new CustomEvent('presize', { bubbles: true })); };
    ro.addEventListener('pointermove', mv); ro.addEventListener('pointerup', up); ro.addEventListener('pointercancel', up); });
  h.addEventListener('pointerdown', e => {
    e.stopPropagation(); e.preventDefault(); Hand.stop(); try { h.setPointerCapture(e.pointerId); } catch (_) {}
    const b = el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const d0 = Math.hypot(e.clientX - cx, e.clientY - cy) || 1, s0 = pScaleOf(el); let lastT = 0; el.classList.add('psizing');
    const mv = ev => { const s = pScale(el, s0 * Math.hypot(ev.clientX - cx, ev.clientY - cy) / d0); const n = performance.now(); if (n - lastT > 90) { lastT = n; tone([300 + s * 160], .03, 'sine', .05); } };
    const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); el.classList.remove('psizing'); el.dispatchEvent(new CustomEvent('presize', { bubbles: true })); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  });
}
function pGrab(el, e, root, o) {
  e.preventDefault(); Hand.stop();
  const b = el.getBoundingClientRect(); let ox = e.clientX - b.left, oy = e.clientY - b.top;
  if (el.nextSibling && !el.nextSibling.matches?.('.prz')) root.appendChild(el); /* đưa lên trên cùng TRƯỚC khi bắt con trỏ */
  try { el.setPointerCapture(e.pointerId); } catch (_) {}
  el._pts = new Map([[e.pointerId, { x: e.clientX, y: e.clientY }]]); el._pin = null;
  el.classList.add('pgrab'); el.classList.remove('settle'); sfx.pop(); o.start && o.start(el); pSel(el, root);
  { const bb = el.getBoundingClientRect(); el._from = [bb.left + bb.width / 2, bb.top + bb.height / 2]; el._owner = null; }
  let over = null, lx = e.clientX;
  const mv = ev => {
    if (!el._pts.has(ev.pointerId)) return; el._pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (el._pts.size >= 2) { /* hai ngón: chụm/xòe để đổi cỡ */
      const [a, c] = [...el._pts.values()], d = Math.hypot(a.x - c.x, a.y - c.y) || 1;
      const an = Math.atan2(c.y - a.y, c.x - a.x); if (!el._pin) el._pin = { d0: d, s0: pScaleOf(el), a0: an, r0: parseFloat(el.style.getPropertyValue('--rot')) || 0 }; pScale(el, el._pin.s0 * d / el._pin.d0); el.style.setProperty('--tilt', '0deg'); el.style.setProperty('--rot', (el._pin.r0 + (an - el._pin.a0) * 180 / Math.PI).toFixed(1) + 'deg'); return;
    }
    if (el._pin) { const bb = el.getBoundingClientRect(); ox = ev.clientX - bb.left; oy = ev.clientY - bb.top; el._pin = null; }
    const r = root.getBoundingClientRect();
    pPut(el, root, ev.clientX - r.left - ox + el.offsetWidth / 2, ev.clientY - r.top - oy + el.offsetHeight / 2);
    const dx = ev.clientX - lx; lx = ev.clientX; if (Math.abs(dx) > 1) el.style.setProperty('--tilt', Math.max(-12, Math.min(12, dx * 1.5)) + 'deg');
    const z = pZoneAt(root, ev.clientX, ev.clientY, el); if (z !== over) { over && over.classList.remove('pover'); over = z; z && z.classList.add('pover'); }
    o.move && o.move(el, ev); window.pFollowMove && pFollowMove(el, root);
  };
  const up = ev => {
    el._pts.delete(ev.pointerId); if (el._pts.size) { el._pin = null; return; }
    el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    el.style.setProperty('--tilt', '0deg');
    over && over.classList.remove('pover'); el.classList.remove('pgrab'); void el.offsetWidth; el.classList.add('settle');
    const r = root.getBoundingClientRect(); const z = pZoneAt(root, ev.clientX, ev.clientY, el);
    o.drop && o.drop(el, z, ev.clientX - r.left, ev.clientY - r.top); o.after && o.after(el);
    window.pInteract && pInteract(el, root, ev);
  };
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
function pDrag(el, root, o) { el.style.touchAction = 'none'; el.addEventListener('pointerdown', e => {
  if (e.target.closest('.prz')) return;
  if (el._pts && el._pts.size) { e.stopPropagation(); e.preventDefault(); el._pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { el.setPointerCapture(e.pointerId); } catch (_) {} return; }
  if (o.can && !o.can(el)) return; e.stopPropagation(); pGrab(el, e, root, o); }); }
/* Kho đồ: chạm/kéo ra một món mới */
/* Biến một vật dựng sẵn trong cảnh thành vật kéo được, phóng to thu nhỏ được (giữ nguyên vai trò vùng thả) */
function pFree(el, root, o = {}, b0) {
  if (!el || el.classList.contains('pfree')) return el;
  const r = root.getBoundingClientRect(), b = b0 || el.getBoundingClientRect(), cs = getComputedStyle(el);
  const fs = cs.fontSize, zi = cs.zIndex;
  root.appendChild(el); el.classList.add('pi', 'pfree'); el.style.fontSize = fs; el.style.zIndex = zi === 'auto' ? 2 : zi;
  el.style.position = 'absolute'; el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.margin = '0';
  el.style.width = b.width / r.width * 100 + '%'; el.style.height = b.height / r.height * 100 + '%';
  el.style.left = (b.left - r.left) / r.width * 100 + '%'; el.style.top = (b.top - r.top) / r.height * 100 + '%';
  const b2 = el.getBoundingClientRect(); el.style.left = (2 * b.left - b2.left - r.left) / r.width * 100 + '%'; el.style.top = (2 * b.top - b2.top - r.top) / r.height * 100 + '%';
  pDrag(el, root, o); return el;
}
function pFreeAll(els, root, o) { const L = els.filter(Boolean).map(e => [e, e.getBoundingClientRect()]); L.forEach(([e, b]) => pFree(e, root, o, b)); }
function pSpawner(sp, root, make, o) {
  sp.style.touchAction = 'none';
  sp.addEventListener('pointerdown', e => {
    e.stopPropagation(); const el = make(sp); if (!el) return; const r = root.getBoundingClientRect();
    pPut(el, root, e.clientX - r.left, e.clientY - r.top); pDrag(el, root, o); pGrab(el, e, root, o);
  });
}
function pFloat(root, html, cx, cy, cls = '') { const f = document.createElement('div'); f.className = 'pfx ' + cls; f.innerHTML = html; f.style.left = cx + 'px'; f.style.top = cy + 'px'; root.appendChild(f); setTimeout(() => f.remove(), 1800); }
function pClick(el, fn) { let d = null; el.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY, Date.now()]; }); el.addEventListener('pointerup', e => { if (d && Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 10 && Date.now() - d[2] < 600) fn(e); d = null; }); }
function pTap(el, fn) { el.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); fn(e); }); }
const wood = (v = .25) => tone([150 + Math.random() * 60, 110], .05, 'triangle', v);

/* =====================================================================
   1. NHÀ CỦA MÍT
   ===================================================================== */
act({ id: 'house', zone: 'P', brain: 'R', ic: '🏡', name: 'Nhà của Mít', sub: 'Tắm, ngủ, ăn, tưới cây, phơi đồ',
  run() {
    const me = this;
    const room = (cls, name, inner) => `<div class="room ${cls}"><div class="rname">${name}</div><button class="sw2" data-sw>💡</button>${inner}<div class="rdark"></div></div>`;
    const { tok, root } = pStage(me, '🏡', 'Kéo mọi người đi khắp nhà: ngồi sô pha, vào bồn tắm, lên giường ngủ…', 'house',
      room('r-liv', 'Phòng khách', `<div class="win" data-win><i></i></div><div class="tv" data-tv><span>📺</span><b></b></div><div class="fan" data-fan>✳️</div>
        <div class="sofa" data-z="sofa"></div><div class="table" data-z="table"></div><div class="fbasket psp" data-sp="food">🧺</div>`) +
      room('r-bath', 'Phòng tắm', `<div class="tap" data-tap>🚰</div><div class="tub" data-z="tub"><i class="wtr"></i></div><div class="mirror">🪞</div><div class="towel">🧻</div>`) +
      room('r-bed', 'Phòng ngủ', `<div class="win" data-win><i></i></div><div class="bed" data-z="bed"></div><div class="plamp" data-lamp>🛋️</div><div class="toys">🧸</div>`) +
      room('r-yard', 'Sân vườn', `<div class="psun" data-sun>☀️</div><div class="line" data-z="line"></div><div class="cbasket psp" data-sp="cloth">🧺</div>
        <div class="pots">${[0, 1, 2].map(i => `<div class="ppot" data-z="pot" data-st="0"><span>🌱</span></div>`).join('')}</div><div class="canhome"></div>`));
    const FOOD = ['🍌', '🥭', '🍉', '🍊', '🍇', '🍎', '🥛', '🍞'], CLOTH = ['👕', '👗', '🧦', '👖', '🧣', '🩳', '👚'];
    const CH = [[pmit(), 'mit'], ['👧', 'na'], ['👦', 'bo'], ['👩', 'me'], ['👨', 'ba'], ['👵', 'ba2'], ['🐶', 'cho']];
    const onDrop = (el, z, x, y) => {
      const k = el.dataset.k; el.classList.remove('lying', 'bathing', 'sitting');
      if (!z) return;
      const zt = z.dataset.z;
      if (k === 'char') {
        if (zt === 'sofa') { pOn(el, root, z, Math.min(.85, Math.max(.15, (x - pRel(root, z).x) / pRel(root, z).w)), .35); el.classList.add('sitting'); sfx.boing(); PSay.say('sofa'); }
        else if (zt === 'bed') { pOn(el, root, z, .45, .35); el.classList.add('lying'); note(392, .8, .15); setTimeout(() => note(330, .8, .12), 300); pFloat(root, '💤', x, y - 30, 'up'); PSay.say('bed'); }
        else if (zt === 'tub') { pOn(el, root, z, Math.min(.8, Math.max(.2, (x - pRel(root, z).x) / pRel(root, z).w)), .2); el.classList.add('bathing'); sfx.splash();
          for (let i = 0; i < 6; i++) setTimeout(() => pFloat(root, '🫧', x + rnd(-40, 40), y - rnd(0, 30), 'up'), i * 180); PSay.say('tub'); }
        else return; pTick(me);
      } else if (k === 'food' && (zt === 'table' || zt === 'who')) {
        if (zt === 'who') { el.style.transition = 'all .5s'; pOn(el, root, z, .5, .5); }
        setTimeout(() => { el.classList.add('eaten'); tone([300, 360, 300, 360], .08, 'triangle', .15); pFloat(root, '😋', x, y - 20, 'up'); setTimeout(() => el.remove(), 700); }, zt === 'who' ? 300 : 1500);
        PSay.say('eat'); pTick(me);
      } else if (k === 'cloth' && zt === 'line') {
        const zr = pRel(root, z); el.style.top = (zr.y + zr.h * .15) / zr.H * 100 + '%'; el.classList.add('hung'); sfx.flip(); PSay.say('hang'); pTick(me);
      } else if (k === 'can' && zt === 'pot') {
        const st = Math.min(4, +z.dataset.st + 1); z.dataset.st = st; for (let i = 0; i < 5; i++) setTimeout(() => pFloat(root, '💧', x + rnd(-20, 20), y + 10, 'down'), i * 120);
        sfx.splash(); setTimeout(() => { z.querySelector('span').textContent = ['🌱', '🌿', '🌷', pick(['🌻', '🌺', '🌸', '🌼']), pick(['🌻', '🌺', '🌸', '🌼'])][st]; z.classList.add('grow'); setTimeout(() => z.classList.remove('grow'), 600);
          if (st >= 3) { sfx.ok(); PSay.say('bloom', true); Confetti.burst(innerWidth / 2, innerHeight / 2, 15); } else PSay.say('water'); }, 600);
        pTick(me);
      }
    };
    const dOpt = { drop: onDrop }; root.pplOpt = dOpt;
    CH.forEach(([h, id], i) => { const el = pItem(root, h, 4 + (i % 4) * 9, 18 + Math.floor(i / 4) * 12, 'char', { k: 'char', z: 'who', role: id }); pDrag(el, root, dOpt); });
    const can = pItem(root, pcan(), 84, 84, 'tool', { k: 'can' }); pDrag(can, root, dOpt);
    setTimeout(() => alive(tok) && pFreeAll(['.sofa', '.table', '.tub', '.bed', '.line', '.mirror', '.towel', '.toys', '.ppot', '.tv', '.fan', '.plamp', '.tap'].flatMap(q => $$(q, root)), root, dOpt), 120);
    $$('.psp', root).forEach(sp => pSpawner(sp, root, s => s.dataset.sp === 'food' ? pItem(root, pick(FOOD), 0, 0, 'small', { k: 'food' }) : pItem(root, pick(CLOTH), 0, 0, 'small', { k: 'cloth' }), dOpt));
    $$('[data-sw]', root).forEach(b => pTap(b, () => { b.closest('.room').classList.toggle('dark'); sfx.tick(); pTick(me); }));
    $$('[data-win]', root).forEach(w => pTap(w, () => { const n = root.classList.toggle('pnight'); $$('.room', root).forEach(r => r.classList.toggle('dark', n)); n ? note(330, 1, .2) : note(660, 1, .2); PSay.say(n ? 'night' : 'day', true); pTick(me); }));
    const sun = $('[data-sun]', root); pTap(sun, () => { root.classList.toggle('pnight'); const n = root.classList.contains('pnight'); sun.textContent = n ? '🌙' : '☀️'; PSay.say(n ? 'night' : 'day', true); pTick(me); });
    const tv = $('[data-tv]', root); const CHN = ['🐟🐠🐡', '🌈☁️🌦️', '🎵🎶🎤', '⚽🏃‍♀️🏆', '🐘🦒🦓', '🚀🌍🌙', '']; let ch = 6;
    pClick(tv, () => { ch = (ch + 1) % CHN.length; tv.querySelector('b').textContent = CHN[ch]; tv.classList.toggle('on', !!CHN[ch]); sfx.tick(); if (ch === 0) PSay.say('tv'); pTick(me); });
    const fan = $('[data-fan]', root); pClick(fan, () => { fan.classList.toggle('spin'); tone([200, 220], .1, 'sawtooth', .04); pTick(me); });
    const tub = $('.tub', root); pClick($('[data-tap]', root), () => { tub.classList.toggle('full'); sfx.splash(); pTick(me); });
    $$('[data-lamp]', root).forEach(l => { const rm = l.closest('.room'); pClick(l, () => { rm.classList.toggle('dark'); sfx.tick(); }); });
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag && Hand.drag($('.pi.char', root), $('.tub', root)), 1200);
    $('#hintBtn').onclick = () => Hand.drag ? Hand.drag($('.pi.char', root), $('.bed', root)) : Hand.tap($('.pi.char', root), 2);
  } });

/* =====================================================================
   2. BẾP VIỆT
   ===================================================================== */
act({ id: 'kitchen', zone: 'P', brain: 'R', ic: '🍲', name: 'Bếp Việt', sub: 'Nấu phở, gói bánh chưng, dọn rửa',
  run() {
    const me = this;
    const ING = [['pho', FDI('pho'), 'Bánh phở'], ['bo', '🥩', 'Thịt bò'], ['ga', '🍗', 'Thịt gà'], ['ca', '🐟', 'Cá'], ['tom', '🦐', 'Tôm'], ['trung', '🥚', 'Trứng'],
      ['gao', '🍚', 'Gạo'], ['cachua', '🍅', 'Cà chua'], ['hanh', '🧅', 'Hành'], ['rau', '🥬', 'Rau'], ['ot', '🌶️', 'Ớt'], ['chanh', '🍋', 'Chanh'], ['carot', '🥕', 'Cà rốt'], ['nam', FDI('nam'), 'Nấm hương'], ['rauthom', FDI('rau'), 'Rau thơm'],
      ['la', FDI('la'), 'Lá dong'], ['nep', FDI('nep'), 'Gạo nếp'], ['dau', FDI('dau'), 'Đỗ xanh'], ['thit', '🥓', 'Thịt lợn']];
    const { tok, root } = pStage(me, '🍲', 'Kéo đồ ăn thả vào nồi, vặn núm bật bếp. Lá dong, gạo nếp, đỗ xanh, thịt đặt lên mâm để gói bánh chưng.', 'kitchen',
      `<div class="pshelf">${ING.map(g => `<div class="psp ing" data-ing="${g[0]}" title="${g[2]}">${g[1]}</div>`).join('')}</div>
      <div class="stove"><div class="pot2" data-z="pot"><div class="lid"></div><div class="inpot"></div><div class="psteam">♨️</div></div><div class="flame">🔥</div><button class="knob" data-knob>🔘</button></div>
      <div class="pboard" data-z="board"><span class="knife">🔪</span></div>
      <div class="bcmat" data-z="bc"><div class="bcslots">${['la', 'nep', 'dau', 'thit'].map(k => `<i data-s="${k}">${ING.find(g => g[0] === k)[1]}</i>`).join('')}</div><button class="bcbtn" data-bc>🎁 Gói bánh</button></div>
      <div class="sink" data-z="sink">🚿</div><div class="trash" data-z="trash">🗑️</div>
      <div class="diner" data-z="eat">${pmit()}<span class="plate">🍽️</span></div>`);
    let fire = false, pot = [], cookT = 0, cooked = false; const bc = new Set();
    const potEl = $('.pot2', root), inpot = $('.inpot', root), stove = $('.stove', root);
    const drawPot = () => { inpot.innerHTML = pot.slice(-6).map(k => `<i>${ING.find(g => g[0] === k)[1]}</i>`).join(''); potEl.classList.toggle('cook', fire && pot.length > 0); potEl.classList.toggle('done', cooked); };
    const dish = () => { const s = new Set(pot); const has = k => s.has(k);
      if (has('pho') && has('bo')) return 'phobo'; if (has('pho')) return 'phoga'; if (has('ca') && (has('cachua') || has('chanh'))) return 'canhchua';
      if (has('gao') && has('trung')) return 'comrang'; if (has('gao') || has('nep')) return 'com'; if (has('tom') && has('rau')) return 'canhtom';
      if (s.size === 1 && has('trung')) return 'trung'; if ([...s].every(k => ['rau', 'carot', 'nam', 'hanh', 'cachua'].includes(k))) return 'rau'; return 'lau'; };
    const onDrop = (el, z, x, y) => {
      const k = el.dataset.k, zt = z && z.dataset.z;
      if (zt === 'trash') { el.classList.add('pgone'); tone([400, 200], .08, 'sine', .1); setTimeout(() => el.remove(), 300); return pTick(me); }
      if (k === 'sponge') { const sp = z && z.closest('.spill'); if (sp || zt === 'spill') { (sp || z).classList.add('pgone'); setTimeout(() => (sp || z).remove(), 400); sfx.ok(); PSay.say('clean', true); pTick(me); } return; }
      if (k === 'ing') {
        if (zt === 'pot') { if (cooked) { cooked = false; pot = []; } pot.push(el.dataset.ing); el.remove(); sfx.splash(); cookT = 0; drawPot(); PSay.say('inPot'); return pTick(me); }
        if (zt === 'board') { pOn(el, root, z, .45, .5); el.classList.add('onboard'); return; }
        if (zt === 'bc' && ['la', 'nep', 'dau', 'thit'].includes(el.dataset.ing)) { bc.add(el.dataset.ing); el.remove(); sfx.ok(); $(`[data-s="${el.dataset.ing}"]`, root).classList.add('have');
          if (bc.size === 4) { $('.bcmat', root).classList.add('ready'); PSay.say('bcReady', true); } return pTick(me); }
        if (zt === 'sink') { el.classList.add('pgone'); sfx.splash(); pFloat(root, '🫧', x, y, 'up'); PSay.say('wash'); setTimeout(() => el.remove(), 400); return pTick(me); }
        if (zt === 'eat') return feed(el, x, y);
        if (!z && el.dataset.ing === 'trung' && y > pRel(root, $('.counter', root)).y + 30) { /* trứng rơi xuống đất */
          const s = pItem(root, PA.splat, 0, 0, 'spill fixed', { z: 'spill' }); pPut(s, root, x, y); el.remove(); tone([500, 150], .06, 'square', .06); PSay.say('splat', true); }
      }
      if (k === 'dish' && zt === 'eat') return feed(el, x, y);
      if (k === 'dish' && zt === 'sink') { el.classList.add('pgone'); sfx.splash(); PSay.say('wash'); setTimeout(() => el.remove(), 400); }
    };
    const feed = (el, x, y) => {
      const spicy = el.dataset.ing === 'ot' || (el.dataset.has || '').includes('ot'); el.style.transition = 'all .4s'; pOn(el, root, $('.diner', root), .6, .6);
      setTimeout(() => { el.classList.add('eaten'); tone([300, 360, 300, 360], .08, 'triangle', .15); pFloat(root, spicy ? '🥵' : '😋', x, y - 30, 'up'); setTimeout(() => el.remove(), 700); }, 400);
      PSay.say(spicy ? 'spicy' : 'yum', true); pTick(me);
    };
    const dOpt = { drop: onDrop };
    $$('.psp', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'small ing', { k: 'ing', ing: s.dataset.ing }), dOpt));
    const sponge = pItem(root, FDI('sponge'), 70, 82, 'tool', { k: 'sponge' }); pDrag(sponge, root, dOpt);
    pTap($('[data-knob]', root), () => { fire = !fire; stove.classList.toggle('on', fire); fire ? tone([120, 160, 200], .08, 'sawtooth', .05) : sfx.tick(); if (fire) PSay.say('fireOn'); drawPot(); pTick(me); });
    pClick(potEl, e => { if (!cooked) { sfx.boing(); return; } const d = dish(); const r = pRel(root, potEl);
      const el = pItem(root, `<span class="bowl">${PLAY_DISH[d][1]}</span><small>${PLAY_DISH[d][0]}</small>`, 0, 0, 'dish', { k: 'dish', has: pot.join(',') }); pPut(el, root, r.x + r.w * .5, r.y - 40); pDrag(el, root, dOpt);
      Confetti.burst(innerWidth / 2, innerHeight / 3, 20); sfx.win(); Voice.say(PLAY_SAY['dish_' + d][0]); PSay.t = Date.now(); pot = []; cooked = false; drawPot(); pTick(me); });
    pClick($('.pboard', root), () => { const it = $$('.pi.onboard', root)[0]; if (!it) { sfx.tick(); return; } const r = pRel(root, it);
      for (let i = 0; i < 3; i++) { const c = pItem(root, it.innerHTML, 0, 0, 'tiny ing', { k: 'ing', ing: it.dataset.ing }); pPut(c, root, r.x + r.w / 2 + (i - 1) * 26, r.y + r.h / 2 + (i % 2) * 8); pDrag(c, root, dOpt); }
      it.remove(); $('.knife', root).classList.add('chop'); setTimeout(() => $('.knife', root).classList.remove('chop'), 300); tone([900, 700], .04, 'square', .08); PSay.say('chop'); pTick(me); });
    pTap($('[data-bc]', root), () => { if (bc.size < 4) { sfx.boing(); return; } bc.clear(); $$('.bcslots i', root).forEach(i => i.classList.remove('have')); $('.bcmat', root).classList.remove('ready');
      const r = pRel(root, $('.bcmat', root)); const el = pItem(root, FDI('banhchung'), 0, 0, 'dish big', { k: 'dish' }); pPut(el, root, r.x + r.w / 2, r.y - 30); pDrag(el, root, dOpt);
      sfx.win(); Confetti.burst(innerWidth / 2, innerHeight / 2, 40); PSay.say('bcDone', true); addStar(1, me.brain); });
    (function loop() { if (!alive(tok)) return; if (fire && pot.length && !cooked) { cookT++; if (cookT > 240) { cooked = true; drawPot(); sfx.ok(); PSay.say('cooked', true); } } requestAnimationFrame(loop); })();
    setTimeout(() => alive(tok) && pFreeAll(['.stove', '.pboard', '.bcmat', '.sink', '.trash', '.diner'].map(q => $(q, root)), root, {}), 150);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag && Hand.drag($('.psp.ing', root), potEl), 1200);
    $('#hintBtn').onclick = () => Hand.drag ? Hand.drag($('.psp.ing', root), potEl) : Hand.tap(potEl, 2);
  } });

/* =====================================================================
   3. CHỢ QUÊ
   ===================================================================== */
act({ id: 'market', zone: 'P', brain: 'LR', ic: '🧺', name: 'Chợ quê', sub: 'Na bán hàng, khách đến mua',
  run() {
    const me = this; const goods = byAge(PLAY_GOODS.slice(0, 8), PLAY_GOODS.slice(0, 10), PLAY_GOODS);
    const { tok, root } = pStage(me, '🧺', 'Khách muốn mua gì? Kéo đúng món vào giỏ của khách. Đặt hàng lên cân để xem nặng bao nhiêu.', 'market',
      `<div class="awning"></div><div class="mbg">🏯🌳🛖🌴🛖🌳</div>
      <div class="stall">${goods.map(g => `<div class="psp gd" data-g="${g[0]}"><span>${g[1]}</span>${AGE() > 1 ? `<small>${vnd(g[3])}</small>` : ''}</div>`).join('')}</div>
      <div class="scale" data-z="scale"><div class="dial"><i class="needle"></i></div><div class="ptray"></div><b class="kg">0 g</b></div>
      <div class="cash"><span>💰</span><b id="cashT">0đ</b></div>
      <div class="cust" data-z="cust"></div>`);
    $('.mbg', root).remove();
    { const na = pItem(root, typeof naImg === 'function' ? naImg('chao', 'mkna') : '👧', 46, 38, 'char', { k: 'char', z: 'who', role: 'na' }); pDrag(na, root, {}); }
    setTimeout(() => alive(tok) && pFreeAll(['.stall', '.scale', '.cash', '.cust'].map(q => $(q, root)), root, {}), 150);
    let total = 0, cur = null; const cust = $('.cust', root);
    const PEOPLE = ['👵', '👴', '👩', '👨', '🧑‍🌾', '👩‍🦳', '🧕', '👨‍🍳', 'mit'];
    const next = async () => {
      if (!alive(tok)) return; const p = pick(PEOPLE); const n = Math.min(goods.length, rnd(1, byAge(1, 2, 3)));
      const want = sample(goods, n).map(g => ({ g, done: false }));
      cur = { want };
      cust.innerHTML = `<div class="who">${p === 'mit' ? pmit() : p}<span class="bskt">🧺</span></div><div class="pbub">${want.map(w => `<span data-w="${w.g[0]}">${w.g[1]}</span>`).join('')}</div>`;
      cust.classList.remove('leave'); cust.classList.add('come'); tone([660, 880], .1, 'sine', .12);
      await sleep(900); if (!alive(tok)) return; Voice.say(PLAY_SAY['want_' + want[0].g[0]][0]); PSay.t = Date.now();
    };
    const onDrop = (el, z, x, y) => {
      const zt = z && z.dataset.z, g = goods.find(q => q[0] === el.dataset.g);
      if (zt === 'scale') { pOn(el, root, $('.ptray', root), .5, .2); const w = g[4]; $('.needle', root).style.transform = `rotate(${Math.min(170, w / 3000 * 170) - 85}deg)`;
        $('.kg', root).textContent = w >= 1000 ? (w / 1000).toLocaleString('vi-VN') + ' kg' : w + ' g'; sfx.boing(); PSay.say('weigh'); el.dataset.on = 'scale'; return pTick(me); }
      if (el.dataset.on === 'scale') { el.dataset.on = ''; $('.needle', root).style.transform = 'rotate(-85deg)'; $('.kg', root).textContent = '0 g'; }
      if (zt === 'cust' && cur) {
        const w = cur.want.find(q => q.g[0] === g[0] && !q.done);
        if (w) { w.done = true; el.classList.add('pgone'); setTimeout(() => el.remove(), 300); $(`[data-w="${g[0]}"]`, cust).classList.add('ok'); sfx.ok(); pTick(me);
          const left = cur.want.find(q => !q.done);
          if (left) { Voice.say(PLAY_SAY['want_' + left.g[0]][0]); PSay.t = Date.now(); }
          else { const sum = cur.want.reduce((a, q) => a + q.g[3], 0); cur = null; pay(sum); }
        } else { el.style.transition = 'all .4s'; el.style.left = '50%'; el.style.top = '70%'; setTimeout(() => el.remove(), 400); sfx.boing(); cust.classList.add('pshake'); setTimeout(() => cust.classList.remove('pshake'), 500); PSay.say('notThis', true); }
      } else if (zt !== 'scale') { setTimeout(() => { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); }, 2500); }
    };
    const pay = async sum => {
      const notes = []; let s = sum; [500000, 200000, 100000, 50000, 20000, 10000, 5000, 2000, 1000].forEach(v => { while (s >= v) { notes.push(v); s -= v; } });
      const c = pRel(root, cust), t = pRel(root, $('.cash', root));
      notes.forEach((v, i) => setTimeout(() => { const f = document.createElement('div'); f.className = 'pmoney'; f.innerHTML = money(v); root.appendChild(f);
        f.style.left = c.x + c.w * .3 + 'px'; f.style.top = c.y + c.h * .4 + 'px'; requestAnimationFrame(() => { f.style.left = t.x + 'px'; f.style.top = t.y + 'px'; f.style.opacity = '.2'; });
        setTimeout(() => f.remove(), 900); tone([1200, 1600], .05, 'sine', .1); }, i * 250));
      await sleep(notes.length * 250 + 600); total += sum; $('#cashT', root).textContent = vnd(total); $('.cash', root).classList.add('bump'); setTimeout(() => $('.cash', root).classList.remove('bump'), 600);
      PSay.say('thanks', true); Confetti.burst(innerWidth * .7, innerHeight * .5, 18);
      cust.classList.remove('come'); cust.classList.add('leave'); await sleep(1800); next();
    };
    const dOpt = { drop: onDrop };
    $$('.psp', root).forEach(sp => pSpawner(sp, root, s => pItem(root, goods.find(g => g[0] === s.dataset.g)[1], 0, 0, 'small', { k: 'g', g: s.dataset.g }), dOpt));
    setTimeout(() => { if (alive(tok)) { PSay.say('shopOpen', true); setTimeout(next, 2600); } }, 3800);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.drag && Hand.drag($('.psp', root), cust), 7500);
    $('#hintBtn').onclick = () => { const w = cur && cur.want.find(q => !q.done); const sp = w && $(`.psp[data-g="${w.g[0]}"]`, root); if (sp && Hand.drag) Hand.drag(sp, cust); else if (sp) Hand.tap(sp, 2); };
  } });

/* =====================================================================
   4. PHỐ PHƯỜNG
   ===================================================================== */
act({ id: 'town', zone: 'P', brain: 'R', ic: '🏙️', name: 'Phố phường của Na', sub: 'Xây nhà, xếp khu phố, xe chạy, đèn giao thông',
  run() {
    const me = this;
    const TB = [['nhaong', 'Nhà ống', 1.0], ['nhangoi', 'Nhà mái ngói', 1.0], ['bietthu', 'Biệt thự', 1.2], ['chungcu', 'Chung cư', 1.3], ['truong', 'Trường học', 1.4], ['benhvien', 'Bệnh viện', 1.3],
      ['congan', 'Đồn công an', 1.2], ['cuuhoa', 'Trạm cứu hỏa', 1.3], ['cho', 'Chợ', 1.3], ['sieuthi', 'Siêu thị', 1.2], ['buudien', 'Bưu điện', 1.2], ['chua', 'Ngôi chùa', 1.3],
      ['congvien', 'Công viên', 1.2], ['cay', 'Cây xanh', .7], ['xebuyt', 'Trạm xe buýt', .7], ['den', 'Đèn giao thông', .45]];
    TB.forEach(t => { PLAY_SAY['tb_' + t[0]] = [{ nhaong: 'Nhà ống cao ba tầng, có ban công trồng hoa.', nhangoi: 'Nhà mái ngói đỏ ấm áp.', bietthu: 'Biệt thự có vườn cây xinh xắn.', chungcu: 'Chung cư cao tầng, nhiều gia đình cùng ở.',
      truong: 'Trường học, nơi các bạn nhỏ đến học.', benhvien: 'Bệnh viện, nơi bác sĩ chữa bệnh.', congan: 'Đồn công an giữ bình yên cho khu phố.', cuuhoa: 'Trạm cứu hỏa, các chú lính cứu hỏa luôn sẵn sàng.',
      cho: 'Chợ đông vui, bán rau, cá, trái cây.', sieuthi: 'Siêu thị có rất nhiều hàng hóa.', buudien: 'Bưu điện gửi thư và quà đi xa.', chua: 'Ngôi chùa cổ yên bình.', congvien: 'Công viên có đài phun nước mát rượi.',
      cay: 'Cây xanh cho bóng mát.', xebuyt: 'Trạm xe buýt, mọi người chờ xe ở đây.', den: 'Đèn giao thông: đỏ dừng lại, xanh được đi.' }[t[0]]]; });
    const VEH = [['moto', '🛵', 2.2], ['bike', '🚲', 1.4], ['xichlo', ART.xichlo, 1.1], ['bus', '🚌', 1.6], ['taxi', '🚕', 2.4], ['fire', '🚒', 2.6], ['amb', '🚑', 2.8], ['police', '🚓', 2.6], ['truck', '🚛', 1.5], ['car', '🚗', 2.3]];
    const PED = ['👧', '👦', '👵', '👨‍🦯', '🐕', '👩‍🍼'];
    const { tok, root } = pStage(me, '🏙️', 'Chạm nút 🏗️ để chọn công trình, kéo ra đặt cạnh đường để xây khu phố. Kéo xe xuống đường cho xe chạy, chạm đèn giao thông để đổi màu. Nhà cửa đều kéo đi và phóng to thu nhỏ được.', 'town2',
      `<div class="tbtop"><button class="tbb" data-a="build">🏗️<small>Xây</small></button><button class="tbb" data-a="sun">☀️</button></div>
      <div class="tbtray">${TB.map(t => `<div class="psp tbs" data-b="${t[0]}">${pG('t-' + t[0], '🏠')}<small>${t[1]}</small></div>`).join('')}</div>
      <div class="light tlight" data-light><i class="r"></i><i class="y"></i><i class="g on"></i></div>
      <div class="garage" data-z="garage">${VEH.map(v => `<div class="psp vh" data-v="${v[0]}">${v[1]}</div>`).join('')}<span class="sep"></span>${PED.map(p => `<div class="psp pd" data-p="${p}">${p}</div>`).join('')}</div>`);
    /* hai con đường chéo của ảnh nền (tọa độ % theo khung), giao nhau ở giữa */
    const ROADS = [[[0, 92.5], [77.6, 27.6]], [[19.4, 29.7], [100, 89]]], CX = [50.1, 50.7];
    const flipFor = (v, dx) => GFX_ON ? dx > 0 : ((dx > 0) !== (v === 'xichlo'));
    let light = 'g'; const cars = [], peds = []; const lightEl = $('[data-light]', root);
    const setLight = l => { light = l; $$('i', lightEl).forEach(i => i.classList.toggle('on', i.classList.contains(l))); };
    const R = () => root.getBoundingClientRect();
    const roadPt = (ri, t, lane) => { const [a, b] = ROADS[ri], r = R(); const x = (a[0] + (b[0] - a[0]) * t) / 100 * r.width, y = (a[1] + (b[1] - a[1]) * t) / 100 * r.height;
      const dx = (b[0] - a[0]) / 100 * r.width, dy = (b[1] - a[1]) / 100 * r.height, L = Math.hypot(dx, dy); const off = (lane ? 1 : -1) * r.width * .018; return [x - dy / L * off, y + dx / L * off, dx, dy]; };
    const nearRoad = (x, y) => { const r = R(); let best = null; ROADS.forEach(([a, b], ri) => { const ax = a[0] / 100 * r.width, ay = a[1] / 100 * r.height, bx = b[0] / 100 * r.width, by = b[1] / 100 * r.height;
      const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy; let t = ((x - ax) * vx + (y - ay) * vy) / L2; t = Math.max(0, Math.min(1, t)); const px = ax + vx * t, py = ay + vy * t, d = Math.hypot(x - px, y - py);
      const side = ((x - ax) * vy - (y - ay) * vx) < 0 ? 1 : 0; if (d < r.width * .06 && (!best || d < best.d)) best = { ri, t, d, lane: side }; }); return best; };
    const tCenter = ri => { const [a, b] = ROADS[ri]; return Math.abs(b[0] - a[0]) > 1 ? (CX[0] - a[0]) / (b[0] - a[0]) : 0.5; };
    const onDrop = (el, z, x, y) => {
      const zt = z && z.dataset.z;
      if (zt === 'garage') { el.classList.add('pgone'); setTimeout(() => el.remove(), 300); [cars, peds].forEach(L => { const i = L.findIndex(c => c.el === el); if (i >= 0) L.splice(i, 1); }); return; }
      if (el.dataset.k === 'veh') { let c = cars.find(c => c.el === el); if (!c) { c = { el, v: VEH.find(v => v[0] === el.dataset.v) }; cars.push(c); }
        const n = nearRoad(x, y); if (n) { c.ri = n.ri; c.t = n.t; c.lane = n.lane; c.dir = n.lane ? 1 : -1; c.on = true; sfx.pop(); pTick(me); } else c.on = false; }
      if (el.dataset.k === 'ped') { let p = peds.find(p => p.el === el); if (!p) { p = { el }; peds.push(p); } p.walk = true; p.d = Math.random() < .5 ? 1 : -1; }
    };
    const dOpt = { drop: onDrop, start: el => { const c = cars.find(c => c.el === el); if (c) c.on = false; const p = peds.find(p => p.el === el); if (p) p.walk = false; } };
    $$('.psp.vh', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.innerHTML, 0, 0, 'veh v-' + s.dataset.v, { k: 'veh', v: s.dataset.v }), dOpt));
    $$('.psp.pd', root).forEach(sp => pSpawner(sp, root, s => pItem(root, s.dataset.p, 0, 0, 'ped char', { k: 'ped' }), dOpt));
    /* công trình */
    const tapB = el => pClick(el, () => { el.classList.toggle('lit'); note(523 + rnd(0, 4) * 60, .4, .15); PSay.say('tb_' + el.dataset.b, true); iaPop(el); pTick(me); });
    const mkB = (k, x, y) => { const t = TB.find(q => q[0] === k); const el = pItem(root, pG('t-' + k, '🏠'), x, y, 'tbld', { b: k }); el.style.setProperty('--tb', t[2]); pDrag(el, root, {}); tapB(el); return el; };
    $$('.tbs', root).forEach(sp => pSpawner(sp, root, s => { $('.tbtray', root).classList.remove('on'); const t = TB.find(q => q[0] === s.dataset.b); const el = pItem(root, s.querySelector('img') ? s.querySelector('img').outerHTML : '🏠', 0, 0, 'tbld', { b: t[0] });
      el.style.setProperty('--tb', t[2]); tapB(el); PSay.say('tb_' + t[0]); sfx.boing(); return el; }, { drop: () => pTick(me) }));
    [['chungcu', 38, 0], ['truong', 52, 6], ['nhaong', 8, 28], ['congvien', 2, 50], ['benhvien', 78, 26], ['cho', 76, 46], ['nhangoi', 44, 58], ['cay', 30, 14]].forEach(([k, x, y]) => mkB(k, x, y));
    $$('.tbb', root).forEach(b => pTap(b, () => { sfx.flip(); if (b.dataset.a === 'build') $('.tbtray', root).classList.toggle('on');
      else { const n = root.classList.toggle('pnight'); b.textContent = n ? '🌙' : '☀️'; $$('.tbld', root).forEach(e => e.classList.toggle('lit', n)); PSay.say(n ? 'night' : 'day', true); pTick(me); } }));
    pTap(lightEl, () => { const n = { g: 'y', y: 'r', r: 'g' }[light]; setLight(n); sfx.tick(); if (n === 'r') PSay.say('red', true); if (n === 'g') PSay.say('green', true); pTick(me); });
    const honk = el => { const t = el.dataset.v; el.classList.add('honk'); setTimeout(() => el.classList.remove('honk'), 600);
      if (['amb', 'fire', 'police'].includes(t)) { [0, 1, 2, 3].forEach(i => setTimeout(() => tone([i % 2 ? 660 : 880], .25, 'sine', .12), i * 260)); el.classList.add('siren'); setTimeout(() => el.classList.remove('siren'), 3000); PSay.say('siren', true); }
      else { tone([440, 0.0001, 440], .09, 'square', .07); PSay.say('honk'); } };
    let downT = 0, downXY = null; root.addEventListener('pointerdown', e => { downT = Date.now(); downXY = [e.clientX, e.clientY]; }, true);
    root.addEventListener('pointerup', e => { const v = e.target.closest('.pi.veh'); if (v && Date.now() - downT < 250 && downXY && Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) < 8) honk(v); }, true);
    let last = performance.now();
    (function loop(now) {
      if (!alive(tok)) return; const dt = Math.min(3, (now - last) / 16.7); last = now; const r = R();
      cars.forEach(c => { if (!c.on) return; const [a, b] = ROADS[c.ri]; const len = Math.hypot((b[0] - a[0]) / 100 * r.width, (b[1] - a[1]) / 100 * r.height);
        let sp = c.v[2] * dt * .55 / len; const tc = tCenter(c.ri), stopT = tc - c.dir * .07;
        if (light === 'r' || (light === 'y' && !['amb', 'fire', 'police'].includes(c.v[0]))) { const ahead = (stopT - c.t) * c.dir; if (ahead > 0 && ahead < sp * 30) sp = Math.max(0, ahead * .15); }
        cars.forEach(o => { if (o === c || !o.on || o.ri !== c.ri || o.lane !== c.lane) return; const g = (o.t - c.t) * c.dir; if (g > 0 && g < .07) sp = Math.min(sp, Math.max(0, (g - .05) * .3)); });
        c.t += sp * c.dir; if (c.t > 1.05) c.t = -.05; if (c.t < -.05) c.t = 1.05;
        const [x, y, dx, dy] = roadPt(c.ri, c.t, c.lane); const w = c.el.offsetWidth, h = c.el.offsetHeight; c.el.style.left = (x - w / 2) / r.width * 100 + '%'; c.el.style.top = (y - h * .75) / r.height * 100 + '%';
        const ddx = dx * c.dir, ddy = dy * c.dir; c.el.classList.toggle('flip', flipFor(c.v[0], ddx)); c.el.style.rotate = (Math.atan2(ddy, Math.abs(ddx)) * 57 * (ddx > 0 ? 1 : -1) * .6).toFixed(1) + 'deg'; c.el.style.zIndex = 5 + Math.round(y / r.height * 10); });
      peds.forEach(p => { if (!p.walk) return; const q = pRel(root, p.el); let nx = q.x + q.w / 2 + p.d * .4 * dt; if (nx < 10 || nx > r.width - 10) p.d *= -1; p.el.style.left = (q.x + p.d * .4 * dt) / r.width * 100 + '%'; p.el.classList.toggle('flip', p.d > 0); });
      requestAnimationFrame(loop);
    })(last);
    setTimeout(() => { if (!alive(tok)) return; [['moto', 0, .2, 1], ['bus', 1, .7, 0], ['taxi', 0, .8, 0], ['xichlo', 1, .3, 1]].forEach(([v, ri, t, lane]) => {
      const s = $(`.psp[data-v="${v}"]`, root); const el = pItem(root, s.innerHTML, 0, 0, 'veh v-' + v, { k: 'veh', v }); pDrag(el, root, dOpt);
      cars.push({ el, v: VEH.find(q => q[0] === v), ri, t, lane, dir: lane ? 1 : -1, on: true }); }); pFreeAll([lightEl], root, {}); }, 300);
    PSay.say('tOpen', true);
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('.tbb', root)), 1500);
    $('#hintBtn').onclick = () => Hand.tap(lightEl, 2);
  } });
PLAY_SAY.tOpen = ['Chào mừng Na đến phố phường! Na chạm nút xây để chọn nhà cửa, rồi kéo ra xây khu phố thật đẹp nhé!'];
NARR.town = 'Phố phường của Na! Na chọn công trình như nhà ống, trường học, bệnh viện, chợ, rồi kéo ra xây khu phố. Thả xe xuống đường cho xe chạy và nhớ bật đèn giao thông nhé!';

/* =====================================================================
   5. KHỐI GỖ (vật lý đơn giản: rơi, chồng, trượt khỏi mép, rung đổ)
   ===================================================================== */
act({ id: 'blocks', zone: 'P', brain: 'LR', ic: '🪵', name: 'Khối gỗ', sub: 'Xếp nhà, xếp tháp, rung cho đổ',
  run() {
    const me = this;
    const { tok, root } = pStage(me, '🪵', 'Kéo khối gỗ từ khay lên để xếp. Khối nào lệch quá mép sẽ rơi. Bấm nút núi lửa 🌋 để rung cho đổ.', 'blocks',
      `<canvas id="bk"></canvas><div class="bkbtns"><button class="icon-btn" data-shake>🌋</button><button class="icon-btn" data-clear>🧹</button></div><div class="bkh" id="bkh"></div>`);
    const cv = $('#bk', root), x = cv.getContext('2d'); let W, H, D, U, TRAY, FLOOR;
    const fit = () => { D = devicePixelRatio || 1; W = cv.width = root.clientWidth * D; H = cv.height = root.clientHeight * D; U = Math.min(W, H) / 14; TRAY = H - U * 2.2; FLOOR = TRAY - 4 * D; };
    fit();
    const TYPES = [['sq', 1, 1, '#e9c46a'], ['long', 3, .7, '#d4a373'], ['tall', .8, 2, '#bc8a5f'], ['tri', 2, 1, '#e76f51'], ['arch', 2, 1.2, '#2a9d8f'], ['cyl', 1, 1.6, '#f4a261'], ['half', 1.4, .7, '#8ecae6'], ['mit', 1.2, 1.2, '#ffb703']];
    const blocks = []; let held = null, hx = 0, hy = 0, placed = 0;
    const trayPos = () => TYPES.map((t, i) => { const n = TYPES.length, cw = W / n; return { t, cx: cw * (i + .5), cy: TRAY + U * 1.1, s: Math.min(cw * .8 / (t[1] * U), 1.4 * U / (t[2] * U), .8) }; });
    const mk = (t, cx, cy) => ({ t: t[0], w: t[1] * U, h: t[2] * U, c: t[3], x: cx - t[1] * U / 2, y: cy - t[2] * U / 2, vx: 0, vy: 0, rot: 0, vr: 0, rest: false });
    const draw = b => {
      x.save(); x.translate(b.x + b.w / 2, b.y + b.h / 2); x.rotate(b.rot); const w = b.w, h = b.h; x.fillStyle = b.c; x.strokeStyle = 'rgba(60,30,10,.45)'; x.lineWidth = 2 * D;
      x.beginPath();
      if (b.t === 'mit') { x.font = `${h * .95}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🐱', 0, h * .05); x.restore(); return; }
      if (b.t === 'tri') { x.moveTo(-w / 2, h / 2); x.lineTo(0, -h / 2); x.lineTo(w / 2, h / 2); x.closePath(); }
      else if (b.t === 'arch') { x.moveTo(-w / 2, h / 2); x.lineTo(-w / 2, -h / 2); x.lineTo(w / 2, -h / 2); x.lineTo(w / 2, h / 2); x.lineTo(w * .28, h / 2); x.arc(0, h / 2, w * .28, 0, Math.PI, true); x.closePath(); }
      else if (b.t === 'cyl') { x.roundRect ? x.roundRect(-w / 2, -h / 2, w, h, w * .45) : x.rect(-w / 2, -h / 2, w, h); }
      else if (b.t === 'half') { x.moveTo(-w / 2, h / 2); x.arc(0, h / 2, w / 2, Math.PI, 0); x.closePath(); }
      else x.rect(-w / 2, -h / 2, w, h);
      x.fill(); x.stroke();
      { x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 1.5 * D; x.beginPath(); for (let i = 1; i < 3; i++) { x.moveTo(-w / 2 + 4 * D, -h / 2 + h * i / 3); x.lineTo(w / 2 - 4 * D, -h / 2 + h * i / 3 + 2 * D); } x.stroke(); }

      x.restore();
    };
    const over = (a, b) => a.x < b.x + b.w - 1 && a.x + a.w > b.x + 1 && a.y < b.y + b.h && a.y + a.h > b.y;
    const step = () => {
      const g = .5 * D * (U / 40 / D);
      blocks.forEach(b => { if (b === held) return; b.vy += g; b.x += b.vx; b.y += b.vy; b.vx *= .985; if (b.x < 0) { b.x = 0; b.vx *= -.4; } if (b.x + b.w > W) { b.x = W - b.w; b.vx *= -.4; } });
      const order = blocks.filter(b => b !== held).sort((a, b) => (b.y + b.h) - (a.y + a.h));
      order.forEach(b => {
        let land = null, supL = Infinity, supR = -Infinity;
        if (b.y + b.h >= FLOOR) { land = FLOOR; supL = -1e9; supR = 1e9; }
        order.forEach(o => { if (o === b) return; if (b.x < o.x + o.w - 2 && b.x + b.w > o.x + 2 && b.y + b.h >= o.y && b.y + b.h - b.vy <= o.y + 6 * D + Math.abs(b.vy)) {
          if (land === null || o.y <= land + 1) { if (land === null || o.y < land - 1) { supL = Infinity; supR = -Infinity; } land = Math.min(land === null ? o.y : land, o.y); supL = Math.min(supL, o.x); supR = Math.max(supR, o.x + o.w); } } });
        if (land !== null) {
          if (b.vy > 3 * D) wood(Math.min(.35, b.vy / (20 * D)));
          b.y = land - b.h; b.vy = 0; b.rot *= .6; b.vr = 0;
          const cx = b.x + b.w / 2;
          if (cx < supL) b.vx = Math.min(b.vx, -1.2 * D); else if (cx > supR) b.vx = Math.max(b.vx, 1.2 * D); else { b.vx *= .7; if (Math.abs(b.vx) < .05) b.vx = 0; }
          if (cx < supL || cx > supR) b.vr = (cx < supL ? -1 : 1) * .03;
        } else b.rot += b.vr;
        /* đẩy ngang khi chồng lấn cạnh nhau */
        order.forEach(o => { if (o === b || !over(b, o)) return; const dy = Math.min(b.y + b.h - o.y, o.y + o.h - b.y), dx = Math.min(b.x + b.w - o.x, o.x + o.w - b.x);
          if (dx < dy) { const s = b.x < o.x ? -1 : 1; b.x += s * dx / 2; o.x -= s * dx / 2; b.vx *= .5; } });
      });
    };
    const towerH = () => { const top = Math.min(FLOOR, ...blocks.filter(b => b !== held && Math.abs(b.vy) < 1).map(b => b.y)); return Math.max(0, Math.round((FLOOR - top) / U)); };
    let bestH = 0, saidTall = false;
    const render = () => {
      x.clearRect(0, 0, W, H); const sky = x.createLinearGradient(0, 0, 0, FLOOR); sky.addColorStop(0, '#caf0f8'); sky.addColorStop(1, '#fefae0'); x.fillStyle = sky; x.fillRect(0, 0, W, FLOOR);
      x.fillStyle = '#b08968'; x.fillRect(0, FLOOR, W, H - FLOOR); x.fillStyle = '#7f5539'; x.fillRect(0, TRAY, W, H - TRAY);
      x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = D; for (let i = 1; i <= 12; i++) { const yy = FLOOR - i * U; if (yy < 0) break; x.beginPath(); x.moveTo(0, yy); x.lineTo(U * .4, yy); x.stroke(); x.fillStyle = 'rgba(0,0,0,.35)'; x.font = `${U * .3}px sans-serif`; x.fillText(i, U * .5, yy + U * .1); }
      trayPos().forEach(p => { const b = mk(p.t, p.cx, p.cy); b.w *= p.s; b.h *= p.s; b.x = p.cx - b.w / 2; b.y = p.cy - b.h / 2; draw(b); });
      blocks.forEach(draw);
    };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * D, (e.clientY - r.top) * D]; };
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', e => {
      const [px, py] = pt(e); Hand.stop(); cv.setPointerCapture(e.pointerId);
      if (py > TRAY) { const tp = trayPos(); const p = tp.reduce((a, q) => Math.abs(q.cx - px) < Math.abs(a.cx - px) ? q : a); held = mk(p.t, px, py - U); blocks.push(held); sfx.pop(); }
      else { for (let i = blocks.length - 1; i >= 0; i--) { const b = blocks[i]; if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { held = b; blocks.splice(i, 1); blocks.push(b); sfx.pop(); break; } } }
      if (held) { hx = px - held.x; hy = py - held.y; held.vx = held.vy = 0; held.rot = 0; }
    });
    let lastP = null;
    cv.addEventListener('pointermove', e => { if (!held) return; const [px, py] = pt(e); const nx = Math.max(0, Math.min(W - held.w, px - hx)), ny = Math.min(FLOOR - held.h, py - hy);
      held.vx = (nx - held.x) * .3; held.vy = (ny - held.y) * .3; held.x = nx; held.y = ny; });
    const rel = () => { if (!held) return; const b = held; held = null; b.vx = Math.max(-6 * D, Math.min(6 * D, b.vx)); b.vy = Math.max(-6 * D, Math.min(6 * D, b.vy));
      if (b.y + b.h > TRAY - 2) { blocks.splice(blocks.indexOf(b), 1); return; } placed++; pTick(me); };
    cv.addEventListener('pointerup', rel); cv.addEventListener('pointercancel', rel);
    pTap($('[data-shake]', root), () => { blocks.forEach(b => { b.vx = (Math.random() - .5) * 14 * D; b.vy = -Math.random() * 8 * D; b.vr = (Math.random() - .5) * .25; }); root.classList.add('quake'); setTimeout(() => root.classList.remove('quake'), 700);
      tone([90, 70, 60], .15, 'sawtooth', .1); PSay.say('shake', true); saidTall = false; pTick(me); });
    pTap($('[data-clear]', root), () => { blocks.length = 0; sfx.flip(); saidTall = false; });
    addEventListener('resize', () => { if (alive(tok)) fit(); });
    (function loop() { if (!alive(tok)) return; step(); step(); render(); const h = towerH(); $('#bkh').textContent = h ? `📏 ${h}` : ''; if (h >= 7 && !saidTall) { saidTall = true; PSay.say('tall', true); Confetti.burst(innerWidth / 2, innerHeight / 3, 30); addStar(1, me.brain); } if (h > bestH) bestH = h; requestAnimationFrame(loop); })();
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap(cv, 2), 1200);
    $('#hintBtn').onclick = () => Hand.tap($('[data-shake]', root), 2);
  } });

/* =====================================================================
   6. XƯỞNG MÁY: bánh răng, guồng nước – cối giã gạo, ròng rọc, đèn ba màu
   ===================================================================== */
act({ id: 'gears', zone: 'P', brain: 'LR', ic: '⚙️', name: 'Máy cơ đơn giản', sub: 'Bánh răng, guồng nước, ròng rọc, đèn màu',
  run() {
    const me = this;
    const gear = (n, r, col) => { const pts = []; const ro = r, ri = r * .8; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? ri : ro;
      const a1 = a - Math.PI / (n * 2) * .45, a2 = a + Math.PI / (n * 2) * .45; pts.push(`${(Math.cos(a1) * rr).toFixed(1)},${(Math.sin(a1) * rr).toFixed(1)}`, `${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`); }
      return `<polygon points="${pts.join(' ')}" fill="${col}" stroke="rgba(0,0,0,.3)" stroke-width="2"/><circle r="${r * .3}" fill="#fff8" /><circle r="${r * .12}" fill="#333"/><rect x="${-r * .06}" y="${-r * .75}" width="${r * .12}" height="${r * .4}" fill="#fff9"/>`; };
    const G = [[18, 56, '#e63946', 80, 130], [9, 30, '#ffb703', 0, 0], [24, 80, '#219ebc', 0, 0], [12, 40, '#52b788', 0, 0]];
    /* xếp bánh răng ăn khớp nối tiếp */
    for (let i = 1; i < G.length; i++) { const p = G[i - 1], c = G[i]; const ang = [0, .3, -.45][i - 1]; const d = (p[1] + c[1]) * .9; c[3] = p[3] + Math.cos(ang) * d; c[4] = p[4] + Math.sin(ang) * d; }
    const { tok, root } = pStage(me, '⚙️', 'Quay tay quay bánh răng đỏ, mở vòi nước cho guồng quay, kéo dây ròng rọc, bật công tắc đèn.', 'workshop',
      `<div class="wk">
        <div class="wp"><b>Bánh răng</b><svg viewBox="0 0 420 260" id="gsvg">${G.map((g, i) => `<g id="g${i}" transform="translate(${g[3]},${g[4]})">${gear(g[0], g[1], g[2])}</g>`).join('')}
          <g id="crank" transform="translate(${G[0][3]},${G[0][4]})"><line x1="0" y1="0" x2="0" y2="-46" stroke="#555" stroke-width="7" stroke-linecap="round"/><circle cy="-46" r="14" fill="#6d597a" stroke="#fff" stroke-width="3"/></g>
          <g id="flag" transform="translate(${G[3][3]},${G[3][4]})"><line x1="0" y1="0" x2="0" y2="-50" stroke="#333" stroke-width="3"/><path d="M0 -50 l26 8 l-26 8Z" fill="#e63946"/></g></svg>
          <button class="mini" data-motor>⚡ Mô tơ</button></div>
        <div class="wp"><b>Guồng nước – cối giã gạo</b><svg viewBox="0 0 420 260"><rect x="30" y="20" width="60" height="22" rx="6" fill="#8d99ae"/><g id="valve" transform="translate(60,16)"><rect x="-22" y="-6" width="44" height="12" rx="6" fill="#e63946"/></g>
          <path id="stream" d="M80 42 Q110 60 118 120" stroke="#4cc9f0" stroke-width="12" fill="none" stroke-linecap="round" opacity="0"/>
          <g id="wheel" transform="translate(140,150)"><circle r="66" fill="none" stroke="#7f5539" stroke-width="8"/>${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})"><line x2="0" y2="-66" stroke="#9c6644" stroke-width="5"/><rect x="-14" y="-82" width="28" height="18" fill="#b08968"/></g>`).join('')}<circle r="10" fill="#582f0e"/></g>
          <rect x="0" y="228" width="420" height="32" fill="#4cc9f0" opacity=".5"/><line x1="140" y1="150" x2="290" y2="150" stroke="#582f0e" stroke-width="8"/>
          <g id="pestle"><line x1="250" y1="120" x2="380" y2="120" stroke="#7f5539" stroke-width="10" stroke-linecap="round"/><rect x="360" y="118" width="16" height="70" fill="#9c6644"/></g>
          <path d="M335 200 h70 l-10 40 h-50Z" fill="#6c584c"/><ellipse id="rice" cx="370" cy="204" rx="28" ry="5" fill="#fff"/></svg>
          <span class="ricecnt" id="riceN">🍚 0</span></div>
        <div class="wp"><b>Ròng rọc</b><svg viewBox="0 0 420 260" id="psvg"><line x1="40" y1="20" x2="380" y2="20" stroke="#6c584c" stroke-width="10"/><line x1="210" y1="20" x2="210" y2="44" stroke="#555" stroke-width="5"/>
          <g id="pul" transform="translate(210,64)"><circle r="22" fill="#adb5bd" stroke="#495057" stroke-width="5"/><line x1="-22" y1="0" x2="22" y2="0" stroke="#495057" stroke-width="3"/></g>
          <line id="ropeL" x1="188" y1="64" x2="188" y2="180" stroke="#bc6c25" stroke-width="5"/><line id="ropeR" x1="232" y1="64" x2="232" y2="120" stroke="#bc6c25" stroke-width="5"/>
          <g id="bucket"><path d="M-26 0 h52 l-8 44 h-36Z" fill="#457b9d"/><text y="30" text-anchor="middle" font-size="26">🍎</text></g>
          <g id="handle"><circle r="16" fill="#e63946" stroke="#fff" stroke-width="4"/></g><rect x="0" y="244" width="420" height="16" fill="#95d5b2"/></svg></div>
        <div class="wp"><b>Đèn ba màu</b><div class="lampbox"><div class="pbulb" id="bulb">💡</div><div class="sws">${['r', 'g', 'b'].map((c, i) => `<button class="rgb s-${c}" data-c="${i}"><i></i></button>`).join('')}</div></div></div>
      </div>`);
    /* --- bánh răng --- */
    let ang = 0, motor = false, gTurn = 0; const gEls = G.map((_, i) => $('#g' + i, root));
    const setGears = () => { let a = ang; G.forEach((g, i) => { if (i) a = -a * G[i - 1][0] / g[0]; gEls[i].setAttribute('transform', `translate(${g[3]},${g[4]}) rotate(${a})`); if (i === 3) $('#flag', root).setAttribute('transform', `translate(${g[3]},${g[4]}) rotate(${a})`); });
      $('#crank', root).setAttribute('transform', `translate(${G[0][3]},${G[0][4]}) rotate(${ang})`); };
    setGears();
    const gs = $('#gsvg', root); gs.style.touchAction = 'none'; let dragA = null;
    const svgPt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    gs.addEventListener('pointerdown', e => { Hand.stop(); gs.setPointerCapture(e.pointerId); const p = svgPt(gs, e); dragA = Math.atan2(p.y - G[0][4], p.x - G[0][3]) * 180 / Math.PI; });
    gs.addEventListener('pointermove', e => { if (dragA === null) return; const p = svgPt(gs, e); const a = Math.atan2(p.y - G[0][4], p.x - G[0][3]) * 180 / Math.PI; let d = a - dragA; if (d > 180) d -= 360; if (d < -180) d += 360; ang += d; dragA = a; gTurn += Math.abs(d); setGears();
      if (gTurn > 360) { gTurn = 0; tone([700, 760], .03, 'square', .05); PSay.say('gears'); pTick(me); } });
    const gup = () => dragA = null; gs.addEventListener('pointerup', gup); gs.addEventListener('pointercancel', gup);
    pTap($('[data-motor]', root), () => { motor = !motor; $('[data-motor]', root).classList.toggle('on', motor); sfx.tick(); if (motor) PSay.say('gears', true); pTick(me); });
    /* --- guồng nước --- */
    let water = false, wa = 0, rice = 0, lastPound = 0;
    pTap($('#valve', root).ownerSVGElement, e => { const p = svgPt($('#valve', root).ownerSVGElement, e); if (p.x > 140 || p.y > 100) return; water = !water; $('#stream', root).setAttribute('opacity', water ? '.85' : '0');
      $('#valve', root).setAttribute('transform', `translate(60,16) rotate(${water ? 90 : 0})`); sfx.splash(); if (water) PSay.say('wheel', true); pTick(me); });
    /* --- ròng rọc --- */
    const ps = $('#psvg', root); let hY = 180, pulA = 0; const MINH = 90, MAXH = 236;
    const setPul = () => { const bY = 64 + (MAXH + MINH - hY) - 80; $('#ropeL', root).setAttribute('y2', hY); $('#handle', root).setAttribute('transform', `translate(188,${hY})`);
      $('#ropeR', root).setAttribute('y2', bY); $('#bucket', root).setAttribute('transform', `translate(232,${bY})`); $('#pul', root).setAttribute('transform', `translate(210,64) rotate(${pulA})`); };
    setPul(); ps.style.touchAction = 'none'; let pDragY = null;
    ps.addEventListener('pointerdown', e => { const p = svgPt(ps, e); if (Math.abs(p.x - 188) > 50) return; Hand.stop(); ps.setPointerCapture(e.pointerId); pDragY = p.y; });
    ps.addEventListener('pointermove', e => { if (pDragY === null) return; const p = svgPt(ps, e); const ny = Math.max(MINH, Math.min(MAXH, hY + p.y - pDragY)); pulA += (ny - hY) * 2.6; hY = ny; pDragY = p.y; setPul();
      if (hY >= MAXH - 1 && !ps._top) { ps._top = true; sfx.ok(); PSay.say('pulley', true); Confetti.burst(innerWidth * .3, innerHeight * .7, 12); pTick(me); } if (hY < MAXH - 30) ps._top = false; });
    const pup = () => pDragY = null; ps.addEventListener('pointerup', pup); ps.addEventListener('pointercancel', pup);
    /* --- đèn ba màu (pha màu ánh sáng) --- */
    const on = [0, 0, 0];
    $$('.rgb', root).forEach(b => pTap(b, () => { const i = +b.dataset.c; on[i] ^= 1; b.classList.toggle('on', !!on[i]); sfx.tick(); const k = on.join('');
      const col = `rgb(${on[0] * 255},${on[1] * 255},${on[2] * 255})`; const bulb = $('#bulb', root); bulb.style.background = k === '000' ? '#333' : col; bulb.style.boxShadow = k === '000' ? 'none' : `0 0 60px 20px ${col}`;
      PSay.say(k === '000' ? 'lamp0' : 'lamp' + k, true); pTick(me); }));
    (function loop() {
      if (!alive(tok)) return;
      if (motor) { ang += 2; setGears(); }
      if (water) { wa += 1.6; $('#wheel', root).setAttribute('transform', `translate(140,150) rotate(${wa})`);
        const lift = Math.max(0, Math.sin(wa / 180 * Math.PI * 2)) * 14; $('#pestle', root).setAttribute('transform', `rotate(${-lift} 290 120)`);
        if (lift < .5 && performance.now() - lastPound > 500 && Math.sin((wa - 1.6) / 180 * Math.PI * 2) > 0) { lastPound = performance.now(); wood(.3); rice++; $('#riceN', root).textContent = '🍚 ' + rice; $('#rice', root).setAttribute('ry', 5 + Math.min(14, rice / 3)); if (rice % 12 === 0) pTick(me); } }
      requestAnimationFrame(loop);
    })();
    if (firstTime(me.id)) setTimeout(() => alive(tok) && Hand.tap($('#crank', root), 3), 1200);
    $('#hintBtn').onclick = () => Hand.tap($('#crank', root), 2);
  } });
