// 보통 합성곱은 붙은 3x3 칸을 보고 아트러스 합성곱은 칸 사이를 띄워 같은 9칸으로 7칸 너비를 본다
import { box, text, C, S, MUTED } from "../lib.mjs";

const els = [];
const cell = 30;
const grid = (x0, hits, color) => {
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const on = hits.some(([a, b]) => a === i && b === j);
    els.push(box(x0 + j * cell, 30 + i * cell, cell, cell, "", { bg: on ? color : C.white, sw: 1, stroke: on ? "#1e1e1e" : MUTED }));
  }
};
const near = [], far = [];
for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { near.push([3 + a, 3 + b]); far.push([3 + 3 * a, 3 + 3 * b]); }
els.push(text(0, 0, "보통 합성곱", { size: 18 }));
grid(0, near, C.blue);
els.push(text(0, 250, "9칸으로 3칸 너비", { size: 16, color: S.blue }));
els.push(text(300, 0, "아트러스 합성곱 간격 3", { size: 18 }));
grid(300, far, C.violet);
els.push(text(300, 250, "9칸으로 7칸 너비", { size: 16, color: S.violet }));
export default els;
