// 1현시에서 4현시를 요청해도 건너뛰지 않고 1 2 3 4 순서를 거친 뒤 4현시만 길게 늘려 준다 (3편 2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 120, W = 96, H = 50;
const phase = (x, y, n, w = W, o = {}) => els.push(box(x, y, w, H, `${n}현시`, { size: 16, bg: C.gray, ...o }));
// 평소
els.push(text(0, 13, "평소", { size: 17 }));
[1, 2, 3, 4, 1, 2].forEach((n, i) => phase(X0 + i * W, 0, n));
// 4현시 요청
const y = 130;
els.push(text(0, y + 13, "4현시 요청", { size: 17, color: S.blue }));
els.push(text(X0 + 8, y - 44, "요청", { size: 15, color: S.blue }));
els.push(link(X0 + 24, y - 22, X0 + 24, y - 3, { color: S.blue }));
[1, 2, 3].forEach((n, i) => phase(X0 + i * W, y, n));
phase(X0 + 3 * W, y, 4, W, { bg: C.green, stroke: S.green });
els.push(box(X0 + 4 * W, y, 2 * W, H, "늘려 준 시간", { size: 16, bg: C.green, stroke: S.green, dash: true }));
els.push(text(X0 + 40, y + H + 10, "순서를 건너뛰지 않음", { size: 15, color: MUTED }));
els.push(text(X0 + 3 * W + 40, y + H + 10, "긴급차가 지날 때까지 유지", { size: 15, color: S.green }));
els.push(link(X0, y + H + 46, X0 + 6 * W, y + H + 46, { color: MUTED }));
els.push(text(X0 + 6 * W - 34, y + H + 52, "시간", { size: 14, color: MUTED }));
export default els;
