// 같은 장면을 객체 탐지는 상자로 / 세그멘테이션은 화소마다 이름으로 본다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const frame = (x, title) => [
  text(x, 0, title, { size: 20 }),
  box(x, 36, 340, 230, "", { bg: C.white }),
];
export default [
  ...frame(0, "객체 탐지"),
  box(40, 70, 60, 110, "", { bg: "transparent", stroke: S.red, sw: 3 }),
  text(40, 184, "사람", { size: 14, color: S.red }),
  box(170, 150, 130, 80, "", { bg: "transparent", stroke: S.red, sw: 3 }),
  text(170, 234, "차", { size: 14, color: S.red }),
  text(200, 70, "땅은 빈칸", { size: 14, color: MUTED }),

  ...frame(420, "세그멘테이션"),
  box(420, 36, 140, 230, "건물", { bg: C.gray, size: 15, rough: 0 }),
  box(560, 36, 200, 110, "나무", { bg: C.green, size: 15, rough: 0 }),
  box(560, 146, 200, 120, "도로", { bg: C.yellow, size: 15, rough: 0 }),
  box(600, 170, 70, 40, "차", { bg: C.red, size: 13, rough: 0 }),
  text(420, 276, "화소마다 이름", { size: 14, color: MUTED }),
];
