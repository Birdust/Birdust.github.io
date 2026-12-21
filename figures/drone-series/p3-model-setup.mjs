// 작은 모형: 640 x 480 빈 땅 지도에 무작위 상자를 놓은 장면
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const s = 0.5;
const rects = [[30, 50, 140, 60], [300, 40, 70, 160], [360, 260, 150, 70], [520, 120, 60, 150], [80, 330, 120, 90], [250, 300, 50, 100], [600, 380, 40, 60], [180, 170, 90, 40], [430, 20, 100, 50], [20, 220, 40, 50]];
const els = [
  text(0, 0, "640 x 480", { size: 18 }),
  box(0, 30, 640 * s, 480 * s, "", { bg: C.gray, rough: 0, sw: 1 }),
  ...rects.map(([x, y, w, h]) => box(x * s, 30 + y * s, w * s, h * s, "", { bg: "#495057", stroke: "#495057", rough: 0, sw: 1 })),
  link(160 - 10, 30 + 120, 160 + 10, 30 + 120, { line: true, sw: 3, rough: 0 }),
  link(160, 30 + 110, 160, 30 + 130, { line: true, sw: 3, rough: 0 }),
];
const facts = [
  ["상자 가로 세로", "30~160화소"], ["상자 수", "6 / 10 / 15개"], ["장면", "개수마다 1000장"],
  ["안전 반경", "20화소"], ["비교한 장면", "중앙이 막힌 장면만"],
];
facts.forEach(([k, v], i) => {
  els.push(text(360, 40 + i * 38, k, { size: 16, color: MUTED }));
  els.push(text(520, 40 + i * 38, v, { size: 16 }));
});
export default els;
