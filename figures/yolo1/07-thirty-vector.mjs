// 한 칸이 내는 30개 숫자: 상자 1 다섯 / 상자 2 다섯 / 종류 20 (3절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";

// 위: 7×7 격자와 한 칸
const G = 24, N = 7, GX = 330, GY = 0;
const pick = [5, 3]; // 행 열
const grid = [];
for (let r = 0; r < N; r++)
  for (let c = 0; c < N; c++) {
    const on = r === pick[0] && c === pick[1];
    grid.push(box(GX + c * G, GY + r * G, G, G, "", { bg: on ? C.orange : C.white, stroke: on ? S.orange : MUTED, sw: on ? 3 : 1 }));
  }

// 아래: 30칸 막대
const BY = 290, BW = 58, CW = 18, BH = 56;
const boxCells = ["x", "y", "w", "h", "신뢰도"];
const bar = [];
let x = 0;
for (const b of [1, 2]) {
  const x0 = x;
  for (const name of boxCells) {
    bar.push(box(x, BY, BW, BH, name === "신뢰도" ? "" : name, { bg: C.blue, stroke: S.blue, size: 20 }));
    if (name === "신뢰도") bar.push(text(x + 4, BY + 18, "신뢰도", { size: 16 }));
    x += BW;
  }
  bar.push(link(x0, BY - 14, x - 2, BY - 14, { line: true, color: S.blue, rough: 0 }));
  bar.push(text(x0 + 92, BY - 46, `상자 ${b}`, { size: 20, color: S.blue }));
  x += 8;
}
const cx0 = x;
for (let i = 0; i < 20; i++) bar.push(box(cx0 + i * CW, BY, CW, BH, "", { bg: C.green, stroke: S.green, sw: 1 }));
const cx1 = cx0 + 20 * CW;
bar.push(link(cx0, BY - 14, cx1, BY - 14, { line: true, color: S.green, rough: 0 }));
bar.push(text(cx0 + 120, BY - 46, "종류 20개", { size: 20, color: S.green }));

// 종류 이름표 몇 개
const names = ["사람", "개", "고양이", "자동차"];
names.forEach((nm, i) => {
  const mx = cx0 + i * CW + CW / 2, lx = cx0 + 10 + i * 66, ly = BY + BH + 50;
  bar.push(link(mx, BY + BH, lx + 12, ly, { line: true, color: MUTED, sw: 1, rough: 0 }));
  bar.push(text(lx, ly + 4, nm, { size: 16 }));
});
bar.push(text(cx0 + 10 + 4 * 66, BY + BH + 50, "…", { size: 24 }));

export default [
  ...grid,
  text(GX + 6 * G + 40, GY + 60, "7×7 칸", { size: 20 }),
  // 한 칸에서 막대로
  link(GX + pick[1] * G + G / 2, GY + (pick[0] + 1) * G + 4, GX + pick[1] * G + G / 2, BY - 64, { color: S.orange }),
  text(GX + pick[1] * G + G / 2 + 14, BY - 108, "한 칸 = 숫자 30개", { size: 18, color: S.orange }),
  ...bar,
  text(0, BY + BH + 50, "5 + 5 + 20 = 30", { size: 20 }),
];
