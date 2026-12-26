// 끊겼던 옛 주인 서버 A가 돌아와 늦게 보낸 해제가 새 주인 서버 B의 고정을 푼다. 임대를 쥔 연결의 해제만 받으면 거부된다 (2편 4절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
// 앞서 일어난 일
els.push(text(0, 0, "교차로 하나에서 일어난 순서", { size: 17, color: MUTED }));
els.push(box(0, 30, 200, 60, "1. 서버 A가 고정", { size: 16, bg: C.orange, stroke: S.orange }));
els.push(link(200, 60, 260, 60));
els.push(box(260, 30, 200, 60, "2. A 연결 끊김\n게이트웨이가 해제", { size: 16, bg: C.gray }));
els.push(link(460, 60, 520, 60));
els.push(box(520, 30, 200, 60, "3. 서버 B가 고정", { size: 16, bg: C.blue, stroke: S.blue }));
// 4. A가 돌아와 늦은 해제
const lane = (y, title, gate, ok) => {
  els.push(text(0, y, title, { size: 17, color: MUTED }));
  els.push(box(0, y + 30, 160, 64, "돌아온 서버 A", { size: 16, bg: C.orange, stroke: S.orange }));
  els.push(link(160, y + 62, 300, y + 62, { color: ok ? MUTED : S.red, sw: ok ? 2 : 3, dash: ok }));
  els.push(text(188, y + 34, "4. 늦은 해제", { size: 15, color: S.red }));
  if (ok) els.push(text(216, y + 48, "✕", { size: 24, color: S.red }));
  els.push(box(300, y + 30, 170, 64, gate, { size: 16, bg: C.violet, ...(ok ? { stroke: S.blue, sw: 4 } : {}) }));
  if (ok) els.push(link(470, y + 62, 540, y + 62, { color: S.green }));
  else els.push(link(470, y + 62, 540, y + 62, { color: S.red, sw: 3 }));
  els.push(box(540, y + 30, 180, 64, ok ? "B의 고정 유지" : "B의 고정 풀림", { size: 16, bg: ok ? C.green : C.red, stroke: ok ? S.green : S.red }));
};
lane(130, "해제를 아무 연결에서나 받으면", "게이트웨이", false);
lane(264, "임대를 쥔 연결의 해제만 받으면", "게이트웨이\n임대 주인 B", true);
export default els;
