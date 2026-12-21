// 중앙에서 나선: 아래 1 / 오른쪽 1 / 위 2 / 왼쪽 2 / 아래 3 / 오른쪽 3 ...
import { box, text, arrow, C, S, MUTED } from "../lib.mjs";

const g = 40, X0 = 0, Y0 = 30, COLS = 9, ROWS = 7;
const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const pts = [[4, 3]];
let [x, y] = [4, 3], d = 0, L = 1, t = 0;
while (pts.length < 16) {
  for (let i = 0; i < L && pts.length < 16; i++) { x += dirs[d][0]; y += dirs[d][1]; pts.push([x, y]); }
  d = (d + 1) % 4; t++; if (t % 2 === 0) L++;
}
const els = [text(0, 0, "중앙에서 나선", { size: 18, color: S.green })];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
  els.push(box(X0 + c * g, Y0 + r * g, g, g, "", { bg: C.gray, sw: 1, rough: 0 }));
const cx = (p) => X0 + p[0] * g + 20, cy = (p) => Y0 + p[1] * g + 20;
els.push(arrow(cx(pts[0]), cy(pts[0]), pts.slice(1).map((p) => [cx(p) - cx(pts[0]), cy(p) - cy(pts[0])]), { color: S.orange, sw: 2, rough: 0 }));
pts.forEach((p, i) =>
  els.push(box(cx(p) - 14, cy(p) - 14, 28, 28, String(i + 1), { bg: i === 0 ? C.blue : C.white, size: 13, rough: 0, sw: 1 })));
els.push(
  text(390, 40, "한 변 길이", { size: 16 }),
  ...["아래 1", "오른쪽 1", "위 2", "왼쪽 2", "아래 3", "오른쪽 3"].map((t, i) => text(390 + (i % 2) * 90, 70 + Math.floor(i / 2) * 26, t, { size: 16, color: S.orange })),
  text(390, 160, "칸 간격 20화소", { size: 16, color: MUTED }),
  text(390, 190, "가까운 칸부터 한 바퀴씩", { size: 16, color: MUTED }),
);
export default els;
