// 재귀 리졸버는 이름을 오른쪽부터 보며 캐시에 있는 가장 아래 담당자부터 묻는다 (3편 5절)
// google.com 처음 → youtube.com → maps.google.com → naver.kr 처음 → daum.kr → google.com 다시 차례로 찾을 때
import { box, text, C, S, MUTED } from "../lib.mjs";

const rows = [
  ["google.com 처음", [1, 1, 1], "3번"],
  ["youtube.com", [0, 1, 1], "2번"],
  ["maps.google.com", [0, 0, 1], "1번"],
  ["naver.kr 처음", [1, 1, 1], "3번"],
  ["daum.kr", [0, 1, 1], "2번"],
  ["google.com 다시", [0, 0, 0], "0번"],
];
const heads = ["루트", "최상위\ncom / kr", "이름 담당 서버"];

const NW = 210, CW = 150, H = 50, G = 10, X0 = NW + 20, Y0 = 70;
const els = [
  text(0, 20, "찾는 이름", { size: 18, color: MUTED }),
  text(X0 + 3 * (CW + G) + 10, 20, "질문 수", { size: 18, color: MUTED }),
];
heads.forEach((h, j) => els.push(box(X0 + j * (CW + G), 0, CW, 60, h, { bg: C.gray, stroke: MUTED, size: 16 })));

rows.forEach(([name, ask, n], i) => {
  const y = Y0 + i * (H + G);
  els.push(box(0, y, NW, H, name, { bg: C.white, stroke: MUTED, size: 17 }));
  ask.forEach((a, j) => {
    const x = X0 + j * (CW + G);
    els.push(a
      ? box(x, y, CW, H, "묻는다", { bg: C.blue, stroke: S.blue, size: 17 })
      : box(x, y, CW, H, "캐시", { bg: C.white, stroke: MUTED, size: 15, dash: true, color: MUTED }));
  });
  els.push(text(X0 + 3 * (CW + G) + 24, y + 12, n, { size: 20, color: S.blue }));
});

export default els;
