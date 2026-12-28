// 경보가 볼 범위에 따라 세 교차로의 경보가 어떻게 울리는지 세 장면으로 그린다 (4편 1절)
// 범위가 넓으면 안 쓰는 곳까지 울려 오탐지 / 좁히면 등록 빠진 곳이 밖으로 나가 미탐지 / 서버와 같은 기준이면 셋 다 맞음
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
import { width } from "../gateway-scene.mjs";

const els = [];
const put = (...e) => els.push(...e);
const FW = 270, FH = 268, GAP = 32, COL = 84;
const mid = (cx, y, t, size, color) => put(text(cx - width(t, size) / 2, y, t, { size, color }));

const bell = (cx, y, ring) => {
  const stroke = ring ? INK : MUTED, bg = ring ? "#ffd43b" : C.gray;
  put(box(cx - 5, y + 25, 10, 10, "", { shape: "ellipse", bg, stroke, sw: 1.5 }));
  put(box(cx - 12, y, 24, 28, "", { bg, stroke, sw: 1.5, round: true }));
  put(link(cx - 17, y + 28, cx + 17, y + 28, { line: true, color: stroke, sw: 3 }));
  if (ring) [-1, 1].forEach((d) => put(
    link(cx + d * 19, y + 6, cx + d * 26, y + 1, { line: true, color: S.orange, sw: 3 }),
    link(cx + d * 20, y + 15, cx + d * 29, y + 15, { line: true, color: S.orange, sw: 3 })));
};
const light = (cx, y, kind) => {
  put(box(cx - 13, y, 26, 58, "", { bg: kind === "unused" ? MUTED : INK, round: true }));
  put(link(cx, y + 58, cx, y + 74, { line: true, sw: 4, color: kind === "unused" ? MUTED : INK }));
  [0, 1, 2].forEach((i) => put(box(cx - 7, y + 5 + i * 17, 14, 14, "", { shape: "ellipse", bg: i === 2 && kind === "ok" ? "#40c057" : "#ced4da", stroke: MUTED, sw: 1 })));
  if (kind === "missing") mid(cx + 26, y + 14, "?", 22, S.red);
};

const KINDS = [["unused", "안 쓰는 곳"], ["ok", "정상"], ["missing", "등록 빠짐"]];
// 장면: 제목 / 범위에 드는 칸(시작 끝) / 칸마다 결과
const frames = [
  ["모든 교차로를 봄", [0, 2], ["오탐지", "맞음", "맞음"], "orange"],
  ["범위를 좁힘", [1, 1], ["맞음", "맞음", "미탐지"], "red"],
  ["서버와 같은 기준", [1, 2], ["맞음", "맞음", "맞음"], "green"],
];
const TONE = { 오탐지: "orange", 미탐지: "red", 맞음: "green" };
frames.forEach(([cap, [a, b], res, tone], f) => {
  const x = f * (FW + GAP), cx = (i) => x + 9 + COL * i + COL / 2;
  if (f) put(link(x - GAP + 4, FH / 2, x - 4, FH / 2, { sw: 3 }));
  put(box(x, 0, FW, FH, "", { bg: C.white, stroke: S[tone], sw: 2 }));
  mid(x + FW / 2, 10, cap, 18, S[tone]);
  // 경보가 보는 범위
  put(box(x + 9 + COL * a + 2, 62, COL * (b - a + 1) - 4, 132, "", { bg: "#e7f5ff", stroke: S.blue, dash: true }));
  mid((cx(a) + cx(b)) / 2, 40, "경보 범위", 14, S.blue);
  KINDS.forEach(([kind, name], i) => {
    const seen = i >= a && i <= b;
    bell(cx(i), 70, seen && kind !== "ok");
    light(cx(i), 114, kind);
    mid(cx(i), 200, name, 14, INK);
    const t = TONE[res[i]];
    put(box(cx(i) - 35, 226, 70, 30, res[i], { size: 15, bg: C[t], stroke: S[t], sw: res[i] === "맞음" ? 1 : 3 }));
  });
});
export default els;
