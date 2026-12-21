// YOLOv3는 416 입력에서 13×13 / 26×26 / 52×52 세 지도를 내고 지도마다 앵커 3개를 맡긴다 (7절 표)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const M = 120, MX = 300; // 지도 그림 크기와 x
function fmap(y, n) {
  const els = [box(MX, y, M, M, "", { bg: C.blue, stroke: S.blue, sw: 2, rough: 0 })];
  for (let i = 1; i < n; i++) {
    const d = (i * M) / n;
    els.push(link(MX + d, y, MX + d, y + M, { line: true, color: S.blue, sw: 1, rough: 0 }));
    els.push(link(MX, y + d, MX + M, y + d, { line: true, color: S.blue, sw: 1, rough: 0 }));
  }
  return els;
}

const ROWS = [
  [0, 13, "큰", "116×90 / 156×198 / 373×326"],
  [160, 26, "중간", "30×61 / 62×45 / 59×119"],
  [320, 52, "작은", "10×13 / 16×30 / 33×23"],
];
const IX = 0, IY = 140, IS = 160;

export default [
  box(IX, IY, IS, IS, "416×416\n입력", { bg: C.gray, stroke: MUTED, size: 20 }),
  ...ROWS.flatMap(([y, n, size, anc]) => [
    link(IX + IS + 6, IY + IS / 2, MX - 8, y + M / 2),
    ...fmap(y, n),
    text(MX + M + 24, y + 22, `${n}×${n}`, { size: 22 }),
    box(MX + M + 120, y + 18, 70, 34, size, { bg: C.orange, stroke: S.orange, size: 18 }),
    text(MX + M + 24, y + 68, anc, { size: 18, color: S.blue }),
  ]),
  // 오른쪽 끝 여백: 내보낼 때 긴 이름표가 잘리지 않게
  box(MX + M + 330, 0, 10, 10, "", { bg: "transparent", stroke: "transparent" }),
];
