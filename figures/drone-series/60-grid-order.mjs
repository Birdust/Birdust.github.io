// 5x5 격자 칸 번호와 가운데부터 바깥으로 보는 순서
import { box, text, C, S, MUTED } from "../lib.mjs";

const order = [13, 8, 12, 14, 18, 7, 9, 17, 19, 6, 10, 16, 20, 5, 11, 15, 21, 4, 22, 24, 2, 3, 23, 25, 1];
const rank = {};
order.forEach((k, i) => (rank[k] = i + 1));
const els = [];
for (let k = 1; k <= 25; k++) {
  const i = Math.floor((k - 1) / 5), j = (k - 1) % 5;
  const r = rank[k];
  const bg = r === 1 ? C.green : r <= 5 ? C.blue : r <= 9 ? C.violet : C.gray;
  els.push(box(j * 110, i * 80, 110, 80, `${r}번째`, { bg, size: 20 }));
  els.push(text(j * 110 + 6, i * 80 + 4, `칸 ${k}`, { size: 14, color: MUTED }));
}
els.push(box(0, 420, 24, 24, "", { bg: C.green, size: 12 }), text(32, 420, "가운데", { size: 16 }));
els.push(box(120, 420, 24, 24, "", { bg: C.blue }), text(152, 420, "상하좌우", { size: 16 }));
els.push(box(270, 420, 24, 24, "", { bg: C.violet }), text(302, 420, "대각선", { size: 16 }));
els.push(box(400, 420, 24, 24, "", { bg: C.gray }), text(432, 420, "바깥 고리", { size: 16 }));
export default els;
