/* ============================================
   Portfolio — Mohamed Ahmed Abdul Aziz
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initTypingAnimation();
  initScrollReveal();
  initSkillBars();
  initTestimonialSlider();
  initContactForm();
  initParallax();
  initActiveNavLink();
});

/* --------------------------------------------
   Dark / Light Mode Toggle
   -------------------------------------------- */
function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const saved = localStorage.getItem("portfolio-theme");

  if (saved === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    if (icon) {
      icon.classList.replace("fa-moon", "fa-sun");
    }
  }

  toggle?.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");
      icon?.classList.replace("fa-sun", "fa-moon");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");
      icon?.classList.replace("fa-moon", "fa-sun");
    }
  });
}

/* --------------------------------------------
   Mobile Navigation
   -------------------------------------------- */
function initNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-links a");

  navToggle?.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu?.classList.toggle("open");
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
      navToggle?.classList.remove("active");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu?.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      !navToggle?.contains(e.target)
    ) {
      navMenu.classList.remove("open");
      navToggle?.classList.remove("active");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
}

/* --------------------------------------------
   Typing Animation
   -------------------------------------------- */
function initTypingAnimation() {
  const el = document.getElementById("typing-text");
  if (!el) return;

  const phrases = [
    "Data Analyst | Business Information Systems Graduate",
    "Passionate about Data Insights",
    "Dashboard & BI Enthusiast",
    "Web Development Learner"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 500;
    }

    setTimeout(type, speed);
  }

  type();
}

/* --------------------------------------------
   Scroll Reveal Animations
   -------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  // Show hero section immediately on load
  document.querySelectorAll(".hero .reveal").forEach((el) => {
    setTimeout(() => el.classList.add("visible"), 100);
  });

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => {
    if (!el.closest(".hero")) {
      observer.observe(el);
    }
  });
}

/* --------------------------------------------
   Animated Skill Progress Bars
   -------------------------------------------- */
function initSkillBars() {
  const cards = document.querySelectorAll(".skill-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const bar = entry.target.querySelector(".progress-bar span");
        if (bar) {
          bar.style.width = bar.dataset.width;
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* --------------------------------------------
   Testimonial Slider
   -------------------------------------------- */
function initTestimonialSlider() {
  const testimonials = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  if (testimonials.length === 0) return;

  let current = 0;
  let interval;

  function show(index) {
    current = (index + testimonials.length) % testimonials.length;

    testimonials.forEach((t, i) => t.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function startAuto() {
    interval = setInterval(() => show(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(interval);
    startAuto();
  }

  show(0);
  startAuto();

  prevBtn?.addEventListener("click", () => {
    show(current - 1);
    resetAuto();
  });

  nextBtn?.addEventListener("click", () => {
    show(current + 1);
    resetAuto();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      show(i);
      resetAuto();
    });
  });
}

/* --------------------------------------------
   Contact Form
   -------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = original;
      btn.disabled = false;
    }, 2000);
  });
}

/* --------------------------------------------
   Parallax Floating Shapes
   -------------------------------------------- */
function initParallax() {
  const shapes = document.querySelectorAll(".shape");
  if (shapes.length === 0) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        shapes.forEach((shape, i) => {
          const speed = 0.03 + i * 0.015;
          shape.style.transform = `translateY(${scrollY * speed}px)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  });
}

/* --------------------------------------------
   Active Nav Link on Scroll
   -------------------------------------------- */
function initActiveNavLink() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  function update() {
    const pos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (pos >= top && pos < top + height) {
        navLinks.forEach((link) => link.classList.remove("active"));
        document.querySelector(`.nav-links a[href="#${id}"]`)?.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}
