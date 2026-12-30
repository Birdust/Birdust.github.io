// 요청 40건을 칸 40개로. 성공 응답 20건 중 테이블에 남은 것은 7건 / 13건은 없음 / 오류 응답 20건 (1편 1절)
import { box, text, C, S } from "../lib.mjs";
const els = [], Z = 34, G = 6;
const grid = (x0, f) => { for (let i = 0; i < 20; i++) els.push(box(x0 + (i % 10) * (Z + G), 44 + Math.floor(i / 10) * (Z + G), Z, Z, "", { sw: 1.5, ...f(i) })); };
els.push(text(0, 0, "성공 응답 20건", { size: 20, color: S.green }));
grid(0, (i) => (i < 7 ? { bg: C.green } : { bg: C.white, dash: true, stroke: S.red }));
els.push(text(470, 0, "오류 응답 20건", { size: 20, color: S.gray }));
grid(470, () => ({ bg: C.gray, stroke: S.gray }));
els.push(box(0, 142, 22, 22, "", { bg: C.green, sw: 1.5 }), text(32, 142, "테이블에 있음 7건", { size: 17 }));
els.push(box(210, 142, 22, 22, "", { bg: C.white, dash: true, stroke: S.red, sw: 1.5 }), text(242, 142, "테이블에 없음 13건", { size: 17, color: S.red }));
export default els;
