// 사이드바 화면보호기: 로고가 화면 안을 대각선으로 움직이다 벽에 닿으면 튕기고 색이 바뀐다.
//
// 부드럽게 움직이는 원리
// - 매 프레임 스크립트로 위치를 써 넣지 않는다. 가로·세로를 각각 "지금 위치 -> 다음 벽"까지 가는
//   브라우저 애니메이션(Web Animations) 하나로 맡기고, 스크립트는 벽에 닿을 때만 실행된다.
//   (매 프레임 스타일을 바꾸면 쌓인 작업을 브라우저가 몇 초마다 한꺼번에 정리하면서 50~100ms씩 멈췄다)
// - 가로·세로를 바깥·안쪽 span이 따로 맡아 각자 튕긴다.
// - 구간마다 시작 시각을 절대 시각으로 정하고, 다음 구간을 늘 하나 미리 예약해 둔다.
//   구간이 바뀌는 순간 스크립트를 기다리지 않으므로 벽에서 멈칫하지 않는다.
// - 색은 색깔별 로고 6장을 겹쳐 두고 보이는 것만 바꾼다(다시 그리지 않으므로 색이 바뀌는 순간에도 매끄럽다).
//
// 랜덤하게 움직이는 원리
// - 45° 고정으로만 움직이면 경로가 정해진 고리를 계속 돈다(가로·세로 범위의 최소공배수만큼 가면 제자리).
// - 그래서 첫 모서리 이후에는 벽에 닿을 때마다 그 축의 속도를 50~70px/s 사이에서 새로 고른다.
//   멈추는 순간 없이 각도만 조금씩 바뀌고, 모서리는 10분에 3번 정도만 우연히 닿는다.
//   (브라우저 애니메이션이 소수 px 위치도 부드럽게 그려 주므로 45°가 아니어도 덜컹거리지 않는다)
//
// 첫 모서리
// - 중앙 근처에서 네 대각선 방향 중 하나로 출발하고, 2~5초 사이에 정확히 모서리에 닿는 출발점을
//   미리 시뮬레이션으로 찾는다. 새로고침할 때마다 방향·출발점·닿는 모서리가 달라진다.
// - 두 축이 반 프레임(약 8ms) 안에 함께 벽에 닿으면 모서리로 보고 화면을 번쩍인다.
//
// 움직임 줄이기 설정이 켜져 있으면 가운데에 멈추고, 설정이 바뀌면 바로 따른다.
(function () {
  var COLORS = ["#0000ee", "#e6007e", "#00bed2", "#fac800", "#28c83c", "#ff6e00"];
  var TICKS_PER_SEC = 60;    // 첫 모서리까지는 1틱에 1px -> 초당 60px
  var SPEED_RANGE = [50, 70]; // 첫 모서리 이후 축별 속도(px/s)
  var CORNER_MS = 8.3;       // 두 축이 이 시간 안에 함께 벽에 닿으면 모서리
  var FIRST_CORNER = [2, 5]; // 첫 모서리에 닿을 시간(초) 범위
  var WIDTH = 48;            // 로고 표시 폭(px)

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

  // 출발점 찾기용 한 틱 시뮬레이션(머무름 없음). 반환: 0 = 벽 안 닿음, 1 = 벽 하나, 2 = 모서리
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

  function start(screen) {
    var logo = screen.querySelector(".ss-logo");
    if (!logo || !logo.animate) return;
    fitViewBox(logo);

    // 구조: 가로를 맡는 span > 세로를 맡는 span > 색깔별 로고 6장(보이는 것 하나만 켠다)
    // 색을 바꿀 때 로고를 다시 그리지 않고 투명도만 바꿔서, 벽에 닿는 순간에도 프레임이 늦지 않게 한다.
    var xEl = document.createElement("span");
    var yEl = document.createElement("span");
    xEl.className = "ss-x";
    yEl.className = "ss-y";
    logo.parentNode.insertBefore(xEl, logo);
    xEl.appendChild(yEl);
    var logos = COLORS.map(function (color, i) {
      var el = i === 0 ? logo : logo.cloneNode(true);
      el.style.color = color;
      yEl.appendChild(el);
      return el;
    });

    var media = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var W = 0, H = 0, ci = 0, base = 0, gen = 0, firstCornerMs = 0, flashTimer = null;
    var ax = { el: xEl, prop: "X" }, ay = { el: yEl, prop: "Y" };

    function measure() {
      var r = logo.getBoundingClientRect();
      W = Math.max(0, Math.floor(screen.clientWidth - r.width));
      H = Math.max(0, Math.floor(screen.clientHeight - r.height));
      ax.max = W; ay.max = H;
    }
    function tr(a, v) { return "translate" + a.prop + "(" + v + "px)"; }
    function setColor() {
      for (var i = 0; i < logos.length; i++) logos[i].classList.toggle("on", i === ci);
    }
    function flash() {
      screen.classList.add("ss-corner");
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { screen.classList.remove("ss-corner"); }, 400);
    }
    function clear(a) {
      (a.queue || []).forEach(function (seg) { seg.anim.cancel(); });
      a.queue = [];
    }

    // 다음 구간 하나를 예약한다. 늘 "지금 구간 + 다음 구간"이 미리 만들어져 있어서,
    // 구간이 바뀌는 순간 스크립트를 기다리지 않고 브라우저가 바로 다음 애니메이션으로 넘어간다.
    function schedule(a, g) {
      var startMs = a.nextStart;
      var target = a.dir > 0 ? a.max : 0;
      var dist = Math.abs(target - a.pos);
      var opened = startMs + 0.5 >= firstCornerMs; // 첫 모서리 이후부터 랜덤 속도
      var speed = opened ? SPEED_RANGE[0] + Math.random() * (SPEED_RANGE[1] - SPEED_RANGE[0]) : TICKS_PER_SEC;
      var duration = (dist / speed) * 1000;
      var anim = a.el.animate(
        [{ transform: tr(a, a.pos) }, { transform: tr(a, target) }],
        // 시작 전에는 적용되지 않고(앞 구간이 보이게), 끝나면 마지막 위치를 유지한다
        { duration: duration, easing: "linear", fill: "forwards" }
      );
      anim.startTime = base + startMs; // 절대 시각: 앞 구간이 끝나는 바로 그 순간에 시작
      var seg = { anim: anim, endMs: startMs + duration };
      a.queue.push(seg);
      a.pos = target;
      a.dir = -a.dir;
      a.nextStart = seg.endMs;
      anim.onfinish = function () {
        if (g !== gen) return; // 다시 시작했으면 예전 사슬은 버린다
        wall(a, seg.endMs);
        // 이미 끝난 앞 구간들은 정리하고(지금 구간은 다음 구간이 이어받을 때까지 둔다), 하나 더 예약한다
        while (a.queue.length && a.queue[0] !== seg) a.queue.shift().anim.cancel();
        schedule(a, g);
      };
    }

    // 벽에 닿음: 다른 축이 거의 같은 시각에 닿았으면 모서리
    function wall(a, ms) {
      var other = a === ax ? ay : ax;
      a.lastEnd = ms;
      if (other.lastEnd >= 0 && Math.abs(other.lastEnd - ms) <= CORNER_MS) {
        flash();
      } else {
        ci = (ci + 1) % COLORS.length;
        setColor();
      }
    }

    function play() {
      gen++;
      clear(ax); clear(ay);
      measure();
      var s = findOpening(W, H);
      firstCornerMs = s.corner * (1000 / TICKS_PER_SEC);
      ax.pos = s.x; ax.dir = s.dx; ax.lastEnd = -1; ax.nextStart = 0;
      ay.pos = s.y; ay.dir = s.dy; ay.lastEnd = -1; ay.nextStart = 0;
      xEl.style.transform = tr(ax, s.x);
      yEl.style.transform = tr(ay, s.y);
      ci = 0;
      setColor();
      base = document.timeline.currentTime + 50;
      schedule(ax, gen); schedule(ax, gen); // 지금 구간 + 다음 구간
      schedule(ay, gen); schedule(ay, gen);
    }
    function stop() {
      gen++;
      clear(ax); clear(ay);
      measure();
      xEl.style.transform = tr(ax, Math.round(W / 2));
      yEl.style.transform = tr(ay, Math.round(H / 2));
      setColor();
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
