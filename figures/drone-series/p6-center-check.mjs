// 1월 4분할 코드의 중앙 검사. 중앙에서 오른쪽 아래 정사각형만 보니 왼쪽 위에 걸친 장애물을 놓친다
import { box, text, C, S, MUTED } from "../lib.mjs";

const cx = 200, cy = 160, r = 60;
export default [
  box(0, 0, 400, 320, "", { bg: C.gray, rough: 0, sw: 1 }),
  box(cx - r, cy - r, 2 * r, 2 * r, "", { shape: "ellipse", bg: "transparent", stroke: S.green, dash: true }),
  box(cx - 75, cy - 80, 70, 70, "사람", { bg: C.red, stroke: S.red, size: 16 }),
  box(cx, cy, r, r, "", { bg: C.blue, stroke: S.blue, rough: 0 }),
  box(cx - 6, cy - 6, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(cx + 4, cy + r + 6, "검사한 곳", { size: 16, color: S.blue }),
  text(cx + r + 10, cy - r - 20, "드론이 덮는 곳", { size: 16, color: S.green }),
  text(430, 60, "검사한 곳 비었음", { size: 18, color: S.blue }),
  text(430, 100, "= 중앙 안전으로 판단", { size: 18, color: S.red }),
];
