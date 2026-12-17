# Shop page screens and videos (dev-only)

Makes `public/media/shops/<slug>.jpg`, `<slug>.mp4` and `<slug>-poster.jpg` for the shop-type pages.
Screens use example data in the approved app look and show only what ZAP POS does for that business type
(desktop repo `Zap.Core.BusinessTypes`); check new screens against the desktop app before adding them.

Needs Python 3 with playwright (Chromium), opencv-python, numpy, scipy, pillow; ffmpeg; Inter and Noto Color Emoji fonts.

```bash
python3 screens.py [slug ...]               # png/<slug>-0..3.png (0 = counter screen)
python3 music.py <key> out.wav [secs]       # original upbeat background track (piano, pad, bass, soft drums, bell), key in semitones
python3 video.py <slug> out.mp4 out.wav     # title card, four screens with captions, end card
```
Data and captions for each page: `shops.py`. `png/` is scratch output; don't commit it.
