// 사이드바 화면보호기: 로고가 화면 안을 대각선으로 움직이다 벽에 닿으면 튕기고 색이 바뀐다.
//
// 끊기지 않게 하는 원리
// - 페이지를 열 때 앞으로 10분 동안의 움직임(가로·세로 위치, 색, 모서리 번쩍임)을 한 번에 계산해서
//   반복 재생되는 브라우저 애니메이션(Web Animations) 몇 개로 만든다. 그 뒤로는 스크립트가 전혀 끼어들지 않는다.
//   위치(transform)와 투명도(opacity) 애니메이션은 브라우저가 메인 스레드와 따로 그리므로,
//   메인 스레드가 잠깐 멈추거나 페이지가 다른 일을 해도 로고가 끊기지 않는다.
//   (매 프레임이나 벽마다 스크립트가 움직임을 바꾸면 화면 전체가 몇 초마다 끊기는 일이 있었다)
// - 가로·세로는 바깥·안쪽 span이 따로 맡는다. 색은 색깔별 로고 6장을 겹쳐 두고 투명도만 바꾼다.
//   번쩍임은 로고 뒤의 흰 판 투명도로 만든다.
//
// 랜덤하게 움직이는 원리
// - 45° 고정으로만 움직이면 경로가 정해진 고리를 계속 돈다(가로·세로 범위의 최소공배수만큼 가면 제자리).
// - 그래서 첫 모서리 이후에는 벽에 닿을 때마다 그 축의 속도를 50~70px/s 사이에서 새로 고른다.
//   모서리는 10분에 3번 정도만 우연히 닿는다. 10분이 지나면 처음부터 다시 반복한다.
//
// 첫 모서리
// - 중앙 근처에서 네 대각선 방향 중 하나로 출발하고, 2~5초 사이에 정확히 모서리에 닿는 출발점을
//   미리 시뮬레이션으로 찾는다. 새로고침할 때마다 방향·출발점·닿는 모서리·이후 경로가 모두 달라진다.
// - 두 축이 반 프레임(약 8ms) 안에 함께 벽에 닿으면 모서리로 보고 화면을 번쩍인다.
//
// 움직임 줄이기 설정이 켜져 있으면 가운데에 멈추고, 설정이 바뀌면 바로 따른다.
(function () {
  var COLORS = ["#0000ee", "#e6007e", "#00bed2", "#fac800", "#28c83c", "#ff6e00"];
  var TICKS_PER_SEC = 60;      // 첫 모서리까지는 1틱에 1px -> 초당 60px
  var SPEED_RANGE = [50, 70];  // 첫 모서리 이후 축별 속도(px/s)
  var CORNER_MS = 8.3;         // 두 축이 이 시간 안에 함께 벽에 닿으면 모서리
  var FIRST_CORNER = [2, 5];   // 첫 모서리에 닿을 시간(초) 범위
  var LOOP_MS = 10 * 60 * 1000; // 이만큼 계산해 두고 반복한다
  var FLASH_MS = 400;          // 번쩍임이 사라지는 시간
  var WIDTH = 48;              // 로고 표시 폭(px)

  function fitViewBox(logo) {
    // 글자의 실제 잉크 범위를 캔버스로 재고, 원반 범위와 합쳐 viewBox로 쓴다.
    var text = logo.querySelector("text");
    var disc = logo.querySelector("ellipse");
    if (!text || !disc) return;
    var ctx = document.createElement("canvas").getContext("2d");
    ctx.font = "italic 900 " + text.getAttribute("font-size") + "px " + text.getAttribute("font-family");
    ctx.textAlign = "center";
    var m = ctx.measureText(text.textContent);
    var tx = +text.getAttribute("x"), ty = +text.getAttribute("y");
    var cx = +disc.getAttribute("cx"), cy = +disc.getAttribute("cy");
    var rx = +disc.getAttribute("rx"), ry = +disc.getAttribute("ry");
    var left = Math.min(tx - m.actualBoundingBoxLeft, cx - rx);
    var right = Math.max(tx + m.actualBoundingBoxRight, cx + rx);
    var top = Math.min(ty - m.actualBoundingBoxAscent, cy - ry);
    var bottom = Math.max(ty + m.actualBoundingBoxDescent, cy + ry);
    var w = right - left, h = bottom - top;
    if (!(w > 0 && h > 0)) return;
    logo.setAttribute("viewBox", [left, top, w, h].join(" "));
    logo.style.width = WIDTH + "px";
    logo.style.height = Math.round((WIDTH * h) / w) + "px";
  }

  function randInt(n) { return Math.floor(Math.random() * n); }

  // 출발점 찾기용 한 틱 시뮬레이션. 반환: 0 = 벽 안 닿음, 1 = 벽 하나, 2 = 모서리
  function step(s, W, H) {
    s.x += s.dx;
    s.y += s.dy;
    var hitX = false, hitY = false;
    if (s.x <= 0 || s.x >= W) { s.x = s.x <= 0 ? 0 : W; s.dx = -s.dx; hitX = true; }
    if (s.y <= 0 || s.y >= H) { s.y = s.y <= 0 ? 0 : H; s.dy = -s.dy; hitY = true; }
    return hitX && hitY ? 2 : hitX || hitY ? 1 : 0;
  }

  // 중앙 근처에서 출발해 FIRST_CORNER 초 사이에 모서리에 닿는 출발 상태를 찾는다.
  function findOpening(W, H) {
    var lo = FIRST_CORNER[0] * TICKS_PER_SEC, hi = FIRST_CORNER[1] * TICKS_PER_SEC;
    var cx = Math.round(W / 2), cy = Math.round(H / 2);
    var spread = Math.max(4, Math.round(Math.min(W, H) / 6));
    for (var tries = 0; tries < 3000; tries++) {
      var s0 = {
        x: cx + randInt(2 * spread + 1) - spread,
        y: cy + randInt(2 * spread + 1) - spread,
        dx: Math.random() < 0.5 ? 1 : -1,
        dy: Math.random() < 0.5 ? 1 : -1,
      };
      var s = { x: s0.x, y: s0.y, dx: s0.dx, dy: s0.dy };
      for (var t = 1; t <= hi; t++) {
        if (step(s, W, H) === 2) {
          if (t >= lo) { s0.corner = t; return s0; } // 첫 모서리에 닿는 틱
          break; // 너무 빨리 닿으면 다른 출발점을 찾는다
        }
      }
    }
    // 못 찾으면: 왼쪽 위 모서리를 향한 대각선 위에서 출발(바로 닿는다)
    var d = Math.min(W, H);
    return { x: d, y: d, dx: -1, dy: -1, corner: d };
  }

  // 축 하나의 10분치 경로. 반환: 구간 끝 시각·위치 목록. 마지막에는 출발 위치·방향으로 돌아와 이음매가 없다.
  // p0·dir0: 출발 위치·방향, max: 이동 범위, openMs: 첫 모서리 시각(그때까지는 60px/s)
  function planAxis(p0, dir0, max, openMs) {
    var pts = [{ t: 0, p: p0 }], walls = [];
    var pos = p0, dir = dir0, t = 0, traveled = 0;
    // 1) 첫 모서리까지: 60px/s로 벽에서 벽으로
    while (t < openMs - 0.5) {
      var target = dir > 0 ? max : 0, dist = Math.abs(target - pos);
      t += (dist / TICKS_PER_SEC) * 1000;
      traveled += dist; pos = target; dir = -dir;
      pts.push({ t: t, p: pos }); walls.push(t);
    }
    // 2) 남은 시간 동안: 끝 한 번(벽 -> 출발 위치)만 빼고는 벽에서 벽으로 가득 채운다
    var needWall = dir0 > 0 ? 0 : max;               // 출발 방향으로 p0에 들어오려면 이 벽에서 출발해야 한다
    var last = Math.abs(p0 - needWall);              // 마지막 구간 거리
    var avg = (SPEED_RANGE[0] + SPEED_RANGE[1]) / 2;
    var full = Math.max(0, Math.round((((LOOP_MS - t) / 1000) * avg - last) / max));
    var endsAt = full % 2 === 0 ? pos : max - pos;   // 벽에서 벽으로 full번 가면 도착하는 벽
    if (endsAt !== needWall) full += 1;
    var dists = [];
    for (var i = 0; i < full; i++) dists.push(max);
    dists.push(last);
    var raw = dists.map(function (d) {
      return (d / (SPEED_RANGE[0] + Math.random() * (SPEED_RANGE[1] - SPEED_RANGE[0]))) * 1000;
    });
    var sum = raw.reduce(function (a, b) { return a + b; }, 0);
    var scale = (LOOP_MS - t) / sum;                 // 정확히 10분에 끝나도록 살짝 늘이거나 줄인다
    for (var k = 0; k < dists.length; k++) {
      var tgt = k === dists.length - 1 ? p0 : (dir > 0 ? max : 0);
      t += raw[k] * scale;
      pos = tgt;
      if (k < dists.length - 1) { dir = -dir; walls.push(t); }
      pts.push({ t: k === dists.length - 1 ? LOOP_MS : t, p: pos });
    }
    return { pts: pts, walls: walls };
  }

  // 두 축의 벽 시각을 합쳐 색 바뀜과 모서리 시각을 만든다
  function planEvents(wx, wy, openMs) {
    var ev = [], i = 0, j = 0;
    while (i < wx.length || j < wy.length) {
      var a = i < wx.length ? wx[i] : Infinity, b = j < wy.length ? wy[j] : Infinity;
      if (Math.abs(a - b) <= CORNER_MS) { ev.push({ t: Math.max(a, b), corner: true }); i++; j++; }
      else if (a < b) { ev.push({ t: a, corner: false }); i++; }
      else { ev.push({ t: b, corner: false }); j++; }
    }
    // 첫 모서리는 계산상 정확히 같은 시각이어야 한다(혹시 어긋나도 번쩍이게)
    ev.forEach(function (e) { if (Math.abs(e.t - openMs) <= CORNER_MS) e.corner = true; });
    return ev;
  }

  function start(screen) {
    var logo = screen.querySelector(".ss-logo");
    if (!logo || !logo.animate) return;
    fitViewBox(logo);

    // 구조: 흰 판(번쩍임) + 가로 span > 세로 span > 색깔별 로고 6장
    var flashEl = document.createElement("span");
    var xEl = document.createElement("span");
    var yEl = document.createElement("span");
    flashEl.className = "ss-flash";
    xEl.className = "ss-x";
    yEl.className = "ss-y";
    logo.parentNode.insertBefore(flashEl, logo);
    logo.parentNode.insertBefore(xEl, logo);
    xEl.appendChild(yEl);
    var logos = COLORS.map(function (color, i) {
      var el = i === 0 ? logo : logo.cloneNode(true);
      el.style.color = color;
      yEl.appendChild(el);
      return el;
    });

    var media = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var anims = [];

    function measure() {
      var r = logo.getBoundingClientRect();
      return {
        W: Math.max(0, Math.floor(screen.clientWidth - r.width)),
        H: Math.max(0, Math.floor(screen.clientHeight - r.height)),
      };
    }
    function clear() { anims.forEach(function (a) { a.cancel(); }); anims = []; }
    function run(el, frames) {
      var a = el.animate(frames, { duration: LOOP_MS, iterations: Infinity });
      anims.push(a);
      return a;
    }

    function play() {
      clear();
      var b = measure();
      var s = findOpening(b.W, b.H);
      var openMs = s.corner * (1000 / TICKS_PER_SEC);
      var px = planAxis(s.x, s.dx, b.W, openMs);
      var py = planAxis(s.y, s.dy, b.H, openMs);
      var ev = planEvents(px.walls, py.walls, openMs);

      // 애니메이션이 시작되기 전(50ms) 잠깐 보일 모습: 출발 위치, 첫 색
      xEl.style.transform = "translateX(" + s.x + "px)";
      yEl.style.transform = "translateY(" + s.y + "px)";
      logos.forEach(function (el, i) { el.style.opacity = i === 0 ? 1 : 0; });

      // 위치: 구간 끝마다 키프레임, 사이는 직선
      run(xEl, px.pts.map(function (q) { return { offset: q.t / LOOP_MS, transform: "translateX(" + q.p + "px)", easing: "linear" }; }));
      run(yEl, py.pts.map(function (q) { return { offset: q.t / LOOP_MS, transform: "translateY(" + q.p + "px)", easing: "linear" }; }));

      // 색: 벽에 닿을 때마다 다음 색. 마지막 색은 처음 색으로 맞춰 반복 이음매에서 색이 튀지 않게 한다
      var changes = ev.map(function (e, k) { return { t: e.t, c: (k + 1) % COLORS.length }; });
      if (changes.length) changes[changes.length - 1].c = 0;
      logos.forEach(function (el, i) {
        var frames = [{ offset: 0, opacity: i === 0 ? 1 : 0, easing: "step-end" }];
        var cur = 0;
        changes.forEach(function (ch) {
          var was = cur === i, now = ch.c === i;
          if (was !== now) frames.push({ offset: ch.t / LOOP_MS, opacity: now ? 1 : 0, easing: "step-end" });
          cur = ch.c;
        });
        frames.push({ offset: 1, opacity: cur === i ? 1 : 0 });
        run(el, frames);
      });

      // 번쩍임: 모서리 시각에 흰 판을 켰다가 FLASH_MS 동안 사라지게
      var ff = [{ offset: 0, opacity: 0, easing: "step-end" }];
      ev.forEach(function (e) {
        if (!e.corner || e.t + FLASH_MS >= LOOP_MS) return;
        ff.push({ offset: e.t / LOOP_MS, opacity: 1, easing: "ease-out" });
        ff.push({ offset: (e.t + FLASH_MS) / LOOP_MS, opacity: 0, easing: "step-end" });
      });
      ff.push({ offset: 1, opacity: 0 });
      run(flashEl, ff);

      // 모든 애니메이션을 같은 시각에 시작
      var t0 = document.timeline.currentTime + 50;
      anims.forEach(function (a) { a.startTime = t0; });
    }
    function stop() {
      clear();
      var b = measure();
      xEl.style.transform = "translateX(" + Math.round(b.W / 2) + "px)";
      yEl.style.transform = "translateY(" + Math.round(b.H / 2) + "px)";
      logos.forEach(function (el, i) { el.style.opacity = i === 0 ? 1 : 0; });
    }
    // 화면이 숨겨져 있으면(그래프 모드 등) 크기가 0이라 경로를 만들 수 없다. 보일 때 시작한다
    var ready = false;
    function apply() {
      if (!screen.clientWidth || !screen.clientHeight) { ready = false; return; }
      ready = true;
      (media && media.matches) ? stop() : play();
    }

    apply();
    if (window.ResizeObserver) new ResizeObserver(function () { if (!ready) apply(); }).observe(screen);
    if (media) {
      if (media.addEventListener) media.addEventListener("change", apply);
      else if (media.addListener) media.addListener(apply);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var screens = document.querySelectorAll(".ss-screen");
    for (var i = 0; i < screens.length; i++) start(screens[i]);
  });
})();
