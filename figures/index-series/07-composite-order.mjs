// 지점 = 2 이고 시각이 하루치인 조회에서 복합 인덱스 컬럼 순서가 읽는 구간을 가른다
import { box, text, arrow, C, S } from "../lib.mjs";

const W = 150, GAP = 8;
const cells = (y, list) => list.map(([t, hit], i) => box(i * (W + GAP), y, W, 56, t, { bg: hit ? C.green : C.gray, size: 18 }));
const bracket = (y, from, to, color) => arrow(from * (W + GAP), y, [[0, 14], [(to - from + 1) * (W + GAP) - GAP, 14], [(to - from + 1) * (W + GAP) - GAP, 0]], { line: true, color, sw: 3 });

const YA = 40, YB = 230;
export default [
  text(0, 0, "(지점 / 시각)", { size: 22 }),
  ...cells(YA, [["지점1 23:59", 0], ["지점2 00:00", 1], ["지점2 00:01", 1], ["지점2 12:00", 1], ["지점2 23:59", 1], ["지점3 00:00", 0]]),
  bracket(YA + 64, 1, 4, S.blue),
  text(1 * (W + GAP) + 200, YA + 88, "여기만 읽음", { size: 18, color: S.blue }),

  text(0, YB - 40, "(시각 / 지점)", { size: 22 }),
  ...cells(YB, [["00:00 지점1", 0], ["00:00 지점2", 1], ["00:00 지점3", 0], ["00:00 지점150", 0], ["00:01 지점1", 0], ["00:01 지점2", 1]]),
  bracket(YB + 64, 0, 5, S.orange),
  text(390, YB + 88, "다 훑음", { size: 18, color: S.orange }),
];
