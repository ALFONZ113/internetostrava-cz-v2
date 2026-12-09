/* ===========================================================================
   internetostrava.cz — návrh v4: pohyb a drobné interakce (PROTOTYP)
   Bez knihoven, ~4 kB. Při „omezit pohyb" se spustí jen interakce
   (záložky, závod rychlosti bez animace), nic se neodhaluje ani nepočítá.
   =========================================================================== */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var root = document.documentElement;
  if (!reduce && "IntersectionObserver" in window) root.classList.add("js-v4");

  /* 1) Odhalení sekcí při posunu + spuštění měřáku a závodu */
  if (root.classList.contains("js-v4")) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (e.target.hasAttribute("data-count-root")) countUp(e.target);
        if (e.target.classList.contains("v4-race__board")) e.target.classList.add("is-run");
        io.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-rv], .v4-gauge, [data-count-root], .v4-race__board").forEach(function (el) { io.observe(el); });
  }

  /* 2) Počítadla */
  function countUp(scope) {
    var fmt = new Intl.NumberFormat("cs-CZ");
    scope.querySelectorAll("[data-count]").forEach(function (el, i) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var final = el.textContent, start = null, dur = 1100 + i * 140;
      el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + "px";
      el.style.display = "inline-block";
      function f(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / dur), k = 1 - Math.pow(1 - p, 3);
        el.textContent = p < 1 ? fmt.format(Math.round(target * k)) : final;
        if (p < 1) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    });
  }

  /* 3) Ukazatel posunu + optická linka v krocích (jeden rAF na scroll) */
  var bar = document.querySelector(".v4-progress");
  var steps = document.querySelector(".v4-steps");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", h > 0 ? (scrollY / h).toFixed(4) : 0);
    if (steps && !reduce) {
      var r = steps.getBoundingClientRect();
      var p = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3);
      steps.style.setProperty("--sp", Math.max(0, Math.min(1, p)).toFixed(3));
    }
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* 4) Světlo pod kurzorem na kartách tarifů (jen myš) */
  if (fine && !reduce) {
    document.querySelectorAll(".v4-tgrid .v3-tc").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* 5) Tečky pod kartami tarifů na mobilu */
  var grid = document.querySelector(".v4-tgrid");
  var dots = document.querySelector(".v4-dots");
  if (grid && dots) {
    var cards = grid.querySelectorAll(".v3-tc");
    cards.forEach(function (_, i) { var d = document.createElement("i"); if (!i) d.className = "on"; dots.appendChild(d); });
    grid.addEventListener("scroll", function () {
      var i = Math.round(grid.scrollLeft / (cards[0].offsetWidth + 20));
      dots.querySelectorAll("i").forEach(function (d, j) { d.classList.toggle("on", j === i); });
    }, { passive: true });
  }

  /* 6) Závod rychlosti: čas = velikost × 8 / rychlost (teoreticky) */
  var race = document.querySelector("[data-race]");
  if (race) {
    var board = race.querySelector(".v4-race__board");
    var lanes = board.querySelectorAll(".v4-lane");
    function fmtTime(s) {
      if (s < 60) return Math.round(s) + " s";
      var m = Math.floor(s / 60), r = Math.round(s % 60);
      if (m < 60) return m + " min" + (r ? " " + r + " s" : "");
      var h = Math.floor(m / 60); return h + " h " + (m % 60) + " min";
    }
    function run(gb) {
      var times = [].map.call(lanes, function (l) { return gb * 8000 / parseInt(l.getAttribute("data-mbps"), 10); });
      var max = Math.max.apply(null, times);
      lanes.forEach(function (l, i) {
        l.querySelector("b").textContent = fmtTime(times[i]);
        var w = Math.max(0.02, times[i] / max);
        var bar = l.querySelector("i");
        bar.style.setProperty("--w", w.toFixed(3));
        bar.style.setProperty("--t", (0.5 + w * 2.2).toFixed(2) + "s");
      });
      if (root.classList.contains("js-v4")) {
        board.classList.remove("is-run"); void board.offsetWidth; board.classList.add("is-run");
      }
    }
    race.querySelectorAll("[data-gb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        race.querySelectorAll("[data-gb]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        run(parseFloat(btn.getAttribute("data-gb")));
      });
    });
    var first = race.querySelector("[aria-pressed='true']");
    if (first) run(parseFloat(first.getAttribute("data-gb")));
  }

  /* 7) Záložky „Jaký je váš dům" */
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var tabs = box.querySelectorAll("[role='tab']");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
        });
      });
      tab.addEventListener("keydown", function (e) {
        var list = [].slice.call(tabs), i = list.indexOf(tab);
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); list[(i + 1) % list.length].click(); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); list[(i - 1 + list.length) % list.length].click(); }
      });
    });
  });
})();
