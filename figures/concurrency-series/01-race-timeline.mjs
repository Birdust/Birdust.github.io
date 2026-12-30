// 두 요청이 같은 MAX를 읽어 같은 번호를 만드는 장면. 위에서 아래로 시간이 흐른다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const col = { A: 80, B: 360 }, W = 220, H = 56;
const row = (i) => 90 + i * 80;

export default [
  link(col.A + W / 2, 56, col.A + W / 2, 430, { line: true, dash: true, color: MUTED }),
  link(col.B + W / 2, 56, col.B + W / 2, 430, { line: true, dash: true, color: MUTED }),
  arrow(30, 80, [[0, 340]], { color: MUTED }),
  text(12, 430, "시간", { size: 18, color: MUTED }),
  box(col.A, 0, W, 50, "요청 A", { bg: C.blue }),
  box(col.B, 0, W, 50, "요청 B", { bg: C.violet }),
  box(col.A, row(0), W, H, "MAX 10 읽음", { bg: C.yellow }),
  box(col.B, row(1), W, H, "MAX 10 읽음", { bg: C.yellow }),
  box(col.B, row(2), W, H, "11 저장", { bg: C.green }),
  box(col.A, row(3), W, H, "11 저장 실패", { bg: C.red }),
  box(col.A - 12, row(0) - 12, W + 24, row(3) - row(0) + H + 24, "", { bg: "transparent", dash: true, stroke: S.red }),
  box(col.A + 45, row(1) + 34, 130, 44, "임계 구역", { bg: C.white, stroke: C.white, size: 22, color: S.red }),
];
