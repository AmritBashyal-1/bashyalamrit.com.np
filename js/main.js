/* ==========================================================================
   bashyalamrit.com.np — Minimal Vanilla JavaScript Interactions
   No dependencies · Accessible · Cleanly structured for easy editing
   ========================================================================== */

(function () {
  "use strict";

  // Dynamic copyright year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header border on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("nav-mobile");
  const mobileLinks = document.querySelectorAll("[data-mobile-link]");

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.classList.toggle("is-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 720) setMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Active nav highlight based on visible section
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const clearActiveNearTop = () => {
      if (window.scrollY < 180) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
      }
    };

    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
    window.addEventListener("scroll", clearActiveNearTop, { passive: true });
  }

  // Scroll reveal (respects prefers-reduced-motion)
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.02 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Learning index: category filter tabs
  const filterTabs = document.querySelectorAll(".filter-tab");
  const learningItems = document.querySelectorAll(".learning-item");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter || "all";

      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      learningItems.forEach((item) => {
        const category = item.dataset.category;
        const shouldShow = filter === "all" || category === filter;
        item.hidden = !shouldShow;
        if (shouldShow) {
          item.classList.add("is-visible");
        }
      });
    });
  });

  // Learning index: accordion toggles
  const learningTriggers = document.querySelectorAll(".learning-trigger");
  learningTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".learning-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // Project notes modal — easy to update or replace with real project links later
  const PROJECT_NOTES = {
    site: {
      kicker: "No. 01 · Live Website",
      title: "bashyalamrit.com.np",
      paragraphs: [
        "This website is my first step into owning a small corner of the internet. Instead of picking a heavy template or framework, it is built with plain HTML, CSS, and JavaScript so I can actually read and understand every line.",
        "It is ready to be hosted for free on GitHub Pages, Netlify, or Cloudflare Pages — complete with a CNAME file pointing to bashyalamrit.com.np."
      ],
      meta: ["Status: Live", "Stack: HTML · CSS · JS", "Domain: bashyalamrit.com.np"]
    },
    coursework: {
      kicker: "No. 02 · Study Log",
      title: "Coursework & Practice Exercises",
      paragraphs: [
        "Most of what I write right now comes from learning fundamentals — small console programs, lab assignments, and data structure drills.",
        "Whenever I finish something clean enough to share, I can swap this note out for a real project summary and link."
      ],
      meta: ["Status: Ongoing", "Focus: C · Python · Labs"]
    },
    next: {
      kicker: "No. 03 · Future Slot",
      title: "Next Small Experiment",
      paragraphs: [
        "No need to rush or list fake projects here. This space is intentionally reserved for whatever genuinely interesting idea I build next — whether it is a small web utility, a microcontroller sketch, or a class mini-project."
      ],
      meta: ["Status: Planned", "Note: Open slot"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalMeta = document.getElementById("modal-meta");
  const modalClose = document.getElementById("modal-close");
  const projectBtns = document.querySelectorAll(".project-detail-btn");
  let lastTrigger = null;

  const openModal = (key, triggerEl) => {
    const data = PROJECT_NOTES[key];
    if (!data || !modal) return;
    lastTrigger = triggerEl || null;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join("");
    modalMeta.innerHTML = data.meta.map((item) => `<span>${item}</span>`).join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  projectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.project, btn);
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }
})();
