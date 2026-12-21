// 2D 라이다는 레이저 거리계를 돌리며 각도마다 거리 하나를 잰다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const cx = 260, cy = 230;
const els = [];
// 벽 (위쪽)과 사람 (오른쪽 아래)
els.push(box(40, 40, 440, 16, "", { bg: C.gray, rough: 0 }));
els.push(text(490, 36, "벽", { size: 18, color: MUTED }));
els.push(box(380, 300, 44, 44, "", { shape: "ellipse", bg: C.orange }));
els.push(text(432, 310, "사람", { size: 18 }));
// 벽에 닿는 빔들
const wallY = 56;
for (const dx of [-180, -110, -50, 0, 60, 130, 190]) {
  els.push(link(cx, cy, cx + dx, wallY, { line: true, color: S.red, sw: 1, rough: 0 }));
  els.push(box(cx + dx - 5, wallY - 5, 10, 10, "", { shape: "ellipse", bg: S.red, stroke: S.red }));
}
// 사람에 닿는 빔
els.push(link(cx, cy, 384, 312, { line: true, color: S.red, sw: 2, rough: 0 }));
els.push(box(379, 307, 10, 10, "", { shape: "ellipse", bg: S.red, stroke: S.red }));
export default [
  ...els,
  box(cx - 20, cy - 20, 40, 40, "", { shape: "ellipse", bg: C.blue, stroke: S.blue }),
  text(cx - 40, cy + 28, "라이다", { size: 18, color: S.blue }),
  arrow(cx - 40, cy + 60, [[-60, 10], [-90, -50]], { curve: true, color: S.blue }),
  text(cx - 230, cy + 30, "초당 10바퀴", { size: 16, color: S.blue }),
  text(330, 262, "거리", { size: 16, color: S.red }),
  box(560, 80, 230, 190, "0.000도  거리\n0.225도  거리\n0.450도  거리\n...\n한 바퀴 1600개", { bg: C.yellow, size: 17 }),
];
