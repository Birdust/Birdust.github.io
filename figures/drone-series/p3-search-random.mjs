// 무작위 시작점 둘레 정사각형을 왼쪽 위부터 한 줄씩 훑는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const g = 40, X0 = 0, Y0 = 30, COLS = 9, ROWS = 7;
const start = [2, 4];
const blocked = new Set(["1,3", "2,3", "3,3", "5,2", "5,3", "6,2", "6,3"]);
const els = [text(0, 0, "무작위 시작", { size: 18, color: S.red })];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
  els.push(box(X0 + c * g, Y0 + r * g, g, g, "", { bg: blocked.has(`${c},${r}`) ? C.red : C.gray, sw: 1, rough: 0 }));
// 반경 1칸 정사각형 안 순서
let k = 1;
for (let r = start[1] - 1; r <= start[1] + 1; r++) for (let c = start[0] - 1; c <= start[0] + 1; c++) {
  if (k > 4) break;
  const found = k === 4;
  els.push(box(X0 + c * g + 6, Y0 + r * g + 6, g - 12, g - 12, String(k), { bg: found ? C.green : C.white, size: 14, rough: 0, sw: 1 }));
  k++;
}
els.push(
  box(X0 + (start[0] - 1) * g, Y0 + (start[1] - 1) * g, g * 3, g * 3, "", { bg: "transparent", stroke: S.red, dash: true, rough: 0, sw: 2 }),
  box(X0 + (start[0] - 2) * g, Y0 + (start[1] - 2) * g, g * 5, g * 5, "", { bg: "transparent", stroke: S.red, dash: true, rough: 0, sw: 1 }),
  box(X0 + start[0] * g + 14, Y0 + start[1] * g + 14, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  // 화면 중앙 표시
  link(X0 + 4 * g + 8, Y0 + 3 * g + 20, X0 + 4 * g + 32, Y0 + 3 * g + 20, { line: true, sw: 3, rough: 0 }),
  link(X0 + 4 * g + 20, Y0 + 3 * g + 8, X0 + 4 * g + 20, Y0 + 3 * g + 32, { line: true, sw: 3, rough: 0 }),
  text(390, 40, "시작점", { size: 16, color: S.red }),
  box(390, 70, 14, 14, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(390, 100, "+ 화면 중앙", { size: 16 }),
  text(390, 140, "1 2 3 ... 훑는 순서", { size: 16, color: MUTED }),
  box(390, 176, 22, 22, "", { bg: C.green, sw: 1, rough: 0 }),
  text(420, 176, "처음 통과 = SLZ", { size: 16, color: S.green }),
  box(390, 210, 22, 22, "", { bg: C.red, sw: 1, rough: 0 }),
  text(420, 210, "상자 안", { size: 16, color: MUTED }),
  text(390, 250, "점선 = 20화소씩 넓힘", { size: 16, color: S.red }),
);
export default els;
