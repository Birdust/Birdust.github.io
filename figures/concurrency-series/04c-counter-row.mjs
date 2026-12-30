// 번호표 행에서 줄을 서서 번호를 받는다. 번호표를 거치지 않는 복원은 막지 못한다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 0, 110, 50, "요청 A", { bg: C.blue }),
  box(0, 74, 110, 50, "요청 B", { bg: C.violet }),
  link(116, 25, 212, 48),
  link(116, 99, 212, 76, { dash: true }),
  text(120, 104, "A가 끝날 때까지 기다림", { size: 16, color: MUTED }),
  box(220, 34, 220, 56, "마지막 번호 12", { bg: C.orange }),
  text(270, 4, "행 락", { size: 18, color: S.orange }),
  box(560, 0, 180, 214, "", { bg: C.white }),
  text(574, 8, "이력 테이블", { size: 18, color: MUTED }),
  box(580, 40, 140, 44, "11", { bg: C.green }),
  box(580, 94, 140, 44, "12", { bg: C.green }),
  box(580, 154, 140, 44, "13", { bg: C.red }),
  link(446, 54, 572, 60),
  link(446, 72, 572, 114),
  box(0, 152, 110, 50, "백업 복원", { bg: C.gray }),
  link(116, 177, 572, 177, { color: S.red, dash: true }),
  text(210, 186, "번호표를 거치지 않고 13을 넣음", { size: 16, color: S.red }),
];
