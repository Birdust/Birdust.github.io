// 같은 표에서 시각 하루치는 몇 페이지에 모여 있고 지점 하나의 행은 거의 모든 페이지에 흩어져 있다
import { box, text, C } from "../lib.mjs";

const W = 60, GAP = 8;
const pages = (y, hits) => Array.from({ length: 13 }, (_, i) =>
  box(i * (W + GAP), y, W, 44, "", { bg: hits.includes(i) ? C.green : C.gray }));
export default [
  text(0, 0, "시각 하루치   correlation 0.99", { size: 20 }),
  ...pages(36, [5, 6, 7]),
  text(0, 130, "지점 2   correlation 0.01", { size: 20 }),
  ...pages(166, [0, 1, 3, 4, 5, 7, 8, 9, 10, 12]),
];
