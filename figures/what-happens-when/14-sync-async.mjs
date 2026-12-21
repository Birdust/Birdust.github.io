// g를 치면 동기 provider가 바로 응답해 목록을 먼저 그리고 비동기 provider 결과가 올 때마다 목록을 고친다 (1편 5절)
// HistoryURLProvider는 메모리의 작은 기록 DB(동기)와 기록 스레드의 전체 DB(비동기) 두 번 찾는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const LX = 0, LW = 110;          // 왼쪽 줄 이름
const X0 = 140;                  // 시간 0
const Y_SYNC = 60, Y_LIST = 250, Y_ASYNC = 400, H = 56;

const els = [
  // 줄 이름
  text(LX, Y_SYNC + 16, "동기", { size: 22, color: S.blue }),
  text(LX, Y_LIST + 16, "드롭다운", { size: 22, color: MUTED }),
  text(LX, Y_ASYNC + 16, "비동기", { size: 22, color: S.orange }),

  // 시간 축
  link(X0, 560, X0 + 900, 560, { color: MUTED }),
  text(X0 + 870, 572, "시간", { size: 16, color: MUTED }),
  box(X0 - 30, 520, 80, 34, "g 입력", { bg: C.gray, stroke: MUTED, size: 16 }),

  // 동기 provider
  box(X0, Y_SYNC - 40, 230, H, "HistoryQuick 메모리 색인", { bg: C.blue, stroke: S.blue, size: 16 }),
  box(X0, Y_SYNC + 26, 230, H, "HistoryURL 작은 기록 DB", { bg: C.blue, stroke: S.blue, size: 16 }),
  box(X0, Y_SYNC + 92, 230, H, "Bookmark / Shortcuts", { bg: C.blue, stroke: S.blue, size: 16 }),

  // 1차 목록
  link(X0 + 236, Y_SYNC + 54, X0 + 290, Y_LIST, { color: S.blue }),
  box(X0 + 260, Y_LIST, 170, H, "목록 먼저 그림", { bg: C.yellow, stroke: S.orange, size: 18 }),

  // 비동기 provider
  box(X0 + 380, Y_ASYNC, 250, H, "HistoryURL 전체 기록 DB\n기록 전용 스레드", { bg: C.orange, stroke: S.orange, size: 16 }),
  box(X0 + 660, Y_ASYNC, 230, H, "Search 서버 검색어 추천", { bg: C.orange, stroke: S.orange, size: 16 }),

  // 고친 목록
  link(X0 + 505, Y_ASYNC - 4, X0 + 520, Y_LIST + H + 4, { color: S.orange }),
  box(X0 + 450, Y_LIST, 150, H, "목록 고침", { bg: C.yellow, stroke: S.orange, size: 18 }),
  link(X0 + 775, Y_ASYNC - 4, X0 + 760, Y_LIST + H + 4, { color: S.orange }),
  box(X0 + 690, Y_LIST, 150, H, "목록 고침", { bg: C.yellow, stroke: S.orange, size: 18 }),
];

export default els;
