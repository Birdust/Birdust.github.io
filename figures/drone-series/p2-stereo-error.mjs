// ZED 2i 기선 12cm / 가로 시야각 110도 / 672 폭에서 시차를 1화소와 0.25화소 잘못 쟀을 때 깊이 오차 (1m = 60px)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const base = 300, k = 60;
const rows = [
  ["3m", "9.4화소", 0.29, 0.08],
  ["7m", "4.0화소", 1.39, 0.41],
  ["10m", "2.8화소", 2.62, 0.81],
  ["12m", "2.4화소", 3.58, 1.15],
];
const out = [
  link(0, base, 820, base, { line: true }),
  link(0, base - 0.1 * k, 820, base - 0.1 * k, { line: true, dash: true, color: S.red, sw: 1 }),
  text(830, base - 0.1 * k - 10, "10% 경사 1m당 0.1m", { size: 13, color: S.red }),
  text(-90, base + 14, "높이", { size: 14, color: MUTED }),
  text(-90, base + 42, "시차", { size: 14, color: MUTED }),
];
rows.forEach(([h, d, e1, e4], i) => {
  const x = 40 + i * 190;
  const h1 = Math.round(e1 * k), h4 = Math.round(e4 * k);
  out.push(box(x, base - h1, 60, h1, "", { bg: C.red, stroke: S.red }));
  out.push(box(x + 70, base - h4, 60, h4, "", { bg: C.orange, stroke: S.orange }));
  out.push(text(x + 4, base - h1 - 26, `${e1}m`, { size: 15, color: S.red }));
  out.push(text(x + 74, base - h4 - 26, `${e4}m`, { size: 15, color: S.orange }));
  out.push(text(x + 40, base + 14, h, { size: 16 }));
  out.push(text(x + 28, base + 42, d, { size: 14, color: MUTED }));
});
out.push(box(40, base + 84, 24, 18, "", { bg: C.red, stroke: S.red }));
out.push(text(72, base + 82, "1화소 틀림", { size: 14 }));
out.push(box(220, base + 84, 24, 18, "", { bg: C.orange, stroke: S.orange }));
out.push(text(252, base + 82, "0.25화소 틀림", { size: 14 }));
export default out;
