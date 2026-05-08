"use strict";

const SELECTORS = {
  header: "#siteHeader",
  navToggle: ".nav-toggle",
  navLinks: "#navLinks",
  navLinkItems: ".nav-links a",
  sections: "main section[id]",
  revealItems: ".reveal, .reveal-left, .reveal-right",
  skillMeters: ".skill-meter",
  counters: ".stat-card[data-counter]",
  filterButtons: ".filter-btn",
  projectCards: ".project-card",
  tiltItems: "[data-tilt]",
  magneticItems: "[data-magnetic]",
  backToTop: "#backToTop",
  contactForm: "#contactForm",
  formStatus: "#formStatus",
  toast: "#toast",
  loader: ".loader",
  cursorDot: ".cursor-dot",
  cursorRing: ".cursor-ring",
  particleCanvas: "#particleCanvas",
  typingText: "#typingText"
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavigation();
  initTypingEffect();
  initRevealAnimations();
  initProjectFilters();
  initCounters();
  initSkillMeters();
  initTiltCards();
  initMagneticHover();
  initCustomCursor();
  initBackToTop();
  initContactForm();
  initComingSoonLinks();
  initParticles();
});

function initLoader() {
  const loader = document.querySelector(SELECTORS.loader);

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      loader?.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 550);
  });
}

function initNavigation() {
  const header = document.querySelector(SELECTORS.header);
  const navToggle = document.querySelector(SELECTORS.navToggle);
  const navLinks = document.querySelector(SELECTORS.navLinks);
  const links = document.querySelectorAll(SELECTORS.navLinkItems);
  const sections = document.querySelectorAll(SELECTORS.sections);

  const closeMenu = () => {
    navLinks?.classList.remove("open");
    navToggle?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("open");
    navToggle.classList.toggle("open", Boolean(isOpen));
    navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  links.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 20);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const activeId = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
      });
    },
    {
      rootMargin: "-34% 0px -54% 0px",
      threshold: 0.08
    }
  );

  sections.forEach((section) => navObserver.observe(section));
}

function initTypingEffect() {
  const typingTarget = document.querySelector(SELECTORS.typingText);
  if (!typingTarget) return;

  const words = [
    "precision.",
    "CAD curiosity.",
    "clean code.",
    "AI learning.",
    "practical design."
  ];

  if (prefersReducedMotion) {
    typingTarget.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const currentWord = words[wordIndex];
    typingTarget.textContent = currentWord.slice(0, charIndex);

    if (!deleting && charIndex < currentWord.length) {
      charIndex += 1;
      window.setTimeout(type, 72);
      return;
    }

    if (!deleting && charIndex === currentWord.length) {
      deleting = true;
      window.setTimeout(type, 1200);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(type, 38);
      return;
    }

    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    window.setTimeout(type, 220);
  };

  type();
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll(SELECTORS.revealItems);

  if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.13,
      rootMargin: "0px 0px -70px 0px"
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

function initCounters() {
  const cards = document.querySelectorAll(SELECTORS.counters);

  const animateCounter = (card) => {
    const target = Number(card.dataset.counter);
    const counter = card.querySelector(".counter");
    if (!counter || Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      counter.textContent = formatCounter(target);
      return;
    }

    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;

      counter.textContent = target % 1 === 0 ? Math.round(value) : value.toFixed(1);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = formatCounter(target);
      }
    };

    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  cards.forEach((card) => counterObserver.observe(card));
}

function formatCounter(value) {
  return value % 1 === 0 ? String(value) : value.toFixed(1);
}

function initSkillMeters() {
  const meters = document.querySelectorAll(SELECTORS.skillMeters);

  meters.forEach((meter) => {
    const level = Number(meter.dataset.level || 0);
    const label = meter.querySelector("span");

    meter.style.setProperty("--level", `${Math.max(0, Math.min(level, 100))}%`);
    if (label) label.dataset.value = `${level}%`;
  });

  const meterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.42 }
  );

  meters.forEach((meter) => meterObserver.observe(meter));
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(SELECTORS.filterButtons);
  const cards = document.querySelectorAll(SELECTORS.projectCards);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      cards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hide", !shouldShow);

        if (shouldShow && !prefersReducedMotion) {
          card.classList.remove("filtering");
          void card.offsetWidth;
          card.classList.add("filtering");
        }
      });
    });
  });
}

function initTiltCards() {
  const tiltItems = document.querySelectorAll(SELECTORS.tiltItems);
  if (prefersReducedMotion) return;

  tiltItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = ((y / rect.height) - 0.5) * -8;

      item.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}

function initMagneticHover() {
  const magneticItems = document.querySelectorAll(SELECTORS.magneticItems);
  if (prefersReducedMotion) return;

  magneticItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const strength = 0.22;
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;

      item.style.transform = `translate(${x}px, ${y}px)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}

function initCustomCursor() {
  const cursorDot = document.querySelector(SELECTORS.cursorDot);
  const cursorRing = document.querySelector(SELECTORS.cursorRing);
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!cursorDot || !cursorRing || !canHover || prefersReducedMotion) return;

  let ringX = 0;
  let ringY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.opacity = "1";
    cursorRing.style.opacity = "1";
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  const follow = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  };

  follow();

  document.querySelectorAll("a, button, input, textarea").forEach((item) => {
    item.addEventListener("mouseenter", () => cursorRing.classList.add("active"));
    item.addEventListener("mouseleave", () => cursorRing.classList.remove("active"));
  });
}

function initBackToTop() {
  const button = document.querySelector(SELECTORS.backToTop);
  if (!button) return;

  const toggleButton = () => {
    button.classList.toggle("show", window.scrollY > 520);
  };

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  toggleButton();
  window.addEventListener("scroll", toggleButton, { passive: true });
}

function initContactForm() {
  const form = document.querySelector(SELECTORS.contactForm);
  const status = document.querySelector(SELECTORS.formStatus);
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      if (status) status.textContent = "Please fill out all fields.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    const mailUrl = `mailto:shwetachendage87@gmail.com?subject=${subject}&body=${body}`;

    if (status) status.textContent = "Opening your email app with the message ready.";
    window.location.href = mailUrl;
    form.reset();
  });
}

function initComingSoonLinks() {
  document.querySelectorAll(".coming-soon").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Project links will be added soon.");
    });
  });
}

function showToast(message) {
  const toast = document.querySelector(SELECTORS.toast);
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function initParticles() {
  const canvas = document.querySelector(SELECTORS.particleCanvas);
  if (!canvas || prefersReducedMotion) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const particles = [];
  const colors = ["rgba(0,229,255,0.55)", "rgba(67,242,161,0.5)", "rgba(255,78,205,0.42)"];
  let width = 0;
  let height = 0;
  let deviceRatio = 1;

  const resize = () => {
    deviceRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * deviceRatio);
    canvas.height = Math.floor(height * deviceRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(deviceRatio, 0, 0, deviceRatio, 0, 0);

    const targetCount = Math.min(88, Math.max(36, Math.floor(width / 18)));
    particles.length = 0;

    for (let index = 0; index < targetCount; index += 1) {
      particles.push(createParticle(width, height, colors[index % colors.length]));
    }
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fillStyle = particle.color;
      context.fill();

      for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
        const next = particles[nextIndex];
        const dx = particle.x - next.x;
        const dy = particle.y - next.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 118) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(next.x, next.y);
          context.strokeStyle = `rgba(147, 164, 184, ${0.13 * (1 - distance / 118)})`;
          context.lineWidth = 1;
          context.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function createParticle(width, height, color) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    size: Math.random() * 1.9 + 0.7,
    color
  };
}
