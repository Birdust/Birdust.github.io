// A는 1을 쥐고 2를 B는 2를 쥐고 1을 기다려 서로 끝나지 않는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 60, 160, 70, "요청 A", { bg: C.blue }),
  box(460, 60, 160, 70, "요청 B", { bg: C.violet }),
  box(230, 0, 160, 50, "락 1", { bg: C.yellow }),
  box(230, 140, 160, 50, "락 2", { bg: C.yellow }),
  link(160, 70, 226, 30, { color: S.green }), text(150, 20, "쥠", { size: 16, color: S.green }),
  link(456, 120, 394, 160, { color: S.green }), text(440, 160, "쥠", { size: 16, color: S.green }),
  link(160, 120, 226, 160, { dash: true, color: S.red }), text(140, 160, "기다림", { size: 16, color: S.red }),
  link(456, 70, 394, 30, { dash: true, color: S.red }), text(440, 10, "기다림", { size: 16, color: S.red }),
];
