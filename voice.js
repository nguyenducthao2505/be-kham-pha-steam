/* ==== Lời dẫn tiếng Việt của Mèo Mít ====
   Mọi câu Mít nói đều được tạo sẵn thành tệp mp3 (giọng AI tiếng Việt) lúc GitHub dựng app,
   lưu ở audio/<mã>.mp3. Mã = băm FNV-1a của câu chữ. Câu nào chưa có tệp thì Mít im lặng
   (hoặc dùng giọng đọc của máy nếu bố mẹ bật trong Góc bố mẹ). */
'use strict';
const MEOW = ['Meo meo! Tớ là Mít đây!', 'Meo! Na ơi, mình chơi tiếp nhé!', 'Mít thích chơi với Na lắm!', 'Meo meo, Na giỏi quá đi!', 'Hihi, Mít nhột quá!'];
const PRAISES = ['Giỏi quá!', 'Đúng rồi, Na giỏi lắm!', 'Hoan hô Na!', 'Tuyệt vời!', 'Chính xác luôn!', 'Meo meo, Na thông minh quá!', 'Xuất sắc!', 'Na làm đúng rồi!'];
const RETRIES = ['Chưa đúng rồi, Na thử lại nhé!', 'Gần đúng rồi, Na nghĩ thêm chút nữa nào!', 'Không sao đâu, mình thử lần nữa nhé!', 'Ồ, chưa phải rồi. Na nhìn kỹ lại xem!'];
const FINISH3 = ['Hoan hô! Na được ba ngôi sao rồi! Mít tự hào về Na lắm!', 'Tuyệt vời quá! Na làm đúng gần hết luôn!'];
const FINISH2 = ['Na làm tốt lắm! Chơi lại để được ba sao nhé!', 'Giỏi lắm! Thêm một chút nữa là ba sao rồi!'];
const FINISH1 = ['Na đã cố gắng rồi! Mình chơi lại nhé, lần sau sẽ giỏi hơn!', 'Không sao đâu, tập thêm là Na giỏi ngay thôi!'];

const Voice = {
  keys: null, cur: null, queue: [], token: 0, lastTip: '',
  key(t) { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); },
  /* Chuẩn hoá câu trước khi băm / đọc: bỏ thẻ HTML, emoji và khoảng trắng thừa */
  clean(t) {
    return String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/^Màn \d+\/\d+: /, '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu, '')
      .replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
  },
  async load() { try { const r = await fetch('audio/index.json'); this.keys = new Set(await r.json()); } catch (e) { this.keys = new Set(); } },
  has(t) { const c = this.clean(t); return !!c && this.keys && this.keys.has(this.key(c)); },
  all: new Set(),
  stop() { this.token++; this.queue = []; for (const a of this.all) { try { a.pause(); a.currentTime = 0; a.src = ''; } catch (_) {} } this.all.clear(); this.cur = null; Mascot.talk(false); this.sub(''); if (Native.tts) Native.tts.stop().catch(() => {}); },
  sub(t, force) { const s = $('#subtitle'); if (!s) return; s.textContent = t; s.classList.toggle('show', !!t && (settings.subs || !!force)); },
  /* Nói một hoặc nhiều câu nối tiếp; trả về Promise khi nói xong */
  say(...parts) {
    if (!settings.voice) return Promise.resolve();
    this.stop(); const tok = this.token;
    const list = parts.flat().map(p => this.clean(p)).filter(Boolean);
    return (async () => { for (const t of list) { if (tok !== this.token) return; await this.one(t, tok); } })();
  },
  one(t, tok) {
    return new Promise(res => {
      const k = this.key(t); let a = null; const fin = () => { if (a) this.all.delete(a); if (tok === this.token) { this.cur = null; Mascot.talk(false); this.sub(''); } res(); };
      if (tok !== this.token) return res();
      if (this.keys && this.keys.has(k)) {
        a = new Audio('audio/' + k + '.mp3'); this.cur = a; this.all.add(a); a.volume = 1;
        a.onplay = () => { if (tok !== this.token) { a.pause(); return fin(); } Mascot.talk(true); this.sub(t); }; a.onended = fin; a.onerror = fin;
        a.play().catch(fin); setTimeout(() => { if (tok !== this.token) fin(); }, 60000);
      } else if (settings.deviceTts && Native.tts) {
        Mascot.talk(true); this.sub(t);
        Native.tts.speak({ text: t, lang: 'vi-VN', rate: .95, pitch: 1.15, category: 'playback' }).then(fin, fin);
      } else { this.sub(t, true); setTimeout(fin, Math.min(4000, 600 + t.length * 45)); }
    });
  },
  /* Câu hướng dẫn của mỗi màn: chỉ đọc khi khác câu trước để không lặp đi lặp lại */
  introPending: null,
  tip(t) { const c = this.clean(t); if (!c || c === this.lastTip) return; this.lastTip = c; if (this.introPending) { const i = this.introPending; this.introPending = null; return this.say(i, c); } return this.say(c); },
  praise() { return this.say(pick(PRAISES)); },
  retry() { return this.say(pick(RETRIES)); }
};
const Native = (() => { const C = window.Capacitor; const on = !!(C && C.isNativePlatform && C.isNativePlatform()); return { on, tts: on && C.Plugins ? C.Plugins.TextToSpeech : null }; })();

/* Lời khen khi qua màn ở các trò tự do (gắn vào âm thanh chiến thắng), lời động viên khi sai (tối đa 4 giây một lần) */
const LEVEL_WIN = ['Hoan hô! Na qua màn rồi!', 'Tuyệt quá! Mình chơi tiếp nhé!', 'Meo meo, Na làm được rồi!', 'Giỏi lắm! Màn tiếp theo khó hơn đấy!'];
(() => {
  const w = sfx.win, b = sfx.bad; let lastBad = 0;
  sfx.win = () => { w(); Voice.say(pick(LEVEL_WIN)); };
  sfx.bad = () => { b(); if (Date.now() - lastBad > 4000 && !Voice.cur) { lastBad = Date.now(); Voice.retry(); } };
})();
