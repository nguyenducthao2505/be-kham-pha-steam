"""Tạo giọng đọc tiếng Việt cho lời dẫn của Mèo Mít.

Đọc phrases.json ({mã: câu}), tạo tệp <mã>.mp3 bằng edge-tts (giọng neural Hoài My)
cho những câu chưa có trong thư mục đệm, rồi ghi index.json liệt kê các mã đã có giọng.
Cách dùng: python tools/gen_voice.py phrases.json <thư-mục-đệm> <thư-mục-xuất>
"""
import asyncio, json, os, shutil, sys

import edge_tts

VOICE = os.environ.get("VOICE", "vi-VN-HoaiMyNeural")
RATE = os.environ.get("RATE", "-6%")
PITCH = os.environ.get("PITCH", "+12Hz")


async def make(key, text, cache, sem, stats):
    path = os.path.join(cache, key + ".mp3")
    if os.path.exists(path) and os.path.getsize(path) > 500:
        stats["cached"] += 1
        return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text.replace("\n", ", "), VOICE, rate=RATE, pitch=PITCH).save(path + ".tmp")
                os.replace(path + ".tmp", path)
                stats["new"] += 1
                return
            except Exception as e:  # mạng chập chờn: thử lại
                await asyncio.sleep(2 + attempt * 3)
                err = e
        stats["fail"] += 1
        print("Lỗi:", key, text[:40], err)


async def main():
    phrases = json.load(open(sys.argv[1], encoding="utf-8"))
    cache, out = sys.argv[2], sys.argv[3]
    os.makedirs(cache, exist_ok=True)
    os.makedirs(out, exist_ok=True)
    sem = asyncio.Semaphore(8)
    stats = {"new": 0, "cached": 0, "fail": 0}
    await asyncio.gather(*(make(k, t, cache, sem, stats) for k, t in phrases.items()))
    have = []
    for k in phrases:
        src = os.path.join(cache, k + ".mp3")
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(out, k + ".mp3"))
            have.append(k)
    json.dump(have, open(os.path.join(out, "index.json"), "w"))
    print(f"Giọng đọc: {len(have)}/{len(phrases)} câu (mới {stats['new']}, có sẵn {stats['cached']}, lỗi {stats['fail']})")


asyncio.run(main())
