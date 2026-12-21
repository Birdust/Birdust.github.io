// 4x4에서 칸마다 자기와 둘레를 합친 3x3 묶음의 평균을 그 칸의 값으로 쓴다
import { box, text, C, S, MUTED } from "../lib.mjs";

const U = 80, els = [];
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  const inNb = i <= 2 && j >= 1 && j <= 3 && !(i === 1 && j === 2);
  const me = i === 1 && j === 2;
  els.push(box(j * U, i * U, U, U, me ? "이 칸" : "", { bg: me ? C.green : inNb ? C.blue : C.gray, size: 18, rough: 0, sw: 1 }));
}
export default [
  ...els,
  box(U, 0, 3 * U, 3 * U, "", { bg: "transparent", stroke: S.blue, sw: 4, rough: 0 }),
  text(360, 60, "3x3 묶음 9칸의 평균", { size: 20, color: S.blue }),
  text(360, 100, "= 이 칸의 값", { size: 20, color: S.blue }),
  text(360, 160, "가장 높고 0.1을 넘는 칸", { size: 18 }),
];
