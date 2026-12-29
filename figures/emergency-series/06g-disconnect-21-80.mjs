// 메시지 100개 중 21~80 동안 끊겼던 구독자가 받는 것: 계속 붙은 구독자 100개 / Pub/Sub 40개 / 스냅샷 키 최신값 100 / Streams 21~80 다시 읽음 (5편 3절 실험)
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const x = (n) => 230 + n * 6;
const RH = 90, Y0 = 50;
els.push(text(x(21), 0, "21~80 끊김", { size: 16, color: S.red }));
els.push(link(x(21), 26, x(21), Y0 + 4 * RH - 30, { color: S.red, dash: true, line: true, sw: 1.5 }));
els.push(link(x(81), 26, x(81), Y0 + 4 * RH - 30, { color: S.red, dash: true, line: true, sw: 1.5 }));
const lane = (i, name) => { els.push(text(0, Y0 + i * RH + 10, name, { size: 17 })); return Y0 + i * RH; };
const seg = (y, a, b, t, o = {}) => els.push(box(x(a), y, x(b) - x(a), 40, t, { size: 15, sw: 1.5, ...o }));
const res = (y, t, sc) => els.push(text(x(100) + 20, y + 9, t, { size: 17, color: sc }));
// 계속 붙은 구독자
let y = lane(0, "계속 붙은 구독자");
seg(y, 1, 100, "1~100", { bg: C.green });
res(y, "100개", S.green);
// Pub/Sub
y = lane(1, "끊긴 구독자 Pub/Sub");
seg(y, 1, 20, "1~20", { bg: C.green });
seg(y, 21, 80, "60개 사라짐", { bg: C.white, stroke: S.red, dash: true, color: S.red });
seg(y, 81, 100, "81~", { bg: C.green });
res(y, "40개", S.red);
// 스냅샷 키
y = lane(2, "끊긴 구독자 스냅샷 키");
els.push(box(x(81) + 3, y, 108, 40, "최신값 100", { size: 14, bg: C.violet, sw: 1.5 }));
res(y, "최신값 하나", S.violet);
// Streams
y = lane(3, "끊긴 구독자 Streams");
seg(y, 1, 20, "1~20", { bg: C.green });
seg(y, 21, 80, "다시 읽음", { bg: C.green, stroke: S.green });
seg(y, 81, 100, "81~", { bg: C.green });
els.push(arrow(x(81) - 4, y - 6, [[-(x(81) - x(21)) / 2, -18], [-(x(81) - x(21)) + 12, 0]], { color: S.green, curve: true }));
res(y, "60개 되찾음", S.green);
export default els;
