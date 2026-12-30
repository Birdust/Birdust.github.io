// advisory lock을 먼저 잡으면 B는 A가 커밋할 때까지 기다렸다가 11을 읽는다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const col = { A: 80, B: 360 }, W = 220, H = 56;
const row = (i) => 90 + i * 76;

export default [
  link(col.A + W / 2, 56, col.A + W / 2, 600, { line: true, dash: true, color: MUTED }),
  link(col.B + W / 2, 56, col.B + W / 2, 600, { line: true, dash: true, color: MUTED }),
  arrow(30, 80, [[0, 510]], { color: MUTED }),
  text(12, 600, "시간", { size: 18, color: MUTED }),
  box(col.A, 0, W, 50, "요청 A", { bg: C.blue }),
  box(col.B, 0, W, 50, "요청 B", { bg: C.violet }),
  box(col.A, row(0), W, H, "락 잡음", { bg: C.blue }),
  box(col.A, row(1), W, H, "MAX 10 읽음", { bg: C.yellow }),
  box(col.A, row(2), W, H, "11 저장 / 커밋", { bg: C.green }),
  box(col.B, row(0) + 30, W, row(2) + H - row(0) - 30, "락 기다림", { bg: C.gray, dash: true, color: MUTED }),
  box(col.B, row(3), W, H, "락 잡음", { bg: C.blue }),
  box(col.B, row(4), W, H, "MAX 11 읽음", { bg: C.yellow }),
  box(col.B, row(5), W, H, "12 저장 / 커밋", { bg: C.green }),
  link(col.A + W, row(2) + H / 2, col.B - 4, row(3) + H / 2, { color: S.blue, dash: true }),
  text(col.A + W / 2 + 14, row(3) + 14, "락 풀림", { size: 16, color: S.blue }),
];
