// yolo1 그림 01 / 02 / 06 이 같이 쓰는 손그림 장면. 350×350 사진 안에 자전거 / 자동차 / 개.
// 내보내기 대상이 아니다 (export.mjs 에 넣지 않는다).
import { box, link, C, INK, MUTED } from "../lib.mjs";

export const SIZE = 350;
// 장면 좌표(350 기준) 상자: [x1 y1 x2 y2]
export const BOX = {
  bike: [18, 108, 152, 192],
  car: [192, 88, 336, 192],
  dog: [104, 200, 268, 324],
};
export const DOG_CENTER = [186, 262]; // 7×7 격자에서 4열(0부터 3) 6행(0부터 5)

export function scene(ox, oy, k = 1, o = {}) {
  const X = (v) => ox + v * k, Y = (v) => oy + v * k, L = (v) => v * k;
  const sw = Math.max(1, Math.round(2 * k));
  const line = (x1, y1, x2, y2) => link(X(x1), Y(y1), X(x2), Y(y2), { line: true, sw, color: INK });
  const circ = (cx, cy, r, bg = "transparent") =>
    box(X(cx - r), Y(cy - r), L(2 * r), L(2 * r), "", { shape: "ellipse", bg, sw });
  const els = [];
  if (!o.noFrame) els.push(box(ox, oy, L(SIZE), L(SIZE), "", { bg: C.gray, stroke: MUTED, sw }));
  // 자전거
  els.push(circ(50, 160, 26), circ(120, 160, 26));
  els.push(line(50, 160, 80, 125), line(80, 125, 120, 160), line(80, 125, 112, 125), line(50, 160, 92, 160),
    line(92, 160, 112, 125), line(112, 125, 108, 112), line(78, 120, 88, 120));
  // 자동차
  els.push(box(X(196), Y(130), L(136), L(42), "", { bg: C.white, sw, round: true }));
  els.push(box(X(222), Y(100), L(80), L(32), "", { bg: C.white, sw, round: true }));
  els.push(circ(228, 174, 14, C.white), circ(300, 174, 14, C.white));
  // 개
  els.push(box(X(112), Y(238), L(124), L(52), "", { shape: "ellipse", bg: C.white, sw }));
  els.push(circ(242, 226, 22, C.white));
  els.push(box(X(254), Y(204), L(12), L(20), "", { shape: "ellipse", bg: C.white, sw }));
  els.push(line(132, 282, 128, 320), line(150, 286, 150, 320), line(204, 286, 204, 320), line(222, 280, 226, 320));
  els.push(line(114, 256, 104, 236));
  return els;
}
