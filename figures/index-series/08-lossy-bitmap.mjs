// 비트맵: exact 는 페이지 안의 행까지 기억하고 lossy 는 페이지만 기억해서 페이지의 모든 행을 다시 본다
import { box, text, C, MUTED } from "../lib.mjs";

const SLOT = 24, SLOTS = 10;
const page = (x, y, no, hits, all) => [
  text(x, y - 30, `페이지 ${no}`, { size: 18, color: MUTED }),
  ...Array.from({ length: SLOTS }, (_, i) =>
    box(x + i * SLOT, y, SLOT, 44, "", { bg: all ? C.orange : hits.includes(i + 1) ? C.green : C.white, sw: 1.5 })),
];
const row = (y, all) => [
  ...page(130, y, 3, [2, 5, 9], all),
  ...page(430, y, 8, [1], all),
  ...page(730, y, 12, [4, 7], all),
];
export default [
  text(0, 40, "exact", { size: 22 }), ...row(40, false),
  text(0, 170, "lossy", { size: 22 }), ...row(170, true),
];
