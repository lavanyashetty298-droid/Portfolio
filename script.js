const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal, .skills-panel, .skills-accordion, .education-summary, .education-item, .info-card, .interest-card, .experience-card, .metric-card, .contact-form");
const typingText = document.getElementById("typing-text");
const skillFills = document.querySelectorAll(".skill-fill");
const progressBar = document.getElementById("scroll-progress");
const statNumbers = document.querySelectorAll(".metric-card h3[data-target]");
const cursorGlow = document.getElementById("cursor-glow");
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");
const skillToggles = document.querySelectorAll(".skill-toggle");

const typingWords = [
  "Web Development",
  "Python Projects",
  "Creative Interfaces",
  "Continuous Learning"
];

let typingWordIndex = 0;
let typingCharIndex = 0;
let isDeleting = false;
let statsAnimated = false;
let skillsAnimated = false;

const runTypingEffect = () => {
  if (!typingText) {
    return;
  }

  const currentWord = typingWords[typingWordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.slice(0, typingCharIndex + 1);
    typingCharIndex += 1;

    if (typingCharIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(runTypingEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, typingCharIndex - 1);
    typingCharIndex -= 1;

    if (typingCharIndex === 0) {
      isDeleting = false;
      typingWordIndex = (typingWordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(runTypingEffect, isDeleting ? 55 : 100);
};

const toggleMenu = () => {
  navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", navLinks.classList.contains("open"));
};

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", toggleMenu);
}

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const updateActiveLink = () => {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.id;
    }
  });

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === `#${currentSectionId}`);
  });
};

const updateScrollProgress = () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};

const animateCount = (element) => {
  const target = Number(element.dataset.target || 0);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 30));

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      element.textContent = `${target}+`;
      clearInterval(timer);
      return;
    }

    element.textContent = `${current}+`;
  }, 40);
};

const revealOnScroll = () => {
  const triggerPoint = window.innerHeight - 70;

  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top < triggerPoint) {
      item.classList.add("visible");
    }
  });

  const skillsSection = document.getElementById("skills");
  if (skillsSection && !skillsAnimated && skillsSection.getBoundingClientRect().top < window.innerHeight - 100) {
    skillFills.forEach((fill) => {
      fill.style.width = fill.dataset.width;
    });
    skillsAnimated = true;
  }

  const metricSection = document.querySelector(".hero-metrics");
  if (metricSection && !statsAnimated && metricSection.getBoundingClientRect().top < window.innerHeight - 60) {
    statNumbers.forEach(animateCount);
    statsAnimated = true;
  }
};

const handleCursorGlow = (event) => {
  if (!cursorGlow || window.innerWidth < 900) {
    return;
  }

  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
};

const handleCursorLeave = () => {
  if (cursorGlow) {
    cursorGlow.style.opacity = "0";
  }
};

const magneticButtons = document.querySelectorAll(".magnetic");
magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${offsetX * 0.08}px, ${offsetY * 0.08}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});

skillToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const detail = toggle.nextElementSibling;
    const isOpen = toggle.classList.contains("active");

    skillToggles.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-expanded", "false");
      const nextPanel = item.nextElementSibling;
      if (nextPanel && nextPanel.classList.contains("skill-detail")) {
        nextPanel.classList.remove("open");
      }
    });

    if (!isOpen && detail && detail.classList.contains("skill-detail")) {
      toggle.classList.add("active");
      toggle.setAttribute("aria-expanded", "true");
      detail.classList.add("open");
    }
  });
});

window.addEventListener("scroll", () => {
  updateActiveLink();
  updateScrollProgress();
  revealOnScroll();
});

window.addEventListener("mousemove", handleCursorGlow);
window.addEventListener("mouseout", handleCursorLeave);
window.addEventListener("load", () => {
  revealOnScroll();
  updateActiveLink();
  updateScrollProgress();
  runTypingEffect();
});

const setError = (id, message) => {
  const target = document.getElementById(`${id}-error`);
  if (target) {
    target.textContent = message;
  }
};

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setError("name", "");
    setError("email", "");
    setError("subject", "");
    setError("message", "");
    successMessage.textContent = "";

    let isValid = true;

    if (!name) {
      setError("name", "Please enter your name.");
      isValid = false;
    }

    if (!email) {
      setError("email", "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setError("email", "Please enter a valid email address.");
      isValid = false;
    }

    if (!subject) {
      setError("subject", "Please enter a subject.");
      isValid = false;
    }

    if (!message) {
      setError("message", "Please enter your message.");
      isValid = false;
    }

    if (!isValid) {
      successMessage.textContent = "Please correct the form and try again.";
      successMessage.style.color = "#b42318";
      return;
    }

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:lavanyamadhu298@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    successMessage.textContent = "Your email app is opening with the message details.";
    successMessage.style.color = "#127445";
    contactForm.reset();
  });
}
