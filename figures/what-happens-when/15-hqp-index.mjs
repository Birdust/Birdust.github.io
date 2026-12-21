// HistoryQuickProvider: 조건에 맞는 기록만 메모리 색인에 넣고 단어마다 찾은 결과의 교집합을 낸다
// 후보가 500개를 넘으면 아무것도 내놓지 않아 g 같은 짧은 입력은 HistoryURL 접두어 검색이 맡는다 (1편 5절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const W = 230, H = 60;
const els = [
  // 색인에 넣는 기록
  box(0, 0, W, H, "직접 입력해 본 주소", { bg: C.gray, stroke: MUTED, size: 17 }),
  box(0, 80, W, H, "네 번 이상 방문", { bg: C.gray, stroke: MUTED, size: 17 }),
  box(0, 160, W, H, "72시간 안에 방문", { bg: C.gray, stroke: MUTED, size: 17 }),
  link(W + 6, 30, 330, 100, {}),
  link(W + 6, 110, 330, 110, {}),
  link(W + 6, 190, 330, 120, {}),
  box(334, 70, 200, 80, "메모리 색인\n단어 / 글자", { bg: C.blue, stroke: S.blue, size: 18 }),

  // 찾기
  link(540, 110, 600, 110, {}),
  box(604, 70, 220, 80, "단어마다 찾고\n교집합", { bg: C.blue, stroke: S.blue, size: 18 }),
  link(714, 156, 714, 214, {}),
  box(604, 218, 220, 70, "후보 500개 넘음?", { bg: C.white, stroke: INK2(), size: 18 }),

  // 갈림
  link(604 - 4, 253, 470, 253, { color: S.red }),
  text(510, 222, "넘음", { size: 16, color: S.red }),
  box(250, 223, 216, 60, "아무것도 안 냄", { bg: C.red, stroke: S.red, size: 17 }),
  link(358, 289, 358, 344, { color: S.red }),
  box(220, 348, 276, 70, "g는 HistoryURL\n접두어 검색이 맡음", { bg: C.orange, stroke: S.orange, size: 17 }),

  link(714, 294, 714, 344, { color: S.green }),
  text(724, 306, "안 넘음", { size: 16, color: S.green }),
  box(614, 348, 200, 60, "점수 계산", { bg: C.green, stroke: S.green, size: 18 }),

  // 목표 시간
  text(604, 30, "목표 20ms 안", { size: 16, color: MUTED }),
];

function INK2() { return "#1e1e1e"; }
export default els;
