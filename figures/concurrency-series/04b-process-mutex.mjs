// 뮤텍스는 서버 안에서만 줄을 세워서 다른 서버의 요청과는 겹친다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 0, 400, 130, "", { bg: C.gray }),
  text(14, 8, "서버 1", { size: 18, color: MUTED }),
  box(20, 40, 70, 34, "A", { bg: C.blue, size: 18 }),
  box(20, 82, 70, 34, "B", { bg: C.blue, size: 18 }),
  link(96, 57, 206, 74),
  link(96, 99, 206, 82, { dash: true }),
  text(108, 100, "기다림", { size: 16, color: MUTED }),
  box(214, 50, 166, 54, "뮤텍스", { bg: C.yellow }),
  box(0, 160, 400, 100, "", { bg: C.gray }),
  text(14, 168, "서버 2", { size: 18, color: MUTED }),
  box(20, 204, 70, 34, "C", { bg: C.violet, size: 18 }),
  link(96, 221, 206, 221),
  box(214, 194, 166, 54, "다른 뮤텍스", { bg: C.yellow }),
  box(560, 70, 200, 120, "", { bg: C.white }),
  text(574, 78, "이력 테이블", { size: 18, color: MUTED }),
  box(580, 116, 160, 54, "11", { bg: C.red }),
  link(386, 77, 552, 116, { color: S.red }),
  link(386, 221, 552, 158, { color: S.red }),
  text(440, 62, "A는 11", { size: 18, color: S.red }),
  text(440, 212, "C도 11", { size: 18, color: S.red }),
];
