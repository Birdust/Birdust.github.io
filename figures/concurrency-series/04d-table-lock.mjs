// 테이블 전체를 잠그면 채번과 상관없는 수정까지 기다린다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 0, 150, 50, "A 번호 받기", { bg: C.blue }),
  box(0, 74, 150, 50, "B 번호 받기", { bg: C.violet }),
  box(0, 148, 150, 50, "3번 행 수정", { bg: C.gray }),
  box(480, 0, 260, 198, "", { bg: C.orange }),
  text(494, 8, "이력 테이블 전체 잠금", { size: 18, color: S.orange }),
  box(500, 44, 220, 40, "새 번호 11", { bg: C.green, size: 18 }),
  box(500, 136, 220, 40, "3번 행", { bg: C.white, size: 18 }),
  link(156, 25, 494, 60),
  link(156, 99, 474, 99, { dash: true }),
  link(156, 173, 474, 157, { dash: true, color: S.red }),
  text(250, 74, "기다림", { size: 18, color: MUTED }),
  text(230, 178, "상관없는데 2초 기다림", { size: 18, color: S.red }),
];
