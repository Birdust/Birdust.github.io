// 중앙에서 시작해도 정사각형을 왼쪽 위부터 훑으면 왼쪽 위 점이 먼저 걸린다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const g = 40, X0 = 0, Y0 = 30, COLS = 9, ROWS = 7;
const ctr = [4, 3];
const els = [text(0, 0, "중앙 시작 사각형", { size: 18, color: S.violet })];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
  els.push(box(X0 + c * g, Y0 + r * g, g, g, "", { bg: C.gray, sw: 1, rough: 0 }));
let k = 1;
for (let r = ctr[1] - 1; r <= ctr[1] + 1; r++) for (let c = ctr[0] - 1; c <= ctr[0] + 1; c++) {
  els.push(box(X0 + c * g + 6, Y0 + r * g + 6, g - 12, g - 12, String(k), { bg: k === 1 ? C.green : C.white, size: 14, rough: 0, sw: 1 }));
  k++;
}
els.push(
  box(X0 + (ctr[0] - 1) * g, Y0 + (ctr[1] - 1) * g, g * 3, g * 3, "", { bg: "transparent", stroke: S.violet, dash: true, rough: 0 }),
  text(390, 40, "모든 칸이 비어도", { size: 16 }),
  text(390, 70, "5 중앙보다 1 왼쪽 위가 먼저", { size: 16, color: S.green }),
  text(390, 110, "중앙에서 28화소", { size: 16, color: S.green }),
  text(390, 160, "넓힐 때마다 안쪽을 처음부터", { size: 16, color: MUTED }),
  text(390, 190, "검사 중간값 1601번", { size: 16, color: MUTED }),
);
export default els;
