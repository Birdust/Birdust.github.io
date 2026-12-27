// 주 서버와 대기 서버 사이 네트워크가 끊기면 대기 서버가 승격해 두 서버가 게이트웨이에 다른 명령을 보낸다
import { box, text, link, arrow, C, S } from "../lib.mjs";

export default [
  box(0, 0, 200, 60, "주 서버", { bg: C.blue }),
  text(10, 66, "살아 있음", { size: 16, color: S.blue }),
  box(0, 170, 200, 60, "대기 서버", { bg: C.orange }),
  text(10, 236, "승격", { size: 16, color: S.orange }),
  arrow(100, 92, [[0, 74]], { both: true, dash: true, color: S.red }),
  text(112, 118, "네트워크 끊김", { size: 16, color: S.red }),
  link(204, 30, 376, 95, { color: S.blue, sw: 3 }), text(250, 34, "현시 A 고정", { size: 16, color: S.blue }),
  link(204, 200, 376, 135, { color: S.orange, sw: 3 }), text(250, 190, "현시 B 고정", { size: 16, color: S.orange }),
  box(380, 85, 200, 60, "게이트웨이", { bg: C.red }),
  text(390, 151, "주인이 둘", { size: 16, color: S.red }),
];
