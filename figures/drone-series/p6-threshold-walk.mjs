// 같은 점수표에서 기준 점수를 바꾸면 순서 방식이 고르는 칸이 바뀐다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const row = (y, th, steps) => {
  const els = [text(0, y + 14, `기준 점수 ${th}`, { size: 20 })];
  steps.forEach(([n, v, ok], i) => {
    const x = 170 + i * 190;
    els.push(box(x, y, 150, 56, `${n}번 ${v}`, { bg: ok ? C.green : C.gray, size: 20, stroke: ok ? S.green : MUTED }));
    els.push(text(x + 158, y + 16, ok ? "통과" : "", { size: 16, color: S.green }));
    if (i < steps.length - 1) els.push(link(x + 152, y + 28, x + 188, y + 28, { color: MUTED }));
  });
  return els;
};
export default [
  ...row(0, "0.2", [[13, "0.89", true]]),
  ...row(90, "0.9", [[13, "0.89", false], [8, "0.88", false], [12, "1.00", true]]),
];
