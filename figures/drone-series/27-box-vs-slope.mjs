// 옆에서 본 땅. 차는 상자로 잡히지만 비탈은 물체가 아니라 상자가 없다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(300, 0, 80, 36, "드론", { bg: C.blue, size: 16 }),
  link(320, 40, 120, 250, { dash: true, color: MUTED, head: null }),
  link(360, 40, 610, 250, { dash: true, color: MUTED, head: null }),
  // 땅: 평지 - 비탈 - 평지
  arrow(0, 300, [[330, 0], [520, -80], [700, -80]], { line: true, sw: 3 }),
  box(110, 250, 110, 50, "차", { bg: C.gray, size: 16 }),
  box(100, 236, 130, 64, "", { bg: "transparent", stroke: S.red, dash: true }),
  text(100, 312, "상자 있음", { size: 16, color: S.red }),
  text(400, 290, "비탈", { size: 18, color: S.orange }),
  text(400, 318, "상자 없음", { size: 16, color: MUTED }),
];
