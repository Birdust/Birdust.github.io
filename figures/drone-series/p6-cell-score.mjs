// 칸 하나의 점수는 안전한 화소 수를 전체 화소 수로 나눈 값
import { box, text, C, S, MUTED } from "../lib.mjs";

const W = 10, H = 6, U = 34;
const bad = new Set(["0,7", "0,8", "0,9", "1,8", "1,9", "2,9"]); // 줄,칸
const els = [];
for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) {
  const b = bad.has(`${i},${j}`);
  els.push(box(j * U, i * U, U, U, "", { bg: b ? C.gray : C.green, rough: 0, sw: 1 }));
}
export default [
  ...els,
  text(0, H * U + 14, "화소 60개 중", { size: 18, color: MUTED }),
  box(400, 20, 26, 26, "", { bg: C.green, rough: 0 }), text(436, 20, "안전 54개", { size: 20, color: S.green }),
  box(400, 64, 26, 26, "", { bg: C.gray, rough: 0 }), text(436, 64, "위험 6개", { size: 20, color: MUTED }),
  box(400, 120, 230, 60, "54 / 60 = 0.90", { bg: C.yellow, size: 22 }),
  text(400, 190, "칸 점수", { size: 18, color: MUTED }),
];
