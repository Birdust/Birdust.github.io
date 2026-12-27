// 실제 출동 기록 재생 시험 둘을 상황으로 그린다 (3편 5절)
// 실제 출동 a건 재생: 고정 b건 c건이 운영 로그와 일치 (건수는 가림) / 두 출동 겹쳐 재생: 고정 넘겨주기 해제 중간 해제 0 고치기 전 뒤 차량 고정 0번
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const els = [];
const PW = 360, GAP = 40, PH = 330;
const head = (x, y, t) => els.push(box(x, y, PW, 50, t, { size: 18, bg: C.gray }));
const frame = (x, y) => els.push(box(x, y + 62, PW, PH - 76, "", { bg: "transparent", stroke: MUTED, sw: 1, dash: true }));

// 1. 실제 출동 a건 재생
let x = 0;
const y = 0;
head(x, y, "실제 출동 a건 재생"); frame(x, y);
els.push(text(x + 30, y + 78, "재생 결과", { size: 15, color: MUTED }));
els.push(text(x + 220, y + 78, "운영 로그", { size: 15, color: MUTED }));
[["출동 1 고정 b건", "b건"], ["출동 2 고정 c건", "c건"]].forEach(([l, r], i) => {
  const ry = y + 108 + i * 60;
  els.push(box(x + 20, ry, 170, 44, l, { size: 15, bg: C.yellow }));
  els.push(text(x + 198, ry + 8, "=", { size: 22, color: S.green }));
  els.push(box(x + 225, ry, 115, 44, r, { size: 15, bg: C.white }));
});
els.push(box(x + 20, y + 240, PW - 40, 44, "교차로 / 현시 / 순서 일치", { size: 16, bg: C.green, stroke: S.green }));

// 2. 두 출동 겹쳐 재생
x = PW + GAP;
head(x, y, "두 출동 겹쳐 재생"); frame(x, y);
els.push(text(x + 16, y + 74, "고친 뒤", { size: 15, color: MUTED }));
const steps = [["A 고정", C.yellow], ["B로 넘김", C.violet], ["해제", C.gray]];
steps.forEach(([t, bg], i) => {
  els.push(box(x + 16 + i * 118, y + 100, 88, 44, t, { size: 15, bg }));
  if (i < 2) els.push(link(x + 106 + i * 118, y + 122, x + 132 + i * 118, y + 122));
});
els.push(text(x + 16, y + 152, "두 교차로 모두 / 중간 해제 0", { size: 15, color: S.green }));
els.push(text(x + 16, y + 188, "고치기 전", { size: 15, color: MUTED }));
els.push(box(x + 16, y + 214, 88, 44, "A 고정", { size: 15, bg: C.yellow }));
els.push(link(x + 106, y + 236, x + 132, y + 236));
els.push(box(x + 134, y + 214, 206, 44, "B 현시 고정 0번", { size: 15, bg: C.red, stroke: S.red }));

export default els;
