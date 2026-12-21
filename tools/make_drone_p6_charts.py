"""드론 시리즈 6편의 수치 그래프를 그린다.

사용: python3 tools/make_drone_p6_charts.py
결과:
    static/images/drone-series/p6-grid-tradeoff.png  칸 고르는 방식마다 안전한 횟수와 화면 가운데까지 평균 거리

값은 합성 장면 1000장 모형(분할이 사람을 30% 놓치고 경계가 흔들리는 가정 / 640x360 / 드론 반경 20px)의 결과를
옮긴 것이다. 그림 안에는 제목 문장을 넣지 않는다 (WRITING_GUIDE.md 5장).
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "static/images/drone-series"

for name in ("NanumSquare_ac", "NanumGothic"):
    if any(name in f.name for f in font_manager.fontManager.ttflist):
        plt.rcParams["font.family"] = name
        break
plt.rcParams["axes.unicode_minus"] = False

INK, MUTED = "#1e1e1e", "#868e96"
S = {"blue": "#1971c2", "green": "#2f9e44", "red": "#e03131", "violet": "#6741d9", "orange": "#e8590c"}

# (이름, 평균 거리 px, 발자국 전부 안전 횟수 / 1000, 색, 글자 위치 보정)
POINTS = [
    ("4분할 최고점", 184, 833, MUTED, (8, -14)),
    ("4x4 이웃 평균", 250, 855, MUTED, (8, 4)),
    ("5x5 순서 0.2", 6, 582, S["blue"], (8, -4)),
    ("5x5 순서 0.5", 21, 661, S["blue"], (8, -4)),
    ("5x5 순서 0.8", 47, 849, S["blue"], (8, -12)),
    ("5x5 순서 0.95", 79, 961, S["blue"], (8, -10)),
    ("5x5 최고점 0.3", 244, 994, S["violet"], (-60, 8)),
    ("화소 나선 탐색", 25, 912, S["green"], (-40, 12)),
]


def grid_tradeoff():
    fig, ax = plt.subplots(figsize=(8, 5), dpi=130)
    order = [p for p in POINTS if p[0].startswith("5x5 순서")]
    ax.plot([p[1] for p in order], [p[2] for p in order], color=S["blue"], lw=1.5, ls="--", zorder=1)
    for name, d, s, col, (dx, dy) in POINTS:
        ax.scatter([d], [s], s=70, color=col, zorder=2)
        ax.annotate(f"{name}  {s}", (d, s), xytext=(dx, dy), textcoords="offset points", fontsize=11, color=col)
    ax.set_xlabel("화면 가운데까지 평균 거리 (px)", color=INK)
    ax.set_ylabel("착륙 지점이 전부 안전 (1000번 중)", color=INK)
    ax.set_xlim(-10, 300)
    ax.set_ylim(550, 1010)
    ax.spines[["top", "right"]].set_visible(False)
    ax.grid(alpha=0.3)
    fig.tight_layout()
    fig.savefig(OUT_DIR / "p6-grid-tradeoff.png")


if __name__ == "__main__":
    grid_tradeoff()
