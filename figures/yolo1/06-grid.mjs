// 7×7 격자에서 개의 중심이 떨어진 칸 하나가 개를 맡고 상자 두 개를 낸다 (3절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
import { scene, BOX, DOG_CENTER, SIZE } from "./_scene.mjs";

const N = 7, K = SIZE / N, TOP = 0;
const [cx, cy] = DOG_CENTER;
const col = Math.floor(cx / K), row = Math.floor(cy / K);

const grid = [];
for (let i = 0; i <= N; i++) {
  grid.push(link(i * K, TOP, i * K, TOP + SIZE, { line: true, color: MUTED, sw: 1, rough: 0 }));
  grid.push(link(0, TOP + i * K, SIZE, TOP + i * K, { line: true, color: MUTED, sw: 1, rough: 0 }));
}
const [x1, y1, x2, y2] = BOX.dog;
const LX = SIZE + 40;

export default [
  box(0, TOP, SIZE, SIZE, "", { bg: C.gray, stroke: MUTED }),
  box(col * K, TOP + row * K, K, K, "", { bg: C.orange, stroke: S.orange, sw: 3 }),
  ...scene(0, TOP, 1, { noFrame: true }),
  ...grid,
  box(col * K, TOP + row * K, K, K, "", { bg: "transparent", stroke: S.orange, sw: 3 }),
  // 상자 두 개
  box(x1, TOP + y1, x2 - x1, y2 - y1, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
  box(146, TOP + 176, 96, 162, "", { bg: "transparent", stroke: S.blue, sw: 3, dash: true }),
  box(cx - 7, TOP + cy - 7, 14, 14, "", { shape: "ellipse", bg: S.orange, stroke: INK }),

  text(LX, 20, "7×7 격자", { size: 22 }),
  box(LX, 76, 30, 30, "", { bg: C.orange, stroke: S.orange, sw: 3 }),
  text(LX + 44, 78, "개의 중심이 있는 칸", { size: 18 }),
  box(LX + 8, 136, 14, 14, "", { shape: "ellipse", bg: S.orange, stroke: INK }),
  text(LX + 44, 130, "개의 중심", { size: 18 }),
  link(LX, 194, LX + 30, 194, { line: true, color: S.blue, sw: 3 }),
  text(LX + 44, 182, "상자 1", { size: 18, color: S.blue }),
  link(LX, 236, LX + 30, 236, { line: true, color: S.blue, sw: 3, dash: true }),
  text(LX + 44, 224, "상자 2", { size: 18, color: S.blue }),
];
