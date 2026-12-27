// 네트워크가 끊긴 같은 상황에서 다섯 방법이 어떻게 되는지. 기록과 대기 서버는 고정이 남고 분산 락은 주인을 다시 정해야 하고 합의와 게이트웨이 임대만 빠져나온다 (2편 3절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const GAP = 122;
const lane = (i, name, extra, o = {}) => {
  const y = i * GAP;
  els.push(text(0, y, name, { size: 17, color: o.color }));
  els.push(text(360, y + 2, `+ ${extra}`, { size: 14, color: MUTED }));
  return y + 30;
};
const H = 54;
const cut = (x1, x2, y) => {
  els.push(link(x1, y + H / 2, x2, y + H / 2, { color: MUTED, dash: true, line: true }));
  els.push(text((x1 + x2) / 2 - 9, y + H / 2 - 16, "✕", { size: 24, color: S.red }));
};
const gate = (y, label = "게이트웨이", o = {}) => els.push(box(360, y, 130, H, label, { size: 16, bg: C.violet, ...o }));
const result = (y, label, k) => els.push(box(570, y, 160, H, label, { size: 16, bg: C[k], stroke: S[k] }));

// 1. 기록 후 재기동
let y = lane(0, "기록해 두고 재기동 때 풀기", "새로 생기는 것 없음");
els.push(box(0, y, 130, H, "서버\n점유 기록", { size: 15 }));
cut(130, 360, y); gate(y);
els.push(link(490, y + H / 2, 570, y + H / 2, { color: MUTED, dash: true }));
result(y, "고정 남음", "red");

// 2. 대기 서버
y = lane(1, "대기 서버", "서버 한 대");
els.push(box(0, y, 115, H, "주 서버\n내가 주인", { size: 15, bg: C.red, stroke: S.red }));
els.push(box(125, y, 115, H, "대기 서버\n내가 주인", { size: 15, bg: C.red, stroke: S.red }));
cut(240, 360, y); gate(y);
els.push(link(490, y + H / 2, 570, y + H / 2, { color: MUTED, dash: true }));
result(y, "고정 남음\nSplit-Brain", "red");

// 3. 분산 락
y = lane(2, "분산 락", "락 저장소와 그 이중화");
els.push(box(0, y, 115, H, "서버 1", { size: 15 }));
els.push(box(125, y, 115, H, "서버 2", { size: 15 }));
cut(240, 360, y);
els.push(box(360, y, 130, H, "락 저장소", { size: 16, bg: C.yellow }));
els.push(link(490, y + H / 2, 570, y + H / 2, { color: MUTED, dash: true }));
result(y, "주인을 다시\n정해야 함", "orange");

// 4. 합의
y = lane(3, "합의로 리더 뽑기", "노드 셋 이상 / 쓰기마다 왕복");
els.push(box(0, y, 70, H, "노드 1", { size: 15 }));
cut(70, 130, y);
els.push(box(130, y - 6, 180, H + 12, "", { stroke: S.green, dash: true }));
els.push(box(140, y, 75, H, "노드 2", { size: 15, bg: C.green, stroke: S.green }));
els.push(box(225, y, 75, H, "노드 3", { size: 15, bg: C.green, stroke: S.green }));
els.push(link(310, y + H / 2, 360, y + H / 2)); gate(y);
els.push(link(490, y + H / 2, 570, y + H / 2));
result(y, "과반이 이어받음", "green");

// 5. 게이트웨이 임대
y = lane(4, "게이트웨이 임대", "게이트웨이 코드", { color: S.blue });
els.push(box(0, y, 130, H, "서버", { size: 15 }));
cut(130, 360, y); gate(y, "게이트웨이\n임대", { bg: C.blue, stroke: S.blue, sw: 4 });
els.push(link(490, y + H / 2, 570, y + H / 2, { color: S.blue, sw: 3 }));
els.push(text(512, y + 2, "해제", { size: 14, color: S.blue }));
result(y, "신호 풀림", "green");
export default els;
