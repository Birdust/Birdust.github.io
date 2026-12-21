// Cityscapes 평가용 이름 19가지. 착륙 코드가 안전으로 친 것은 도로와 보도 둘뿐
import { box, text, C, S, MUTED } from "../lib.mjs";

const names = [
  "도로", "보도", "건물", "벽", "울타리",
  "기둥", "신호등", "표지판", "식생", "지형",
  "하늘", "사람", "탑승자", "승용차", "트럭",
  "버스", "기차", "오토바이", "자전거",
];
const els = [];
names.forEach((n, i) => {
  const r = Math.floor(i / 5), c = i % 5;
  const safe = i < 2;
  els.push(box(c * 120, r * 60, 110, 48, n, {
    bg: safe ? C.green : C.red, stroke: safe ? S.green : "#1e1e1e", sw: safe ? 3 : 1, size: 17,
  }));
});
els.push(box(0, 262, 24, 24, "", { bg: C.green, stroke: S.green }));
els.push(text(32, 262, "안전", { size: 16, color: S.green }));
els.push(box(110, 262, 24, 24, "", { bg: C.red, sw: 1 }));
els.push(text(142, 262, "착륙 불가", { size: 16, color: MUTED }));
export default els;
