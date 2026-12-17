import os, sys, subprocess, numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__))
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1280, 720, 30
SRC = os.path.join(HERE, 'png') + '/'
F = '/usr/share/fonts/opentype/inter/'
font = lambda n, s: ImageFont.truetype(F + n, s)
NIGHT, BRAND, YELLOW = (6, 12, 26), (11, 132, 240), (255, 214, 10)

def bolt(d, x, y, s, fill):
    pts = [(18, 4), (8, 18), (15, 18), (13, 28), (23, 14), (16, 14)]
    d.polygon([(x + px * s / 32, y + py * s / 32) for px, py in pts], fill=fill)

def logo(d, x, y, s):
    d.rounded_rectangle([x, y, x + s, y + s], radius=s // 4, fill=BRAND)
    bolt(d, x, y, s, (255, 255, 255))

def card(title, sub):
    # Title card / end card on night navy.
    im = Image.new('RGB', (W, H), NIGHT)
    d = ImageDraw.Draw(im)
    logo(d, W // 2 - 150, 210, 64)
    d.text((W // 2 - 70, 242), 'ZAP POS', font=font('InterDisplay-ExtraBold.otf', 52), fill=(255, 255, 255), anchor='lm')
    d.text((W // 2, 350), title, font=font('InterDisplay-ExtraBold.otf', 58), fill=(255, 255, 255), anchor='mm')
    d.text((W // 2, 430), sub, font=font('Inter-Medium.otf', 28), fill=(170, 190, 220), anchor='mm')
    d.rounded_rectangle([W // 2 - 60, 480, W // 2 + 60, 486], radius=3, fill=YELLOW)
    return np.array(im)[:, :, ::-1].copy()

def caption(step, title, text):
    # A navy pill at the bottom: step number, title, one line.
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    tf, bf = font('InterDisplay-Bold.otf', 34), font('Inter-Medium.otf', 24)
    w = max(d.textlength(title, font=tf), d.textlength(text, font=bf)) + 150
    x0, y0 = 60, H - 170
    d.rounded_rectangle([x0 + 4, y0 + 8, x0 + w + 4, y0 + 118], radius=22, fill=(0, 0, 0, 60))
    d.rounded_rectangle([x0, y0, x0 + w, y0 + 110], radius=22, fill=NIGHT + (245,))
    d.ellipse([x0 + 26, y0 + 31, x0 + 74, y0 + 79], fill=YELLOW)
    d.text((x0 + 50, y0 + 55), str(step), font=font('InterDisplay-ExtraBold.otf', 26), fill=NIGHT, anchor='mm')
    d.text((x0 + 98, y0 + 34), title, font=tf, fill=(255, 255, 255), anchor='lm')
    d.text((x0 + 98, y0 + 76), text, font=bf, fill=(190, 205, 230), anchor='lm')
    a = np.array(im)
    return a[:, :, 2::-1].astype(np.float32), a[:, :, 3:4].astype(np.float32) / 255

FOCUS = {'counter': (760, 420), 'other': (700, 330)}
ease = lambda t: t * t * (3 - 2 * t)

def screen_frames(name, focus, n):
    src = cv2.imread(SRC + name)
    base = W / src.shape[1]
    for i in range(n):
        t = ease(i / (n - 1))
        z = 1.0 + 0.16 * t
        s = base * z
        fx, fy = focus
        # Keep the image filling the frame while drifting toward the focus point.
        tx = (1 - t) * (W / 2 - src.shape[1] / 2 * s) + t * (W / 2 - fx * s)
        ty = (1 - t) * (H / 2 - src.shape[0] / 2 * s) + t * (H / 2 - fy * s)
        tx = min(0, max(W - src.shape[1] * s, tx)); ty = min(0, max(H - src.shape[0] * s, ty))
        M = np.float32([[s, 0, tx], [0, s, ty]])
        yield cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)

def frames(slug, s):
    def mix(a, b, k): return cv2.addWeighted(a, 1 - k, b, k, 0)
    title = card(s['title'], s['tagline'])
    for i in range(int(3.0 * FPS)):
        yield title
    prev = title
    for step, (t, txt) in enumerate(s['captions'], 1):
        name, focus = f'{slug}-{step - 1}.png', FOCUS['counter' if step == 1 else 'other']
        rgb, al = caption(step, t, txt)
        n = int(6.5 * FPS)
        for i, f in enumerate(screen_frames(name, focus, n)):
            k = min(1, max(0, (i - 12) / 15))  # caption fades and rises in after the crossfade
            k = ease(k)
            if k > 0:
                shift = int((1 - k) * 24)
                r = np.roll(rgb, shift, axis=0); a = np.roll(al, shift, axis=0) * k
                f = (f * (1 - a) + r * a).astype(np.uint8)
            if i < 15:
                f = mix(prev, f, ease(i / 15))
            if i == n - 1:
                prev = f
            yield f
    end = card('Book a free demo', 'zappos.pk  ·  WhatsApp us  ·  We set it up for your shop')
    for i in range(int(3.5 * FPS)):
        yield mix(prev, end, ease(min(1, i / 15)))

if __name__ == '__main__':
    import importlib.util
    spec = importlib.util.spec_from_file_location('shops', os.path.join(HERE, 'shops.py')); sh = importlib.util.module_from_spec(spec); spec.loader.exec_module(sh)
    slug, out, music = sys.argv[1], sys.argv[2], sys.argv[3]
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', music, '-shortest',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for f in frames(slug, sh.SHOPS[slug]):
        p.stdin.write(f.tobytes())
    p.stdin.close(); sys.exit(p.wait())
