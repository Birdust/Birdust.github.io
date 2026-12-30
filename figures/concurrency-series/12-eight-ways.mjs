// 번호를 1000번 받아 저장했을 때 남은 건수와 걸린 시간. 고른 것은 advisory lock (1편 6절)
import { box, text, C, S, MUTED } from "../lib.mjs";
const els = [], X = 210, W = 300, RH = 56;
const rows = [
  ["쿼리 하나로 합치기", 112, "0.6초", "막지 못함"],
  ["프로세스 안 락", 831, "", "다른 프로그램은 모름"],
  ["행 락 번호표", 1000, "2.4초", "테이블 추가"],
  ["테이블 락", 1000, "2.5초", "상관없는 쓰기도 멈춤"],
  ["advisory lock", 1000, "2.5초", "모두 같은 키를 잡아야 함"],
  ["UNIQUE와 재시도", 1000, "2.5초", "재시도 3만 번"],
  ["SERIALIZABLE", 89, "0.5초", "재시도 코드 필수"],
  ["시퀀스", 1000, "0.6초", "기존 구조를 바꿔야 함"],
];
els.push(text(X, 0, "저장된 건수", { size: 16, color: MUTED }), text(X + W + 20, 0, "시간", { size: 16, color: MUTED }), text(X + W + 100, 0, "대신", { size: 16, color: MUTED }));
rows.forEach(([name, n, t, cost], i) => {
  const y = 34 + i * RH, pick = name === "advisory lock", ok = n === 1000;
  if (pick) els.push(box(-14, y - 8, 850, 54, "", { bg: "#e7f5ff", stroke: S.blue, sw: 3 }));
  els.push(text(0, y + 8, name, { size: 18, color: pick ? S.blue : undefined }));
  els.push(box(X, y, W, 38, "", { bg: C.white, dash: true, stroke: ok ? S.green : S.red, sw: 1.5 }));
  els.push(box(X, y, (W * n) / 1000, 38, n > 300 ? n : "", { bg: ok ? C.green : C.red, size: 17, sw: 1.5 }));
  if (n <= 300) els.push(text(X + (W * n) / 1000 + 10, y + 8, n, { size: 17, color: S.red }));
  els.push(text(X + W + 20, y + 8, t || "-", { size: 17 }));
  els.push(text(X + W + 100, y + 8, cost, { size: 17, color: S.orange }));
});
export default els;
