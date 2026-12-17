// 캐시를 비운 상태에서 effective_io_concurrency 값에 따른 실행 시간 비교
import { box, text, C, S, MUTED } from "../lib.mjs";

const X0 = 130, SCALE = 13;
const rows = [
  ["Seq Scan", 35.6, C.gray, MUTED],
  ["1", 42.3, C.orange, S.orange],
  ["16", 24.2, C.green, S.green],
  ["64", 24.5, C.green, S.green],
  ["256", 23.8, C.green, S.green],
];
export default rows.flatMap(([label, value, bg, stroke], i) => {
  const y = 20 + i * 58;
  return [
    text(0, y + 10, label, { size: 20 }),
    box(X0, y, Math.round(value * SCALE), 40, value + "초", { bg, stroke, size: 18 }),
  ];
});
