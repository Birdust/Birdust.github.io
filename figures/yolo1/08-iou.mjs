// IOU = 겹친 넓이 / 합친 넓이. 정답 6×5와 예측 6×5가 한 칸씩 어긋나면 20 / 40 = 0.5 (3절)
import { box, text, link, arrow, C, S, INK } from "../lib.mjs";

const U = 40, OX = 30, OY = 40;
const P = (x, y) => [OX + x * U, OY + y * U];

// 합친 모양의 테두리 (정답 0,0~6,5 와 예측 1,1~7,6)
function unionShape(ox, oy, u, bg) {
  const r = (x, y, w, h) => box(ox + x * u, oy + y * u, w * u, h * u, "", { bg, stroke: "transparent", sw: 1, rough: 0 });
  const pts = [[0, 0], [6, 0], [6, 1], [7, 1], [7, 6], [1, 6], [1, 5], [0, 5], [0, 0]];
  return [
    r(0, 0, 6, 5), r(1, 1, 6, 5),
    arrow(ox, oy, pts.slice(1).map(([x, y]) => [x * u, y * u]), { line: true, color: INK, rough: 0 }),
  ];
}

const [gx, gy] = P(0, 0), [px, py] = P(1, 1), [ix, iy] = P(1, 1);
const FX = 420, u2 = 20;

export default [
  // 왼쪽: 두 상자
  box(ix, iy, 5 * U, 4 * U, "5×4 = 20", { bg: C.orange, stroke: "transparent", size: 20, rough: 0 }),
  box(gx, gy, 6 * U, 5 * U, "", { bg: "transparent", stroke: S.green, sw: 3 }),
  box(px, py, 6 * U, 5 * U, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
  text(gx, gy - 34, "정답 6×5 = 30", { size: 18, color: S.green }),
  text(px + 70, py + 5 * U + 10, "예측 6×5 = 30", { size: 18, color: S.blue }),

  // 오른쪽: 나눗셈
  text(FX + 10, 0, "겹친 넓이", { size: 18 }),
  box(FX + 20, 32, 5 * u2, 4 * u2, "20", { bg: C.orange, stroke: S.orange, size: 22, rough: 0 }),
  link(FX - 10, 136, FX + 170, 136, { line: true, sw: 3, rough: 0 }),
  ...unionShape(FX + 10, 156, u2, C.yellow),
  text(FX + 52, 200, "40", { size: 22 }),
  text(FX + 10, 290, "합친 넓이", { size: 18 }),
  text(FX + 10, 318, "30 + 30 − 20 = 40", { size: 18 }),
  text(FX + 190, 118, "= 0.5", { size: 28, color: S.orange }),
  text(FX + 194, 160, "IOU", { size: 22, color: S.orange }),
];
