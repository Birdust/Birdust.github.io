// 후보 점 둘레 창이 모두 비었으면 안전 / 한 칸이라도 막혔으면 불가
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const cell = 30, X0 = 0, Y0 = 30;
const blocked = (c, r) => c >= 4 && c <= 7 && r >= 1 && r <= 3;
const grid = [];
for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++)
  grid.push(box(X0 + c * cell, Y0 + r * cell, cell, cell, "", { bg: blocked(c, r) ? C.red : C.green, sw: 1, rough: 0 }));
// A: 중심 (1.5 , 4.5) 칸 0~2 / 3~5
const A = [X0 + 0 * cell, Y0 + 3 * cell];
// B: 칸 3~5 / 3~5 (위 줄이 막힌 칸과 겹침)
const B = [X0 + 3 * cell, Y0 + 3 * cell];
export default [
  text(0, 0, "빈 땅 지도", { size: 18 }),
  ...grid,
  box(A[0], A[1], cell * 3, cell * 3, "", { bg: "transparent", stroke: S.blue, sw: 3, dash: true, rough: 0 }),
  box(A[0] + 39, A[1] + 39, 12, 12, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }),
  link(A[0] + 45, A[1] + 45, A[0] + 90, A[1] + 45, { both: false, color: S.blue, sw: 1 }),
  box(B[0], B[1], cell * 3, cell * 3, "", { bg: "transparent", stroke: S.red, sw: 3, dash: true, rough: 0 }),
  box(B[0] + 39, B[1] + 39, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(0, 250, "A 안전", { size: 16, color: S.blue }),
  text(90, 250, "B 불가", { size: 16, color: S.red }),
  text(A[0] + 56, A[1] + 54, "20", { size: 14, color: S.blue }),
  text(340, 60, "반경 20화소", { size: 16, color: S.blue }),
  text(340, 90, "창 40 x 40화소", { size: 16, color: S.blue }),
  box(340, 140, 22, 22, "", { bg: C.green, sw: 1, rough: 0 }),
  text(370, 140, "비었음", { size: 16, color: MUTED }),
  box(340, 172, 22, 22, "", { bg: C.red, sw: 1, rough: 0 }),
  text(370, 172, "상자 안", { size: 16, color: MUTED }),
];
