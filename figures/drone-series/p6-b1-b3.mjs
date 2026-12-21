// 4x4 우선순위 규칙의 b1과 b3. b1은 두 평균의 합이고 b3은 두 평균의 평균이라 b1은 늘 b3의 두 배
import { box, text, C, S, MUTED } from "../lib.mjs";

const U = 60, els = [];
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  const bg = j === 0 ? C.blue : j === 3 ? C.orange : C.gray;
  els.push(box(j * U, i * U, U, U, "", { bg, rough: 0, sw: 1 }));
}
export default [
  ...els,
  text(0, 4 * U + 10, "평균 0.4", { size: 18, color: S.blue }),
  text(3 * U - 30, 4 * U + 10, "평균 0.2", { size: 18, color: S.orange }),
  box(320, 20, 300, 60, "b1 = 0.4 + 0.2 = 0.6", { bg: C.yellow, size: 20 }),
  box(320, 110, 300, 60, "b3 = (0.4 + 0.2) / 2 = 0.3", { bg: C.yellow, size: 20 }),
  text(320, 196, "b1 = b3 × 2", { size: 24, color: S.red }),
];
