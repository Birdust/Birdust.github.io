// 각도 규칙으로 계산하기: 좌회전은 3번이라는 규칙이 A에는 맞고 B에는 틀리고 대각선 C에는 적용이 안 된다 (1편 5절)
import { box, text, arrow, link, C, S, MUTED } from "../lib.mjs";
const els = [];
els.push(box(250, 0, 320, 56, "규칙: 좌회전 = 현시 3", { size: 18, bg: C.yellow }));
const cross = (cx, cy, diag) => {
  if (diag) {
    els.push(arrow(cx - 90, cy + 90, [[180, -180]], { line: true, color: "#ced4da", sw: 30 }));
    els.push(arrow(cx - 90, cy - 90, [[180, 180]], { line: true, color: "#ced4da", sw: 30 }));
  } else {
    els.push(box(cx - 25, cy - 90, 50, 180, "", { bg: C.gray, stroke: "#ced4da", sw: 1 }));
    els.push(box(cx - 90, cy - 25, 180, 50, "", { bg: C.gray, stroke: "#ced4da", sw: 1 }));
  }
};
const P = [[110, "A", "현시 3", S.green, C.green, false], [410, "B", "실제 현시 5", S.red, C.red, false], [710, "C", "좌회전이 어느 쪽?", S.red, C.red, true]];
for (const [cx, name, res, sc, bc, diag] of P) {
  const cy = 200;
  cross(cx, cy, diag);
  els.push(text(cx - 100, cy - 110, `교차로 ${name}`, { size: 17, color: MUTED }));
  if (!diag) els.push(arrow(cx + 10, cy + 85, [[0, -75], [-90, -75]], { color: S.blue, sw: 3 }));
  else els.push(arrow(cx + 55, cy + 70, [[-45, -60], [-120, -10]], { color: S.blue, sw: 3, curve: true }));
  els.push(box(cx - 100, cy + 115, 200, 50, res, { size: 16, bg: bc, stroke: sc }));
}
export default els;
