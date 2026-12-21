// 640 x 480 화면 (0.5배). 노트의 나선은 첫 변이 400화소라 화면 밖으로 나가고 고친 나선은 20화소씩 돈다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const s = 0.5, FX = 0, FY = 30;
const cx = FX + 320 * s, cy = FY + 240 * s;
const dots = [];
for (let k = 0; k <= 11; k++) dots.push(box(cx - 4, cy + k * 20 * s - 4, 8, 8, "", { shape: "ellipse", bg: S.orange, stroke: S.orange }));
const R = 360;
// 고친 나선 (한 변 1칸부터)
const sp = [[0, 0], [0, 1], [1, 1], [1, -1], [-1, -1], [-1, 2], [2, 2], [2, -2], [-2, -2], [-2, 3], [3, 3]];
const fx = R + 320 * s, fy = FY + 240 * s, u = 20 * s;
const fdots = sp.map(([a, b]) => box(fx + a * u - 4, fy + b * u - 4, 8, 8, "", { shape: "ellipse", bg: S.green, stroke: S.green }));
export default [
  text(0, 0, "처음 짠 나선", { size: 18, color: S.orange }),
  box(FX, FY, 640 * s, 480 * s, "", { bg: C.gray, rough: 0, sw: 1 }),
  arrow(cx, cy, [[0, 400 * s], [200 * s, 400 * s]], { color: S.orange, dash: true, rough: 0 }),
  ...dots,
  text(cx + 12, cy + 60, "첫 변 400화소", { size: 14, color: S.orange }),
  text(cx + 12, FY + 480 * s + 8, "화면 밖", { size: 14, color: MUTED }),
  text(10, FY + 480 * s + 50, "본 점 12개", { size: 16, color: S.orange }),

  text(R, 0, "고친 나선", { size: 18, color: S.green }),
  box(R, FY, 640 * s, 480 * s, "", { bg: C.gray, rough: 0, sw: 1 }),
  arrow(fx, fy, sp.slice(1).map(([a, b]) => [a * u, b * u]), { color: S.green, rough: 0 }),
  ...fdots,
  text(R + 10, FY + 480 * s + 50, "첫 변 20화소 / 본 점 최대 768개", { size: 16, color: S.green }),
];
