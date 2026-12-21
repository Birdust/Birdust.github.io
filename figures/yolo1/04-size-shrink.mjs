// 448×448×3 이 보폭 2 합성곱 두 번과 최대 풀링 네 번으로 7×7×1024 가 되고 4096 을 지나 7×7×30 (2절 / 4절 표)
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";

// 크기 (화면 정사각형 한 변) / 채널 수에 따라 뒤에 겹치는 장 수
const side = { 448: 150, 224: 116, 112: 90, 56: 68, 28: 52, 14: 38, 7: 28 };
const depth = { 3: 1, 64: 2, 192: 3, 512: 4, 1024: 5, 30: 2 };
const fill = { in: [C.gray, MUTED], conv: [C.blue, S.blue], pool: [C.green, S.green], fc: [C.yellow, INK] };
const D = 7, GAP = 112, FCC = "#b08900";

// 한 줄을 왼쪽부터 놓는다. item: [n c kind] 또는 ["fc4096"]. op: [이름 색 절반인지]
function row(x0, base, items, ops) {
  const els = [];
  let x = x0;
  items.forEach((it, i) => {
    let w;
    if (it[0] === "fc4096") {
      w = 24;
      els.push(box(x, base - 150, w, 150, "", { bg: C.yellow, stroke: INK }));
      els.push(text(x + w / 2 - 22, base + 12, "4096", { size: 18 }));
    } else {
      const [n, c, kind] = it, s = side[n], k = depth[c], [bg, stroke] = fill[kind];
      w = s + (k - 1) * D;
      for (let j = k - 1; j >= 0; j--) els.push(box(x + j * D, base - s - j * D, s, s, "", { bg, stroke, sw: 2 }));
      const label = `${n}×${n}×${c}`;
      els.push(text(x + w / 2 - label.length * 5.2, base + 12, label, { size: 18 }));
    }
    if (i < ops.length) {
      const [name, color, half] = ops[i];
      const ay = base - 40, ax1 = x + w + 12, ax2 = x + w + GAP - 12;
      els.push(link(ax1, ay, ax2, ay, {}));
      els.push(text((ax1 + ax2) / 2 - name.length * 4.4, ay - 30, name, { size: 16, color }));
      if (half) els.push(text((ax1 + ax2) / 2 - 12, ay + 8, "÷2", { size: 18, color: S.orange }));
    }
    x += w + GAP;
  });
  return { els, end: x - GAP };
}

const B1 = 210, B2 = 470;
const r1 = row(0, B1,
  [[448, 3, "in"], [224, 64, "conv"], [112, 64, "pool"], [112, 192, "conv"], [56, 192, "pool"]],
  [["7×7 보폭 2", S.blue, true], ["풀링", S.green, true], ["3×3 192", S.blue, false], ["풀링", S.green, true]]);
const r2 = row(80, B2,
  [[28, 512, "pool"], [14, 1024, "pool"], [7, 1024, "conv"], ["fc4096"], [7, 30, "fc"]],
  [["구간 4", S.green, true], ["구간 5 6", S.blue, true], ["완전 연결", FCC, false], ["완전 연결", FCC, false]]);

const wx = r1.end - 40;
export default [
  ...r1.els,
  arrow(wx, B1 + 44, [[0, 34], [-(wx - 106), 34], [-(wx - 106), 116]], {}),
  text(390, B1 + 48, "구간 3", { size: 16, color: S.green }),
  text(400, B1 + 86, "÷2", { size: 18, color: S.orange }),
  ...r2.els,
  text(r2.end - 210, B2 + 52, "÷2 여섯 번 448 → 7", { size: 20, color: S.orange }),
];
