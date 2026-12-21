// 크롬 autocomplete_provider.h의 provider 중 자주 쓰이는 것과 각자 찾는 곳 (1편 5절)
// 찾는 곳에 따라 내 기록 / 검색 서버 / 브라우저 안 셋으로 묶었다
import { box, text, C, S, MUTED } from "../lib.mjs";

const GROUPS = [
  ["내 기록에서", C.blue, S.blue, [
    ["HistoryQuick", "메모리에 만든 방문 기록 색인"],
    ["HistoryURL", "방문 기록 데이터베이스"],
    ["Bookmark", "북마크"],
    ["Shortcuts", "전에 이 입력으로 고른 결과"],
  ]],
  ["검색 엔진에서", C.yellow, S.orange, [
    ["Search", "입력 그대로 검색하기\n서버 검색어 추천"],
  ]],
  ["브라우저 안에서", C.green, S.green, [
    ["Builtin", "chrome:// 내부 페이지"],
    ["OpenTab", "열린 탭"],
    ["Calculator", "계산기"],
    ["Clipboard", "클립보드"],
  ]],
];

const W = 270, H = 74, GAP = 16, CX = 300, HEAD = 44;
const els = [];

GROUPS.forEach(([name, bg, st, items], c) => {
  const x = c * CX;
  els.push(text(x + 10, 0, name, { size: 22, color: st }));
  items.forEach(([id, src], i) => {
    const y = HEAD + i * (H + GAP);
    els.push(box(x, y, W, H, `${id}\n${src}`, { bg, stroke: st, size: 17 }));
  });
});

export default els;
