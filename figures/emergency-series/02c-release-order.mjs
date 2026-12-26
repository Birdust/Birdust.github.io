// 해제 순서 바꾸기: 전에는 현시 조회가 실패하면 해제 명령 없이 점유 기록만 지웠고 후에는 교차로 번호만으로 해제를 보내고 나간 것을 확인한 뒤 기록을 지운다 (2편 1절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const step = (x, y, w, t, o = {}) => els.push(box(x, y, w, 56, t, { size: 15, bg: o.bg || C.white, stroke: o.stroke, dash: o.dash, color: o.color }));
const arr = (x1, x2, y) => els.push(link(x1, y + 28, x2, y + 28));
// 전
els.push(text(0, 16, "전", { size: 18, color: S.red }));
step(50, 0, 170, "현시 번호 조회\n외부 API 다운", { bg: C.red, stroke: S.red }); arr(220, 260, 0);
step(260, 0, 170, "해제 명령 안 보냄", { dash: true, stroke: MUTED, color: MUTED }); arr(430, 470, 0);
step(470, 0, 160, "점유 기록 삭제"); arr(630, 670, 0);
step(670, 0, 170, "교차로는 고정 남음\n에러도 조용", { bg: C.red, stroke: S.red });
// 후
const y = 100;
els.push(text(0, y + 16, "후", { size: 18, color: S.green }));
step(50, y, 170, "조회 실패해도 계속", { bg: C.gray }); arr(220, 260, y);
step(260, y, 170, "해제 명령\n교차로 번호만", { bg: C.green, stroke: S.green }); arr(430, 470, y);
step(470, y, 160, "나간 것 확인"); arr(630, 670, y);
step(670, y, 170, "점유 기록 삭제", { bg: C.green, stroke: S.green });
export default els;
