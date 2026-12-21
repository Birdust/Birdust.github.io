// 점수가 같은 0.90이어도 위험한 화소가 어디 있느냐에 따라 칸 중심이 안전하기도 하고 위험하기도 하다
import { box, text, C, S, MUTED } from "../lib.mjs";

const W = 10, H = 6, U = 30;
const cell = (ox, bad, label, ok) => {
  const set = new Set(bad);
  const els = [text(ox, 0, label, { size: 18, color: MUTED })];
  for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) {
    els.push(box(ox + j * U, 30 + i * U, U, U, "", { bg: set.has(`${i},${j}`) ? C.gray : C.green, rough: 0, sw: 1 }));
  }
  // 칸 중심에 놓은 드론 자리
  els.push(box(ox + 3.5 * U, 30 + 1.5 * U, 3 * U, 3 * U, "", { bg: "transparent", stroke: ok ? S.green : S.red, sw: 3, rough: 0 }));
  els.push(text(ox + 60, 30 + H * U + 14, ok ? "중심 자리 안전" : "중심 자리 위험", { size: 20, color: ok ? S.green : S.red }));
  return els;
};
export default [
  ...cell(0, ["0,7", "0,8", "0,9", "1,8", "1,9", "2,9"], "점수 0.90", true),
  ...cell(380, ["2,4", "2,5", "3,4", "3,5", "2,6", "3,3"], "점수 0.90", false),
  box(0, 300, 22, 22, "", { bg: "transparent", stroke: S.green, sw: 3, rough: 0 }), text(30, 298, "드론이 놓일 자리", { size: 16 }),
];
