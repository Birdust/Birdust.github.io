// 화면 속 안전 반경 20화소는 높이 5m와 15m에서 똑같지만 땅 위에서는 반경 0.43m와 1.28m로 세 배 차이 난다
// 땅 위 원은 반경 1m = 60px 같은 비율 / 값: 땅 가로 폭 = 2 × 높이 × tan(55도) / 672화소
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const X = 70, CY = 300;
const col = (cx, h, r) => [
  text(cx - 70, 0, `높이 ${h}m에서 본 화면`, { size: 17, color: S.violet }),
  box(cx - 90, 30, 180, 100, "", { bg: C.gray }),
  box(cx - 20, 60, 40, 40, "", { shape: "ellipse", bg: C.green }),
  text(cx - 30, 104, "20화소", { size: 14, color: S.green }),
  link(cx, 136, cx, CY - r * 60 - 8, { color: MUTED, sw: 1, dash: true }),
  box(cx - r * 60, CY - r * 60, r * 120, r * 120, "", { shape: "ellipse", bg: C.green }),
  box(cx - 3, CY - 3, 6, 6, "", { shape: "ellipse", bg: "#1e1e1e" }),
  text(cx - 50, CY + 90, `땅 위 반경 ${r.toFixed(2)}m`, { size: 18, color: S.green }),
];
export default [
  text(0, 68, "화면", { size: 18, color: MUTED }),
  text(0, CY - 12, "땅", { size: 18, color: MUTED }),
  ...col(X + 120, 5, 0.43),
  ...col(X + 520, 15, 1.28),
  text(X + 300, 58, "=", { size: 40, color: "#1e1e1e" }),
  text(X + 290, CY - 24, "× 3", { size: 32, color: S.red }),
];
