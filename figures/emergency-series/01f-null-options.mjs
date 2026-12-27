// NULL 처리 세 방법을 매핑 테이블이 실제로 어떻게 보이는지로 나란히 그린다 (1편 7절)
// 왼쪽: 빈 칸 두 개가 똑같아 보임 / 가운데: 상태 칸으로 구분하지만 칸과 규칙이 늘어남 / 오른쪽: 신호 안 주는 조합은 행이 없고 전수 대조로 빠진 행을 찾음
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";

const els = [];
const PW = 360, GAP = 50, RH = 44;
const cell = (x, y, w, t, o = {}) => els.push(box(x, y, w, RH, t, { size: 16, bg: o.bg || C.white, stroke: o.stroke || INK, sw: o.sw || 1.5, dash: o.dash, color: o.color }));
const title = (x, t, pick) => els.push(box(x, 0, PW, 56, t, { size: 18, bg: pick ? C.blue : C.gray, stroke: pick ? S.blue : INK, sw: pick ? 4 : 2 }));
const head = (x, y, cols) => { let cx = x; for (const [w, t] of cols) { cell(cx, y, w, t, { bg: C.gray }); cx += w; } };

// 1. 빈 칸에 뜻을 약속
let x = 0, y = 90;
title(x, "빈 칸 = 신호 안 줌 약속");
head(x, y, [[150, "교차로 진입 진출"], [80, "현시"]]);
cell(x, y + RH, 150, "A 남 → 서"); cell(x + 150, y + RH, 80, "3");
cell(x, y + 2 * RH, 150, "A 남 → 남"); cell(x + 150, y + 2 * RH, 80, "", { bg: C.red, stroke: S.red });
cell(x, y + 3 * RH, 150, "A 북 → 동"); cell(x + 150, y + 3 * RH, 80, "", { bg: C.red, stroke: S.red });
els.push(text(x + 245, y + 2 * RH + 12, "원래 안 줌", { size: 16, color: S.red }));
els.push(text(x + 245, y + 3 * RH + 12, "입력 깜빡", { size: 16, color: S.red }));
els.push(box(x, y + 4 * RH + 40, PW, 50, "둘 다 빈 칸이라 구분 못 함", { size: 16, bg: C.red, stroke: S.red }));

// 2. 상태 칸 따로
x = PW + GAP;
title(x, "상태 칸 따로 두기");
head(x, y, [[150, "교차로 진입 진출"], [70, "현시"], [110, "상태"]]);
cell(x, y + RH, 150, "A 남 → 서"); cell(x + 150, y + RH, 70, "3"); cell(x + 220, y + RH, 110, "사용");
cell(x, y + 2 * RH, 150, "A 남 → 남"); cell(x + 150, y + 2 * RH, 70, ""); cell(x + 220, y + 2 * RH, 110, "제어 안 함", { bg: C.green });
cell(x, y + 3 * RH, 150, "A 북 → 동"); cell(x + 150, y + 3 * RH, 70, ""); cell(x + 220, y + 3 * RH, 110, "입력 전", { bg: C.yellow });
els.push(box(x, y + 4 * RH + 40, PW, 50, "구분은 되지만 칸과 규칙이 늘어남", { size: 16, bg: C.orange, stroke: S.orange }));

// 3. 신호 안 주는 조합은 행을 넣지 않음
x = 2 * (PW + GAP);
title(x, "신호 안 주는 조합은 행 없음", true);
head(x, y, [[150, "교차로 진입 진출"], [80, "현시"]]);
cell(x, y + RH, 150, "A 남 → 서"); cell(x + 150, y + RH, 80, "3");
cell(x, y + 2 * RH, 230, "A 남 → 남 행 없음", { dash: true, stroke: MUTED, color: MUTED });
cell(x, y + 3 * RH, 150, "A 북 → 동"); cell(x + 150, y + 3 * RH, 80, "1");
els.push(text(x + 245, y + 2 * RH + 12, "안 줌", { size: 16, color: S.green }));
els.push(box(x, y + 4 * RH + 40, PW, 50, "빠진 행은 전수 대조로 찾음", { size: 16, bg: C.green, stroke: S.green }));
export default els;
