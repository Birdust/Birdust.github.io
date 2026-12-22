// 소프트맥스와 시그모이드 비교 (YOLO 2편 2절 종류는 각각 따로 판단하기)
// 같은 점수 여자 2.2 / 사람 3.0 → 소프트맥스 0.31 / 0.69 (합 1). 시그모이드 0.90 / 0.95 (따로)
// 소프트맥스: e^2.2 = 9.03 / e^3.0 = 20.09
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const els = [];
const sig = (z) => 1 / (1 + Math.exp(-z));

// ---------- 오른쪽: 소프트맥스와 시그모이드 ----------
const RX = 0, LW = 70, BW = 200;
const rows = [["여자", 2.2], ["사람", 3.0]];
const soft = [9.03 / 29.12, 20.09 / 29.12];

const group = (title, y0, vals, bg, st, note) => {
  els.push(text(RX, y0, title, { size: 18, color: st }));
  rows.forEach(([name, z], i) => {
    const y = y0 + 30 + i * 46;
    els.push(box(RX, y, LW, 36, name, { bg: C.gray, stroke: MUTED, size: 16 }));
    els.push(text(RX + LW + 10, y + 8, z.toFixed(1), { size: 16, color: MUTED }));
    const bx = RX + LW + 50;
    els.push(box(bx, y + 4, BW, 28, "", { bg: C.white, stroke: MUTED, dash: true }));
    els.push(box(bx, y + 4, BW * vals[i], 28, "", { bg, stroke: st }));
    els.push(text(bx + BW + 10, y + 8, vals[i].toFixed(2), { size: 16, color: st }));
  });
  els.push(text(RX + LW + 50, y0 + 30 + 2 * 46, note, { size: 15, color: st }));
};

els.push(text(RX + LW + 4, 8, "점수", { size: 15, color: MUTED }));
group("소프트맥스", 30, soft, C.orange, S.orange, "둘을 더하면 1");
group("시그모이드", 180, rows.map(([, z]) => sig(z)), C.blue, S.blue, "따로따로 0~1");

export default els;
