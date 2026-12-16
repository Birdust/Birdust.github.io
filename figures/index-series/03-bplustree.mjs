// B+tree: 위층은 키만(길 안내) 행 위치는 잎에만 잎끼리 옆으로 연결
import { key, ptr, text, link, C, S, MUTED } from "../lib.mjs";

const R = 360;
const leaf = (x, keys) => keys.map(([k, c], i) => key(x + i * 90, 210, k, c, { bg: C.green }));
export default [
  text(250, 22, "루트", { color: MUTED }),
  ptr(R, 0), key(R + 32, 0, 30, "", { bg: C.blue }), ptr(R + 122, 0), key(R + 154, 0, 60, "", { bg: C.blue }), ptr(R + 244, 0),

  text(-60, 232, "잎", { color: MUTED }),
  ...leaf(0, [[10, "(2,1)"], [20, "(3,4)"]]),
  ...leaf(300, [[30, "(5,2)"], [40, "(6,3)"], [50, "(7,1)"]]),
  ...leaf(690, [[60, "(8,1)"], [70, "(9,2)"], [80, "(11,5)"]]),

  link(R + 16, 74, 92, 204), link(R + 138, 74, 435, 204), link(R + 260, 74, 825, 204),

  link(184, 245, 296, 245, { color: S.blue, sw: 3 }),
  link(574, 245, 686, 245, { color: S.blue, sw: 3 }),
  text(206, 288, "다음 잎", { size: 18, color: S.blue }),
  text(596, 288, "다음 잎", { size: 18, color: S.blue }),
];
