// 락마다 잠그는 대상이 다르다. 프로세스 락은 서버 안에만 있고 나머지는 DB 안에 있다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 230, 110, "", { bg: C.gray }),
  text(14, 10, "서버 1", { size: 18, color: MUTED }),
  box(20, 44, 190, 50, "뮤텍스", { bg: C.red }),
  box(0, 150, 230, 110, "", { bg: C.gray }),
  text(14, 160, "서버 2", { size: 18, color: MUTED }),
  box(20, 194, 190, 50, "뮤텍스", { bg: C.red }),
  box(330, 0, 400, 300, "", { bg: C.white }),
  text(344, 10, "DB", { size: 18, color: MUTED }),
  box(350, 44, 360, 110, "", { bg: C.orange }),
  text(364, 52, "control_log 테이블", { size: 18 }),
  box(370, 90, 150, 44, "번호 1~10", { bg: C.white, size: 16 }),
  box(350, 170, 360, 50, "번호표 행 last = 10", { bg: C.yellow }),
  box(350, 236, 360, 50, "advisory 키 hashtext(control_log)", { bg: C.blue, size: 18 }),
  link(115, 114, 115, 146, { both: true, dash: true, color: S.red }),
  text(130, 118, "서로 모름", { size: 16, color: S.red }),
  text(20, 270, "프로세스 락", { size: 18, color: S.red }),
  text(745, 90, "테이블 락", { size: 18, color: S.orange }),
  text(745, 185, "행 락", { size: 18, color: S.orange }),
  text(745, 250, "advisory lock", { size: 18, color: S.blue }),
];
