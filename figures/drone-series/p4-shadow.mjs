// 위도 37도 정오 태양 고도: 12월 3일 약 31도 / 3월 10일 약 48도. 키 1.7m 사람의 그림자 = 1.7 / tan(고도)
// 1m = 60px
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const G = 200, P = 60;
const panel = (x0, ang, len, label) => {
  const L = len * P;
  return [
    text(x0, 0, label, { size: 16, color: S.violet }),
    box(x0 + 10, G - 1.7 * P, 14, 1.7 * P, "", { bg: C.blue, stroke: S.blue }),
    text(x0 - 34, G - 50, "1.7m", { size: 14, color: S.blue }),
    box(x0 + 24, G - 4, L, 8, "", { bg: "#495057", stroke: "#495057", rough: 0 }),
    link(x0 + 24 - 0.5 * L, G - 1.5 * 1.7 * P, x0 + 24 + L, G, { color: S.orange, dash: true, sw: 1 }),
    text(x0 + 24 - 0.5 * L - 20, G - 1.5 * 1.7 * P - 26, `태양 고도 ${ang}도`, { size: 14, color: S.orange }),
    text(x0 + 24 + L / 2 - 40, G + 14, `그림자 ${len}m`, { size: 16 }),
    link(x0 - 20, G, x0 + 24 + L + 40, G, { line: true, sw: 2 }),
  ];
};
export default [
  ...panel(100, 31, 2.9, "12월 정오"),
  ...panel(500, 48, 1.5, "3월 정오"),
];
