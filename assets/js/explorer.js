// Explorer: 폴더(시리즈)를 누르면 그 안의 글만 보이고, 큰 아이콘과 자세히 보기를 오간다.
(function () {
  var xp = document.querySelector("[data-xp]"); if (!xp) return;
  var items = xp.querySelectorAll(".xp-item"), path = xp.querySelector("[data-xp-path]"),
      up = xp.querySelector("[data-xp-up]"), status = xp.querySelector("[data-xp-status]");
  function show(folder) {
    var n = 0;
    items.forEach(function (el) {
      var inF = el.getAttribute("data-xp-in");
      var vis = folder ? inF === folder : !inF;
      el.hidden = !vis; if (vis) n++;
    });
    path.textContent = folder ? "Posts\\" + folder : "Posts";
    up.disabled = !folder; status.textContent = n + "개 항목";
  }
  xp.addEventListener("click", function (e) {
    var f = e.target.closest("[data-xp-open]"); if (f) show(f.getAttribute("data-xp-open"));
    var m = e.target.closest("[data-xp-mode]");
    if (m) { xp.setAttribute("data-view", m.getAttribute("data-xp-mode"));
      xp.querySelectorAll("[data-xp-mode]").forEach(function (b) { b.setAttribute("aria-pressed", b === m); }); }
  });
  up.addEventListener("click", function () { show(null); });
  show(null);
})();
