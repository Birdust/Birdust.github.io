// 사이드바 화면보호기: 로고가 화면 안을 대각선으로 움직이다 벽에 닿으면 튕기고 색이 바뀐다.
//
// 부드럽게 움직이는 원리
// - 위치는 정수 px만 쓰고, 초당 60번 "틱"마다 가로·세로를 똑같이 1px씩 옮긴다.
//   두 축이 늘 같은 틱에 같이 움직이므로, 한 축만 0.5px·0.67px처럼 쪼개져 덜컹거리는 일이 없다.
//   화면 주사율(60Hz, 120Hz …)과 상관없이 틱 수는 시간으로 정해진다.
//
// 랜덤하게 움직이는 원리
// - 45° 고정으로만 움직이면 경로가 정해진 고리를 계속 돈다(가로·세로 범위의 최소공배수만큼 가면 제자리).
// - 그래서 벽에 닿을 때마다 그 축만 0~2틱 동안 벽에 붙어 있게 한다(머무름).
//   한 축이 1~2px 늦어지면 두 축의 박자가 어긋나 다음 경로가 바뀐다. 움직이는 동안은 여전히 1px씩이다.
//
// 첫 모서리
// - 중앙 근처에서 네 대각선 방향 중 하나로 출발하고, 2~5초 사이에 정확히 모서리에 닿는 출발점을
//   미리 시뮬레이션으로 찾는다. 새로고침할 때마다 방향·출발점·닿는 모서리가 달라진다.
// - 첫 모서리에 닿은 뒤부터 벽 머무름을 켜서 랜덤하게 움직인다. 우연히 모서리에 닿으면 또 번쩍인다.
//
// 움직임 줄이기 설정이 켜져 있으면 가운데에 멈추고, 설정이 바뀌면 바로 따른다.
(function () {
  var COLORS = ["#0000ee", "#e6007e", "#00bed2", "#fac800", "#28c83c", "#ff6e00"];
  var TICKS_PER_SEC = 60;  // 1틱에 1px -> 초당 60px
  var MAX_DWELL = 2;       // 벽에 머무는 최대 틱 수
  var FIRST_CORNER = [2, 5]; // 첫 모서리에 닿을 시간(초) 범위
  var WIDTH = 48;          // 로고 표시 폭(px)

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

  // 한 틱 진행. s = {x, y, dx, dy, holdX, holdY}, W·H = 이동 범위. dwell이 true면 벽 머무름을 쓴다.
  // 반환: 0 = 벽 안 닿음, 1 = 벽 하나, 2 = 모서리
  function step(s, W, H, dwell) {
    // 머무르는 중인 축은 움직이지도, 벽 판정도 하지 않는다.
    // (벽에 붙어 있는 동안 판정하면 방향이 다시 뒤집혀 벽에 갇히고, 같은 모서리를 여러 번 센다)
    var movedX = false, movedY = false;
    if (s.holdX > 0) s.holdX--; else { s.x += s.dx; movedX = true; }
    if (s.holdY > 0) s.holdY--; else { s.y += s.dy; movedY = true; }
    var hitX = false, hitY = false;
    if (movedX && (s.x <= 0 || s.x >= W)) {
      s.x = s.x <= 0 ? 0 : W; s.dx = -s.dx; hitX = true;
      if (dwell) s.holdX = randInt(MAX_DWELL + 1);
    }
    if (movedY && (s.y <= 0 || s.y >= H)) {
      s.y = s.y <= 0 ? 0 : H; s.dy = -s.dy; hitY = true;
      if (dwell) s.holdY = randInt(MAX_DWELL + 1);
    }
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
        holdX: 0, holdY: 0,
      };
      var s = { x: s0.x, y: s0.y, dx: s0.dx, dy: s0.dy, holdX: 0, holdY: 0 };
      for (var t = 1; t <= hi; t++) {
        if (step(s, W, H, false) === 2) {
          if (t >= lo) return s0;
          break; // 너무 빨리 닿으면 다른 출발점을 찾는다
        }
      }
    }
    // 못 찾으면: 왼쪽 위 모서리를 향한 대각선 위에서 출발(바로 닿는다)
    var d = Math.min(W, H);
    return { x: d, y: d, dx: -1, dy: -1, holdX: 0, holdY: 0 };
  }

  function start(screen) {
    var logo = screen.querySelector(".ss-logo");
    if (!logo) return;
    fitViewBox(logo);

    var media = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var s = null, W = 0, H = 0, ci = 0, opened = false;
    var t0 = 0, done = 0, running = false, flashTimer = null;

    function measure() {
      var r = logo.getBoundingClientRect();
      W = Math.max(0, Math.floor(screen.clientWidth - r.width));
      H = Math.max(0, Math.floor(screen.clientHeight - r.height));
    }
    function place(x, y) {
      logo.style.transform = "translate(" + x + "px," + y + "px)";
      logo.style.color = COLORS[ci];
    }
    function flash() {
      screen.classList.add("ss-corner");
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { screen.classList.remove("ss-corner"); }, 400);
    }

    function frame(t) {
      if (!running) return;
      var target = Math.floor(((t - t0) / 1000) * TICKS_PER_SEC);
      if (target - done > 6) done = target - 6; // 탭이 숨었다 돌아오면 한꺼번에 건너뛰지 않게
      while (done < target) {
        var hit = step(s, W, H, opened);
        if (hit) ci = (ci + 1) % COLORS.length;
        if (hit === 2) { flash(); opened = true; }
        done++;
      }
      place(s.x, s.y);
      requestAnimationFrame(frame);
    }

    function play() {
      measure();
      s = findOpening(W, H);
      opened = false;
      done = 0;
      t0 = performance.now();
      place(s.x, s.y);
      if (!running) { running = true; requestAnimationFrame(frame); }
    }
    function stop() {
      running = false;
      measure();
      place(Math.round(W / 2), Math.round(H / 2));
    }
    function apply() { (media && media.matches) ? stop() : play(); }

    apply();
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
