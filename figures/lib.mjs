// Excalidraw 그림 원본에서 쓰는 공통 도구. 요소 뼈대(skeleton)를 만든다.
// 규칙: 그림 안에는 짧은 이름표만 쓰고 줄글 / 따옴표 / 쉼표(행 위치 표기 제외)를 쓰지 않는다. (WRITING_GUIDE.md 5장)

export const FONT = 5; // Excalifont. 한글은 Excalidraw 손글씨 CJK 글꼴(Xiaolai)로 나온다
export const INK = "#1e1e1e";
export const MUTED = "#868e96";

// Excalidraw 기본 색상표의 연한 배경색
export const C = {
  yellow: "#ffec99",
  blue: "#a5d8ff",
  green: "#b2f2bb",
  red: "#ffc9c9",
  orange: "#ffd8a8",
  violet: "#d0bfff",
  gray: "#e9ecef",
  white: "#ffffff",
};
// 선과 강조 글자에 쓰는 진한 색
export const S = {
  blue: "#1971c2",
  green: "#2f9e44",
  red: "#e03131",
  orange: "#e8590c",
  violet: "#6741d9",
  gray: "#868e96",
};

let n = 0;
const nid = (p) => `${p}-${++n}`;

// 글자가 들어간 상자
export function box(x, y, w, h, text = "", o = {}) {
  const el = {
    type: o.shape || "rectangle", id: o.id || nid("box"), x, y, width: w, height: h,
    backgroundColor: o.bg ?? C.white, fillStyle: o.fill || "solid",
    strokeColor: o.stroke || INK, strokeWidth: o.sw || 2, strokeStyle: o.dash ? "dashed" : "solid",
    roughness: o.rough ?? 1, roundness: o.round ? { type: 3 } : null,
  };
  if (text !== "") {
    el.label = { text: String(text), fontSize: o.size || 20, fontFamily: FONT, strokeColor: o.color || INK };
  }
  return el;
}

// 상자 없는 글자
export function text(x, y, str, o = {}) {
  return {
    type: "text", id: o.id || nid("text"), x, y, text: String(str),
    fontSize: o.size || 20, fontFamily: FONT, strokeColor: o.color || INK,
    textAlign: o.align || "left",
  };
}

// 화살표. pts 는 시작점 기준 상대 좌표 목록. 곡선은 가운데 점을 주고 o.curve 를 켠다
export function arrow(x, y, pts, o = {}) {
  const points = [[0, 0], ...pts];
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  return {
    type: o.line ? "line" : "arrow", id: o.id || nid("arrow"), x, y,
    width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys),
    points, strokeColor: o.color || INK, strokeWidth: o.sw || 2,
    strokeStyle: o.dash ? "dashed" : "solid", roughness: o.rough ?? 1,
    roundness: o.curve ? { type: 2 } : null,
    endArrowhead: o.line ? null : (o.head === undefined ? "arrow" : o.head),
    startArrowhead: o.both ? "arrow" : null,
  };
}

// 두 점을 잇는 곧은 화살표
export const link = (x1, y1, x2, y2, o = {}) => arrow(x1, y1, [[x2 - x1, y2 - y1]], o);

// 키 칸: 위에 키 아래에 행 위치
export const key = (x, y, k, ctid, o = {}) =>
  box(x, y, o.w || 90, o.h || 70, ctid ? `${k}\n${ctid}` : k, { bg: o.bg || C.yellow, size: o.size || 20, ...o });

// 아래 노드로 내려가는 길(포인터) 칸
export const ptr = (x, y, o = {}) => box(x, y, 32, o.h || 70, "", { bg: C.gray, ...o });
