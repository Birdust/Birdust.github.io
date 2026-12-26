// SQLite WAL 커밋 1000번에 걸린 시간 (NVMe): OFF 11~41ms / NORMAL 28~41ms / FULL 5918~6648ms. 막대는 비율 그대로이고 점선은 최솟값과 최댓값 사이 (2편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 110, K = 560 / 7000, RH = 74, H = 46;
els.push(text(X0, -34, "커밋 1000번에 걸린 시간", { size: 15, color: MUTED }));
const rows = [
  ["OFF", 11, 41, "11~41ms", "한 번에 0.01~0.04ms"],
  ["NORMAL", 28, 41, "28~41ms", "한 번에 0.03~0.04ms"],
  ["FULL", 5918, 6648, "5918~6648ms", "한 번에 약 6ms"],
];
rows.forEach(([name, min, max, total, one], i) => {
  const y = i * RH, full = name === "FULL";
  els.push(text(0, y + 11, name, { size: 18, color: full ? S.blue : undefined }));
  if (full) {
    els.push(box(X0, y, min * K, H, `${total} / ${one}`, { size: 16, bg: C.orange, stroke: S.orange }));
    els.push(box(X0 + min * K, y, (max - min) * K, H, "", { stroke: S.orange, dash: true }));
  } else {
    els.push(box(X0, y, Math.max(max * K, 5), H, "", { bg: C.gray, stroke: S.gray, sw: 1.5 }));
    els.push(text(X0 + 18, y + 12, `${total} / ${one}`, { size: 16 }));
  }
});
const by = rows.length * RH;
els.push(link(X0, by - 6, X0 + 7000 * K, by - 6, { color: MUTED }));
[0, 2, 4, 6].forEach((t) => els.push(text(X0 + t * 1000 * K - 8, by + 4, `${t}초`, { size: 14, color: MUTED })));
export default els;
