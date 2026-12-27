// 고친 뒤 두 순서가 어떻게 끝나는지 세 장면씩 그린다 (3편 8절)
// 락: 기록이 끝날 때까지 끊김 처리가 기다렸다가 기록을 찾아 해제 / 거부: 끊긴 서버의 늦은 명령을 돌려보내 고정하지 않음
import { text } from "../lib.mjs";
import { strip } from "../gateway-scene.mjs";

const rows = [
  ["락", [
    ["락을 잡고 고정", { cmd: true, pin: true, send: true, lock: true }],
    ["기록할 때까지 끊김 대기", { dead: true, rec: true, pin: true, lock: true, wait: true }],
    ["기록 찾음 / 신호 해제", { dead: true, rec: true, look: true, send: true }, "green"]]],
  ["거부", [
    ["서버 끊김 / 끊김 표시", { dead: true, mail: true }],
    ["늦은 명령 거부", { dead: true, mail: true, reject: true, lock: true }],
    ["평소 신호 그대로", { dead: true }, "green"]]],
];
export default rows.flatMap(([title, frames], r) => [text(0, r * 240 + 4, title, { size: 19 }), ...strip(r * 240 + 38, frames)]);
