// 칸 왼쪽 위 (cx cy)에서 시그모이드로 0~1 안에서만 중심을 옮기고 앵커 pw ph에 e^tw e^th를 곱해 크기를 정한다 (6절 상자 중심)
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";

const K = 160, N = 3, X0 = 40, Y0 = 50;
const GX = X0 + K, GY = Y0 + K; // 가운데 칸 왼쪽 위 = (cx cy)
const BX = GX + 0.6 * K, BY = GY + 0.55 * K; // 예측 중심
const PW = 120, PH = 100, BW = 180, BH = 150;

const grid = [box(GX, GY, K, K, "", { bg: C.orange, stroke: S.orange, sw: 3, rough: 0 })];
for (let i = 0; i <= N; i++) {
  grid.push(link(X0 + i * K, Y0, X0 + i * K, Y0 + N * K, { line: true, color: MUTED, sw: 1, rough: 0 }));
  grid.push(link(X0, Y0 + i * K, X0 + N * K, Y0 + i * K, { line: true, color: MUTED, sw: 1, rough: 0 }));
}

const RX = X0 + N * K + 40;
export default [
  ...grid,
  // 앵커(점선)와 예측 상자(실선)
  box(BX - PW / 2, BY - PH / 2, PW, PH, "", { bg: "transparent", stroke: S.blue, sw: 2, dash: true, rough: 0 }),
  box(BX - BW / 2, BY - BH / 2, BW, BH, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
  text(BX - 44, BY - PH / 2 + 4, "pw", { size: 16, color: S.blue }),
  text(BX - PW / 2 + 6, BY + 14, "ph", { size: 16, color: S.blue }),
  text(BX - 12, BY + BH / 2 + 6, "bw", { size: 18, color: S.blue }),
  text(BX + BW / 2 + 8, BY - 12, "bh", { size: 18, color: S.blue }),

  // 칸 왼쪽 위와 중심 이동
  box(GX - 7, GY - 7, 14, 14, "", { shape: "ellipse", bg: INK, stroke: INK }),
  text(GX - 92, GY - 34, "(cx cy)", { size: 18 }),
  arrow(GX + 6, GY, [[BX - GX - 6, 0]], { color: S.orange, sw: 3, rough: 0 }),
  text(GX + 30, GY - 28, "σ(tx)", { size: 18, color: S.orange }),
  arrow(GX, GY + 6, [[0, BY - GY - 6]], { color: S.orange, sw: 3, rough: 0 }),
  text(GX - 62, GY + 34, "σ(ty)", { size: 18, color: S.orange }),
  link(GX, BY, BX, BY, { line: true, dash: true, color: S.orange, sw: 1, rough: 0 }),
  link(BX, GY, BX, BY, { line: true, dash: true, color: S.orange, sw: 1, rough: 0 }),
  box(BX - 7, BY - 7, 14, 14, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }),

  // 오른쪽: 범례와 식
  box(RX, 70, 40, 28, "", { bg: C.orange, stroke: S.orange, sw: 3, rough: 0 }),
  text(RX + 52, 72, "중심 범위 0~1칸", { size: 18 }),
  box(RX, 125, 40, 28, "", { bg: "transparent", stroke: S.blue, sw: 2, dash: true, rough: 0 }),
  text(RX + 52, 127, "앵커 pw × ph", { size: 18, color: S.blue }),
  box(RX, 180, 40, 28, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
  text(RX + 52, 182, "예측 bw × bh", { size: 18, color: S.blue }),

  text(RX, 290, "bx = σ(tx) + cx", { size: 18 }),
  text(RX, 325, "by = σ(ty) + cy", { size: 18 }),
  text(RX, 375, "bw = pw × e^tw", { size: 18, color: S.blue }),
  text(RX, 410, "bh = ph × e^th", { size: 18, color: S.blue }),
];
