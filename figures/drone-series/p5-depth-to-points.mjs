// 영상의 화소마다 깊이가 붙으면 화소 하나가 3D 점 하나가 되고 그 점들의 묶음이 포인트 클라우드
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const els = [];
const cell = 40;
// 1. 영상
els.push(text(0, 0, "영상", { size: 20 }));
const img = [
  [C.green, C.green, C.gray, C.gray],
  [C.violet, C.violet, C.violet, C.gray],
  [C.violet, C.violet, C.violet, C.violet],
];
img.forEach((r, i) => r.forEach((c, j) => els.push(box(j * cell, 36 + i * cell, cell, cell, "", { bg: c, sw: 1 }))));
els.push(text(0, 166, "화소마다 색", { size: 16, color: MUTED }));
els.push(link(176, 96, 226, 96));
// 2. 깊이
els.push(text(240, 0, "깊이", { size: 20 }));
const dep = [
  [C.blue, C.blue, C.white, C.white],
  [C.gray, C.gray, C.gray, C.white],
  [C.gray, C.gray, C.gray, C.gray],
];
dep.forEach((r, i) => r.forEach((c, j) => els.push(box(240 + j * cell, 36 + i * cell, cell, cell, "Z", { bg: c, sw: 1, size: 14, color: MUTED }))));
els.push(text(240, 166, "화소마다 거리 m", { size: 16, color: MUTED }));
els.push(link(416, 96, 466, 96));
// 3. 포인트 클라우드
els.push(text(480, 0, "포인트 클라우드", { size: 20 }));
els.push(link(500, 190, 740, 190, { color: MUTED, sw: 1 }));
els.push(link(500, 190, 500, 40, { color: MUTED, sw: 1 }));
els.push(link(500, 190, 540, 165, { color: MUTED, sw: 1 }));
els.push(text(746, 180, "X", { size: 16, color: MUTED }));
els.push(text(490, 18, "", { size: 1 }));
els.push(text(508, 40, "Z", { size: 16, color: MUTED }));
els.push(text(546, 150, "Y", { size: 16, color: MUTED }));
const pts = [
  [530, 165, C.violet], [565, 160, C.violet], [600, 156, C.violet], [635, 152, C.violet],
  [545, 140, C.violet], [580, 136, C.violet], [615, 132, C.violet], [650, 128, C.gray],
  [560, 116, C.green], [595, 100, C.green], [630, 108, C.gray], [665, 104, C.gray],
];
pts.forEach(([x, y, c]) => els.push(box(x + 30, y, 14, 14, "", { shape: "ellipse", bg: c, sw: 1 })));
els.push(text(480, 214, "점 하나 = X / Y / Z / 색", { size: 16, color: S.blue }));
export default els.filter((e) => e.text !== "");
