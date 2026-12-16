"""인덱스 시리즈 3편의 work_mem 그래프를 그린다.

사용: python3 tools/make_index_series_chart.py
결과: static/images/index-series/11-workmem-lossy.png

값은 개발 서버 재현 측정(캐시가 데워진 상태 / 병렬 작업자 2)이다. 출처는 notes/index-series.md 3장.
블록 수는 EXPLAIN 의 Heap Blocks 값이라 병렬 실행의 리더 프로세스 몫만 들어 있다.
그림 안에는 제목 문장을 넣지 않는다 (WRITING_GUIDE.md 5장).
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "static/images/index-series/11-workmem-lossy.png"

work_mem = ["4MB", "8MB", "16MB", "32MB", "64MB"]
exact = [21331, 33575, 55122, 99833, 103307]
lossy = [77774, 67151, 44814, 0, 0]
seconds = [1.76, 1.67, 1.44, 0.95, 0.94]

for name in ("NanumSquare_ac", "NanumGothic"):
    if any(name in f.name for f in font_manager.fontManager.ttflist):
        plt.rcParams["font.family"] = name
        break
plt.rcParams["axes.unicode_minus"] = False

INK, GREEN, ORANGE, BLUE = "#1e1e1e", "#b2f2bb", "#ffd8a8", "#1971c2"

fig, ax = plt.subplots(figsize=(9, 4.6), dpi=130)
x = range(len(work_mem))
ax.bar(x, [v / 10000 for v in exact], 0.6, color=GREEN, edgecolor=INK, linewidth=1.5, label="exact 블록")
ax.bar(x, [v / 10000 for v in lossy], 0.6, bottom=[v / 10000 for v in exact], color=ORANGE, edgecolor=INK, linewidth=1.5, label="lossy 블록")
ax.set_xticks(list(x), work_mem)
ax.set_xlabel("work_mem")
ax.set_ylabel("블록 수 (리더 프로세스 몫 / 만 개)")
ax.set_ylim(0, 13)

ax2 = ax.twinx()
ax2.plot(list(x), seconds, color=BLUE, marker="o", linewidth=2.5, label="실행 시간")
for i, s in enumerate(seconds):
    ax2.annotate(f"{s}초", (i, s), textcoords="offset points", xytext=(0, 9), ha="center", color=BLUE)
ax2.set_ylabel("실행 시간 (초)")
ax2.set_ylim(0, 2.4)

for a in (ax, ax2):
    a.spines["top"].set_visible(False)
h1, l1 = ax.get_legend_handles_labels()
h2, l2 = ax2.get_legend_handles_labels()
ax.legend(h1 + h2, l1 + l2, loc="upper right", frameon=False, ncol=3)

fig.tight_layout()
fig.savefig(OUT, facecolor="white")
print("ok", OUT.relative_to(ROOT))
