// 가로 세로를 절반으로 받으면 점 수는 4분의 1
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const els = [text(0, 0, "전체 해상도", { size: 18 })];
for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) {
  els.push(box(j * 30, 34 + i * 30, 30, 30, "", { bg: C.white, sw: 1, stroke: MUTED }));
  els.push(box(j * 30 + 10, 44 + i * 30, 10, 10, "", { shape: "ellipse", bg: C.blue, sw: 1 }));
}
els.push(text(0, 164, "점 32개", { size: 16, color: MUTED }));
els.push(link(270, 94, 380, 94));
els.push(text(272, 62, "가로 세로 절반", { size: 14, color: MUTED }));
els.push(text(400, 0, "절반 해상도", { size: 18 }));
for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
  els.push(box(400 + j * 60, 34 + i * 60, 60, 60, "", { bg: C.white, sw: 1, stroke: MUTED }));
  els.push(box(400 + j * 60 + 22, 56 + i * 60, 16, 16, "", { shape: "ellipse", bg: C.blue, sw: 1 }));
}
els.push(text(400, 164, "점 8개", { size: 16, color: MUTED }));
els.push(text(540, 164, "4분의 1", { size: 18, color: S.blue }));
export default els;
