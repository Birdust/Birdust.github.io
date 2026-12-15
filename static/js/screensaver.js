// 사이드바 화면보호기: 로고가 화면 안을 대각선으로 움직이다 벽에 닿으면 튕기고 색이 바뀐다.
// 움직임 줄이기 설정이 켜져 있으면 가운데에 멈춰 둔다.
(function () {
  var COLORS = ["#0000ee", "#e6007e", "#00bed2", "#fac800", "#28c83c", "#ff6e00"];
  var SPEED = 40; // px/s

  function start(screen) {
    var logo = screen.querySelector(".ss-logo");
    if (!logo) return;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var x = 0, y = 0, dx = 1, dy = 1, ci = 0, last = null;

    function bounds() {
      // SVG 요소에는 offsetWidth가 없어서 getBoundingClientRect로 잰다
      var r = logo.getBoundingClientRect();
      return {
        w: Math.max(0, screen.clientWidth - r.width),
        h: Math.max(0, screen.clientHeight - r.height),
      };
    }
    function place() {
      logo.style.transform = "translate(" + x + "px," + y + "px)";
      logo.style.color = COLORS[ci];
    }

    var b = bounds();
    if (still) {
      x = b.w / 2;
      y = b.h / 2;
      place();
      return;
    }
    x = Math.random() * b.w;
    y = Math.random() * b.h;

    function tick(t) {
      if (last !== null) {
        var step = (Math.min(t - last, 100) / 1000) * SPEED;
        var hit = false;
        b = bounds();
        x += dx * step;
        y += dy * step;
        if (x <= 0 || x >= b.w) { dx = -dx; x = Math.max(0, Math.min(x, b.w)); hit = true; }
        if (y <= 0 || y >= b.h) { dy = -dy; y = Math.max(0, Math.min(y, b.h)); hit = true; }
        if (hit) ci = (ci + 1) % COLORS.length;
      }
      last = t;
      place();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var screens = document.querySelectorAll(".ss-screen");
    for (var i = 0; i < screens.length; i++) start(screens[i]);
  });
})();
