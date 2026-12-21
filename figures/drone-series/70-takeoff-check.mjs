// 이륙 전 라이다 판단: 2m 원 안에 점이 하나라도 있으면 그때부터 5초 동안 이륙 불가
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(60, 40, 300, 300, "", { shape: "ellipse", bg: C.red, stroke: S.red, dash: true }),
  box(185, 165, 50, 50, "드론", { bg: C.white, size: 16 }),
  text(160, 80, "2.0m 안", { size: 18, color: S.red }),
  box(270, 230, 36, 36, "", { shape: "ellipse", bg: C.orange }),
  text(256, 272, "사람", { size: 16 }),
  link(210, 190, 286, 246, { color: S.red }),
  box(420, 120, 90, 50, "차", { bg: C.blue, size: 18 }),
  text(400, 180, "2.0m 밖은 무시", { size: 16, color: MUTED }),
  link(235, 190, 418, 145, { color: MUTED, dash: true }),

  text(560, 60, "판단", { size: 22 }),
  box(560, 100, 260, 60, "빔 하나라도 2.0m 이하\n그 시각을 기록", { bg: C.yellow, size: 16 }),
  link(690, 162, 690, 198),
  box(560, 200, 260, 60, "최근 5초 안에\n기록이 있나", { bg: C.yellow, size: 16 }),
  link(640, 262, 610, 300),
  box(540, 300, 120, 50, "이륙 불가", { bg: C.red, size: 18 }),
  link(740, 262, 770, 300),
  box(720, 300, 120, 50, "이륙 가능", { bg: C.green, size: 18 }),
  text(590, 268, "있다", { size: 14, color: MUTED }),
  text(760, 268, "없다", { size: 14, color: MUTED }),
];
