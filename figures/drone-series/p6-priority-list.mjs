// 위쪽 목록 [1 2 5 6 9 10]이 가리키는 칸은 왼쪽 두 열의 위 세 줄
import { box, text, C, S, MUTED } from "../lib.mjs";

const pick = new Set([1, 2, 5, 6, 9, 10]);
const U = 70, els = [];
for (let k = 1; k <= 16; k++) {
  const i = Math.floor((k - 1) / 4), j = (k - 1) % 4;
  els.push(box(j * U, i * U, U, U, `${k}`, { bg: pick.has(k) ? C.green : C.gray, size: 20, rough: 0, sw: 1 }));
}
export default [
  ...els,
  box(0, 0, 4 * U, 2 * U, "", { bg: "transparent", stroke: S.blue, sw: 3, dash: true, rough: 0 }),
  text(300, 50, "위 두 줄", { size: 18, color: S.blue }),
  text(0, 4 * U + 12, "위쪽 목록 1 2 5 6 9 10", { size: 18, color: S.green }),
];
