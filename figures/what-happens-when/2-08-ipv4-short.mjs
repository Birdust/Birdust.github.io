// IPv4 칸이 4개보다 적으면 앞 칸은 한 바이트씩 / 마지막 숫자는 남은 바이트 전부를 하나의 수로 채운다 (2편 4절)
// 0x7f.1 → 127.0.0.1 / 127.256 → 127.0.1.0 (256 = 00 01 00)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const BW = 90, BH = 56, BG = 10;
const bytes = (x, y, vals, firstBg, restBg) =>
  vals.map((v, i) =>
    box(x + i * (BW + BG), y, BW, BH, v, i === 0 ? { bg: firstBg, stroke: S.blue, size: 22 } : { bg: restBg, stroke: S.orange, size: 22 }));

const row = (y, input, head, tail, rest, result) => [
  box(0, y, 170, BH, input, { bg: C.gray, stroke: MUTED, size: 22 }),
  link(176, y + BH / 2, 236, y + BH / 2, {}),
  ...bytes(240, y, [head, ...rest], C.blue, C.yellow),
  // 마지막 숫자가 채우는 세 바이트를 묶는 괄호 표시
  box(240 + BW + BG - 6, y - 8, 3 * BW + 2 * BG + 12, BH + 16, "", { bg: "transparent", stroke: S.orange, dash: true }),
  text(240 + BW + BG + 40, y - 36, tail, { size: 18, color: S.orange }),
  link(240 + 4 * BW + 3 * BG + 10, y + BH / 2, 240 + 4 * BW + 3 * BG + 66, y + BH / 2, {}),
  box(240 + 4 * BW + 3 * BG + 70, y, 170, BH, result, { bg: C.green, stroke: S.green, size: 22 }),
];

export default [
  text(250, 0, "첫 바이트", { size: 16, color: S.blue }),
  ...row(70, "0x7f.1", "127", "1 → 세 바이트", ["00", "00", "01"], "127.0.0.1"),
  ...row(220, "127.256", "127", "256 → 세 바이트", ["00", "01", "00"], "127.0.1.0"),
];
