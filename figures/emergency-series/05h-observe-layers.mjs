// 관측 세 층이 서버와 게이트웨이 사이 어디를 보는지: 지표와 로그는 서버가 내놓고 패킷은 실제 선을 지난 바이트 (4편 5절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const SY = 150;
els.push(box(0, SY, 180, 80, "서버", { size: 18, bg: C.blue, stroke: S.blue }));
els.push(box(640, SY, 180, 80, "게이트웨이", { size: 18, bg: C.violet }));
els.push(link(184, SY + 40, 636, SY + 40, { sw: 2.5 }));
els.push(text(300, SY + 50, "실제 선", { size: 15, color: MUTED }));
// 지표
els.push(link(60, SY - 4, 60, 64, { color: MUTED, dash: true }));
els.push(box(0, 0, 150, 60, "지표", { size: 17, bg: C.yellow }));
els.push(text(0, -32, "언제부터 얼마나", { size: 16, color: MUTED }));
// 로그
els.push(link(60, SY + 84, 60, SY + 146, { color: MUTED, dash: true }));
els.push(box(0, SY + 150, 150, 60, "로그", { size: 17, bg: C.yellow }));
els.push(text(160, SY + 168, "그때 무슨 일이 있었나", { size: 16, color: MUTED }));
// 패킷
els.push(link(450, SY + 36, 450, 64, { color: S.blue, dash: true }));
els.push(box(370, 0, 160, 60, "패킷", { size: 17, bg: C.blue, stroke: S.blue, sw: 4 }));
els.push(text(372, -32, "정말로 나갔나", { size: 16, color: S.blue }));
export default els;
