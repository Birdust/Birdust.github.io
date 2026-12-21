// 위도 37도 정오 태양 고도: 12월 3일 약 31도 / 3월 10일 약 48도. 키 1.7m 사람의 그림자 = 1.7 / tan(고도)
// 1m = 60px. 햇빛 선은 해에서 머리 꼭대기를 지나 그림자 끝에 닿는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const G = 230, P = 60, HP = 1.7 * P;
const panel = (x0, ang, len, label) => {
  const L = len * P;
  const hx = x0, hy = G - HP;          // 머리 꼭대기 (사람 막대 오른쪽 위)
  const tx = x0 + L;                   // 그림자 끝
  const k = 0.6;                       // 머리에서 해 쪽으로 더 그을 비율
  const sx = hx - k * L, sy = hy - k * HP; // 해 위치 (같은 기울기 위)
  return [
    text(x0 + L / 2 - 30, 0, label, { size: 18, color: S.violet }),
    box(sx - 18, sy - 18, 36, 36, "", { shape: "ellipse", bg: C.yellow, stroke: S.orange, rough: 0 }),
    box(x0 - 14, hy, 14, HP, "", { bg: C.blue, stroke: S.blue, rough: 0 }),
    text(x0 - 56, G - HP / 2 - 10, "1.7m", { size: 14, color: S.blue }),
    box(x0, G - 4, L, 8, "", { bg: "#495057", stroke: "#495057", rough: 0 }),
    link(sx + 14, sy + 14 * HP / L, tx, G, { color: S.orange, dash: true, sw: 1, rough: 0 }),
    text(tx - 70, G - 30, `${ang}도`, { size: 16, color: S.orange }),
    text(x0 + L / 2 - 44, G + 16, `그림자 ${len}m`, { size: 16 }),
    link(x0 - 40, G, tx + 30, G, { line: true, sw: 2, rough: 0 }),
  ];
};
export default [
  ...panel(120, 31, 2.9, "12월 정오"),
  ...panel(520, 48, 1.5, "3월 정오"),
];
