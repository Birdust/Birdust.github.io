// 논문에서 쓴 말: 장애물 상자 / 착륙 불가 구역 / 드론 위치 / 안전 운용 반경 / 신뢰도 점수
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 480, 300, "", { bg: C.white, rough: 0, sw: 1 }),
  link(240, 0, 240, 300, { line: true, color: MUTED }),
  link(0, 150, 480, 150, { line: true, color: MUTED }),
  text(10, 10, "영역 0", { size: 15, color: MUTED }), text(250, 10, "영역 1", { size: 15, color: MUTED }),
  text(10, 270, "영역 2", { size: 15, color: MUTED }), text(250, 270, "영역 3", { size: 15, color: MUTED }),
  box(0, 170, 480, 90, "", { bg: C.yellow, stroke: S.orange, dash: true }),
  box(150, 186, 150, 60, "장애물", { bg: C.red, stroke: S.red, size: 16 }),
  box(205, 115, 70, 70, "", { shape: "ellipse", bg: "transparent", stroke: S.green }),
  box(234, 144, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  box(205, 45, 70, 70, "", { shape: "ellipse", bg: "transparent", stroke: S.green, sw: 3 }),
  box(234, 74, 12, 12, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }),
  link(240, 140, 240, 92, { color: S.blue }),
  text(500, 66, "SLZ", { size: 16, color: S.blue }),
  text(500, 140, "드론 위치와 운용 반경", { size: 16, color: S.green }),
  text(500, 205, "ULZ 착륙 불가 구역", { size: 16, color: S.orange }),
];
