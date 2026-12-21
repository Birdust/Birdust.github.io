// 보고서 화면의 5x5 점수. 순서 방식은 13번 / 최고점 방식은 12번을 고른다
import { box, text, C, S, MUTED } from "../lib.mjs";

const sc = [0.00, 0.00, 0.11, 0.16, 0.00, 0.12, 0.55, 0.88, 0.71, 0.32, 0.44, 1.00, 0.89, 0.98, 0.89,
  0.81, 0.93, 0.98, 0.77, 0.39, 0.06, 0.28, 0.09, 0.04, 0.08];
const els = [];
sc.forEach((v, k) => {
  const i = Math.floor(k / 5), j = k % 5, n = k + 1;
  const bg = v >= 0.8 ? C.green : v >= 0.2 ? C.yellow : C.gray;
  const stroke = n === 13 ? S.blue : n === 12 ? S.violet : "#1e1e1e";
  els.push(box(j * 110, i * 80, 110, 80, v.toFixed(2), { bg, size: 22, stroke, sw: n === 12 || n === 13 ? 5 : 1, rough: 0 }));
  els.push(text(j * 110 + 6, i * 80 + 4, `${n}번`, { size: 14, color: MUTED }));
});
export default [
  ...els,
  text(570, 170, "13번 = 순서 방식의 답", { size: 18, color: S.blue }),
  text(570, 200, "12번 = 최고점 방식의 답", { size: 18, color: S.violet }),
  box(0, 420, 24, 24, "", { bg: C.green, rough: 0 }), text(32, 420, "0.8 이상", { size: 16 }),
  box(130, 420, 24, 24, "", { bg: C.yellow, rough: 0 }), text(162, 420, "0.2 이상", { size: 16 }),
  box(260, 420, 24, 24, "", { bg: C.gray, rough: 0 }), text(292, 420, "0.2 미만", { size: 16 }),
];
