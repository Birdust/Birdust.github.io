// 그래프 모드: [Graph mode] 토글과 카테고리 → 시리즈 → 글 → 태그 그래프.
//
// 데이터
// - layouts/partials/graph-mode.html이 글 목록을 JSON(#gm-data)으로 넣어 둔다. 여기서 그것을 노드와 선으로 바꾼다.
//   가운데 사이트 노드 ─ 카테고리 허브 ─ (시리즈 허브) ─ 글 ─ 태그 점. 같은 시리즈의 글끼리도 차례로 잇는다.
//   태그 점은 여러 글이 같이 쓰면 하나만 두므로, 다른 묶음의 글끼리 태그로 이어진 선이 저절로 생긴다.
//
// 배치
// - 힘 배치(force layout)를 페이지를 열 때 한 번 미리 돌린다. 모든 노드는 서로 밀어내고(반발력) 선은 용수철처럼 당긴다.
//   씨앗이 고정된 난수를 써서 새로고침해도 모양이 같다. 노드가 100개 안쪽이라 수십 ms면 끝난다.
//
// 화면
// - 캔버스는 화면에 고정해 두고 카메라(가운데 좌표 + 배율)만 움직인다.
//   첫 화면에서는 그래프 판(.gm-stage) 안에 전체가 들어오게 맞추고, 글 목록으로 내려가면 지금 읽는 묶음의 허브로 다가간다.
//   카메라는 목표로 매 프레임 조금씩 다가가서(lerp) 확대·이동이 부드럽게 이어진다.
// - 움직임 줄이기 설정이 켜져 있으면 떠다니는 움직임 없이 목표로 바로 옮기고, 바뀔 때만 다시 그린다.
(function () {
  "use strict";

  var KEY = "dust-view";
  var root = document.documentElement;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  // ---------- 토글 ----------
  function isGraph() { return root.getAttribute("data-view") === "graph"; }

  function syncButtons() {
    var on = isGraph();
    var btns = document.querySelectorAll("[data-view-toggle]");
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", on ? "true" : "false");
  }

  function setView(view) {
    if (view === "graph") root.setAttribute("data-view", "graph");
    else root.removeAttribute("data-view");
    try { localStorage.setItem(KEY, view); } catch (e) {}
    syncButtons();
    window.scrollTo(0, 0);
    if (view === "graph") Graph.start(); else Graph.stop();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-view-toggle]");
    if (btn) setView(isGraph() ? "classic" : "graph");
  });

  // ---------- 작은 도구 ----------
  function seeded(seed) {  // mulberry32: 씨앗이 같으면 같은 난수열
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function cssVar(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name).trim();
    return v || fallback;
  }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  // ---------- 그래프 만들기 ----------
  function buildGraph(data) {
    var nodes = [], edges = [], byId = {};
    function add(n) { n.links = []; byId[n.id] = n; nodes.push(n); return n; }
    function link(a, b, kind) {
      var e = { a: byId[a], b: byId[b], kind: kind };
      edges.push(e); e.a.links.push(e); e.b.links.push(e);
    }

    add({ id: "root", type: "root", label: data.site, mass: 6 });

    data.cats.forEach(function (c) {
      add({ id: "cat:" + c, type: "hub", label: c, url: (data.catUrls || {})[c], count: 0, mass: 7 });
      link("root", "cat:" + c, "root");
    });

    var prevInSeries = {};
    data.posts.forEach(function (p) {
      var cat = byId["cat:" + p.cat];
      if (!cat) return;
      cat.count++;
      var parent = cat.id, pseries = null;
      if (p.series && p.series.name) {
        var sid = "series:" + p.series.name;
        if (!byId[sid]) {
          add({ id: sid, type: "series", label: p.series.name, url: p.series.url, count: 0, cat: cat.id, mass: 4 });
          link(cat.id, sid, "series");
        }
        byId[sid].count++;
        parent = sid;
        pseries = { id: sid, url: p.series.url };
      }
      var pid = "post:" + p.url;
      add({ id: pid, type: "post", label: p.title, url: p.url, date: p.date, img: p.img, draft: p.draft, series: pseries, mass: 2 });
      link(parent, pid, "post");
      if (parent !== cat.id) {  // 시리즈 글은 차례대로 잇는다
        if (prevInSeries[parent]) link(prevInSeries[parent], pid, "seq");
        prevInSeries[parent] = pid;
      }
      (p.tags || []).forEach(function (t) {
        var tid = "tag:" + t.name;
        if (!byId[tid]) add({ id: tid, type: "tag", label: "#" + t.name, url: t.url, mass: 0.7 });
        link(pid, tid, "tag");
      });
    });

    // 한 허브 아래 어떤 노드들이 있는지(카메라가 다가갈 때 화면에 맞출 묶음)
    nodes.forEach(function (n) {
      if (n.type !== "hub" && n.type !== "series") return;
      var set = {}; set[n.id] = true;
      var stack = [n];
      while (stack.length) {
        var cur = stack.pop();
        cur.links.forEach(function (e) {
          var o = e.a === cur ? e.b : e.a;
          var down = (cur.type === "hub" && (o.type === "series" || o.type === "post")) ||
                     (cur.type === "series" && o.type === "post") ||
                     (cur.type === "post" && o.type === "tag");
          if (down && !set[o.id]) { set[o.id] = true; if (o.type !== "tag") stack.push(o); }
        });
      }
      n.family = set;
    });

    layout(nodes, edges);
    return { nodes: nodes, edges: edges, byId: byId, cats: data.cats };
  }

  function layout(nodes, edges) {
    var rnd = seeded(20261217);
    var hubs = nodes.filter(function (n) { return n.type === "hub"; });
    var R = 300;

    // 처음 자리: 허브는 원 위에, 나머지는 부모 근처에 흩어 둔다
    nodes.forEach(function (n) { n.x = (rnd() - 0.5) * 40; n.y = (rnd() - 0.5) * 40; });
    hubs.forEach(function (h, i) {
      var a = (i / hubs.length) * Math.PI * 2 - Math.PI / 2 + 0.4;
      h.x = Math.cos(a) * R; h.y = Math.sin(a) * R * 0.72;
    });
    for (var pass = 0; pass < 3; pass++) {
      edges.forEach(function (e) {
        if (e.kind === "root") return;
        var parent = e.a, child = e.b;
        if (child.placed) return;
        var a = rnd() * Math.PI * 2, r = e.kind === "tag" ? 40 : e.kind === "seq" ? 60 : 90;
        child.x = parent.x + Math.cos(a) * r; child.y = parent.y + Math.sin(a) * r;
        child.placed = true;
      });
    }

    var REST = { root: 290, series: 120, post: 78, tag: 46, seq: 70 };
    var STIFF = { root: 0.02, series: 0.05, post: 0.06, tag: 0.04, seq: 0.01 };
    var N = nodes.length, ITER = 420;
    for (var it = 0; it < ITER; it++) {
      var heat = 1 - it / ITER;
      for (var i = 0; i < N; i++) { nodes[i].fx = 0; nodes[i].fy = 0; }
      for (i = 0; i < N; i++) {           // 반발력: 가까울수록 세게 밀어낸다
        var p = nodes[i];
        for (var j = i + 1; j < N; j++) {
          var q = nodes[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d2 = dx * dx + dy * dy + 0.01;
          if (d2 > 160000) continue;
          var f = (1400 * p.mass * q.mass) / d2;
          var d = Math.sqrt(d2);
          dx /= d; dy /= d;
          p.fx += dx * f / p.mass; p.fy += dy * f / p.mass;
          q.fx -= dx * f / q.mass; q.fy -= dy * f / q.mass;
        }
      }
      edges.forEach(function (e) {        // 용수철: 정해진 길이로 당기거나 민다
        var dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 0.01;
        var f = (d - REST[e.kind]) * STIFF[e.kind];
        dx /= d; dy /= d;
        e.a.fx += dx * f * (e.b.mass / (e.a.mass + e.b.mass)) * 2;
        e.a.fy += dy * f * (e.b.mass / (e.a.mass + e.b.mass)) * 2;
        e.b.fx -= dx * f * (e.a.mass / (e.a.mass + e.b.mass)) * 2;
        e.b.fy -= dy * f * (e.a.mass / (e.a.mass + e.b.mass)) * 2;
      });
      var cap = 18 * heat + 0.5;
      for (i = 0; i < N; i++) {
        p = nodes[i];
        if (p.type === "root") continue;
        p.fx -= p.x * 0.004; p.fy -= p.y * 0.006;   // 가운데로 살짝 모은다(가로로 조금 더 넓게)
        p.x += clamp(p.fx, -cap, cap);
        p.y += clamp(p.fy, -cap, cap);
      }
    }
    nodes.forEach(function (n) { n.phase = rnd() * Math.PI * 2; n.wob = 0.6 + rnd(); });
  }

  // ---------- 그리기 ----------
  var Graph = (function () {
    var started = false, running = false;
    var gm, canvas, ctx, stage, tip, G, dpr = 1, W = 0, H = 0;
    var cam = { x: 0, y: 0, s: 1, ax: 0, ay: 0 }, goal = null;
    var focus = null, hover = null, hoverBy = null, pointer = null, panelRect = null, inHero = true;
    var colors = {}, images = {}, dirty = true, raf = 0, t0 = performance.now();
    var hubEls = [], sideLinks = {}, labelHits = [], targetEl = null, targetTimer = 0;
    var level = "all", targetBadge = null, lastTouch = false;

    function readColors() {
      colors.panel = cssVar("--gm-panel", "#01031c");
      colors.node = cssVar("--gm-node", "#7d8cff");
      colors.hot = cssVar("--gm-hot", "#8cffb8");
      colors.ink = cssVar("--gm-ink", "#ffffff");
      colors.dim = cssVar("--gm-dim", "rgba(255,255,255,.6)");
      colors.mono = cssVar("--mono", "monospace");
    }

    function init() {
      gm = document.getElementById("graph-mode");
      var raw = document.getElementById("gm-data");
      if (!gm || !raw) return false;
      canvas = gm.querySelector("[data-gm-canvas]");
      stage = gm.querySelector("[data-gm-stage]");
      tip = gm.querySelector("[data-gm-tip]");
      targetBadge = gm.querySelector("[data-gm-target]");
      ctx = canvas.getContext("2d");
      G = buildGraph(JSON.parse(raw.textContent));
      G.nodes.forEach(function (n) {
        if (n.type === "post" && n.img) {
          var im = new Image();
          im.onload = function () { dirty = true; };
          im.src = n.img;
          images[n.id] = im;
        }
      });
      hubEls = Array.prototype.slice.call(gm.querySelectorAll("[data-gm-hub]"));
      Array.prototype.forEach.call(gm.querySelectorAll("[data-gm-side]"), function (a) {
        var key = a.getAttribute("data-gm-side");
        sideLinks[key] = a;
        if (key.indexOf("series:") === 0) {
          a.addEventListener("click", function (ev) {
            ev.preventDefault();
            var el = gm.querySelector('[data-gm-hub="' + key.replace(/"/g, '\\"') + '"]');
            if (el) el.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
          });
        }
      });
      Array.prototype.forEach.call(gm.querySelectorAll("[data-gm-level]"), function (btn) {
        btn.addEventListener("click", function () { setLevel(btn.getAttribute("data-gm-level")); });
      });

      // 카드에 마우스를 올리면 뒤 그래프의 그 글이 켜진다
      Array.prototype.forEach.call(gm.querySelectorAll("[data-gm-node]"), function (card) {
        var id = card.getAttribute("data-gm-node");
        card.addEventListener("mouseenter", function () { hover = G.byId[id] || null; hoverBy = "card"; dirty = true; kick(); });
        card.addEventListener("mouseleave", function () { if (hover && hover.id === id) hover = null; dirty = true; kick(); });
      });

      window.addEventListener("resize", onResize);
      window.addEventListener("scroll", function () { dirty = true; kick(); }, { passive: true });
      window.addEventListener("pointerdown", function (e) { lastTouch = e.pointerType === "touch"; }, { passive: true });
      window.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; onPointer(e); }, { passive: true });
      window.addEventListener("click", onClick);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
      if (reduce.addEventListener) reduce.addEventListener("change", kick);
      new MutationObserver(function () { readColors(); dirty = true; })
        .observe(root, { attributes: true, attributeFilter: ["data-mode"] });
      gm.classList.add("is-live");
      return true;
    }

    // 바탕색 바꾸기: CSS가 색을 0.7초 동안 바꾸는 사이 그래프 색도 매 프레임 다시 읽는다
    var tone = -1, toneUntil = 0;
    function setTone(n) {
      if (n === tone) return;
      tone = n;
      if (n) root.setAttribute("data-gm-tone", String(n)); else root.removeAttribute("data-gm-tone");
      toneUntil = performance.now() + 800;
      dirty = true;
    }
    function toneMoving() { return performance.now() < toneUntil; }

    function onResize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      dirty = true;
      kick();
    }

    function isShown(n) {
      if (level === "all") return true;
      if (level === "cat") return n.type === "root" || n.type === "hub";
      return n.type === "root" || n.type === "hub" || n.type === "series";
    }
    function setLevel(v) {
      level = v;
      Array.prototype.forEach.call(gm.querySelectorAll("[data-gm-level]"), function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-gm-level") === v ? "true" : "false");
      });
      hover = null; hoverBy = null;
      dirty = true; kick();
    }

    // 묶음(ids)이 사각형(rect) 안에 들어오게 하는 카메라
    function fit(ids, rect, pad, maxScale) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      G.nodes.forEach(function (n) {
        if (!isShown(n)) return;
        if (ids && !ids[n.id]) return;
        x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y);
      });
      var w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
      var s = Math.min((rect.width - pad * 2) / w, (rect.height - pad * 2) / h);
      return {
        x: (x0 + x1) / 2, y: (y0 + y1) / 2, s: clamp(s, 0.25, maxScale || 2.4),
        ax: rect.left + rect.width / 2, ay: rect.top + rect.height / 2
      };
    }

    // 지금 화면 위치로 카메라 목표와 강조할 묶음을 정한다
    function decide() {
      var r = stage.getBoundingClientRect();
      panelRect = r;
      inHero = r.bottom > H * 0.42;
      focus = null;
      var active = null;
      if (!inHero) {
        for (var i = 0; i < hubEls.length; i++) {
          if (hubEls[i].getBoundingClientRect().top <= H * 0.55) active = hubEls[i];
        }
        if (!active) active = hubEls[0];
      }
      var activeCat = null, activeSeries = null;
      if (active) {
        var node = G.byId[active.getAttribute("data-gm-hub")];
        if (node) {
          focus = node;
          activeCat = node.type === "series" ? node.cat : node.id;
          if (node.type === "series") activeSeries = node.id;
        }
      }
      for (var k in sideLinks) sideLinks[k].classList.toggle("is-on", k === activeCat || k === activeSeries);
      setTone(activeCat ? (Math.max(G.cats.indexOf(activeCat.slice(4)), 0) % 4) + 1 : 0);

      if (inHero || !focus) {
        goal = fit(null, { left: r.left, top: r.top, width: r.width, height: r.height }, 46, 1.6);
      } else {
        // 글 목록이 화면 가운데를 지나가므로, 허브는 오른쪽 위로 비켜 둔다
        var side = W > 860 ? { left: W * 0.42, top: 70, width: W * 0.56, height: H - 90 }
                           : { left: 0, top: 60, width: W, height: H - 60 };
        goal = fit(focus.family, side, 60, 2.2);
      }
    }

    function toScreen(n, t) {
      var dx = 0, dy = 0;
      if (!reduce.matches && n.type !== "root") {
        dx = Math.sin(t * 0.00045 * n.wob + n.phase) * 3;
        dy = Math.cos(t * 0.00038 * n.wob + n.phase) * 3;
      }
      return { x: (n.x + dx - cam.x) * cam.s + cam.ax, y: (n.y + dy - cam.y) * cam.s + cam.ay };
    }

    function inFocus(n) { return !focus || focus.family[n.id] || n.id === focus.cat; }
    function seriesNodeOf(n) {
      if (!n) return null;
      if (n.type === "series") return n;
      if (n.type === "post" && n.series) return G.byId[n.series.id] || null;
      return null;
    }
    function isHotNode(n) {
      if (!hover) return false;
      if (n === hover) return true;
      var hser = seriesNodeOf(hover);
      if (hser) return n === hser || (n.type === "post" && !!hser.family[n.id]);
      return hover.links.some(function (e) { return e.a === n || e.b === n; });
    }
    function isHotEdge(e) {
      if (!hover) return false;
      var hser = seriesNodeOf(hover);
      if (hser) return isHotNode(e.a) && isHotNode(e.b);
      if (e.a === hover || e.b === hover) return true;
      return false;
    }
    function offAlpha() { return hover ? 0.08 : 0.2; }

    function alpha(base, on) { return on ? base : base * offAlpha(); }

    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 그래프 판: 첫 화면의 오른쪽 어두운 판. 화면을 내리면 판도 같이 올라간다
      if (panelRect && panelRect.bottom > 0) {
        ctx.fillStyle = colors.panel;
        ctx.fillRect(panelRect.left, panelRect.top, panelRect.width, panelRect.height);
      }

      var pos = {};
      G.nodes.forEach(function (n) { pos[n.id] = toScreen(n, t); });

      // 선
      G.edges.forEach(function (e) {
        if (!isShown(e.a) || !isShown(e.b)) return;
        var a = pos[e.a.id], b = pos[e.b.id];
        var hot = isHotEdge(e);
        var on = inFocus(e.a) && inFocus(e.b);
        if (hover && !hot) on = false;
        if (!inHero) {
          if (!on && !hot) return;
          if (e.kind === "tag") return;
        }
        ctx.strokeStyle = hot ? colors.hot : colors.node;
        ctx.globalAlpha = hot ? 0.95 : alpha(e.kind === "tag" ? 0.22 : e.kind === "root" ? 0.3 : e.kind === "seq" ? 0.55 : 0.5, on);
        if (!inHero) ctx.globalAlpha *= hot ? 0.85 : 0.5;
        ctx.lineWidth = hot ? 1.3 : e.kind === "seq" ? 1 : 0.8;
        if (e.kind === "seq") ctx.setLineDash([3, 3]); else ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      ctx.setLineDash([]);

      var zoom = Math.sqrt(cam.s);
      var labels = [];
      G.nodes.forEach(function (n) {
        if (!isShown(n)) return;
        var p = pos[n.id];
        if (p.x < -60 || p.y < -60 || p.x > W + 60 || p.y > H + 60) return;
        var on = inFocus(n);
        var isHot = isHotNode(n);
        if (hover && !isHot) on = false;
        if (!inHero) {
          if (!on && !isHot) return;
          if (n.type === "tag") return;
        }
        var c = isHot ? colors.hot : colors.node;
        ctx.globalAlpha = isHot ? 1 : alpha(1, on);
        if (!inHero) ctx.globalAlpha *= isHot ? 0.9 : 0.5;

        if (n.type === "root") {
          ctx.strokeStyle = c; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.stroke();
        } else if (n.type === "hub" || n.type === "series") {
          var s = n.type === "hub" ? 8 : 6;
          ctx.fillStyle = c; ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
          labels.push({ n: n, p: p, on: on || isHot, hot: isHot });
        } else if (n.type === "post") {
          var im = images[n.id];
          var w = 24 * zoom, h = 17 * zoom;
          if (im && im.complete && im.naturalWidth) {
            ctx.fillStyle = "#ffffff"; ctx.fillRect(p.x - w / 2, p.y - h / 2, w, h);
            var r = Math.min((w - 3) / im.naturalWidth, (h - 3) / im.naturalHeight);
            var iw = im.naturalWidth * r, ih = im.naturalHeight * r;
            ctx.drawImage(im, p.x - iw / 2, p.y - ih / 2, iw, ih);
            ctx.strokeStyle = isHot ? colors.hot : colors.ink; ctx.lineWidth = isHot ? 1.5 : 1;
            if (n.draft) ctx.setLineDash([2, 2]);
            ctx.strokeRect(p.x - w / 2 - 2.5, p.y - h / 2 - 2.5, w + 5, h + 5);
            ctx.setLineDash([]);
          } else {
            var q = 7 * zoom;
            ctx.strokeStyle = isHot ? colors.hot : colors.ink; ctx.lineWidth = 1;
            if (n.draft) ctx.setLineDash([2, 2]);
            ctx.strokeRect(p.x - q / 2, p.y - q / 2, q, q);
            ctx.setLineDash([]);
            ctx.fillStyle = c; ctx.fillRect(p.x - q / 4, p.y - q / 4, q / 2, q / 2);
          }
          if ((!inHero && on && focus) || isHot) labels.push({ n: n, p: p, on: true, hot: isHot, post: true, off: h / 2 + 6 });
        } else {
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.arc(p.x, p.y, isHot ? 2.6 : 1.7, 0, Math.PI * 2); ctx.fill();
        }
      });

      // 이름표는 노드 위에 따로 그린다(선에 묻히지 않게). 겹치면 다른 자리로 옮긴다
      labels.sort(function (a, b) {
        function rank(l) { return l.hot ? 0 : l.post ? 3 : l.n.type === "hub" ? 1 : 2; }
        return rank(a) - rank(b);
      });
      var placed = [], obstacles = [];
      G.nodes.forEach(function (n) {
        var p = pos[n.id];
        if (!p || p.x < -60 || p.y < -60 || p.x > W + 60 || p.y > H + 60) return;
        if (n.type === "hub" || n.type === "series" || n.type === "root") {
          var ns = n.type === "hub" ? 8 : n.type === "series" ? 6 : 5;
          obstacles.push({ id: n.id, x: p.x - ns / 2, y: p.y - ns / 2, w: ns, h: ns });
        } else if (n.type === "post") {
          var im = images[n.id];
          var ow = (im && im.complete && im.naturalWidth) ? 24 * zoom : 7 * zoom;
          var oh = (im && im.complete && im.naturalWidth) ? 17 * zoom : 7 * zoom;
          obstacles.push({ id: n.id, x: p.x - ow / 2 - 2.5, y: p.y - oh / 2 - 2.5, w: ow + 5, h: oh + 5 });
        }
      });
      function hitsPlaced(x, y, w, h, skipId) {
        var i, r;
        for (i = 0; i < placed.length; i++) {
          r = placed[i];
          if (x < r.x + r.w + 3 && x + w + 3 > r.x && y < r.y + r.h + 2 && y + h + 2 > r.y) return true;
        }
        for (i = 0; i < obstacles.length; i++) {
          r = obstacles[i];
          if (r.id === skipId) continue;
          if (x < r.x + r.w + 2 && x + w + 2 > r.x && y < r.y + r.h + 2 && y + h + 2 > r.y) return true;
        }
        return false;
      }
      var bounds = (panelRect && panelRect.bottom > 0 && panelRect.width > 100)
        ? { left: panelRect.left + 4, top: Math.max(4, panelRect.top + 4), right: panelRect.right - 4, bottom: Math.min(H - 4, panelRect.bottom - 4) }
        : { left: 4, top: 4, right: W - 4, bottom: H - 4 };
      if (!inHero) labels.length = 0;
      labelHits = [];
      var offL = hover ? 0.12 : 0.25;
      labels.forEach(function (l) {
        var n = l.n, p = l.p;
        ctx.textBaseline = "middle";
        if (l.post) {
          ctx.font = "11px " + colors.mono;
          var txt = cut(n.label, 26);
          var tw = ctx.measureText(txt).width;
          var off = l.off || 14;
          var px = p.x - tw / 2, py = p.y + off;
          if (px < bounds.left) px = bounds.left;
          if (px + tw > bounds.right) px = bounds.right - tw;
          if (hitsPlaced(px - 3, py - 7, tw + 6, 14, n.id)) py = p.y - off;
          if (hitsPlaced(px - 3, py - 7, tw + 6, 14, n.id)) return;
          ctx.globalAlpha = l.hot ? 0.95 : (l.on ? 0.75 : offL * 0.75);
          ctx.fillStyle = colors.panel;
          ctx.fillRect(px - 3, py - 7, tw + 6, 14);
          ctx.globalAlpha = l.on ? 1 : offL;
          ctx.fillStyle = l.hot ? colors.hot : colors.ink;
          ctx.textAlign = "left"; ctx.fillText(txt, px, py);
          placed.push({ x: px - 3, y: py - 7, w: tw + 6, h: 14 });
          labelHits.push({ id: n.id, x: px - 3, y: py - 7, w: tw + 6, h: 14 });
          return;
        }
        var big = n.type === "hub";
        var label = big ? n.label : cut(n.label, 20);
        ctx.font = (big ? "13px " : "11px ") + colors.mono;
        var lw = ctx.measureText(label).width;
        ctx.font = "9px " + colors.mono;
        var count = String(n.count);
        var cw = ctx.measureText(count).width;
        var tw = lw + 4 + cw;
        var hh = big ? 16 : 14;
        var up = p.y - (big ? 8 : 6) - hh / 2;
        var down = p.y + (big ? 8 : 10) - hh / 2;
        var cands = [
          [p.x + 9, up], [p.x - 9 - tw, up],
          [p.x + 9, down], [p.x - 9 - tw, down],
          [p.x - tw / 2, p.y - 14 - hh], [p.x - tw / 2, p.y + 12]
        ];
        var at = null;
        for (var i = 0; i < cands.length; i++) {
          var cx = cands[i][0], cy = cands[i][1];
          if (cx < bounds.left || cx + tw > bounds.right || cy < bounds.top || cy + hh > bounds.bottom) continue;
          if (!hitsPlaced(cx, cy, tw, hh, n.id)) { at = { x: cx, y: cy }; break; }
        }
        if (!at) return;
        ctx.globalAlpha = l.on ? 1 : offL;
        ctx.font = (big ? "13px " : "11px ") + colors.mono;
        ctx.fillStyle = l.hot ? colors.hot : colors.ink;
        ctx.fillText(label, at.x, at.y + hh / 2);
        ctx.font = "9px " + colors.mono;
        ctx.fillStyle = colors.dim;
        ctx.fillText(count, at.x + lw + 4, at.y + hh / 2 - 2);
        ctx.globalAlpha = l.hot ? 0.9 : (l.on ? 0.35 : offL);
        ctx.fillStyle = l.hot ? colors.hot : colors.ink;
        ctx.fillRect(at.x, at.y + hh - 1, lw, 1);
        placed.push({ x: at.x, y: at.y, w: tw, h: hh });
        labelHits.push({ id: n.id, x: at.x, y: at.y, w: tw, h: hh });
      });
      ctx.globalAlpha = 1;
      return pos;
    }

    var lastPos = null;
    function frame(now) {
      raf = 0;
      if (!running) return;
      decide();
      var k = reduce.matches ? 1 : 0.09;
      var moving = false;
      ["x", "y", "s", "ax", "ay"].forEach(function (key) {
        var d = goal[key] - cam[key];
        if (Math.abs(d) > (key === "s" ? 0.0005 : 0.05)) moving = true;
        cam[key] += d * k;
      });
      if (!reduce.matches || moving || dirty) {
        lastPos = draw(now - t0);
        dirty = false;
        pickHover();
      }
      if (!document.hidden && (!reduce.matches || moving || dirty)) raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (running && !raf) raf = requestAnimationFrame(frame);
    }

    // 첫 화면의 그래프 판 위에서만 마우스로 노드를 고른다(글 목록 위에서는 카드가 그 역할을 한다)
    function onPointer(e) {
      pointer = { x: e.clientX, y: e.clientY };
      dirty = true;
      kick();
    }
    function hitAt(x, y) {
      if (!lastPos) return null;
      for (var li = 0; li < labelHits.length; li++) {
        var lb = labelHits[li];
        if (x >= lb.x && x <= lb.x + lb.w && y >= lb.y && y <= lb.y + lb.h) return G.byId[lb.id] || null;
      }
      var best = null, bestD = 16 * 16;
      G.nodes.forEach(function (n) {
        if (!isShown(n)) return;
        var p = lastPos[n.id];
        var dx = p.x - x, dy = p.y - y, d = dx * dx + dy * dy;
        var bias = n.type === "tag" ? 30 : 0;   // 겹치면 태그 점보다 글과 허브를 먼저
        if (d + bias < bestD) { bestD = d + bias; best = n; }
      });
      return best;
    }
    function pickHover() {
      if (!pointer || !lastPos || !panelRect || !inHero) {
        stage.classList.remove("is-hot");
        if (tip) tip.hidden = true;
        if (hoverBy === "pointer") { hover = null; hoverBy = null; }
        return;
      }
      var r = panelRect, best = null;
      if (pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom) {
        best = hitAt(pointer.x, pointer.y);
      }
      var prev = hover;
      if (best) { hover = best; hoverBy = "pointer"; }
      else if (hoverBy === "pointer") { hover = null; hoverBy = null; }
      if (prev !== hover) dirty = true;
      stage.classList.toggle("is-hot", !!best && best.type !== "root");
      if (tip) {
        if (best && best.type !== "root") {
          var kind = { hub: "카테고리", series: "시리즈", post: best.draft ? "글 · DRAFT" : "글 · " + best.date, tag: "태그" }[best.type];
          var action = best.type === "tag" ? "태그 페이지 열기"
            : best.type === "hub" ? "카테고리로 내려가기"
            : best.type === "series" ? "시리즈로 내려가기" : "글 카드로 내려가기";
          tip.innerHTML = "";
          var b = document.createElement("strong"); b.textContent = best.label; tip.appendChild(b);
          var s = document.createElement("span"); s.className = "gm-dim";
          s.textContent = kind + (best.count ? " · " + best.count + "편" : "") + " · " + action;
          tip.appendChild(s);
          if (best.type === "series") {
            var titles = G.nodes.filter(function (n) { return n.type === "post" && best.family[n.id]; }).slice(0, 3);
            if (titles.length) {
              var list = document.createElement("span"); list.className = "gm-tip-titles";
              titles.forEach(function (t) {
                var row = document.createElement("span"); row.className = "gm-tip-title";
                row.textContent = "· " + t.label; list.appendChild(row);
              });
              tip.appendChild(list);
            }
          }
          tip.hidden = false;
          tip.style.left = Math.min(pointer.x + 14, W - 290) + "px";
          tip.style.top = (pointer.y + 14) + "px";
        } else tip.hidden = true;
      }
    }

    function onClick(e) {
      if (!running || !inHero) return;
      if (e.target.closest && e.target.closest("a, button")) return;
      var r = panelRect;
      if (!(e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) return;
      var hit = hover && hoverBy === "pointer" ? hover : hitAt(e.clientX, e.clientY);
      if (!hit || hit.type === "root") return;
      if (lastTouch && (hover !== hit || hoverBy !== "pointer")) {
        pointer = { x: e.clientX, y: e.clientY };
        hover = hit; hoverBy = "pointer"; dirty = true; kick();
        return;
      }
      hover = hit; hoverBy = "pointer";
      // 카테고리·시리즈·글은 아래 글 목록의 해당 위치로 내려가 강조한다
      var target = null;
      if (hover.type === "hub" || hover.type === "series") {
        target = gm.querySelector('[data-gm-hub="' + hover.id.replace(/"/g, '\\"') + '"]');
      } else if (hover.type === "post") {
        target = gm.querySelector('[data-gm-node="' + hover.id.replace(/"/g, '\\"') + '"]');
      }
      if (target) {
        if (targetEl) targetEl.classList.remove("is-target");
        if (targetTimer) clearTimeout(targetTimer);
        targetEl = target;
        targetEl.classList.add("is-target");
        targetEl.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: hover.type === "post" ? "center" : "start" });
        if (targetBadge) {
          var btxt = hover.type === "hub" ? "카테고리 · " + hover.label
            : hover.type === "series" ? "시리즈 · " + hover.count + "편 · " + hover.label
            : "글 · " + hover.label;
          targetBadge.textContent = btxt;
          targetBadge.hidden = false;
        }
        targetTimer = setTimeout(function () {
          if (targetEl) targetEl.classList.remove("is-target");
          targetEl = null;
          if (targetBadge) targetBadge.hidden = true;
          targetTimer = 0;
        }, 1800);
        return;
      }
      if (hover.url) { location.href = hover.url; return; }
    }

    return {
      start: function () {
        if (!started) { if (!init()) return; started = true; }
        running = true;
        readColors(); onResize();
        decide(); cam = { x: goal.x, y: goal.y, s: goal.s * 0.82, ax: goal.ax, ay: goal.ay };  // 살짝 멀리서 다가오며 시작
        kick();
      },
      stop: function () {
        running = false;
        if (raf) cancelAnimationFrame(raf); raf = 0;
      }
    };
  })();

  syncButtons();
  if (isGraph()) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", Graph.start);
    else Graph.start();
  }
})();
