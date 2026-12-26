// 출동 이력을 바로 보내기 / 브로커에 넣기 / 로컬 디스크에 먼저 적기. 프로세스가 죽거나 상위 API가 오래 죽을 때 이력이 남는지 비교 (2편 5절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const H = 56, GAP = 126, TOP = 34;
els.push(text(474, 0, "프로세스가 죽으면", { size: 15, color: MUTED }));
els.push(text(622, 0, "API가 오래 죽으면", { size: 15, color: MUTED }));
const res = (x, y, label, ok) => els.push(box(x, y, 134, H, label, { size: 15, bg: ok ? C.green : C.red, stroke: ok ? S.green : S.red }));
const lane = (i, name, extra, o = {}) => {
  const y = TOP + i * GAP;
  els.push(text(0, y, name, { size: 17, color: o.color }));
  els.push(text(200, y + 2, `+ ${extra}`, { size: 14, color: MUTED }));
  return y + 30;
};
const server = (y) => els.push(box(0, y, 110, H, "서버\n이력", { size: 15 }));
const api = (y) => els.push(box(330, y, 100, H, "상위 API", { size: 15, bg: C.gray }));

let y = lane(0, "바로 보내고 기다리기", "새로 생기는 것 없음");
server(y); els.push(link(110, y + H / 2, 330, y + H / 2)); api(y);
res(470, y, "잃음", false); res(616, y, "잃음", false);

y = lane(1, "메시지 브로커에 넣기", "브로커 운영 / 제어 경로 지연");
server(y); els.push(link(110, y + H / 2, 160, y + H / 2));
els.push(box(160, y, 120, H, "브로커", { size: 16, bg: C.yellow }));
els.push(link(280, y + H / 2, 330, y + H / 2)); api(y);
res(470, y, "브로커에 닿기\n전이면 잃음", false); res(616, y, "브로커에 쌓임", true);

y = lane(2, "디스크에 먼저 적기", "전송 워커", { color: S.blue });
server(y); els.push(link(110, y + H / 2, 160, y + H / 2, { color: S.blue, sw: 3 }));
els.push(box(160, y, 120, H, "로컬 디스크", { size: 16, bg: C.blue, stroke: S.blue, sw: 4 }));
els.push(link(280, y + H / 2, 330, y + H / 2, { color: S.blue })); api(y);
els.push(text(288, y + 4, "워커", { size: 14, color: S.blue }));
res(470, y, "디스크에 남음", true); res(616, y, "디스크에 쌓임", true);
export default els;
