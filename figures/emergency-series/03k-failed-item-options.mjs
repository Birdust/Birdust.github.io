// 4xx로 계속 실패하는 1번 이력을 다루는 네 방법: 무제한 재시도는 전부 막힘 / 지우면 유실 / 맨 뒤로 보내면 순서가 깨짐 / dead-letter는 막히지 않고 남음 (2편 5절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const H = 50, GAP = 118, TOP = 34, W = 62, STEP = 72;
els.push(text(0, 0, "보낼 줄", { size: 15, color: MUTED }));
els.push(text(334, 0, "API가 받은 이력", { size: 15, color: MUTED }));
els.push(text(560, 0, "결과", { size: 15, color: MUTED }));
const bad = (x, y, o = {}) => els.push(box(x, y, W, H, "1\n4xx", { size: 14, bg: C.red, stroke: S.red, ...o }));
const item = (x, y, n, o = {}) => els.push(box(x, y, W, H, `${n}`, { size: 17, ...o }));
const got = (y) => { item(334, y, 2, { bg: C.green, stroke: S.green }); item(334 + STEP, y, 3, { bg: C.green, stroke: S.green }); };
const lane = (i, name, o = {}) => {
  const y = TOP + i * GAP;
  els.push(text(0, y, name, { size: 17, color: o.color }));
  if (o.extra) els.push(text(334, y + 2, `+ ${o.extra}`, { size: 14, color: MUTED }));
  return y + 28;
};
const go = (y, o = {}) => els.push(link(236, y + H / 2, 324, y + H / 2, o));
const res = (y, label, k) => els.push(box(560, y, 180, H, label, { size: 15, bg: C[k], stroke: S[k] }));

let y = lane(0, "무제한 재시도");
bad(0, y); item(STEP, y, 2, { bg: C.gray, color: MUTED }); item(STEP * 2, y, 3, { bg: C.gray, color: MUTED });
go(y, { color: S.red, dash: true });
els.push(text(270, y + 9, "✕", { size: 24, color: S.red }));
els.push(box(334, y, W + STEP, H, "없음", { size: 15, stroke: MUTED, dash: true, color: MUTED }));
res(y, "뒤 이력까지 막힘", "red");

y = lane(1, "건너뛰고 지우기");
bad(0, y, { dash: true }); item(STEP, y, 2); item(STEP * 2, y, 3);
els.push(link(-4, y - 4, W + 4, y + H + 4, { color: S.red, sw: 3, line: true }));
go(y); got(y); res(y, "1번 유실", "red");

y = lane(2, "맨 뒤로 보내기");
item(0, y, 2); item(STEP, y, 3); bad(STEP * 2, y);
go(y); got(y); res(y, "순서 깨짐", "orange");

y = lane(3, "dead-letter로 격리", { color: S.blue, extra: "건마다 상태 저장" });
bad(0, y, { stroke: S.blue, sw: 4 }); item(STEP, y, 2); item(STEP * 2, y, 3);
els.push(text(-4, y + H + 8, "dead-letter", { size: 14, color: S.blue }));
go(y); got(y); res(y, "막히지 않고\n1번도 남음", "green");
export default els;
