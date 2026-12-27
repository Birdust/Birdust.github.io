// A가 지나간 뒤에도 B가 점유 목록에 남아 남북 신호가 계속 고정되고 B는 빨간불 앞에 선다 (3편 3절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const cx = 470, cy = 170;
// 교차로
els.push(box(cx - 40, 0, 80, 340, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
els.push(box(cx - 160, cy - 40, 420, 80, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
els.push(link(cx - 40, cy + 50, cx + 40, cy + 50, { line: true, color: INK, sw: 3 }));
els.push(link(cx + 50, cy - 40, cx + 50, cy + 40, { line: true, color: INK, sw: 3 }));
// 차량 A: 북쪽으로 이미 빠져나감
els.push(box(cx - 24, 44, 48, 46, "A", { size: 20, bg: C.yellow }));
els.push(link(cx, 40, cx, 6, { color: S.green, sw: 3 }));
els.push(text(cx + 52, 54, "이미 지나감", { size: 16, color: S.green }));
// 남북 신호는 계속 고정
els.push(box(cx + 52, cy + 56, 20, 20, "", { shape: "ellipse", bg: C.green, stroke: S.green }));
els.push(text(cx + 80, cy + 56, "남북 신호 계속 고정", { size: 16, color: S.green }));
// 차량 B: 동서 빨간불 앞에서 대기
els.push(box(cx + 66, cy - 23, 48, 46, "B", { size: 20, bg: C.violet }));
els.push(box(cx + 52, cy - 70, 20, 20, "", { shape: "ellipse", bg: C.red, stroke: S.red }));
els.push(text(cx + 80, cy - 70, "동서 빨간불", { size: 16, color: S.red }));
// 서버의 점유 목록
els.push(box(0, 72, 230, 196, "", { bg: C.white, stroke: S.blue }));
els.push(text(64, 84, "점유 목록", { size: 18, color: S.blue }));
els.push(box(20, 120, 48, 46, "A", { size: 20, bg: C.white, stroke: MUTED, color: MUTED, dash: true }));
els.push(text(84, 134, "빠짐", { size: 16, color: MUTED }));
els.push(box(20, 192, 48, 46, "B", { size: 20, bg: C.violet }));
els.push(text(84, 194, "아직 남음", { size: 16, color: S.red }));
els.push(text(84, 218, "요청은 생략됨", { size: 16, color: S.red }));
els.push(link(234, 215, cx - 46, 215, { color: S.red, sw: 3, dash: true }));
els.push(text(258, 226, "해제 안 함", { size: 16, color: S.red }));
export default els;
