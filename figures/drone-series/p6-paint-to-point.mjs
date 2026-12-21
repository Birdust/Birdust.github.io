// 칠한 영상에서 내려갈 한 점을 고른다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

// 4줄 x 6칸의 작은 땅 조각. g 안전한 땅 / b 건물 / t 나무 / p 사람
const map = ["bbgggt", "bggggt", "gggpgt", "tttggg"];
const col = { g: C.green, b: C.gray, t: C.yellow, p: C.red };
const tile = (ox, oy) => {
  const els = [];
  map.forEach((row, i) => [...row].forEach((ch, j) => {
    els.push(box(ox + j * 50, oy + i * 50, 50, 50, "", { bg: col[ch], rough: 0, sw: 1 }));
  }));
  return els;
};
export default [
  text(0, 0, "칠한 영상", { size: 20, color: MUTED }),
  ...tile(0, 36),
  link(316, 136, 386, 136, { sw: 3 }),
  text(440, 0, "드론에게 필요한 것", { size: 20, color: MUTED }),
  box(440, 36, 300, 200, "", { bg: C.white, stroke: MUTED, dash: true }),
  box(574, 112, 22, 22, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(606, 108, "내려갈 한 점", { size: 18, color: S.red }),
  box(0, 268, 22, 22, "", { bg: C.green, rough: 0 }), text(30, 266, "도로와 보도", { size: 16 }),
  box(150, 268, 22, 22, "", { bg: C.gray, rough: 0 }), text(180, 266, "건물", { size: 16 }),
  box(250, 268, 22, 22, "", { bg: C.yellow, rough: 0 }), text(280, 266, "나무", { size: 16 }),
  box(350, 268, 22, 22, "", { bg: C.red, rough: 0 }), text(380, 266, "사람", { size: 16 }),
];
