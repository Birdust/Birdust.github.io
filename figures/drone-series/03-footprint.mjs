// 바로 아래를 보는 카메라가 높이마다 담는 땅의 폭 (1m = 14px 같은 비율)
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const panel = (cx, h, w, color, hl, wl) => {
  const top = 160 - h;
  return [
    box(cx - 25, top - 26, 50, 24, "드론", { bg: C.gray, size: 14 }),
    arrow(cx, top, [[-w / 2, h]], { line: true, dash: true, color }),
    arrow(cx, top, [[w / 2, h]], { line: true, dash: true, color }),
    link(cx, top + 4, cx, 156, { both: true, color: MUTED, sw: 1 }),
    text(cx + 8, top + h / 2 - 10, hl, { size: 16, color: MUTED }),
    link(cx - w / 2, 160, cx + w / 2, 160, { line: true, color, sw: 3 }),
    text(cx - 40, 172, wl, { size: 18, color }),
  ];
};
export default [
  ...panel(160, 98, 280, S.blue, "7m", "폭 20m"),
  ...panel(600, 140, 400, S.violet, "10m", "폭 28.6m"),
];
