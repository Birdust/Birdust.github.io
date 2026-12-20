// YOLO로 시작할 때 세운 계획: 물체 상자를 지우고 남은 빈 땅에서 자리를 고른다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const frame = (x, label) => [box(x, 0, 180, 120, "", { bg: C.gray }), text(x, 130, label, { size: 16 })];
export default [
  ...frame(0, "1 촬영 영상"),
  box(30, 25, 40, 30, "", { bg: C.white }), box(110, 60, 45, 40, "", { bg: C.white }),
  link(190, 60, 240, 60),
  ...frame(250, "2 YOLO 상자"),
  box(280, 25, 40, 30, "사람", { bg: C.red, size: 12, stroke: S.red }), box(360, 60, 45, 40, "차", { bg: C.red, size: 12, stroke: S.red }),
  link(440, 60, 490, 60),
  ...frame(500, "3 상자 = 못 내림"),
  box(530, 25, 40, 30, "", { bg: "#495057" }), box(610, 60, 45, 40, "", { bg: "#495057" }),
  link(690, 60, 740, 60),
  ...frame(750, "4 남은 곳에 원"),
  box(780, 25, 40, 30, "", { bg: "#495057" }), box(860, 60, 45, 40, "", { bg: "#495057" }),
  box(800, 62, 44, 44, "", { shape: "ellipse", bg: C.green, stroke: S.green }),
  text(750, 160, "원 = 안전 반경", { size: 14, color: MUTED }),
];
