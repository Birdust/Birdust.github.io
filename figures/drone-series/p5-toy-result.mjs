// 합성 장면 1000장 모형. 위험한 화소를 안전으로 본 비율과 고른 자리가 실제로 안전했던 횟수
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const rows = [
  ["YOLO", 87.7, 637, C.red, S.red],
  ["시맨틱\n오류 없음", 0.0, 1000, C.green, S.green],
  ["시맨틱\n오류 흉내", 6.5, 912, C.blue, S.blue],
];
const els = [
  text(150, 0, "위험을 안전으로 본 비율", { size: 17 }),
  text(520, 0, "고른 자리가 실제로 안전", { size: 17 }),
];
rows.forEach(([name, miss, ok, bg, st], i) => {
  const y = 40 + i * 70;
  els.push(box(0, y, 120, 50, name, { bg: C.gray, size: 16 }));
  const w1 = Math.max(miss * 3, 2);
  els.push(box(150, y + 10, w1, 30, "", { bg, stroke: st }));
  els.push(text(150 + w1 + 10, y + 14, `${miss.toFixed(1)}%`, { size: 16, color: st }));
  const w2 = ok * 0.25;
  els.push(box(520, y + 10, w2, 30, "", { bg, stroke: st }));
  els.push(text(520 + w2 + 10, y + 14, `${ok} / 1000`, { size: 16, color: st }));
});
els.push(link(150, 34, 150, 250, { line: true, color: MUTED, sw: 1 }));
els.push(link(520, 34, 520, 250, { line: true, color: MUTED, sw: 1 }));
els.push(box(940, 0, 10, 10, "", { bg: "transparent", stroke: "transparent" }));
export default els;
