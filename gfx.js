/* ==== Thay emoji bằng tranh 3D (vẽ bằng Gemini) ====
   Mỗi emoji có tranh trong gfx/e/<mã>.webp được bọc thành <span class="emj"> có ảnh nền;
   chữ emoji vẫn nằm bên trong (ẩn đi) nên textContent và lời dẫn không đổi. */
'use strict';
const GFX_LIST = window.GFX_LIST || [];
const GFX_ART = window.GFX_ART || [];
/* tranh xếp chung trong vài tấm "atlas" để app nhẹ và tải nhanh */
/* Nhân vật bé Na (Gemini, cách điệu) thay cho emoji bé gái */
const NA_ON = true;
const naImg = (pose, cls = '') => `<img class="naimg ${cls}" src="gfx/na-${pose}.webp" alt="Na" draggable="false">`;
window.naImg = naImg;
const GA = window.GFX_ATLAS || { S: 192, dims: [], m: {} };
const ATLAS_IMG = GA.dims.map((_, i) => { const im = new Image(); im.src = `gfx/atlas${i}.webp`; return im; });
function atlasStyle(el, h) {
  if (h === '1f467' && NA_ON) { el.style.backgroundImage = 'url(gfx/na-dung.webp)'; el.style.backgroundSize = 'contain'; el.style.backgroundPosition = 'center bottom'; return; }
  const p = GA.m[h]; if (!p) return; const [a, c, r] = p, [C, R] = GA.dims[a];
  el.style.backgroundImage = `url(gfx/atlas${a}.webp)`; el.style.backgroundSize = `${C * 100}% ${R * 100}%`;
  el.style.backgroundPosition = `${C > 1 ? c / (C - 1) * 100 : 0}% ${R > 1 ? r / (R - 1) * 100 : 0}%`;
}
function atlasImage(h) {
  if (h === '1f467' && NA_ON) { const im = new Image(); im.src = 'gfx/na-dung.webp'; return im; }
  const p = GA.m[h]; if (!p) return null; const [a, c, r] = p, S = GA.S, src = ATLAS_IMG[a], out = new Image();
  const make = () => { const cv = document.createElement('canvas'); cv.width = cv.height = S; cv.getContext('2d').drawImage(src, c * S, r * S, S, S, 0, 0, S, S); out.src = cv.toDataURL(); };
  if (src.complete && src.naturalWidth) make(); else src.addEventListener('load', make, { once: true });
  return out;
}
const Gfx = (() => {
  const hex2s = h => String.fromCodePoint(...h.split('-').map(x => parseInt(x, 16)));
  const map = new Map();
  GFX_LIST.forEach(h => { const s = hex2s(h); map.set(s, h); map.set(s.replace(/️/g, ''), h);
    if (!/️/.test(s) && s.length <= 2) map.set(s + '️', h); });
  const keys = [...map.keys()].sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = keys.length ? new RegExp(keys.join('|'), 'gu') : null;
  let on = true;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION', 'TITLE', 'CANVAS']);
  function wrapText(node) {
    const t = node.nodeValue; if (!re || !t || t.length > 400) return; re.lastIndex = 0; if (!re.test(t)) return;
    const p = node.parentNode; if (!p || SKIP.has(p.nodeName) || p.namespaceURI !== 'http://www.w3.org/1999/xhtml' || p.closest('.emj,.noemj,[contenteditable]')) return;
    re.lastIndex = 0; const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = re.exec(t))) {
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const sp = document.createElement('span'); sp.className = 'emj'; atlasStyle(sp, map.get(m[0]));
      const i = document.createElement('i'); i.textContent = m[0]; sp.appendChild(i); frag.appendChild(sp); last = m.index + m[0].length;
    }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(frag, node);
  }
  function scan(root) {
    if (!on || !re || !root) return;
    if (root.nodeType === 3) return wrapText(root);
    if (root.nodeType !== 1 || SKIP.has(root.nodeName) || (root.closest && root.closest('.emj,.noemj'))) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const L = []; let n; while ((n = w.nextNode())) L.push(n); L.forEach(wrapText);
  }
  let pend = new Set(), raf = 0;
  const flush = () => { raf = 0; const s = pend; pend = new Set(); s.forEach(n => n.isConnected && scan(n)); };
  const mo = new MutationObserver(ms => { if (!on) return; ms.forEach(m => { if (m.type === 'characterData') pend.add(m.target); else m.addedNodes.forEach(n => pend.add(n)); }); if (!raf) raf = requestAnimationFrame(flush); });
  function start() { scan(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  return { scan, has: s => map.has(s), hex: s => map.get(s), url: s => map.has(s) ? 'atlas:' + map.get(s) : null, set on(v) { on = v; } };
})();

/* Tranh 3D cho các hình vẽ riêng (ART: nón lá, bánh chưng…) */
GFX_ART.forEach(k => { if (window.ART) ART[k] = `<img class="aimg" src="gfx/a/${k}.webp" alt="" draggable="false">`; });
const gfxImg = k => { if (GFX_ART.includes(k)) { const im = new Image(); im.src = `gfx/a/${k}.webp`; return im; } const h = Gfx.hex(k); return h ? atlasImage(h) : null; };
/* ---- Cảnh nền và đồ đạc 3D cho trang chủ và Phòng chơi ---- */
const GFX_ON = GFX_LIST.length > 0;
const GFX_P = window.GFX_P || [], GFX_BG = window.GFX_BG || [];
const gBg = n => GFX_BG.includes(n) ? `url(gfx/bg/${n}.webp)` : null;
function gfxProp(el, n) { if (el && GFX_P.includes(n)) { el.classList.add('gimg'); el.style.backgroundImage = `url(gfx/p/${n}.webp)`; } }
function gfxDress(root) {
  if (!root) return;
  const bg = (sel, n) => { const e = sel ? $(sel, root) : root; const u = gBg(n); if (e && u) { e.style.backgroundImage = u; e.classList.add('gbg'); } };
  if (root.classList.contains('house')) {
    bg('.r-liv', 'bg-liv'); bg('.r-bath', 'bg-bath'); bg('.r-bed', 'bg-bed'); bg('.r-yard', 'bg-yard');
    [['.sofa', 'sofa'], ['.bed', 'bed'], ['.tub', 'tub'], ['.tv', 'tv'], ['.table', 'table'], ['.line', 'line']].forEach(([s, n]) => gfxProp($(s, root), n));
  }
  if (root.classList.contains('kitchen')) {
    bg(null, 'bg-kitchen'); [['.stove', 'stove'], ['.sink', 'sink'], ['.pboard', 'board'], ['.bcmat', 'mam']].forEach(([s, n]) => gfxProp($(s, root), n));
  }
  if (root.classList.contains('market')) bg(null, 'bg-market');
  [['garden', gBg('bg-farm') ? 'bg-farm' : 'bg-garden'], ['vet', 'bg-vet'], ['bakery', 'bg-bakery'], ['salon', 'bg-salon'], ['pond', 'bg-pond'], ['tet', 'bg-tet'], ['band', 'bg-band'], ['super', 'bg-super'], ['picnic', 'bg-picnic'], ['school', 'bg-class'], ['town2', 'bg-town']].forEach(([c, n]) => { if (root.classList.contains(c)) { bg(null, n); if (gBg(n)) root.classList.add('hasbg'); } });
  if (root.classList.contains('town')) { bg(null, 'bg-town'); $$('.bld', root).forEach(b => gfxProp(b, 'b-' + b.dataset.b)); }
}
