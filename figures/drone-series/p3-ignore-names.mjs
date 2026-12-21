// 이름을 보지 않으면 COCO에 있는 것은 모두 장애물이고 COCO에 없는 것은 빈 땅이 된다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "COCO에 있음", { size: 18 }),
  box(0, 32, 90, 50, "사람", { stroke: S.red, size: 16 }),
  box(100, 32, 90, 50, "의자", { stroke: S.red, size: 16 }),
  box(200, 32, 90, 50, "개", { stroke: S.red, size: 16 }),
  link(304, 57, 384, 57),
  box(396, 32, 140, 50, "장애물", { bg: C.red, size: 16 }),
  text(0, 120, "COCO에 없음", { size: 18 }),
  box(0, 152, 140, 50, "계단", { stroke: MUTED, dash: true, size: 16 }),
  box(150, 152, 140, 50, "물웅덩이", { stroke: MUTED, dash: true, size: 16 }),
  text(306, 146, "상자 없음", { size: 14, color: MUTED }),
  link(304, 177, 384, 177, { dash: true, color: MUTED }),
  box(396, 152, 140, 50, "빈 땅", { bg: C.green, size: 16 }),
];
