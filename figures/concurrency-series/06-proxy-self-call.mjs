// @Transactional은 프록시가 트랜잭션을 연다. 같은 객체 안에서 this로 부르면 프록시를 거치지 않는다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 60, 150, 60, "컨트롤러", { bg: C.gray }),
  box(220, 40, 200, 100, "프록시", { bg: C.blue }),
  text(236, 112, "트랜잭션 열기", { size: 16, color: S.blue }),
  box(500, 0, 300, 200, "", { bg: C.white }),
  text(514, 10, "LogService", { size: 18, color: MUTED }),
  box(530, 50, 240, 50, "create()", { bg: C.yellow }),
  box(530, 130, 240, 50, "@Transactional insert()", { bg: C.green, size: 18 }),
  link(154, 90, 216, 90),
  link(424, 75, 526, 75),
  arrow(650, 104, [[0, 22]], { color: S.red }),
  text(660, 104, "this", { size: 16, color: S.red }),
  text(530, 214, "this로 부르면 트랜잭션 없음", { size: 16, color: S.red }),
];
