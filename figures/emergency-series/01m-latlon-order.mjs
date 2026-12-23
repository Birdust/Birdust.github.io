// 좌표 변환 함수는 위도 경도 순서로 받는데 경도 위도 순서로 넣어 엉뚱한 자리가 나왔고 순서를 바로잡자 제자리가 나온다 (1편 4절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const row = (y, label, a, b, res, sc, bc) => {
  els.push(text(0, y + 16, label, { size: 17, color: sc }));
  els.push(box(110, y, 120, 52, a, { size: 16, bg: bc, stroke: sc }));
  els.push(box(230, y, 120, 52, b, { size: 16, bg: bc, stroke: sc }));
  els.push(link(350, y + 26, 400, y + 26));
  els.push(box(400, y, 160, 52, "좌표 변환", { size: 17, bg: C.gray }));
  els.push(link(560, y + 26, 610, y + 26));
  els.push(box(610, y, 180, 52, res, { size: 16, bg: bc, stroke: sc }));
};
els.push(text(110, 0, "위도 자리", { size: 15, color: MUTED }));
els.push(text(230, 0, "경도 자리", { size: 15, color: MUTED }));
row(30, "바뀐 순서", "경도 127", "위도 36", "엉뚱한 자리", S.red, C.red);
row(110, "바로잡음", "위도 36", "경도 127", "제자리", S.green, C.green);
export default els;
