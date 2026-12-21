// 같은 장면을 객체 탐지는 상자와 점수로 보고 시맨틱 세그멘테이션은 칸마다 이름으로 본다
import { box, text, C, S, MUTED } from "../lib.mjs";

const els = [
  text(0, 0, "객체 탐지", { size: 24, color: S.red }),
  box(0, 40, 360, 240, "", { bg: C.gray }),
  box(40, 70, 90, 50, "", { bg: "transparent", stroke: S.red, sw: 3 }),
  text(40, 126, "차 0.91", { size: 18, color: S.red }),
  box(250, 170, 40, 60, "", { bg: "transparent", stroke: S.red, sw: 3 }),
  text(236, 236, "사람 0.62", { size: 18, color: S.red }),
  text(150, 80, "지붕?", { size: 18, color: MUTED }),
  text(70, 200, "나무?", { size: 18, color: MUTED }),
  text(0, 296, "상자 밖은 모른다", { size: 18, color: MUTED }),

  text(430, 0, "시맨틱 세그멘테이션", { size: 24, color: S.blue }),
];
const grid = [
  ["건물", "건물", "도로", "도로", "보도", "나무"],
  ["건물", "건물", "도로", "도로", "보도", "나무"],
  ["나무", "보도", "도로", "도로", "보도", "사람"],
  ["나무", "보도", "도로", "차", "보도", "보도"],
];
const bg = { 건물: C.gray, 도로: C.violet, 보도: C.red, 나무: C.green, 사람: C.orange, 차: C.blue };
grid.forEach((row, i) => row.forEach((t, j) => els.push(box(430 + j * 60, 40 + i * 60, 60, 60, t, { bg: bg[t], size: 16 }))));
els.push(text(430, 296, "칸마다 이름이 있다", { size: 18, color: MUTED }));
export default els;
