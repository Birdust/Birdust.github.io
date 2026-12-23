// 도로 지도에 맞추기: 흔들린 GPS 점을 가장 가까운 도로 구간에 붙여 어느 도로에서 어느 도로로 갔는지 정한다. 대신 지도 데이터와 라이브러리를 망분리 서버에 들여와야 한다 (1편 5절)
import { box, text, arrow, link, C, S, MUTED } from "../lib.mjs";
const els = [];
els.push(arrow(0, 160, [[420, 0]], { line: true, color: "#ced4da", sw: 26 }));
els.push(arrow(210, 0, [[0, 320]], { line: true, color: "#ced4da", sw: 26 }));
els.push(text(10, 120, "도로 1", { size: 15, color: MUTED }));
els.push(text(150, 300, "도로 2", { size: 15, color: MUTED }));
const pts = [[60, 140], [110, 182], [160, 146], [232, 200], [194, 250], [228, 292]];
const snap = [[60, 160], [110, 160], [160, 160], [210, 200], [210, 250], [210, 292]];
pts.forEach(([x, y], i) => {
  els.push(box(x - 7, y - 7, 14, 14, "", { shape: "ellipse", bg: C.red, stroke: S.red, sw: 1.5 }));
  els.push(link(x, y, snap[i][0], snap[i][1], { color: S.blue, sw: 1.5 }));
});
els.push(text(250, 20, "GPS 점을 도로에 붙임", { size: 15, color: S.blue }));
els.push(box(480, 40, 330, 240, "", { bg: C.white, stroke: MUTED, dash: true }));
els.push(text(495, 50, "망분리된 온프레미스 서버", { size: 15, color: MUTED }));
els.push(box(510, 100, 270, 50, "도로 지도 데이터", { size: 16, bg: C.orange, stroke: S.orange }));
els.push(box(510, 170, 270, 50, "맵 매칭 라이브러리", { size: 16, bg: C.orange, stroke: S.orange }));
els.push(text(510, 236, "들여와서 계속 관리", { size: 15, color: S.orange }));
export default els;
