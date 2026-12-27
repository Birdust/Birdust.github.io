// 하트비트 설정마다 네트워크가 끊긴 뒤 최대 고정 시간과 대가: 기본값 45초 오래 묶임 / 5초 5초 10초 느린 네트워크에도 잘못 해제 / 1초 2초 남짓 잠깐 느려져도 잘못 해제 (2편 2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 250, K = 12, RH = 80;
const rows = [
  ["기본값 25초 간격 20초 대기", 45, "45초", "오래 묶임", S.red, C.red, false, 25],
  ["5초 간격 5초 대기", 10, "10초", "5초 넘게 느리면 잘못 해제", S.blue, C.blue, true, 5],
  ["1초 간격", 2, "2초 남짓", "잠깐 느려져도 잘못 해제", S.orange, C.orange, false, 1],
];
rows.forEach(([name, t, lab, cost, sc, bc, pick, iv], i) => {
  const y = i * RH;
  els.push(text(0, y + 12, name, { size: 15, color: pick ? S.blue : undefined }));
  els.push(box(X0, y, t * K, 40, "", { bg: bc, stroke: sc, sw: pick ? 3.5 : 1.5 }));
  els.push(text(X0 + t * K + 10, y + 10, lab, { size: 16, color: sc }));
  els.push(text(X0 + 45 * K + 90, y + 10, cost, { size: 15, color: MUTED }));
});
els.push(link(X0, rows.length * RH - 20, X0 + 45 * K, rows.length * RH - 20, { color: MUTED }));
els.push(text(X0, rows.length * RH - 10, "네트워크가 끊긴 뒤 고정이 남는 최대 시간", { size: 14, color: MUTED }));
export default els;
