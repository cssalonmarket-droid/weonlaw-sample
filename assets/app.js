/* ============================================================
   법무법인 위온 — 공통 스크립트
   1) 모바일 메뉴  2) 헤더 스크롤 상태  3) 카드 필터
   4) 등장 애니메이션  5) 연도 표기
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. 모바일 메뉴 ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  if (toggle && menu) {
    var closeBtn = menu.querySelector(".mobile-menu__close");
    var panel = menu.querySelector(".mobile-menu__panel");

    var openMenu = function () {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };
    var closeMenu = function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggle.focus();
    };

    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    menu.addEventListener("click", function (e) {
      if (e.target === menu) closeMenu();
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
    // 데스크톱 폭으로 돌아오면 메뉴 상태 초기화
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
    if (panel) panel.setAttribute("aria-label", "모바일 메뉴");
  }

  /* ---------- 2. 헤더 스크롤 상태 ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 3. 카드 필터 ---------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var buttons = group.querySelectorAll(".filter-btn");
    var listSelector = group.getAttribute("data-filter-target");
    var list = listSelector ? document.querySelector(listSelector) : null;
    if (!buttons.length || !list) return;

    var items = Array.prototype.slice.call(list.querySelectorAll("[data-cats]"));
    var status = document.querySelector('[data-filter-status="' + group.getAttribute("data-filter-group") + '"]');

    // 필터별 건수를 버튼에 표시
    buttons.forEach(function (btn) {
      var value = btn.getAttribute("data-filter");
      var countEl = btn.querySelector(".count");
      if (!countEl) return;
      if (value === "all") {
        countEl.textContent = String(items.length);
      } else {
        var n = 0;
        items.forEach(function (item) {
          if ((item.getAttribute("data-cats") || "").split(/\s+/).indexOf(value) !== -1) n += 1;
        });
        countEl.textContent = String(n);
      }
    });

    var apply = function (value, label) {
      var shown = 0;
      items.forEach(function (item) {
        var cats = (item.getAttribute("data-cats") || "").split(/\s+/);
        var match = value === "all" || cats.indexOf(value) !== -1;
        item.classList.toggle("is-hidden", !match);
        if (match) shown += 1;
      });
      if (status) {
        status.innerHTML = "<strong>" + label + "</strong> " + shown + "건";
      }
    };

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        apply(btn.getAttribute("data-filter"), btn.getAttribute("data-label") || btn.textContent.trim());
      });
    });

    var initial = group.querySelector('.filter-btn[aria-pressed="true"]') || buttons[0];
    if (initial) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === initial ? "true" : "false");
      });
      apply(initial.getAttribute("data-filter"), initial.getAttribute("data-label") || initial.textContent.trim());
    }
  });

  /* ---------- 4. 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reveals.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- 5. 현재 연도 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
