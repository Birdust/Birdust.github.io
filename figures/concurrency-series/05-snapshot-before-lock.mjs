// 한 문장 안에서 스냅샷이 락보다 먼저 잡혀 B가 A의 커밋을 보지 못한다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const col = { A: 80, B: 360 }, W = 220, H = 56;
const row = (i) => 90 + i * 76;

export default [
  link(col.A + W / 2, 56, col.A + W / 2, 530, { line: true, dash: true, color: MUTED }),
  link(col.B + W / 2, 56, col.B + W / 2, 530, { line: true, dash: true, color: MUTED }),
  arrow(30, 80, [[0, 440]], { color: MUTED }),
  text(12, 530, "시간", { size: 18, color: MUTED }),
  box(col.A, 0, W, 50, "요청 A", { bg: C.blue }),
  box(col.B, 0, W, 50, "요청 B", { bg: C.violet }),
  box(col.A, row(0), W, H, "락 잡음 / MAX 0", { bg: C.blue }),
  box(col.A, row(1), W, H, "1 저장 / 커밋", { bg: C.green }),
  box(col.B, row(0) + 40, W, H, "스냅샷 잡음", { bg: C.orange }),
  box(col.B, row(1) + 40, W, H, "락 기다림", { bg: C.gray, dash: true, color: MUTED }),
  box(col.B, row(3), W, H, "MAX 0 읽음", { bg: C.yellow }),
  box(col.B, row(4), W, H, "1 저장", { bg: C.red }),
  link(col.A + W, row(1) + H / 2, col.B - 4, row(3) + H / 2, { color: S.blue, dash: true }),
  text(col.A + W / 2 + 14, row(2) + 20, "락 풀림", { size: 16, color: S.blue }),
  text(col.B + W + 10, row(0) + 56, "A의 1이 안 보임", { size: 16, color: S.orange }),
];
