// 카메라 한 대로 깊이를 얻는 두 길: 여러 장으로 복원하기(SfM)와 한 장으로 짐작하기
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "SfM", { size: 20, color: S.blue }),
  box(0, 40, 70, 36, "사진 1", { bg: C.blue, size: 14 }),
  box(100, 30, 70, 36, "사진 2", { bg: C.blue, size: 14 }),
  box(200, 40, 70, 36, "사진 3", { bg: C.blue, size: 14 }),
  arrow(70, 52, [[30, -4]], { color: MUTED, sw: 1 }),
  arrow(170, 54, [[30, 4]], { color: MUTED, sw: 1 }),
  text(70, 6, "드론이 움직이며 찍음", { size: 13, color: MUTED }),
  link(35, 80, 135, 180, { line: true, dash: true, color: S.blue, sw: 1 }),
  link(135, 70, 135, 180, { line: true, dash: true, color: S.blue, sw: 1 }),
  link(235, 80, 135, 180, { line: true, dash: true, color: S.blue, sw: 1 }),
  box(115, 180, 40, 30, "", { shape: "ellipse", bg: C.red }),
  text(165, 184, "같은 점", { size: 14 }),
  link(135, 220, 135, 260),
  box(30, 266, 210, 50, "3차원 복원", { bg: C.violet, size: 16 }),

  text(400, 0, "단안 깊이 추정", { size: 20, color: S.orange }),
  box(400, 60, 110, 80, "사진 한 장", { bg: C.blue, size: 15 }),
  link(515, 100, 555, 100),
  box(560, 40, 40, 120, "", { bg: C.gray }),
  box(610, 70, 30, 60, "", { bg: C.gray }),
  box(650, 40, 40, 120, "", { bg: C.gray }),
  text(560, 168, "인코더 디코더", { size: 14, color: MUTED }),
  link(695, 100, 735, 100),
  box(740, 60, 110, 80, "깊이 지도", { bg: C.orange, size: 15 }),
  box(560, 266, 290, 50, "매개변수 4280만 → 630만", { bg: C.yellow, size: 15 }),
  text(560, 326, "Hachaj 2022", { size: 13, color: MUTED }),
];
