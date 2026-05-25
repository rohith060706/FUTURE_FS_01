// Main script: loading state, mobile menu, theme, typing text, reveal animations, counters, particles, and form feedback.
const loader = document.getElementById("loader");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const siteHeader = document.getElementById("siteHeader");
const scrollTopButton = document.getElementById("scrollTop");
const typingText = document.getElementById("typingText");
const form = document.querySelector(".contact-form");
const formNote = document.getElementById("formNote");
const profilePhoto = document.querySelector(".profile-image img");
const certModals = {
  infosys: document.getElementById("infosysCertModal"),
  nptel: document.getElementById("nptelCertModal"),
  cisco: document.getElementById("ciscoCertModal"),
  pvpsit: document.getElementById("pvpsitCertModal"),
  lbrce: document.getElementById("lbrceCertModal")
};
const certModalOpenButtons = document.querySelectorAll("[data-open-cert-modal]");

profilePhoto.addEventListener("error", () => {
  profilePhoto.style.display = "none";
});

function openCertModal(type) {
  const certModal = certModals[type];
  if (!certModal) return;
  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCertModal(certModal) {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

certModalOpenButtons.forEach((button) => {
  button.addEventListener("click", () => openCertModal(button.dataset.openCertModal));
});

document.querySelectorAll("[data-close-cert-modal]").forEach((button) => {
  button.addEventListener("click", () => closeCertModal(button.closest(".cert-modal")));
});

Object.values(certModals).forEach((certModal) => {
  certModal.addEventListener("click", (event) => {
    if (event.target === certModal) closeCertModal(certModal);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    Object.values(certModals).forEach((certModal) => {
      if (certModal.classList.contains("open")) closeCertModal(certModal);
    });
  }
});

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 500);
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const icon = navToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

if (localStorage.getItem("portfolio-theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

const words = ["I'm an Aspiring Software Developer", "I'm a Computer Science Student"];
let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.slice(0, letterIndex);

  if (!isDeleting && letterIndex < currentWord.length) {
    letterIndex += 1;
    setTimeout(typeLoop, 95);
    return;
  }

  if (isDeleting && letterIndex > 0) {
    letterIndex -= 1;
    setTimeout(typeLoop, 45);
    return;
  }

  if (!isDeleting) {
    isDeleting = true;
    setTimeout(typeLoop, 1200);
  } else {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeLoop, 250);
  }
}

typeLoop();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const decimals = counter.dataset.target.includes(".") ? counter.dataset.target.split(".")[1].length : 0;
      let current = 0;
      const increment = target / 60;

      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = decimals ? target.toFixed(decimals) : `${target}+`;
          return;
        }
        counter.textContent = decimals ? current.toFixed(decimals) : Math.floor(current);
        requestAnimationFrame(updateCounter);
      };

      updateCounter();
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll(".counter").forEach((counter) => counterObserver.observe(counter));

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateNavigationState() {
  const scrollPosition = window.scrollY + 130;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPosition >= top && scrollPosition < bottom) {
      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });

  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
  scrollTopButton.classList.toggle("visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateNavigationState);
updateNavigationState();

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks! Your message is ready to be connected to a backend service.";
  form.reset();
});

// Lightweight particle background drawn on canvas for a modern tech feel.
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createParticles();
}

function createParticles() {
  const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 14000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.8 + 0.7,
    speedX: (Math.random() - 0.5) * 0.45,
    speedY: (Math.random() - 0.5) * 0.45
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const particleColor = document.body.classList.contains("light-mode")
    ? "rgba(17, 24, 39, 0.38)"
    : "rgba(255, 255, 255, 0.5)";
  const lineColor = document.body.classList.contains("light-mode")
    ? "rgba(45, 212, 191, 0.18)"
    : "rgba(45, 212, 191, 0.18)";

  particles.forEach((particle, index) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
    if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = particleColor;
    ctx.fill();

    for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
      const next = particles[nextIndex];
      const distance = Math.hypot(particle.x - next.x, particle.y - next.y);
      if (distance < 110) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1 - distance / 110;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();
