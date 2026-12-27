// 프로세스가 죽으면 커널이 FIN을 대신 보내 상대가 바로 종료를 받고, 네트워크가 끊기면 아무것도 오지 않아 양쪽 다 연결이 살아 있다고 믿는 half-open이 된다 (2편 2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
// 프로세스가 죽으면
els.push(text(0, 0, "프로세스가 죽으면", { size: 17, color: MUTED }));
els.push(box(0, 30, 220, 110, "", { bg: C.white }));
els.push(text(12, 40, "서버 장비", { size: 15, color: MUTED }));
els.push(box(20, 68, 180, 30, "서버 프로세스 죽음", { size: 15, bg: C.red, stroke: S.red, dash: true }));
els.push(box(20, 104, 180, 28, "커널 살아 있음", { size: 14, bg: C.green, stroke: S.green }));
els.push(link(220, 118, 470, 118, { color: S.green, sw: 2 }));
els.push(text(300, 92, "FIN", { size: 18, color: S.green }));
els.push(box(470, 60, 220, 80, "게이트웨이\n바로 종료 받음", { size: 16, bg: C.green, stroke: S.green }));
// 네트워크가 끊기면
const y = 200;
els.push(text(0, y, "네트워크가 끊기면", { size: 17, color: MUTED }));
els.push(box(0, y + 30, 220, 80, "서버\n연결 살아 있다고 믿음", { size: 16, bg: C.orange, stroke: S.orange }));
els.push(link(220, y + 70, 470, y + 70, { color: MUTED, dash: true, line: true }));
els.push(text(334, y + 52, "✕", { size: 24, color: S.red }));
els.push(text(278, y + 86, "아무것도 오지 않음", { size: 14, color: S.red }));
els.push(box(470, y + 30, 220, 80, "게이트웨이\n연결 살아 있다고 믿음", { size: 16, bg: C.orange, stroke: S.orange }));
els.push(box(250, y + 128, 190, 40, "half-open", { size: 18, bg: C.red, stroke: S.red }));
export default els;
