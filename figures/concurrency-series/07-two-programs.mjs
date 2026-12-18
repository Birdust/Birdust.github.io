// 소켓 서버는 자기 메모리의 뮤텍스를 잡고 API 서버는 DB의 advisory 키를 잡아 서로를 막지 못한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 260, 120, "", { bg: C.gray }),
  text(14, 10, "소켓 서버", { size: 18, color: MUTED }),
  box(20, 50, 220, 50, "뮤텍스 잡음", { bg: C.red }),
  box(0, 200, 260, 120, "", { bg: C.gray }),
  text(14, 210, "API 서버", { size: 18, color: MUTED }),
  box(20, 250, 220, 50, "advisory 키 잡음", { bg: C.blue }),
  box(380, 60, 300, 200, "", { bg: C.white }),
  text(394, 70, "DB", { size: 18, color: MUTED }),
  box(400, 110, 260, 50, "control_log", { bg: C.orange }),
  box(400, 190, 260, 50, "advisory 키", { bg: C.blue }),
  link(264, 75, 396, 125),
  link(264, 275, 396, 145),
  link(264, 270, 396, 215, { dash: true, color: S.blue }),
  text(280, 60, "번호 11", { size: 16, color: S.red }),
  text(280, 300, "번호 11", { size: 16, color: S.red }),
];
