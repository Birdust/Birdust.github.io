// 탐색 방법 네 가지 성적표. 초록 좋음 / 노랑 보통 / 빨강 나쁨. 값은 상자 10개 중앙이 막힌 장면 모형 결과
import { box, text, C, S, MUTED } from "../lib.mjs";

const cols = ["착륙 지점 찾음", "가짜 안전", "중앙에서 거리", "검사 횟수", "같은 장면 다시 돌리면"];
const rows = [
  ["무작위 시작\n사각형 넓히기", [["100%", "g"], ["10.9%", "r"], ["213화소", "r"], ["1 ~ 7203번", "y"], ["매번 다름", "r"]]],
  ["중앙에서\n사각형 넓히기", [["100%", "g"], ["0%", "g"], ["45화소", "g"], ["1601번", "r"], ["항상 같음", "g"]]],
  ["처음 짠 나선", [["89%", "r"], ["0%", "g"], ["80화소", "y"], ["6번", "g"], ["항상 같음", "g"]]],
  ["고친 나선", [["100%", "g"], ["0%", "g"], ["45화소", "g"], ["12번", "g"], ["항상 같음", "g"]]],
];
const BG = { g: C.green, y: C.yellow, r: C.red };
const LW = 170, W = 140, H = 64, TOP = 50;
const els = cols.map((c, i) => text(LW + i * W + 10, 14, c, { size: 15, color: MUTED }));
rows.forEach(([name, cells], r) => {
  const y = TOP + r * H;
  const best = r === 3;
  els.push(box(0, y, LW - 10, H - 8, name, { bg: best ? C.green : C.gray, size: 15, rough: 0, sw: best ? 3 : 1, stroke: best ? S.green : undefined }));
  cells.forEach(([v, k], i) => els.push(box(LW + i * W, y, W - 8, H - 8, v, { bg: BG[k], size: 17, rough: 0, sw: 1 })));
});
export default els;
