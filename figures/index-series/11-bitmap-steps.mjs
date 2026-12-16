// Bitmap Scan 두 단계: 인덱스로 행 위치를 모아 비트맵을 만들고 페이지 번호 순서로 테이블을 읽는다
import { box, text, link, INK, C, S, MUTED } from "../lib.mjs";

const X0 = 110, BW = 108, BG = 12;
const entries = [[10, "(3,2)"], [20, "(8,1)"], [30, "(12,4)"], [40, "(3,5)"], [50, "(12,7)"]];
const indexBoxes = entries.map(([k, ctid], i) =>
  box(X0 + i * (BW + BG), 30, BW, 50, `${k}\n${ctid}`, { bg: C.blue, stroke: S.blue, size: 18 }));

const bits = [
  ["페이지 3", [0, 1, 0, 0, 1, 0, 0]],
  ["페이지 8", [1, 0, 0, 0, 0, 0, 0]],
  ["페이지 12", [0, 0, 0, 1, 0, 0, 1]],
];
const bitmapRows = bits.flatMap(([label, row], r) => {
  const y = 184 + r * 42;
  return [
    text(125, y + 5, label, { size: 17 }),
    ...row.map((b, i) => box(350 + i * 42, y, 36, 32, String(b), {
      bg: b ? C.green : C.gray,
      stroke: b ? S.green : MUTED,
      sw: b ? 2 : 1.5,
      size: 16,
    })),
  ];
});

const pages = [
  [60, "페이지 3", [0, 1, 0, 0, 1, 0, 0]],
  [290, "페이지 8", [1, 0, 0, 0, 0, 0, 0]],
  [520, "페이지 12", [0, 0, 0, 1, 0, 0, 1]],
];
const pageBoxes = pages.flatMap(([x, label, row]) => [
  text(x, 398, label, { size: 17, color: MUTED }),
  box(x, 430, 190, 100, "", { bg: C.white, stroke: INK }),
  ...row.map((b, i) => box(x + 6 + i * 26, 464, 22, 32, "", {
    bg: b ? C.green : C.white,
    stroke: b ? S.green : MUTED,
    sw: b ? 2 : 1.5,
  })),
]);

// 색 견본은 따로 두지 않고 이름표만 둔다. 행 위치 표기 (3,2)의 쉼표는 ctid 형식이라 그대로 쓴다
export default [
  text(10, 42, "인덱스", { size: 18, color: MUTED }),
  ...indexBoxes,

  link(410, 84, 410, 160, { color: S.blue, sw: 3 }),
  text(430, 112, "Bitmap Index Scan", { size: 19, color: S.blue }),

  text(10, 218, "비트맵", { size: 18, color: MUTED }),
  box(110, 170, 588, 140, "", { bg: C.white, stroke: INK }),
  ...bitmapRows,

  link(250, 314, 155, 420, { color: S.green, sw: 3 }),
  text(268, 344, "Bitmap Heap Scan", { size: 19, color: S.green }),

  text(10, 458, "테이블", { size: 18, color: MUTED }),
  ...pageBoxes,
  link(250, 480, 288, 480, { color: S.green, sw: 3 }),
  link(480, 480, 518, 480, { color: S.green, sw: 3 }),
];
