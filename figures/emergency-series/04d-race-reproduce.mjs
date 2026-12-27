// 서버와 게이트웨이 기록과 신호등이 순서에 따라 어떻게 되는지 세 장면씩 그린다 (3편 7절)
// 정상: 고정과 기록 뒤 서버가 끊겨 기록을 찾고 해제 / 기록 전 끊김: 못 찾고 뒤늦게 기록 락으로 막음 / 고정 전 끊김: 못 찾고 늦은 명령으로 고정 거부로 막음
import { box, text, C, S, MUTED } from "../lib.mjs";
import { strip } from "../gateway-scene.mjs";

const els = [];
const ROW = 240;
const put = (...e) => els.push(...e);

const rows = [
  ["정상", null, [
    ["고정하고 기록", { cmd: true, rec: true, pin: true, send: true }],
    ["서버 끊김 / 기록 찾음", { dead: true, rec: true, look: true, pin: true }],
    ["신호 해제", { dead: true, send: true }, "green"]]],
  ["기록하기 전에 서버가 끊김", "락", [
    ["고정만 함", { cmd: true, pin: true, send: true }],
    ["서버 끊김 / 기록 못 찾음", { dead: true, look: true, pin: true }],
    ["뒤늦게 기록 / 계속 고정", { dead: true, rec: true, pin: true }, "red"]]],
  ["고정하기 전에 서버가 끊김", "거부", [
    ["서버 끊김 / 기록 못 찾음", { dead: true, mail: true, look: true }],
    ["늦은 명령으로 고정", { dead: true, pin: true, send: true }],
    ["뒤늦게 기록 / 계속 고정", { dead: true, rec: true, pin: true }, "red"]]],
];
rows.forEach(([title, fix, frames], r) => {
  const y = r * ROW;
  put(text(0, y + 4, title, { size: 19 }));
  if (fix) put(text(612, y + 5, "막는 방법", { size: 16, color: MUTED }), box(694, y - 2, 120, 32, fix, { size: 17, bg: C.blue, stroke: S.blue }));
  put(...strip(y + 38, frames));
});
export default els;
