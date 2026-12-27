// 점유 목록이 서버 메모리에만 있어서 서버가 죽으면 목록이 사라지고 재기동한 서버는 고정해 둔 교차로를 모른다. 네트워크가 끊기면 해제 명령을 줄 곳이 없다 (2편 1절)
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
// 서버 죽음
els.push(text(0, 0, "서버가 죽으면", { size: 17, color: MUTED }));
els.push(box(0, 30, 200, 120, "", { bg: C.white }));
els.push(text(12, 40, "서버 메모리", { size: 15, color: MUTED }));
els.push(box(20, 72, 160, 34, "점유 A", { size: 15, bg: C.yellow }));
els.push(box(20, 108, 160, 34, "점유 B", { size: 15, bg: C.yellow }));
els.push(link(-6, 24, 206, 156, { color: S.red, sw: 3, line: true }));
els.push(link(206, 24, -6, 156, { color: S.red, sw: 3, line: true }));
els.push(link(210, 90, 260, 90));
els.push(box(260, 30, 200, 120, "", { bg: C.white }));
els.push(text(272, 40, "재기동한 서버", { size: 15, color: MUTED }));
els.push(text(300, 90, "점유 목록 없음", { size: 16, color: S.red }));
els.push(box(520, 50, 190, 80, "교차로 A B\n고정된 채 남음", { size: 16, bg: C.red, stroke: S.red }));
els.push(link(460, 90, 520, 90, { color: MUTED, dash: true }));
// 네트워크 단절
const y = 210;
els.push(text(0, y, "네트워크가 끊기면", { size: 17, color: MUTED }));
els.push(box(0, y + 30, 160, 56, "서버", { size: 17, bg: C.blue, stroke: S.blue }));
els.push(link(160, y + 58, 300, y + 58, { color: MUTED, dash: true, line: true }));
els.push(text(208, y + 30, "끊김", { size: 15, color: S.red }));
els.push(text(220, y + 52, "✕", { size: 24, color: S.red }));
els.push(box(300, y + 30, 160, 56, "게이트웨이", { size: 17, bg: C.violet }));
els.push(link(460, y + 58, 520, y + 58));
els.push(box(520, y + 30, 190, 56, "제어기 고정 유지", { size: 16, bg: C.red, stroke: S.red }));
export default els;
