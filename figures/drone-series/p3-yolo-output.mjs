// YOLOv3 상자 후보 하나: 상자 중심 / 너비 / 높이 / 물체 점수 / 이름 점수 80개
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const row = [["x", 50], ["y", 50], ["너비", 70], ["높이", 70], ["물체 점수", 110], ["이름 점수 80개", 170]];
let rx = 430;
const cells = row.map(([t, w], i) => {
  const b = box(rx, 110, w, 50, t, { bg: i < 4 ? C.blue : i === 4 ? C.yellow : C.orange, size: 16, rough: 0 });
  rx += w;
  return b;
});
export default [
  text(0, 0, "카메라 화면", { size: 18 }),
  box(0, 30, 360, 240, "", { bg: C.gray }),
  box(150, 70, 80, 150, "", { bg: "transparent", stroke: S.red }),
  text(162, 76, "사람", { size: 16, color: S.red }),
  box(184, 139, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(120, 150, "중심", { size: 14, color: S.red }),
  link(150, 236, 230, 236, { both: true, color: S.blue, sw: 1 }),
  text(172, 244, "너비", { size: 14, color: S.blue }),
  link(246, 70, 246, 220, { both: true, color: S.blue, sw: 1 }),
  text(254, 136, "높이", { size: 14, color: S.blue }),
  link(372, 135, 418, 135),
  text(430, 76, "상자 후보 하나", { size: 18 }),
  ...cells,
  text(430, 172, "상자 위치와 크기", { size: 14, color: MUTED }),
  text(750, 172, "사람 / 자동차 / 자전거 / ...", { size: 14, color: MUTED }),
];
