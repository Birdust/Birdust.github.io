// 화면 중심에서 8m 떨어진 키 1.7m 사람이 드론 높이 7m와 12m에서 땅에 찍히는 길이 (1m = 20px)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const G = 300;
const panel = (x0, h, hit, color, hl, spanL) => {
  const top = G - h * 20;
  const px = x0 + 160, head = G - 34, hx = x0 + hit * 20;
  return [
    box(x0 - 25, top - 26, 50, 24, "드론", { bg: C.gray, size: 14 }),
    link(x0, top, x0, G, { line: true, dash: true, color: MUTED, sw: 1 }),
    text(x0 - 40, top + (G - top) / 2 - 10, hl, { size: 16, color: MUTED }),
    link(x0 - 30, G, x0 + 260, G, { line: true, color: "#1e1e1e", sw: 3 }),
    link(px, G, px, head + 8, { line: true, color: S.green, sw: 3 }),
    box(px - 7, head - 6, 14, 14, "", { shape: "ellipse", bg: C.green }),
    link(x0, top, hx, G, { line: true, dash: true, color }),
    link(px, G + 14, hx, G + 14, { line: true, color: S.red, sw: 3 }),
    text(px - 10, G + 24, spanL, { size: 16, color: S.red }),
    text(px - 30, head - 34, "사람 1.7m", { size: 15, color: S.green }),
    text(x0 + 60, G + 24, "8m", { size: 15, color: MUTED }),
  ];
};
export default [
  ...panel(60, 7, 10.57, S.blue, "7m", "2.57m"),
  ...panel(460, 12, 9.32, S.violet, "12m", "1.32m"),
];
