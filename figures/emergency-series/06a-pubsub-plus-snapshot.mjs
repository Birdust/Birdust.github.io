// 구독자가 21~80 동안 끊기면 Pub/Sub 메시지 60개는 사라진다. 다시 붙을 때 스냅샷 키에서 최신값을 읽고 이후 변경분은 Pub/Sub으로 받는다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const x = (n) => 60 + n * 6;
export default [
  text(0, 0, "Pub/Sub 메시지", { size: 18, color: S.blue }),
  box(x(1), 30, x(20) - x(1), 40, "1~20 받음", { bg: C.blue, size: 16 }),
  box(x(21), 30, x(80) - x(21), 40, "21~80 사라짐", { bg: C.red, size: 16, dash: true }),
  box(x(81), 30, x(100) - x(81), 40, "81~", { bg: C.blue, size: 16 }),
  text(x(21), 80, "끊겨 있던 동안", { size: 16, color: S.red }),
  text(0, 130, "스냅샷 키", { size: 18, color: S.violet }),
  box(x(81) - 70, 160, 140, 44, "최신값", { bg: C.violet, size: 16 }),
  arrow(x(81), 156, [[0, -82]], { color: S.violet }),
  text(x(81) + 76, 170, "다시 붙을 때 한 번 읽음", { size: 16, color: S.violet }),
];
