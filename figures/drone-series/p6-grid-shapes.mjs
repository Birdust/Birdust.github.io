// 칸을 나누는 모양이 바뀐 순서
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const grid = (ox, n, label, sub, bg) => {
  const s = 120 / n, els = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) els.push(box(ox + j * s, 40 + i * s, s, s, "", { bg, rough: 0, sw: 1 }));
  els.push(text(ox, 0, label, { size: 18, color: MUTED }));
  els.push(text(ox, 176, sub, { size: 16 }));
  return els;
};
export default [
  ...grid(0, 2, "23년 12월", "4분할\n최고점", C.gray),
  link(132, 100, 178, 100),
  ...grid(180, 4, "24년 3월", "4x4\n이웃 평균", C.yellow),
  link(312, 100, 358, 100),
  ...grid(360, 4, "24년 3월", "4x4\n우선순위 목록", C.blue),
  link(492, 100, 538, 100),
  ...grid(540, 5, "24년 4월", "5x5\n가운데부터 순서\n+ 최고점", C.green),
];
