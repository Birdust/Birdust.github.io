// 내려앉을 자리가 갖춰야 하는 조건
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const ok = (x, y, t) => box(x, y, 210, 60, t, { bg: C.green, size: 18 });
export default [
  box(310, 0, 200, 60, "착륙 후보 자리", { bg: C.yellow, size: 20 }),
  link(410, 70, 110, 120), link(410, 70, 330, 120), link(410, 70, 550, 120), link(410, 70, 770, 120),
  ok(0, 130, "장애물이 없다"),
  ok(225, 130, "평평하다"),
  ok(450, 130, "기울기가 작다"),
  ok(675, 130, "기체보다 넓다"),
  text(10, 205, "사람 차 나무 건물", { size: 16, color: MUTED }),
  text(235, 205, "울퉁불퉁 X", { size: 16, color: MUTED }),
  text(460, 205, "경사 10% 미만", { size: 16, color: MUTED }),
  text(685, 205, "기체 면적 2배 이상", { size: 16, color: MUTED }),
];
