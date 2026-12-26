// 연구실 제어기에 고정을 건 뒤 해제를 보내지 않으면 약 7분이 지나도 고정이 그대로라 푸는 일은 바깥에서 해야 한다 (2편 1절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
els.push(link(0, 80, 760, 80, { color: MUTED }));
els.push(text(720, 90, "시간", { size: 15, color: MUTED }));
els.push(box(0, 20, 120, 44, "고정 명령", { size: 15, bg: C.yellow }));
els.push(box(130, 20, 560, 44, "고정 유지 / 해제 명령 안 보냄", { size: 15, bg: C.red, stroke: S.red }));
els.push(text(560, 96, "약 7분", { size: 16, color: S.red }));
els.push(box(130, 120, 560, 44, "제어기가 스스로 풀지 않음", { size: 15, bg: C.white, stroke: S.red, dash: true }));
export default els;
