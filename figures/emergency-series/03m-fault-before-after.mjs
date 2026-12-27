// 장애 네 가지에서 고치기 전과 고친 뒤 비교: 정상 완주 중복 2건과 1건 / 전송 중 강제 종료 이력 유실과 남음 / API가 죽은 채 완주 이력 유실과 고정 방치에서 이력 남음과 해제 정상 / 점유 중 강제 종료 점유 기록 사라짐과 재기동하며 해제 (2편 5절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X1 = 300, X2 = 536, CW = 204;
els.push(text(X1, 0, "고치기 전", { size: 16, color: S.red }));
els.push(text(X2, 0, "고친 뒤", { size: 16, color: S.green }));
// 결과 칸: [이름표, 남았는지, 설명] 줄을 쌓는다
const cell = (x, y, h, ok, rows) => {
  els.push(box(x, y, CW, h, "", { bg: C.white, stroke: ok ? S.green : S.red }));
  const top = y + (h - rows.length * 40 + 6) / 2;
  rows.forEach(([chips, lost, label], i) => {
    const cy = top + i * 40;
    chips.forEach((c, k) => {
      const cx = x + 10 + k * 56;
      els.push(box(cx, cy, 50, 34, c, { size: 14, bg: lost ? C.white : ok ? C.green : C.red, stroke: lost ? MUTED : ok ? S.green : S.red, dash: lost, color: lost ? MUTED : undefined, sw: 1.5 }));
      if (lost) els.push(link(cx - 2, cy + 36, cx + 52, cy - 2, { color: S.red, line: true }));
    });
    els.push(text(x + 10 + chips.length * 56 + 6, cy + 8, label, { size: 14 }));
  });
};
// 장면: 왼쪽 서버에서 오른쪽 대상으로
const scene = (y, h, name, a, b, broken) => {
  els.push(text(0, y - 26, name, { size: 16 }));
  const m = y + (h - 46) / 2;
  const part = (x, label, dead) => els.push(box(x, m, 96, 46, label, { size: 14, bg: dead ? C.red : C.gray, stroke: dead ? S.red : undefined, dash: dead }));
  part(0, a, broken === "a"); part(170, b, broken === "b");
  els.push(link(96, m + 23, 170, m + 23, { color: broken ? MUTED : undefined, dash: !!broken }));
  if (broken) els.push(text(124, m + 8, "✕", { size: 22, color: S.red }));
};
let y = 56;
scene(y, 54, "정상 완주", "서버", "상위 API");
cell(X1, y, 54, false, [[["이력", "이력"], false, "중복 2건"]]);
cell(X2, y, 54, true, [[["이력"], false, "1건"]]);
y += 100;
scene(y, 54, "전송 중 강제 종료", "서버 죽음", "상위 API", "a");
cell(X1, y, 54, false, [[["이력"], true, "유실"]]);
cell(X2, y, 54, true, [[["이력"], false, "남음"]]);
y += 100;
scene(y, 92, "상위 API가 죽은 채 완주", "서버", "API 죽음", "b");
cell(X1, y, 92, false, [[["이력"], true, "유실"], [["신호"], false, "고정된 채 방치"]]);
cell(X2, y, 92, true, [[["이력"], false, "남음"], [["신호"], false, "정상 해제"]]);
y += 138;
scene(y, 54, "점유 중 강제 종료", "서버 죽음", "신호 고정 중", "a");
cell(X1, y, 54, false, [[["점유"], true, "기록 사라짐"]]);
cell(X2, y, 54, true, [[["점유"], false, "재기동하며 해제"]]);
export default els;
