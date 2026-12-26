// 영구 실패 한 건(4xx)을 무한 재시도하면 뒤 이력이 모두 막힌다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const item = (x, y, label, bg, o = {}) => box(x, y, 80, 50, label, { bg, size: 18, ...o });

export default [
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
];
