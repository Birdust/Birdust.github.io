// 줄을 세우지 않고 겹친 쪽을 실패시킨다. 다시 하는 코드가 따로 있어야 한다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 0, 110, 50, "요청 A", { bg: C.blue }),
  box(150, 0, 140, 50, "MAX 10 읽음", { bg: C.yellow, size: 18 }),
  box(300, 0, 140, 50, "11 저장", { bg: C.green, size: 18 }),
  box(0, 84, 110, 50, "요청 B", { bg: C.violet }),
  box(200, 84, 140, 50, "MAX 10 읽음", { bg: C.yellow, size: 18 }),
  box(350, 84, 140, 50, "DB가 취소", { bg: C.red, size: 18 }),
  link(496, 109, 574, 109, { dash: true }),
  box(582, 84, 160, 50, "처음부터 다시", { bg: C.white, dash: true, size: 18 }),
  text(576, 142, "직접 짜야 하는 코드", { size: 16, color: S.orange }),
];
