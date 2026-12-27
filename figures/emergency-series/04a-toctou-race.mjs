// 고정 스레드가 ② 전송과 ③ 기록 사이에 있을 때 끊김 스레드가 끼어들면 기록을 찾지 못하고 신호가 계속 고정된다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const W = 220, H = 54, A = 80, B = 380;
const row = (i) => 70 + i * 76;
export default [
  link(A + W / 2, 54, A + W / 2, 400, { line: true, dash: true, color: MUTED }),
  link(B + W / 2, 54, B + W / 2, 400, { line: true, dash: true, color: MUTED }),
  arrow(30, 70, [[0, 320]], { color: MUTED }), text(10, 400, "시간", { size: 16, color: MUTED }),
  box(A, 0, W, 50, "고정 스레드", { bg: C.blue }),
  box(B, 0, W, 50, "끊김 스레드", { bg: C.violet }),
  box(A, row(0), W, H, "① 고정 가능", { bg: C.white }),
  box(A, row(1), W, H, "② 제어기 전송", { bg: C.yellow }),
  box(B, row(2), W, H, "기록 못 찾음", { bg: C.gray }),
  box(A, row(3), W, H, "③ 기록", { bg: C.red }),
  text(A, row(3) + H + 8, "계속 고정 / 최대 11분", { size: 16, color: S.red }),
  box(A - 10, row(1) + H + 6, W + 20, row(3) - row(1) - H - 12, "", { bg: "transparent", dash: true, stroke: S.red }),
  text(A + 90, row(2) + 14, "틈", { size: 22, color: S.red }),
];
