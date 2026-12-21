// R-CNN은 후보 2000개를 하나씩 신경망에 넣고 YOLO는 사진 전체를 한 번 넣는다 (1절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
import { scene, BOX, SIZE } from "./_scene.mjs";

const k = 0.34, P = SIZE * k; // 작은 사진 한 변 119
const go = (x1, y1, x2, y2, o = {}) => link(x1, y1, x2, y2, o);
const cnn = (x, y, w, h, s = "CNN") => box(x, y, w, h, s, { bg: C.blue, stroke: S.blue, size: 20 });

// 위: R-CNN
const T1 = 40;
const cand = [[10, 20, 120, 90], [30, 100, 170, 200], [180, 70, 340, 200], [90, 190, 280, 330], [150, 230, 250, 300],
  [5, 140, 90, 230], [220, 110, 300, 170], [120, 40, 240, 140], [260, 220, 345, 340], [40, 250, 150, 340]];
const candEls = cand.map(([a, b, c, d]) =>
  box(260 + a * k, T1 + b * k, (c - a) * k, (d - b) * k, "", { bg: "transparent", stroke: INK, sw: 1, rough: 0 }));

const top = [
  text(0, 0, "R-CNN", { size: 24 }),
  ...scene(0, T1, k),
  go(P + 14, T1 + P / 2, 246, T1 + P / 2),
  ...scene(260, T1, k),
  ...candEls,
  text(258, T1 + P + 12, "후보 2000개", { size: 18 }),
  go(260 + P + 14, T1 + 20, 464, T1 - 4),
  go(260 + P + 14, T1 + P / 2, 464, T1 + P / 2),
  go(260 + P + 14, T1 + P - 20, 464, T1 + P + 4),
  cnn(476, T1 - 30, 90, 46),
  cnn(476, T1 + P / 2 - 23, 90, 46),
  cnn(476, T1 + P - 16, 90, 46),
  text(588, T1 + P / 2 - 12, "…", { size: 24 }),
  text(480, T1 + P + 44, "2000번", { size: 20, color: S.red }),
  go(620, T1 + P / 2, 660, T1 + P / 2),
  box(672, T1 + P / 2 - 32, 150, 64, "분류\n상자 다듬기", { bg: C.white, size: 18 }),
  go(830, T1 + P / 2, 866, T1 + P / 2),
  box(878, T1 + P / 2 - 32, 90, 64, "NMS", { bg: C.white, size: 18 }),
];

// 아래: YOLO
const T2 = 290;
function det(ox, oy) {
  return Object.values(BOX).map(([a, b, c, d]) =>
    box(ox + a * k, oy + b * k, (c - a) * k, (d - b) * k, "", { bg: "transparent", stroke: S.blue, sw: 2 }));
}
const bottom = [
  text(0, T2 - 40, "YOLO", { size: 24 }),
  ...scene(0, T2, k),
  go(P + 14, T2 + P / 2, 246, T2 + P / 2),
  cnn(260, T2 + P / 2 - 50, 200, 100, "CNN"),
  text(330, T2 + P / 2 + 60, "1번", { size: 20, color: S.green }),
  go(474, T2 + P / 2, 520, T2 + P / 2),
  box(532, T2 + P / 2 - 32, 110, 64, "7×7×30", { bg: C.yellow, size: 20 }),
  go(656, T2 + P / 2, 700, T2 + P / 2),
  ...scene(714, T2, k),
  ...det(714, T2),
  text(714, T2 + P + 12, "상자 한꺼번에", { size: 18, color: S.blue }),
  text(866, T2 + P / 2 - 14, "1초 45장", { size: 20, color: S.green }),
];

export default [...top, ...bottom];
