// YOLO 상자를 빈 땅 지도로 바꾸고 안전 반경 창으로 검사한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const cell = 26;
const grid = [];
// 8 x 6 칸 빈 땅 지도. 상자가 덮은 칸은 막힘
const blocked = (c, r) => (c >= 1 && c <= 3 && r >= 1 && r <= 2) || (c >= 5 && c <= 6 && r >= 3 && r <= 5);
for (let r = 0; r < 6; r++) {
  for (let c = 0; c < 8; c++) {
    const b = blocked(c, r);
    grid.push(box(330 + c * cell, 40 + r * cell, cell, cell, "", { bg: b ? C.red : C.green, sw: 1, rough: 0 }));
  }
}
export default [
  text(0, 0, "카메라 화면", { size: 20 }),
  box(0, 40, 208, 156, "", { bg: C.gray }),
  box(26, 66, 78, 52, "차", { bg: C.white, stroke: S.red, size: 16 }),
  box(130, 118, 52, 78, "사람", { bg: C.white, stroke: S.red, size: 16 }),
  link(222, 118, 312, 118),
  text(330, 0, "빈 땅 지도", { size: 20 }),
  ...grid,
  link(552, 118, 640, 118),
  text(660, 0, "안전 반경 창", { size: 20 }),
  box(660, 40, 208, 156, "", { bg: C.green, rough: 0, sw: 1 }),
  box(714, 78, 80, 80, "", { bg: C.white, stroke: S.blue, dash: true }),
  text(722, 164, "40 x 40", { size: 16, color: S.blue }),
  box(746, 110, 16, 16, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }),
  box(330, 220, 22, 22, "", { bg: C.green, sw: 1, rough: 0 }),
  text(360, 220, "비었음", { size: 16, color: MUTED }),
  box(440, 220, 22, 22, "", { bg: C.red, sw: 1, rough: 0 }),
  text(470, 220, "상자 안", { size: 16, color: MUTED }),
];
