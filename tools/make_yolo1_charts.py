"""YOLO 논문 읽기 1편의 수치 그래프를 그린다.

사용: python3 tools/make_yolo1_charts.py
결과:
    static/images/yolo1/10-sqrt.png          폭과 √폭 곡선에서 같은 10화소 오차 (4절 손실 함수)
    static/images/yolo1/16-param-share.png   YOLOv1 가중치가 어느 층에 있는지 (2절 완전 연결층)

10-sqrt: √30 − √20 = 5.4772 − 4.4721 = 1.005 → 글 본문 표기대로 1.00 / √210 − √200 = 14.491 − 14.142 = 0.349 → 0.35.
16-param-share: 바이어스를 뺀 직접 계산. 논문(Redmon 외 You Only Look Once CVPR 2016) 그림 3의 구조 기준.
    합성곱 24층 = 4절 표 구간 1~6 합 약 6014만
    완전 연결 1 = 7 × 7 × 1024 × 4096 = 50176 × 4096 = 205,520,896 (약 2억 552만)
    완전 연결 2 = 4096 × 1470 = 6,021,120 (약 602만)
    합 약 2억 7168만 중 완전 연결 두 개가 약 78%.
그림 안에는 제목 문장을 넣지 않는다 (WRITING_GUIDE.md 5장).
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib import font_manager

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "static/images/yolo1"

for name in ("NanumSquare_ac", "NanumGothic"):
    if any(name in f.name for f in font_manager.fontManager.ttflist):
        plt.rcParams["font.family"] = name
        break
plt.rcParams["axes.unicode_minus"] = False

# figures/lib.mjs 의 색상표
INK, MUTED = "#1e1e1e", "#868e96"
C = {"blue": "#a5d8ff", "green": "#b2f2bb", "yellow": "#ffec99", "orange": "#ffd8a8", "gray": "#e9ecef"}
S = {"blue": "#1971c2", "green": "#2f9e44", "orange": "#e8590c", "yellow": "#b08900"}


def sqrt_error():
    """x 폭(화소) / y √폭. 20→30 과 200→210 두 구간의 √ 차이."""
    xs = np.linspace(0, 250, 500)
    fig, ax = plt.subplots(figsize=(8.5, 4.8), dpi=130)
    ax.plot(xs, np.sqrt(xs), color=INK, linewidth=2)
    for (a, b), color, dx, label in (((20, 30), S["orange"], 8, "1.00"), ((200, 210), S["blue"], 8, "0.35")):
        ya, yb = np.sqrt(a), np.sqrt(b)
        ax.axvspan(a, b, color=color, alpha=0.15, linewidth=0)
        ax.plot([a, b], [ya, ya], color=color, linewidth=2)
        ax.plot([b, b], [ya, yb], color=color, linewidth=3)
        ax.plot([a, b], [ya, yb], "o", color=color, markersize=5)
        ax.annotate(label, (b, (ya + yb) / 2), textcoords="offset points", xytext=(dx, 0),
                    ha="left", va="center", fontsize=16, color=color, fontweight="bold")
        ax.annotate(f"{a}→{b}", ((a + b) / 2, ya), textcoords="offset points", xytext=(0, -10),
                    ha="center", va="top", fontsize=12, color=color)
    ax.set_xlabel("폭 (화소)", fontsize=13)
    ax.set_ylabel("√폭", fontsize=13)
    ax.set_xlim(0, 250)
    ax.set_ylim(0, 16.5)
    ax.tick_params(labelsize=11)
    ax.grid(True, color="#e9ecef", linewidth=1)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    fig.tight_layout()
    out = OUT_DIR / "10-sqrt.png"
    fig.savefig(out, facecolor="white")
    plt.close(fig)
    return out


def param_share():
    """합성곱 24층 / 완전 연결 1 / 완전 연결 2 의 가중치 수 막대 (백만 개)."""
    rows = [("합성곱 24층", 60.14, "6014만", "blue"),
            ("완전 연결 1", 205.52, "2억 552만", "yellow"),
            ("완전 연결 2", 6.02, "602만", "yellow")]
    fig, ax = plt.subplots(figsize=(8.5, 3.6), dpi=130)
    ys = range(len(rows))[::-1]
    for y, (name, v, label, col) in zip(ys, rows):
        ax.barh(y, v, height=0.6, color=C[col], edgecolor=S[col] if col == "blue" else INK, linewidth=1.4)
        ax.annotate(label, (v, y), textcoords="offset points", xytext=(6, 0), ha="left", va="center",
                    fontsize=14, color=S[col] if col == "blue" else INK, fontweight="bold")
    ax.set_yticks(list(ys), [r[0] for r in rows])
    ax.tick_params(axis="y", length=0, labelsize=13)
    ax.tick_params(axis="x", labelsize=11)
    ax.set_xlabel("가중치 (백만 개)", fontsize=12)
    ax.set_xlim(0, 250)
    ax.grid(True, axis="x", color="#e9ecef", linewidth=1)
    ax.set_axisbelow(True)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    fig.tight_layout()
    out = OUT_DIR / "16-param-share.png"
    fig.savefig(out, facecolor="white")
    plt.close(fig)
    return out


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for path in (sqrt_error(), param_share()):
        print("ok", path.relative_to(ROOT))
