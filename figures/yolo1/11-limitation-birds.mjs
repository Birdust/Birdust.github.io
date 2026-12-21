// 새 다섯 마리의 중심이 한 칸에 몰리면 그 칸은 상자 2개만 내고 나머지 셋을 놓친다 (5절 한계)
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const K = 170, COLS = 4, ROWS = 3, TOP = 0;
const HC = 1, HR = 1; // 몰린 칸
const X0 = HC * K, Y0 = TOP + HR * K;

const grid = [box(X0, Y0, K, K, "", { bg: C.orange, stroke: S.orange, sw: 3 })];
for (let i = 0; i <= COLS; i++) grid.push(link(i * K, TOP, i * K, TOP + ROWS * K, { line: true, color: MUTED, sw: 1, rough: 0 }));
for (let i = 0; i <= ROWS; i++) grid.push(link(0, TOP + i * K, COLS * K, TOP + i * K, { line: true, color: MUTED, sw: 1, rough: 0 }));

// 새 한 마리: 날개 두 개를 꺾은 선으로. (cx cy)는 중심
function bird(cx, cy, color) {
  return [
    arrow(cx - 28, cy - 6, [[14, -10], [28, 8]], { line: true, color, sw: 3 }),
    arrow(cx, cy + 2, [[14, -18], [28, -8]], { line: true, color, sw: 3 }),
    box(cx - 4, cy, 8, 8, "", { shape: "ellipse", bg: color, stroke: color, sw: 1 }),
  ];
}
// 중심 위치 (칸 안)
const B = [
  [X0 + 40, Y0 + 40, true],
  [X0 + 130, Y0 + 36, false],
  [X0 + 85, Y0 + 88, false],
  [X0 + 36, Y0 + 136, false],
  [X0 + 130, Y0 + 132, true],
];
const birds = B.flatMap(([x, y, hit]) => [
  ...bird(x, y, hit ? MUTED : S.red),
  ...(hit ? [box(x - 32, y - 26, 64, 44, "", { bg: "transparent", stroke: S.blue, sw: 3 })] : []),
]);

const LX = COLS * K + 40;
export default [
  ...grid,
  ...birds,
  // 범례
  box(LX, 40, 40, 28, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
  text(LX + 62, 42, "상자 2개", { size: 18, color: S.blue }),
  ...bird(LX + 18, 124, S.red),
  text(LX + 62, 112, "놓친 새 3마리", { size: 18, color: S.red }),
  box(LX, 180, 40, 28, "", { bg: C.orange, stroke: S.orange, sw: 3 }),
  text(LX + 62, 172, "중심이 몰린 칸", { size: 18 }),
  text(LX + 62, 198, "종류 1개 새", { size: 16, color: MUTED }),
];
