// 같은 장면에서 세 방법이 고른 자리. 장면은 예전 모형 그림(22-search-model.png 오른쪽)을 옮겨 그림 (640 x 480 화면 0.6배)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const s = 0.6, X = 0, Y = 0;
const P = (x, y) => [X + x * s, Y + y * s];
const rects = [[32, 0, 46, 37], [372, 56, 73, 62], [320, 99, 52, 121], [320, 243, 103, 60], [271, 290, 40, 73],
  [4, 164, 139, 73], [491, 191, 58, 145], [575, 93, 65, 75], [585, 213, 55, 54], [4, 361, 115, 78]];
const els = [
  box(X, Y, 640 * s, 480 * s, "", { bg: C.gray, rough: 0, sw: 1 }),
  ...rects.map(([x, y, w, h]) => { const [a, b] = P(x, y); return box(a, b, w * s, h * s, "", { bg: "#495057", stroke: "#495057", rough: 0, sw: 1 }); }),
];
const [cx, cy] = P(320, 240);
els.push(link(cx - 8, cy, cx + 8, cy, { line: true, sw: 2, rough: 0 }), link(cx, cy - 8, cx, cy + 8, { line: true, sw: 2, rough: 0 }));
for (let k = 1; k <= 7; k++) { const [a, b] = P(320, 240 + k * 20); els.push(box(a - 3, b - 3, 6, 6, "", { shape: "ellipse", bg: S.orange, stroke: S.orange, rough: 0, sw: 1 })); }
const [ox, oy] = P(320, 400);
els.push(box(ox - 9, oy - 9, 18, 18, "", { bg: "transparent", stroke: S.orange, rough: 0, sw: 3 }));
const [gx, gy] = P(300, 220);
els.push(box(gx - 11, gy - 11, 22, 22, "", { shape: "diamond", bg: "transparent", stroke: S.violet, rough: 0, sw: 3 }));
els.push(box(gx - 7, gy - 7, 14, 14, "", { shape: "ellipse", bg: "transparent", stroke: S.green, rough: 0, sw: 3 }));

// 범례
const LX = 640 * s + 30;
const legend = [
  [box(LX, 20, 8, 8, "", { shape: "ellipse", bg: S.orange, stroke: S.orange, rough: 0 }), "처음 짠 나선이 본 점", S.orange],
  [box(LX - 3, 56, 16, 16, "", { bg: "transparent", stroke: S.orange, rough: 0, sw: 3 }), "처음 짠 나선의 답", S.orange],
  [box(LX - 4, 96, 18, 18, "", { shape: "diamond", bg: "transparent", stroke: S.violet, rough: 0, sw: 3 }), "중앙에서 사각형 넓히기의 답", S.violet],
  [box(LX - 2, 140, 14, 14, "", { shape: "ellipse", bg: "transparent", stroke: S.green, rough: 0, sw: 3 }), "고친 나선의 답", S.green],
];
legend.forEach(([el, label, color], i) => { els.push(el); els.push(text(LX + 26, [14, 52, 94, 136][i], label, { size: 16, color })); });
els.push(text(LX, 190, "+ 화면 중앙", { size: 16, color: MUTED }));
export default els;
