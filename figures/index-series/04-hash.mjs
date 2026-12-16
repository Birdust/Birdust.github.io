// 해시 인덱스: 키를 계산해 서랍 번호로 바로 간다. 37과 38은 이웃한 값이지만 서랍이 흩어진다
import { box, link, C, S } from "../lib.mjs";

const keyBox = (y, k, color) => box(0, y, 130, 56, k, { bg: C.orange, stroke: color, sw: 3 });
const drawer = (y, no, entry) => [
  box(640, y, 100, 56, `서랍 ${no}`, { bg: C.gray, size: 18 }),
  box(740, y, 170, 56, entry, { bg: C.white, size: 18 }),
];
export default [
  keyBox(0, 37, S.blue), keyBox(100, 812, S.green), keyBox(200, 38, S.red),
  box(290, 80, 200, 96, "해시 함수", { bg: C.red, round: true }),
  ...drawer(0, 0, "812  (4,1)"), ...drawer(76, 1, "37  (1,2)"), ...drawer(152, 2, ""), ...drawer(228, 3, "38  (1,3)"),

  link(134, 28, 286, 104, { color: S.blue }),
  link(134, 128, 286, 128, { color: S.green }),
  link(134, 228, 286, 152, { color: S.red }),
  link(494, 116, 636, 104, { color: S.blue }),
  link(494, 100, 636, 28, { color: S.green }),
  link(494, 150, 636, 256, { color: S.red }),
];
