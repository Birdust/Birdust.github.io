// 오른쪽 목차: 지금 읽고 있는 절을 표시한다.
// 화면 위쪽 30% 선을 지나간 제목 중 마지막 것을 "지금 절"로 본다. 스크롤마다 한 프레임에 한 번만 계산한다.
(function () {
  var rail = document.querySelector(".toc-rail");
  if (!rail) return;
  var links = {};
  rail.querySelectorAll("a[href^='#']").forEach(function (a) {
    links[decodeURIComponent(a.getAttribute("href").slice(1))] = a;
  });
  var heads = Array.prototype.filter.call(document.querySelectorAll(".body h2[id], .body h3[id]"), function (h) {
    return links[h.id];
  });
  if (!heads.length) return;

  var current = null, queued = false;
  function update() {
    queued = false;
    var line = window.innerHeight * 0.3, pick = heads[0].id;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= line) pick = heads[i].id;
      else break;
    }
    if (pick === current) return;
    if (current && links[current]) links[current].classList.remove("is-active");
    current = pick;
    links[pick].classList.add("is-active");
  }
  function onScroll() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
