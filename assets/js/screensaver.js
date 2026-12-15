// 사이드바 화면보호기: 로고가 화면 안을 대각선으로 움직이다 벽에 닿으면 튕기고 색이 바뀐다.
// - 위치를 정수 px로 반올림하고 초당 60px(60Hz 화면에서 프레임당 정확히 1px)로 움직여 덜컹거림을 없앤다.
// - 로고 SVG의 viewBox를 실제 잉크(글자+원반) 범위에 맞춰, 눈에 보이는 로고가 벽에 딱 닿게 한다.
// - 첫 몇 초 안에 왼쪽 위 모서리에 정확히 닿도록 대각선 위에서 출발한다. 모서리에 닿으면 화면이 번쩍인다.
// - 움직임 줄이기 설정이 켜져 있으면 가운데에 멈추고, 설정이 바뀌면 바로 따른다.
(function () {
  var COLORS = ["#0000ee", "#e6007e", "#00bed2", "#fac800", "#28c83c", "#ff6e00"];
  var SPEED = 60; // px/s
  var WIDTH = 48; // 로고 표시 폭(px)

  function fitViewBox(logo) {
    // 글자의 실제 잉크 범위를 캔버스로 재고, 원반 범위와 합쳐 viewBox로 쓴다.
    var text = logo.querySelector("text");
    var disc = logo.querySelector("ellipse");
    if (!text || !disc) return;
    var cs = getComputedStyle(text);
    var ctx = document.createElement("canvas").getContext("2d");
    ctx.font = "italic 900 " + text.getAttribute("font-size") + "px " + (text.getAttribute("font-family") || cs.fontFamily);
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

  function start(screen) {
    var logo = screen.querySelector(".ss-logo");
    if (!logo) return;
    fitViewBox(logo);

    var media = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var x = 0, y = 0, dx = -1, dy = -1, ci = 0, last = null, running = false, flashTimer = null;

    function bounds() {
      return {
        w: Math.max(0, screen.clientWidth - logo.getBoundingClientRect().width),
        h: Math.max(0, screen.clientHeight - logo.getBoundingClientRect().height),
      };
    }
    function place() {
      logo.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
      logo.style.color = COLORS[ci];
    }
    function flash() {
      screen.classList.add("ss-corner");
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { screen.classList.remove("ss-corner"); }, 400);
    }

    function tick(t) {
      if (!running) return;
      if (last !== null) {
        var b = bounds();
        var step = (Math.min(t - last, 100) / 1000) * SPEED;
        var hitX = false, hitY = false;
        x += dx * step;
        y += dy * step;
        if (x <= 0 || x >= b.w) { dx = -dx; x = Math.max(0, Math.min(x, b.w)); hitX = true; }
        if (y <= 0 || y >= b.h) { dy = -dy; y = Math.max(0, Math.min(y, b.h)); hitY = true; }
        if (hitX || hitY) ci = (ci + 1) % COLORS.length;
        if (hitX && hitY) flash();
      }
      last = t;
      place();
      requestAnimationFrame(tick);
    }

    function play() {
      var b = bounds();
      // 대각선 (s, s) 위에서 왼쪽 위로 출발 -> s/SPEED초 뒤 (0, 0) 모서리에 정확히 닿는다
      var s = Math.min(b.w, b.h) * (0.5 + Math.random() * 0.5);
      x = s; y = s; dx = -1; dy = -1;
      last = null;
      if (!running) { running = true; requestAnimationFrame(tick); }
    }
    function stop() {
      running = false;
      var b = bounds();
      x = b.w / 2;
      y = b.h / 2;
      place();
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
