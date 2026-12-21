// 윈도우 / macOS / 리눅스 X11 모두 키를 받는 쪽이 포커스를 가진 한 곳으로 보내고 앱은 반복문으로 꺼낸다 (1편 3절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const COLS = [
  ["윈도우", ["입력 전담 스레드", "스레드 메시지 큐", "GetMessage 반복문", "포커스 가진 창"]],
  ["macOS", ["WindowServer", "앱 이벤트 큐", "NSApplication 이벤트 루프", "키 윈도우의 첫 응답자"]],
  ["리눅스 X11", ["X 서버", "프로그램 이벤트 큐", "XNextEvent 반복문", "포커스 가진 창"]],
];
const ROWC = [
  [C.gray, MUTED],
  [C.blue, S.blue],
  [C.yellow, S.orange],
  [C.green, S.green],
];

const W = 250, H = 54, GAP = 34, CX = 290, HEAD = 46;
const els = [];

COLS.forEach(([name, steps], c) => {
  const x = c * CX;
  els.push(text(x + 20, 0, name, { size: 22, color: S.violet }));
  steps.forEach((s, i) => {
    const y = HEAD + i * (H + GAP);
    const [bg, st] = ROWC[i];
    els.push(box(x, y, W, H, s, { bg, stroke: st, size: 18 }));
    if (i > 0) els.push(link(x + W / 2, y - GAP + 4, x + W / 2, y - 4, {}));
  });
});

// 오른쪽 표시: 세 운영체제에 공통인 두 줄
const RX = 3 * CX - 10;
const yLoop = HEAD + 2 * (H + GAP), yFocus = HEAD + 3 * (H + GAP);
els.push(box(RX, yLoop, 150, H, "반복문으로 꺼내기", { bg: C.white, stroke: S.orange, size: 16, dash: true }));
els.push(box(RX, yFocus, 150, H, "한 곳으로만", { bg: C.white, stroke: S.green, size: 16, dash: true }));

export default els;
