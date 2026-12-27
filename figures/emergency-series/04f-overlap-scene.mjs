// 서버 1이 맡은 차량 A는 남북 주행 신호를 고정하고 교차로로 달려오는데 서버 2가 맡은 차량 B가 같은 교차로에 동서 고정을 요청한다 (3편 1절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const cx = 370, cy = 130;
// 교차로
els.push(box(cx - 40, 0, 80, 330, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
els.push(box(180, cy - 40, 440, 80, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
els.push(link(cx - 40, cy + 50, cx + 40, cy + 50, { line: true, color: INK, sw: 3 }));
// 차량 A: 남에서 북으로
els.push(box(cx - 24, 246, 48, 46, "A", { size: 20, bg: C.yellow }));
els.push(link(cx, 242, cx, cy + 6, { color: S.green, sw: 3 }));
els.push(box(cx + 52, cy + 48, 20, 20, "", { shape: "ellipse", bg: C.green, stroke: S.green }));
els.push(text(cx + 80, cy + 48, "남북 주행 신호 고정", { size: 16, color: S.green }));
els.push(text(cx + 52, 260, "먼저 요청함", { size: 15, color: S.green }));
// 차량 B: 동에서 서로
els.push(box(550, cy - 23, 48, 46, "B", { size: 20, bg: C.violet }));
els.push(link(546, cy, cx + 48, cy, { color: S.violet, sw: 3, dash: true }));
els.push(text(cx + 60, cy - 68, "나중에 동서 주행 신호 요청", { size: 16, color: S.violet }));
els.push(text(cx - 10, cy - 22, "?", { size: 34, color: S.red }));
// 서로 다른 서버
els.push(box(0, 242, 120, 54, "서버 1", { size: 17, bg: C.blue, stroke: S.blue }));
els.push(link(124, 269, cx - 30, 269, { color: S.blue, both: true }));
els.push(text(170, 242, "A 담당", { size: 14, color: S.blue }));
els.push(box(690, cy - 27, 120, 54, "서버 2", { size: 17, bg: C.blue, stroke: S.blue }));
els.push(link(602, cy, 686, cy, { color: S.blue, both: true }));
els.push(text(630, cy - 28, "B 담당", { size: 14, color: S.blue }));
export default els;
