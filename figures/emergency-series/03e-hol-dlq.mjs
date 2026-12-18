// 위: 영구 실패 한 건(4xx)을 무한 재시도하면 뒤 이력이 모두 막힌다
// 아래: 4xx는 3번 뒤 dead-letter로 빼고 다음 건을 보낸다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const item = (x, y, label, bg, o = {}) => box(x, y, 80, 50, label, { bg, size: 18, ...o });

export default [
  // 격리 전
  text(0, 0, "격리 전", { size: 20, color: S.red }),
  item(0, 40, "1 4xx", C.red),
  item(100, 40, "2", C.gray, { color: MUTED }),
  item(200, 40, "3", C.gray, { color: MUTED }),
  item(300, 40, "4", C.gray, { color: MUTED }),
  box(440, 30, 130, 70, "워커", { bg: C.blue }),
  box(640, 30, 130, 70, "API", { bg: C.green }),
  link(384, 65, 436, 65),
  link(574, 50, 636, 50, { color: S.red }),
  arrow(636, 80, [[-62, 0]], { color: S.red }),
  text(585, 92, "4xx", { size: 16, color: S.red }),
  arrow(40, 94, [[0, 26], [440, 26], [440, 10]], { dash: true, color: S.red }),
  text(150, 128, "1번만 계속 다시 보냄", { size: 16, color: S.red }),
  text(110, 0, "뒤 이력 대기", { size: 16, color: MUTED }),

  // 격리 후
  text(0, 200, "격리 후", { size: 20, color: S.green }),
  item(100, 240, "2", C.green),
  item(200, 240, "3", C.green),
  item(300, 240, "4", C.green),
  box(440, 230, 130, 70, "워커", { bg: C.blue }),
  box(640, 230, 130, 70, "API", { bg: C.green }),
  link(384, 265, 436, 265),
  link(574, 265, 636, 265, { color: S.green }),
  item(0, 340, "1 4xx", C.red),
  box(-10, 330, 100, 70, "", { bg: "transparent", dash: true, stroke: S.red }),
  text(0, 412, "dead-letter / 3번 실패 뒤 격리 / 고친 뒤 다시 보냄", { size: 16, color: S.red }),
  arrow(505, 304, [[0, 60], [-400, 60]], { dash: true, color: S.red }),
];
