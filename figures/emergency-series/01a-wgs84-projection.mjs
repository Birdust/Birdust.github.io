// 위경도를 그대로 atan2에 넣으면 경도 1도와 위도 1도를 같은 길이로 본다. 위도 36도에서는 경도 1도가 90km라 북동 45° 움직임이 50.9°로 보인다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const els = [
  text(0, 0, "위경도 그대로", { size: 20, color: S.red }),
  text(300, 0, "평면 좌표", { size: 20, color: S.green }),
];
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
  els.push(box(c * 64, 40 + r * 64, 64, 64, "", { bg: C.red, sw: 1.5 }));
  els.push(box(300 + c * 64, 40 + r * 64, 64, 64, "", { bg: C.green, sw: 1.5 }));
}
els.push(arrow(20, 216, [[116, -95]], { color: S.red, sw: 3 }));
els.push(text(140, 100, "50.9°", { size: 18, color: S.red }));
els.push(text(0, 240, "경도 1도 90km", { size: 16, color: S.red }));
els.push(text(0, 262, "위도 1도 111km", { size: 16, color: S.red }));
els.push(link(206, 136, 286, 136, { sw: 3 }));
els.push(text(214, 104, "pyproj", { size: 16, color: MUTED }));
els.push(arrow(320, 216, [[106, -106]], { color: S.green, sw: 3 }));
els.push(text(430, 92, "45.0°", { size: 18, color: S.green }));
els.push(text(300, 240, "가로 1m = 세로 1m", { size: 16, color: S.green }));
export default els;
