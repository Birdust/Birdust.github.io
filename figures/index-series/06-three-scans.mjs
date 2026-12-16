// 같은 조건을 세 가지로 읽는다. 필요한 페이지는 1 3 7
import { box, text, arrow, link, C, S, MUTED } from "../lib.mjs";

const X0 = 210, W = 58, GAP = 8;
const cx = (i) => X0 + i * (W + GAP) + W / 2;
const row = (y, hits) => Array.from({ length: 10 }, (_, i) =>
  box(X0 + i * (W + GAP), y, W, 44, i, { bg: hits.includes(i) ? C.green : C.gray, size: 18 }));
const hop = (y, a, b, depth, color) => arrow(cx(a), y, [[(cx(b) - cx(a)) / 2, depth], [cx(b) - cx(a), 0]], { color, curve: true });

const Y1 = 60, Y2 = 230, Y3 = 360;
export default [
  text(0, Y1 + 10, "Index Scan", { size: 22 }),
  ...row(Y1, [1, 3, 7]),
  hop(Y1 - 4, 7, 1, -46, S.orange), hop(Y1 + 48, 1, 3, 34, S.orange), hop(Y1 - 4, 3, 1, -28, S.orange), hop(Y1 + 48, 1, 7, 58, S.orange),

  text(0, Y2 + 10, "Bitmap Scan", { size: 22 }),
  ...row(Y2, [1, 3, 7]),
  hop(Y2 + 48, 1, 3, 30, S.blue), hop(Y2 + 48, 3, 7, 30, S.blue),

  text(0, Y3 + 10, "Seq Scan", { size: 22 }),
  ...row(Y3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
  link(X0, Y3 + 60, X0 + 10 * (W + GAP) - GAP, Y3 + 60, { color: MUTED, sw: 3 }),
];
