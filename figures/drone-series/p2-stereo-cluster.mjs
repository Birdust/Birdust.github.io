// 점수 지도에서 착륙 지점을 고르는 순서. 칸 값은 설명용으로 만든 예
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const V = [
  [.2, .3, .6, .7, .8, .7],
  [.1, .4, .7, .9, .9, .8],
  [.3, .6, .8, .9, .8, .6],
  [.7, .8, .6, .4, .3, .2],
  [.8, .9, .7, .2, .1, .2],
  [.6, .7, .5, .3, .2, .4],
];
const K = 38; // 칸 크기
const groupOf = (r, c) => (r <= 2 && c >= 2 ? "A" : "B");
const heat = (v) => (v > 0.6 ? C.green : v > 0.4 ? C.yellow : C.red);

const grid = (x0, mode) => {
  const els = [];
  V.forEach((row, r) => row.forEach((v, c) => {
    const keep = v > 0.5;
    let bg = heat(v), label = v.toFixed(1);
    if (mode >= 2 && !keep) { bg = C.white; label = ""; }
    if (mode === 3 && keep) { bg = groupOf(r, c) === "A" ? C.blue : C.violet; label = ""; }
    els.push(box(x0 + c * K, 40 + r * K, K, K, label, { bg, size: 13, sw: 1, rough: 0 }));
  }));
  return els;
};

const W = 6 * K;
export default [
  text(0, 0, "점수 지도 0 ~ 1", { size: 18 }),
  ...grid(0, 1),
  link(W + 15, 40 + 3 * K, W + 65, 40 + 3 * K),
  text(W + 80, 0, "0.5 넘는 칸만", { size: 18 }),
  ...grid(W + 80, 2),
  link(2 * W + 95, 40 + 3 * K, 2 * W + 145, 40 + 3 * K),
  text(2 * W + 160, 0, "법선 비슷한 칸끼리 묶기", { size: 18 }),
  ...grid(2 * W + 160, 3),
  box(2 * W + 160 + 3.5 * K - 14, 40 + 1.5 * K - 14, 28, 28, "", { shape: "ellipse", bg: S.red, stroke: S.red, rough: 0 }),
  text(2 * W + 160, 40 + 6 * K + 15, "큰 묶음 12칸", { size: 15, color: S.blue }),
  text(2 * W + 160 + 120, 40 + 6 * K + 15, "작은 묶음 9칸", { size: 15, color: S.violet }),
  text(2 * W + 160, 40 + 6 * K + 45, "빨간 점 = 가장 큰 묶음의 중심", { size: 15, color: S.red }),
];
