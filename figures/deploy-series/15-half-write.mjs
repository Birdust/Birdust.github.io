// 따로 커밋하면 반쪽만 남고 묶으면 없던 일이 되며 종료 신호를 받고 마치면 둘 다 남는다 (3편)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
[["따로 커밋", "강제 종료", 1, 0, "반쪽만 남음", "red"], ["한 트랜잭션", "강제 종료", 0, 0, "없던 일", "orange"], ["한 트랜잭션", "종료 신호", 1, 1, "둘 다 남음", "blue"]].forEach(([cap, how, a, b, res, tone], i) => {
  const x = i * 292;
  panel(x, 0, 276, 262, cap, tone);
  server(x + 18, 72, "블루", "blue", { off: i < 2 });
  if (i < 2) cross(x + 78, 114, 24);
  mid(x + 78, 168, how, 17, i < 2 ? S.red : S.green);
  [a, b].forEach((on, k) => put(box(x + 174, 60 + k * 78, 84, 58, on ? "저장" : "", { size: 18, bg: on ? C.green : C.white, stroke: on ? S.green : MUTED, dash: !on })));
  if (i) put(box(x + 164, 50, 104, 156, "", { bg: "transparent", stroke: S.orange, dash: true }));
  mid(x + 138, 222, res, 20, S[tone === "blue" ? "green" : tone]);
});
export default els;
