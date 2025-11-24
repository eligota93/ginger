
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
const header = document.querySelector(".site-header");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
  });

  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
    });
  });
}


const links = document.querySelectorAll('a[href^="#"]');

function smoothScrollTo(targetId) {
  const target = document.querySelector(targetId);
  if (!target) return;

  const headerHeight = header ? header.offsetHeight : 0;
  const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
  const offsetTop = targetTop - headerHeight - 8; 

  window.scrollTo({
    top: offsetTop,
    behavior: "smooth",
  });
}

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || !href.startsWith("#")) return;

    e.preventDefault();
    smoothScrollTo(href);
  });
});


const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav() {
  let currentId = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const top = section.offsetTop - 100;
    const height = section.offsetHeight;

    if (scrollY >= top && scrollY < top + height) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href === `#${currentId}`) {
      link.classList.add("nav-link-active");
    } else if (href.startsWith("#")) {
      link.classList.remove("nav-link-active");
    }
  });
}


const progressBar = document.getElementById("scrollProgressBar");

function updateScrollProgress() {
  if (!progressBar) return;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}


const revealEls = document.querySelectorAll(".reveal");

function setupReveal() {
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, ob) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          ob.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealEls.forEach((el) => observer.observe(el));
}


const parallaxSections = document.querySelectorAll("[data-parallax-speed]");
const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");
const heroPanel = document.querySelector(".hero-panel");

function handleParallax() {
  const scrollY = window.pageYOffset;

  parallaxSections.forEach((el) => {
    const speed = parseFloat(el.getAttribute("data-parallax-speed")) || 0.2;
    const offset = scrollY * speed;
    el.style.backgroundPosition = `center ${-offset}px`;
  });

  if (hero && heroContent) {
    const rect = hero.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const heroVisibleRatio = 1 - Math.min(Math.max(rect.top / vh, 0), 1);
    const move = heroVisibleRatio * 16; // px

    heroContent.style.transform = `translateY(${-move}px)`;
    if (heroPanel) {
      heroPanel.style.transform = `translateY(${move * 0.5}px)`;
    }
  }
}

const hasFinePointer = window.matchMedia
  ? window.matchMedia("(pointer: fine)").matches
  : true;

function setupMagneticButtons() {
  if (!hasFinePointer) return; 

  const buttons = document.querySelectorAll(".btn");
  const strength = 14; 

  buttons.forEach((btn) => {
    let btnRect = btn.getBoundingClientRect();

    const updateRect = () => {
      btnRect = btn.getBoundingClientRect();
    };
    window.addEventListener("resize", updateRect);

    btn.addEventListener("mousemove", (e) => {
      const x = e.clientX - (btnRect.left + btnRect.width / 2);
      const y = e.clientY - (btnRect.top + btnRect.height / 2);
      const moveX = x / strength;
      const moveY = y / strength;

      btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
}


function attachTiltEffect(selector, maxTilt = 6) {
  if (!hasFinePointer) return;

  const elements = document.querySelectorAll(selector);
  elements.forEach((el) => {
    let rect = el.getBoundingClientRect();

    const updateRect = () => {
      rect = el.getBoundingClientRect();
    };
    window.addEventListener("resize", updateRect);

    el.style.transformStyle = "preserve-3d";

    el.addEventListener("mousemove", (e) => {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;

      const rotateX = ((y - midY) / midY) * -maxTilt;
      const rotateY = ((x - midX) / midX) * maxTilt;

      el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
    });
  });
}


const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


function onScroll() {
  setActiveNav();
  updateScrollProgress();
  handleParallax();
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
    ticking = true;
  }
});


window.addEventListener("load", () => {
  setActiveNav();
  updateScrollProgress();
  setupReveal();
  handleParallax();
  setupMagneticButtons();

  attachTiltEffect(".timeline-item");
  attachTiltEffect(".review-card");
  attachTiltEffect(".visit-photo-wrap");
  attachTiltEffect(".hero-panel", 4);
});
