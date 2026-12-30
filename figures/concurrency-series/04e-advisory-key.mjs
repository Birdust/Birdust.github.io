// 약속한 키에서만 줄을 서고 테이블은 잠그지 않아 다른 수정은 바로 끝난다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 0, 150, 50, "A 번호 받기", { bg: C.blue }),
  box(0, 74, 150, 50, "B 번호 받기", { bg: C.violet }),
  box(0, 148, 150, 50, "3번 행 수정", { bg: C.gray }),
  box(270, 34, 130, 56, "약속한 키", { bg: C.blue, stroke: S.blue, sw: 4 }),
  link(156, 25, 262, 50),
  link(156, 99, 262, 76, { dash: true }),
  text(180, 102, "기다림", { size: 18, color: MUTED }),
  box(480, 0, 260, 198, "", { bg: C.white }),
  text(494, 8, "이력 테이블 잠그지 않음", { size: 18, color: MUTED }),
  box(500, 44, 220, 40, "새 번호 11", { bg: C.green, size: 18 }),
  box(500, 136, 220, 40, "3번 행", { bg: C.green, size: 18 }),
  link(406, 62, 494, 62),
  link(156, 173, 494, 157, { color: S.green }),
  text(280, 176, "바로 끝남", { size: 18, color: S.green }),
];
