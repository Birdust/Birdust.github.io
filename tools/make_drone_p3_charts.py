"""드론 시리즈 3편의 수치 그래프를 그린다.

사용: python3 tools/make_drone_p3_charts.py
결과:
    static/images/drone-series/p3-search-compare.png  탐색 방법 네 가지의 작은 모형 결과 (상자 10개 / 중앙이 막힌 장면)
    static/images/drone-series/p3-slope-noise.png     깊이 잡음에 따라 깊이 판단이 비탈과 평지를 위험으로 본 칸 수

값은 모두 이전 원고(드론 시리즈 옛 3편 5절 표 / 옛 4편 2절 표)에 적힌 모형 결과를 그대로 옮긴 것이다.
7m 깊이 잡음 = 7² × 시차 오차 ÷ (초점거리 × 기선). 초점거리(화소) = 가로 화소 ÷ 2 ÷ tan(110° ÷ 2) / 기선 0.12m.
    672 폭: 초점거리 235.3 → 0.1화소 0.17m / 0.25화소 0.43m / 0.5화소 0.87m
    1280 폭: 초점거리 448.1 → 0.1화소 0.09m / 0.25화소 0.23m / 0.5화소 0.46m
그림 안에는 제목 문장을 넣지 않는다 (WRITING_GUIDE.md 5장).
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib import font_manager

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "static/images/drone-series"

for name in ("NanumSquare_ac", "NanumGothic"):
    if any(name in f.name for f in font_manager.fontManager.ttflist):
        plt.rcParams["font.family"] = name
        break
plt.rcParams["axes.unicode_minus"] = False

INK, MUTED = "#1e1e1e", "#868e96"
S = {"blue": "#1971c2", "green": "#2f9e44", "orange": "#e8590c", "red": "#e03131", "violet": "#6741d9", "gray": "#868e96"}


def search_compare():
    names = ["무작위 시작\n사각형", "중앙 시작\n사각형", "처음 짠\n나선", "고친\n나선"]
    colors = [S["red"], S["violet"], S["orange"], S["green"]]
    found = [100, 100, 89, 100]
    fake = [10.9, 0, 0, 0]
    dist = [213, 45, 80, 45]
    checks = [1, 1601, 6, 12]
    panels = [
        ("찾은 장면 비율 (%)", found, "{}"),
        ("가짜 안전 비율 (%)", fake, "{}"),
        ("중앙에서 거리 중간값 (화소)", dist, "{}"),
        ("자리 검사 횟수 중간값", checks, "{}"),
    ]
    fig, axes = plt.subplots(1, 4, figsize=(15, 4.2), dpi=120)
    x = np.arange(4)
    for ax, (label, vals, fmt) in zip(axes, panels):
        ax.bar(x, vals, color=colors, width=0.6)
        top = max(vals) if max(vals) > 0 else 1
        for xi, v in zip(x, vals):
            ax.text(xi, v + top * 0.02, fmt.format(v), ha="center", va="bottom", fontsize=12, color=INK)
        ax.set_xticks(x)
        ax.set_xticklabels(names, fontsize=10)
        ax.set_ylim(0, top * 1.18)
        ax.set_xlabel(label, fontsize=12)
        ax.tick_params(axis="y", labelsize=9, colors=MUTED)
        for sp in ("top", "right"):
            ax.spines[sp].set_visible(False)
    fig.tight_layout()
    fig.savefig(OUT / "p3-search-compare.png", facecolor="white")
    plt.close(fig)


def slope_noise():
    # 7m 높이 / 1m 칸 / 기준 8도. 깊이 잡음이 작은 순
    noise = [0.09, 0.17, 0.23, 0.43, 0.46, 0.87]
    slope_hit = [24, 24, 24, 22, 22, 24]        # 비탈 24칸 중 위험으로 잡은 칸
    flat_false = [10, 15, 18, 67, 84, 149]      # 평지 189칸 중 위험으로 잘못 본 칸
    slope_pct = [v / 24 * 100 for v in slope_hit]
    flat_pct = [v / 189 * 100 for v in flat_false]
    fig, ax = plt.subplots(figsize=(10, 4.6), dpi=120)
    ax.plot(noise, slope_pct, "-o", color=S["green"], linewidth=3, markersize=8)
    ax.plot(noise, flat_pct, "-o", color=S["red"], linewidth=3, markersize=8)
    ax.text(0.55, 103, "비탈을 위험으로 맞힘", color=S["green"], fontsize=13, ha="center")
    ax.text(0.66, 40, "평지를 위험으로 잘못 봄", color=S["red"], fontsize=13, ha="left")
    for x, y in zip(noise, flat_pct):
        ax.text(x, y + 3, f"{y:.0f}%", ha="center", fontsize=11, color=S["red"])
    ax.set_xlabel("깊이 잡음 (m)", fontsize=12)
    ax.set_ylabel("칸 비율 (%)", fontsize=12)
    ax.set_ylim(0, 115)
    ax.set_xlim(0, 0.95)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    fig.tight_layout()
    fig.savefig(OUT / "p3-slope-noise.png", facecolor="white")
    plt.close(fig)

if __name__ == "__main__":
    search_compare()
    slope_noise()
