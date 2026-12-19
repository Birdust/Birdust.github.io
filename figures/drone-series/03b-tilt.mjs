// 높이 10m에서 카메라가 0도와 10도 기울었을 때 땅에 닿는 시야 (1m = 20px)
// 세로 시야각 70도 / 672 × 376 화면 기준 계산 값
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const G = 260; // 땅 높이
const panel = (cx, back, mid, front, color, tilt, backL, frontL, midL) => {
  const top = G - 200;
  return [
    box(cx - 25, top - 26, 50, 24, "드론", { bg: C.gray, size: 14 }),
    link(cx, top, cx, G, { line: true, dash: true, color: MUTED, sw: 1 }),
    link(cx - 200, top, cx - 200, G, { both: true, color: MUTED, sw: 1 }),
    text(cx - 190, top + 90, "10m", { size: 16, color: MUTED }),
    link(cx, top, cx + back, G, { line: true, color }),
    link(cx, top, cx + front, G, { line: true, color }),
    link(cx, top, cx + mid, G, { line: true, dash: true, color: S.red }),
    link(cx - 230, G, cx + 230, G, { line: true, color: "#1e1e1e", sw: 3 }),
    text(cx + 35, top - 22, tilt, { size: 16, color }),
    text(cx + back - 40, G + 10, backL, { size: 15, color }),
    text(cx + front - 50, G + 10, frontL, { size: 15, color }),
    text(cx + mid - 10, G + 40, midL, { size: 15, color: S.red }),
  ];
};
export default [
  ...panel(240, -140, 0, 140, S.blue, "기울기 0도", "1화소 3.7cm", "1화소 3.7cm", "화면 가운데 = 바로 아래"),
  ...panel(740, -93, 35, 200, S.violet, "기울기 10도", "1화소 3.0cm", "1화소 5.0cm", "화면 가운데 1.76m 앞"),
];
