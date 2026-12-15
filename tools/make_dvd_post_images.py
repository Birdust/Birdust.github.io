"""'블로그 메인 DVD 화면보호기 만들기' 글에 넣는 그림 두 개를 만든다.

1. judder.webp : 덜컹거리던 예전 움직임(프레임당 소수 px)과 고친 움직임(프레임당 1px) 비교
2. corner.webp : 로고가 모서리에 닿는 순간 화면이 번쩍이는 장면

움직이는 그림은 브라우저에서 프레임 간격 20ms(50fps)가 사실상 최소라, 실제 화면(60fps)과 같은 비율이 되도록
'예전' 쪽은 프레임당 0.8px(= 40px/s를 50fps로), '고친' 쪽은 프레임당 1px로 재현한다.

사용법: python3 tools/make_dvd_post_images.py content/posts/dvd-screensaver
"""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1]
SCALE = 2                     # 화면 1px = 그림 2px (덜컹거림이 잘 보이게)
SW, SH = 158, 118             # 화면보호기 안쪽 크기(px)
LW, LH = 48, 25               # 로고 크기(px)
W, H = SW - LW, SH - LH       # 이동 범위 110 x 93
FPS_MS = 20
LOGO_FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-BoldOblique.ttf"
LABEL_FONT = "/usr/share/fonts/truetype/nanum/NanumSquareRoundB.ttf"
COLORS = [(0, 0, 238), (230, 0, 126), (0, 190, 210), (250, 200, 0), (40, 200, 60), (255, 110, 0)]


def make_logo(color):
    """로고 한 장(투명 배경): 기울어진 굵은 DUST + 아래 원반. 잉크 범위에 꼭 맞게 자른다."""
    ss = 4
    w, h = LW * SCALE * ss, LH * SCALE * ss
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    font = ImageFont.truetype(LOGO_FONT, int(h * 0.62))
    box = d.textbbox((0, 0), "DUST", font=font)
    d.text(((w - (box[2] - box[0])) / 2 - box[0], -box[1]), "DUST", font=font, fill=color)
    cy, ry = h * 0.82, h * 0.17
    d.ellipse([w * 0.06, cy - ry, w * 0.94, cy + ry], fill=color)
    d.ellipse([w * 0.40, cy - ry * 0.34, w * 0.60, cy + ry * 0.34], fill=(0, 0, 0, 0))
    # 가장자리를 부드럽게 하지 않는다(픽셀 단위 움직임이 그대로 보이고 파일도 작아진다)
    im = im.resize((LW * SCALE, LH * SCALE), Image.LANCZOS)
    im.putalpha(im.getchannel("A").point(lambda a: 255 if a >= 128 else 0))
    return im


LOGOS = [make_logo(c) for c in COLORS]


def screen(x, y, color_i, flash=0.0):
    """화면보호기 한 장. x, y는 화면 px(정수). flash는 0~1 (1이면 흰색)."""
    v = int(255 * flash)
    im = Image.new("RGB", ((SW + 2) * SCALE, (SH + 2) * SCALE), (40, 40, 40))  # 화면 테두리
    ImageDraw.Draw(im).rectangle([SCALE, SCALE, (SW + 1) * SCALE - 1, (SH + 1) * SCALE - 1], fill=(v, v, v))
    logo = LOGOS[color_i]
    im.paste(logo, ((x + 1) * SCALE, (y + 1) * SCALE), logo)
    return im


def bounce(pos, rng):
    """0 -> rng -> 0 왕복(연속값)."""
    p = pos % (2 * rng)
    return p if p <= rng else 2 * rng - p


def judder_gif(path, seconds=4):
    """위: 예전(프레임당 0.8px, 화면에는 반올림되어 1·1·1·1·0px). 아래: 고친 뒤(프레임당 1px)."""
    font = ImageFont.truetype(LABEL_FONT, 22)
    frames = []
    n = seconds * 1000 // FPS_MS
    sw, sh = (SW + 2) * SCALE, (SH + 2) * SCALE
    for f in range(n):
        canvas = Image.new("RGB", (sw * 2 + 60, sh + 50), (255, 255, 255))
        d = ImageDraw.Draw(canvas)
        for k, (label, per_frame) in enumerate([("예전: 프레임당 0.8px", 0.8), ("고친 뒤: 프레임당 1px", 1.0)]):
            dist = 20 + f * per_frame
            x, y = round(bounce(dist, W)), round(bounce(dist + 30, H))
            ci = (int((dist) // W) + int((dist + 30) // H)) % len(COLORS)
            canvas.paste(screen(x, y, ci), (20 + k * (sw + 20), 40))
            d.text((20 + k * (sw + 20), 8), label, font=font, fill=(0, 0, 0))
        frames.append(canvas)
    save(path, frames)


def corner_gif(path):
    """오른쪽 아래에서 왼쪽 위 모서리로 와서 닿는 순간 번쩍(0.4초 동안 흰색 -> 검은색)."""
    frames = []
    start = 60
    approach = list(range(start, -1, -1))           # 대각선으로 모서리까지 1px씩
    flash_frames = 400 // FPS_MS                     # 0.4초
    after = list(range(1, 41))                       # 튕겨 나가는 장면
    for i, s in enumerate(approach):
        frames.append(screen(s, s, 0))
    for i, s in enumerate(after):
        fl = max(0.0, 1 - i / flash_frames) if i < flash_frames else 0.0
        fl = fl ** 0.6                                # ease-out 비슷하게
        frames.append(screen(s, s, 1, flash=fl))
    hold = [frames[-1]] * 25                         # 끝에서 잠깐 멈췄다가 반복
    frames += hold
    save(path, frames)


def save(path, frames):
    # 무손실 WebP: 픽셀이 그대로 남아 덜컹거림이 정확히 재현되고, GIF보다 훨씬 작다
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=FPS_MS, loop=0, lossless=True, method=6, minimize_size=True)


os.makedirs(OUT, exist_ok=True)
judder_gif(os.path.join(OUT, "judder.webp"))
corner_gif(os.path.join(OUT, "corner.webp"))
for name in ("judder.webp", "corner.webp"):
    p = os.path.join(OUT, name)
    print(p, os.path.getsize(p) // 1024, "KB")
