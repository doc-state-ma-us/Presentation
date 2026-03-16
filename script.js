const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const progressBar = document.getElementById("scrollProgress");
const topbar = document.getElementById("topbar");
const dots = document.querySelectorAll(".chapter-dots .dot");
const sections = document.querySelectorAll(".section-observe");
const loadingScreen = document.getElementById("loadingScreen");

window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.classList.add("hide");
  }, 900);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

reveals.forEach((el) => revealObserver.observe(el));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = +counter.getAttribute("data-target");

      animateCounter(counter, target);
      counterObserver.unobserve(counter);
    });
  },
  {
    threshold: 0.5,
  }
);

counters.forEach((counter) => counterObserver.observe(counter));

function animateCounter(element, target) {
  let current = 0;
  const duration = 1800;
  const stepTime = 20;
  const steps = duration / stepTime;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    element.textContent = formatNumber(Math.floor(current));
  }, stepTime);
}

function formatNumber(num) {
  return num.toLocaleString("en-US");
}

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + "%";

  if (scrollTop > 20) {
    topbar.classList.add("scrolled");
  } else {
    topbar.classList.remove("scrolled");
  }
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const activeId = entry.target.id;

      dots.forEach((dot) => {
        dot.classList.remove("active");
        if (dot.dataset.target === activeId) {
          dot.classList.add("active");
        }
      });
    });
  },
  {
    threshold: 0.5,
  }
);

sections.forEach((section) => sectionObserver.observe(section));