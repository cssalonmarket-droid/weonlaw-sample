/* ============================================================
   법무법인 위온 — 공통 스크립트
   1) 헤더 · 진행바 · 맨 위로   2) 모바일 메뉴
   3) 스크롤 등장              4) 숫자 카운트업
   5) 히어로 모션(패럴랙스·키워드 로테이션)
   6) 캐러셀                   7) 탭
   8) 필터 · 검색              9) 상세 모달
  10) FAQ 아코디언            11) 서브 내비게이션
   ============================================================ */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- 1. 헤더 · 진행바 · 맨 위로 ---------- */
  var header = $(".site-header");
  var bar = $(".progress__bar");
  var toTop = $(".to-top");
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (header) {
      if (y > 24) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    }
    if (toTop) {
      if (y > 640) toTop.classList.add("is-on");
      else toTop.classList.remove("is-on");
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------- 2. 모바일 메뉴 ---------- */
  var toggle = $(".nav-toggle");
  var menu = $(".mobile-menu");
  if (toggle && menu) {
    var openMenu = function () {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      var first = menu.querySelector("a");
      if (first) first.focus();
    };
    var closeMenu = function (restore) {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      if (restore) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
      else openMenu();
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { closeMenu(false); });
    });
    menu.addEventListener("click", function (e) {
      if (e.target === menu) closeMenu(true);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu(true);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024 && menu.classList.contains("is-open")) closeMenu(false);
    });
  }

  /* ---------- 3. 스크롤 등장 ---------- */
  var reveals = $$(".reveal");
  if (reveals.length) {
    if (!("IntersectionObserver" in window) || reduced) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            revealIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      reveals.forEach(function (el) { revealIO.observe(el); });
    }
  }

  /* ---------- 4. 숫자 카운트업 ---------- */
  var counters = $$("[data-count]");
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var digits = (el.getAttribute("data-count").split(".")[1] || "").length;
    var dur = 1500;
    var start = null;
    if (reduced) { el.textContent = target.toFixed(digits); return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(digits);
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = target.toFixed(digits);
    }
    window.requestAnimationFrame(step);
  }
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCount);
    } else {
      var countIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); countIO.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { countIO.observe(el); });
    }
  }

  /* ---------- 5. 히어로 모션 ---------- */
  var hero = $("[data-hero]");
  if (hero && !reduced) {
    var skyline = $("[data-parallax]", hero);
    var glows = $$("[data-parallax-glow]", hero);
    var heroTick = false;
    window.addEventListener("scroll", function () {
      if (heroTick) return;
      heroTick = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        if (y < window.innerHeight * 1.2) {
          if (skyline) skyline.style.transform = "translate3d(0," + (y * 0.14) + "px,0)";
          glows.forEach(function (g, i) {
            g.style.setProperty("--shift", (y * (i ? -0.05 : 0.08)) + "px");
          });
        }
        heroTick = false;
      });
    }, { passive: true });

    var fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var dx = (e.clientX - r.width / 2) / r.width;
        var dy = (e.clientY - r.height / 2) / r.height;
        glows.forEach(function (g, i) {
          g.style.marginLeft = (dx * (i ? -14 : 18)) + "px";
          g.style.marginTop = (dy * (i ? -10 : 14)) + "px";
        });
      });
    }
  }

  var rotator = $("[data-rotator]");
  if (rotator) {
    var items = $$(".rotator__item", rotator);
    if (items.length > 1 && !reduced) {
      var ri = 0;
      setInterval(function () {
        items[ri].classList.remove("is-active");
        items[ri].classList.add("is-out");
        var prev = ri;
        ri = (ri + 1) % items.length;
        items[ri].classList.remove("is-out");
        items[ri].classList.add("is-active");
        window.setTimeout(function () { items[prev].classList.remove("is-out"); }, 560);
      }, 3200);
    }
  }

  /* ---------- 6. 캐러셀 ---------- */
  $$("[data-carousel]").forEach(function (root) {
    var vp = $("[data-carousel-viewport]", root);
    if (!vp) return;
    var prev = $("[data-carousel-prev]", root);
    var next = $("[data-carousel-next]", root);
    var dotsBox = $("[data-carousel-dots]", root);
    var timer = null;
    var interactive = false;

    function slideStep() {
      var first = vp.children[0];
      if (!first) return vp.clientWidth || 1;
      var gap = parseFloat(window.getComputedStyle(vp).columnGap) || 20;
      var w = first.getBoundingClientRect().width;
      var per = Math.max(1, Math.round((vp.clientWidth + gap) / (w + gap)));
      return Math.max(1, per * (w + gap));
    }
    function pageCount() {
      return Math.max(1, Math.ceil((vp.scrollWidth - 2) / slideStep()));
    }
    function currentPage() {
      return Math.min(pageCount() - 1, Math.round(vp.scrollLeft / slideStep()));
    }
    function buildDots() {
      if (!dotsBox) return;
      var n = pageCount();
      if (dotsBox.children.length === n) return;
      dotsBox.innerHTML = "";
      for (var i = 0; i < n; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "carousel__dot";
        b.setAttribute("aria-label", (i + 1) + "번째 묶음 보기");
        b.addEventListener("click", (function (idx) {
          return function () { stop(); go(idx); };
        })(i));
        dotsBox.appendChild(b);
      }
    }
    function sync() {
      buildDots();
      var cur = currentPage();
      if (dotsBox) {
        Array.prototype.forEach.call(dotsBox.children, function (d, i) {
          d.setAttribute("aria-current", i === cur ? "true" : "false");
        });
      }
      var maxScroll = vp.scrollWidth - vp.clientWidth - 2;
      if (prev) prev.disabled = vp.scrollLeft <= 2;
      if (next) next.disabled = vp.scrollLeft >= maxScroll;
    }
    function go(page) {
      var max = vp.scrollWidth - vp.clientWidth;
      var left = Math.min(page * slideStep(), max);
      vp.scrollTo({ left: left, behavior: reduced ? "auto" : "smooth" });
    }
    function step(dir) {
      var pages = pageCount();
      var target = (currentPage() + dir + pages) % pages;
      go(target);
    }
    function start() {
      if (reduced || interactive || timer) return;
      timer = window.setInterval(function () {
        if (document.hidden) return;
        var pages = pageCount();
        if (currentPage() >= pages - 1) go(0);
        else step(1);
      }, 6200);
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }

    if (prev) prev.addEventListener("click", function () { stop(); step(-1); });
    if (next) next.addEventListener("click", function () { stop(); step(1); });

    var scrollTick = false;
    vp.addEventListener("scroll", function () {
      if (scrollTick) return;
      scrollTick = true;
      window.requestAnimationFrame(function () { sync(); scrollTick = false; });
    }, { passive: true });
    window.addEventListener("resize", function () { buildDots(); sync(); });

    root.addEventListener("pointerenter", function () { interactive = true; stop(); });
    root.addEventListener("pointerleave", function () { interactive = false; start(); });
    root.addEventListener("focusin", function () { stop(); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stop(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); stop(); step(1); }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    buildDots();
    sync();
    start();
  });

  /* ---------- 7. 탭 ---------- */
  $$("[data-tabs]").forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    var panels = $$('[role="tabpanel"]', root);
    if (!tabs.length) return;

    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.setAttribute("tabindex", on ? "0" : "-1");
      });
      panels.forEach(function (p) {
        p.classList.toggle("is-active", p.id === tab.getAttribute("aria-controls"));
      });
      if (focus) tab.focus();
      var key = tab.getAttribute("data-tab-key");
      if (key && root.hasAttribute("data-tabs-hash") && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + key);
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { activate(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var idx = i;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") idx = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") idx = 0;
        else if (e.key === "End") idx = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(tabs[idx], true);
      });
    });

    var initial = null;
    if (root.hasAttribute("data-tabs-hash") && window.location.hash) {
      var key = window.location.hash.slice(1);
      initial = tabs.filter(function (t) { return t.getAttribute("data-tab-key") === key; })[0] || null;
    }
    activate(initial || tabs[0], false);

    if (root.hasAttribute("data-tabs-hash")) {
      window.addEventListener("hashchange", function () {
        var k = window.location.hash.slice(1);
        var t = tabs.filter(function (x) { return x.getAttribute("data-tab-key") === k; })[0];
        if (t) activate(t, false);
      });
    }
  });

  /* ---------- 8. 필터 · 검색 ---------- */
  $$("[data-filter-root]").forEach(function (root) {
    var items = $$("[data-item]", root);
    var chips = $$("[data-filter-chip]", root);
    var input = $("[data-search]", root);
    var clear = $("[data-search-clear]", root);
    var status = $("[data-filter-status]", root);
    var empty = $("[data-filter-empty]", root);
    var noun = root.getAttribute("data-noun") || "건";
    var activeCat = "all";
    var timer = null;

    function normalize(s) {
      return (s || "").toLowerCase().replace(/\s+/g, " ");
    }
    items.forEach(function (it) {
      if (!it.dataset.key) {
        it.dataset.key = normalize(it.textContent);
      }
    });

    function apply() {
      var q = normalize(input ? input.value : "");
      var shown = 0;
      items.forEach(function (it) {
        var cats = (it.getAttribute("data-cats") || "").split(/\s+/);
        var okCat = activeCat === "all" || cats.indexOf(activeCat) > -1;
        var okText = !q || it.dataset.key.indexOf(q) > -1;
        var ok = okCat && okText;
        it.hidden = !ok;
        if (ok) shown++;
        it.style.animationDelay = ok ? Math.min(shown, 12) * 28 + "ms" : "";
      });
      if (status) status.textContent = shown + noun;
      if (empty) empty.classList.toggle("is-on", shown === 0);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeCat = chip.getAttribute("data-filter-chip") || "all";
        chips.forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        apply();
      });
    });

    if (input) {
      if (clear) {
        clear.addEventListener("click", function () {
          input.value = "";
          input.parentNode.classList.remove("has-value");
          apply();
          input.focus();
        });
      }
      input.addEventListener("input", function () {
        input.parentNode.classList.toggle("has-value", input.value.length > 0);
        window.clearTimeout(timer);
        timer = window.setTimeout(apply, 110);
      });
      input.addEventListener("search", apply);
    }
    apply();
  });

  /* ---------- 9. 상세 모달 ---------- */
  var modal = $("#detailModal");
  if (modal) {
    var panel = $(".modal__panel", modal);
    var content = $("[data-modal-content]", modal);
    var closeBtn = $(".modal__close", modal);
    var lastFocus = null;

    function openModal(trigger) {
      var tpl = $("template[data-detail]", trigger);
      if (!tpl || !content) return;
      lastFocus = trigger;
      content.innerHTML = tpl.innerHTML;
      var h = content.querySelector(".modal__title");
      if (h && panel) panel.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
      modal.hidden = false;
      document.body.classList.add("is-locked");
      window.requestAnimationFrame(function () { modal.classList.add("is-open"); });
      var focusEl = $("[data-modal-focus]", content) || closeBtn;
      window.setTimeout(function () { if (focusEl) focusEl.focus(); }, 60);
    }
    function closeModal() {
      modal.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      window.setTimeout(function () {
        modal.hidden = true;
        if (content) content.innerHTML = "";
      }, 320);
      if (lastFocus) lastFocus.focus();
    }

    $$("[data-modal-open]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openModal(el);
      });
      el.addEventListener("keydown", function (e) {
        if (e.target !== el) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(el);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.classList.contains("modal__backdrop")) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeModal(); return; }
      if (e.key === "Tab") {
        var f = $$("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])", panel)
          .filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- 10. FAQ 아코디언 ---------- */
  $$(".faq-item").forEach(function (item) {
    var summary = $("summary", item);
    if (!summary) return;
    summary.addEventListener("click", function (e) {
      if (reduced) return;
      if (item.open) {
        e.preventDefault();
        item.classList.add("is-closing");
        window.setTimeout(function () {
          item.open = false;
          item.classList.remove("is-closing");
        }, 330);
      } else {
        var group = item.closest(".faq");
        if (group) {
          $$(".faq-item[open]", group).forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      }
    });
  });

  /* ---------- 11. 서브 내비게이션 ---------- */
  var subnav = $("[data-subnav]");
  if (subnav) {
    var links = $$("a[href^='#']", subnav);
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    function setActive() {
      var pos = window.pageYOffset + 160;
      var current = targets[0];
      targets.forEach(function (t) { if (t.offsetTop <= pos) current = t; });
      links.forEach(function (a) {
        a.classList.toggle("is-active", current && a.getAttribute("href") === "#" + current.id);
      });
    }
    window.addEventListener("scroll", function () {
      window.requestAnimationFrame(setActive);
    }, { passive: true });
    setActive();
  }
})();
