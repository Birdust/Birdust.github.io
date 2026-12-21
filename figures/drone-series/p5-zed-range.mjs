// ZED 2i 2.1mm 렌즈의 깊이 범위. 쓸 만한 범위 0.3~12m / 최대 0.3~20m. 1m = 40px
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const X = (m) => 40 + m * 40;
export default [
  box(X(0.3), 40, X(12) - X(0.3), 40, "쓸 만한 범위", { bg: C.green, stroke: S.green, size: 18 }),
  box(X(12), 40, X(20) - X(12), 40, "최대 범위까지", { bg: C.orange, stroke: S.orange, size: 18 }),
  link(X(0), 100, X(20) + 20, 100, { sw: 2 }),
  link(X(0), 92, X(0), 108, { line: true }),
  text(X(0) - 6, 112, "0", { size: 16, color: MUTED }),
  link(X(12), 92, X(12), 108, { line: true }),
  text(X(12) - 14, 112, "12m", { size: 16, color: MUTED }),
  link(X(20), 92, X(20), 108, { line: true }),
  text(X(20) - 14, 112, "20m", { size: 16, color: MUTED }),
  link(X(12), -20, X(12), 36, { color: S.blue }),
  text(X(12) - 150, -50, "첫 촬영 약 12m", { size: 16, color: S.blue }),
  link(X(13.5), -20, X(13.5), 36, { color: S.red }),
  text(X(13.5) + 10, -50, "두 번째 촬영 12m 넘음", { size: 16, color: S.red }),
];
