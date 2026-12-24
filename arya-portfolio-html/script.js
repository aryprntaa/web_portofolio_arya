// Tandai bahwa JavaScript aktif (dipakai untuk animasi reveal)
document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Ikon Lucide
if (window.lucide) {
  lucide.createIcons();
}

// Tahun berjalan di footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   Scroll progress, bayangan header, dan tombol kembali ke atas
   --------------------------------------------------------- */

const header = document.getElementById("siteHeader");
const progressBar = document.getElementById("scrollProgress");
const toTop = document.getElementById("toTop");

function updateScrollUI() {
  const doc = document.documentElement;
  const maxScroll = doc.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;

  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  }
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  if (toTop) {
    toTop.classList.toggle("is-shown", window.scrollY > 520);
  }
}

let scrollTicking = false;
function requestScrollUI() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateScrollUI();
    scrollTicking = false;
  });
}

updateScrollUI();
window.addEventListener("scroll", requestScrollUI, { passive: true });
window.addEventListener("resize", requestScrollUI);

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });
}

/* ---------------------------------------------------------
   Menu navigasi mobile
   --------------------------------------------------------- */

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

function closeNav() {
  if (!navToggle || !navMenu) return;
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Buka menu navigasi");
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.classList.contains("open")) return;
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) closeNav();
  });
}

/* ---------------------------------------------------------
   Scrollspy: tandai menu yang sedang aktif
   --------------------------------------------------------- */

const spyLinks = Array.from(document.querySelectorAll(".nav-link"));
const spySections = spyLinks
  .map((link) => {
    const href = link.getAttribute("href");
    return href && href.startsWith("#") ? document.querySelector(href) : null;
  })
  .filter(Boolean);

if (spySections.length && "IntersectionObserver" in window) {
  const setCurrent = (id) => {
    spyLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-current", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  spySections.forEach((section) => spyObserver.observe(section));
}

/* ---------------------------------------------------------
   Filter proyek
   --------------------------------------------------------- */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((b) => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    let visibleIndex = 0;
    projectItems.forEach((project) => {
      const matches = selected === "all" || project.dataset.category === selected;
      project.classList.toggle("is-hidden", !matches);
      project.classList.remove("is-popping");
      project.style.animationDelay = "";

      if (matches) {
        project.style.transitionDelay = "0ms";
        project.classList.add("is-visible");

        if (!prefersReducedMotion) {
          void project.offsetWidth;
          project.style.animationDelay = `${Math.min(visibleIndex * 55, 330)}ms`;
          project.classList.add("is-popping");
        }
        visibleIndex += 1;
      }
    });
  });
});

/* ---------------------------------------------------------
   Animasi reveal saat scroll
   --------------------------------------------------------- */

const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  revealTargets.forEach((el) => {
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter((child) =>
        child.classList.contains("reveal")
      );
      const index = siblings.indexOf(el);
      if (index > 0) {
        el.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
      }
    }
    revealObserver.observe(el);
  });
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

/* ---------------------------------------------------------
   Angka statistik berjalan (count-up)
   --------------------------------------------------------- */

const counters = document.querySelectorAll("[data-count]");

function formatCounter(el, value) {
  const decimals = Number(el.dataset.decimals || 0);
  const pad = Number(el.dataset.pad || 0);
  let text = value.toFixed(decimals);
  if (pad > 0) text = text.padStart(pad, "0");
  return text;
}

function animateCounter(el) {
  const target = Number(el.dataset.count);
  const from = Number(el.dataset.from || 0);
  const duration = 1400;
  const startTime = performance.now();

  const tick = (now) => {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = formatCounter(el, from + (target - from) * eased);
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatCounter(el, target);
    }
  };

  requestAnimationFrame(tick);
}

if (counters.length) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach((el) => {
      el.textContent = formatCounter(el, Number(el.dataset.count));
    });
  } else {
    counters.forEach((el) => {
      el.textContent = formatCounter(el, Number(el.dataset.from || 0));
    });

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  }
}

/* ---------------------------------------------------------
   Interaksi pointer: glow kursor, tilt portrait, tilt kartu proyek
   --------------------------------------------------------- */

if (finePointer && !prefersReducedMotion) {
  // Glow lembut mengikuti kursor
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let glowFrame = null;

    const renderGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      cursorGlow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        glowFrame = requestAnimationFrame(renderGlow);
      } else {
        glowFrame = null;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        targetX = event.clientX;
        targetY = event.clientY;
        cursorGlow.classList.add("is-on");
        if (glowFrame === null) glowFrame = requestAnimationFrame(renderGlow);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-on"));
    window.addEventListener("blur", () => cursorGlow.classList.remove("is-on"));
  }

  // Portrait sedikit miring mengikuti arah kursor
  const portrait = document.querySelector(".hero-portrait");
  if (portrait) {
    const maxTilt = 7;

    portrait.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = portrait.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      portrait.style.setProperty("--tilt-y", `${(px * maxTilt * 2).toFixed(2)}deg`);
      portrait.style.setProperty("--tilt-x", `${(-py * maxTilt * 2).toFixed(2)}deg`);
    });

    portrait.addEventListener("pointerleave", () => {
      portrait.style.setProperty("--tilt-y", "0deg");
      portrait.style.setProperty("--tilt-x", "0deg");
    });
  }

  // Kartu proyek: efek tilt 3D halus
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-py * 8).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

/* ---------------------------------------------------------
   Marquee teknologi: makin cepat saat halaman di-scroll
   --------------------------------------------------------- */

let marqueeBoostReady = false;

function initMarqueeBoost() {
  if (marqueeBoostReady || prefersReducedMotion) return true;

  const marqueeTrack = document.querySelector(".marquee-track");
  if (!marqueeTrack || typeof marqueeTrack.getAnimations !== "function") return true;

  const animations = marqueeTrack.getAnimations();
  const marqueeAnim =
    animations.find((animation) => animation.animationName === "marquee-scroll") || animations[0];
  if (!marqueeAnim) return false;

  marqueeBoostReady = true;

  let lastY = window.scrollY;
  let velocity = 0;
  let boostFrame = null;

  const boostLoop = () => {
    const y = window.scrollY;
    const delta = Math.min(Math.abs(y - lastY), 80);
    lastY = y;
    velocity += (delta - velocity) * 0.18;

    marqueeAnim.playbackRate = 1 + Math.min(velocity * 0.07, 1.6);

    if (velocity > 0.25) {
      boostFrame = requestAnimationFrame(boostLoop);
    } else {
      marqueeAnim.playbackRate = 1;
      boostFrame = null;
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (boostFrame !== null) return;
      boostFrame = requestAnimationFrame(boostLoop);
    },
    { passive: true }
  );

  return true;
}

if (!initMarqueeBoost()) {
  window.addEventListener("load", initMarqueeBoost, { once: true });
}
