document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  animateSkillBars();
  initExperienceToasts();
  initPdfExport();
  initContactForm();
});

/**
 * Toggle between dark (default) and light themes, persisting choice in localStorage.
 */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  toggleBtn?.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (iconEl && labelEl) {
      const isDark = theme === "dark";
      iconEl.textContent = isDark ? "☀️" : "🌙";
      labelEl.textContent = isDark ? "Light" : "Dark";
    }
  }
}

/**
 * Animate skill progress bars from 0% to their target data-progress value on load.
 */
function animateSkillBars() {
  const bars = document.querySelectorAll(".progress-fill");
  requestAnimationFrame(() => {
    bars.forEach((bar) => {
      const target = bar.getAttribute("data-progress");
      if (target) {
        bar.style.width = `${target}%`;
      }
    });
  });
}

/**
 * Show a bottom-center toast notification when an experience entry is clicked or activated.
 */
function initExperienceToasts() {
  const items = document.querySelectorAll(".experience-item");
  const toastEl = document.getElementById("toast");
  let hideTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");

    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  items.forEach((item) => {
    const trigger = () => {
      const company = item.getAttribute("data-company") || "this company";
      showToast(`Learn more about my role at ${company}.`);
    };

    item.addEventListener("click", trigger);
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger();
      }
    });
  });
}

/**
 * Export the resume content to a downloadable PDF using html2pdf.js.
 */
function initPdfExport() {
  const downloadBtn = document.getElementById("download-pdf");
  const resumeEl = document.getElementById("resume-content");

  downloadBtn?.addEventListener("click", () => {
    if (typeof html2pdf === "undefined" || !resumeEl) {
      alert("PDF generator is still loading. Please try again in a moment.");
      return;
    }

    const options = {
      margin: 0.4,
      filename: "resume-portfolio.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    };

    html2pdf().set(options).from(resumeEl).save();
  });
}

/**
 * Validate the contact form fields (non-empty name, valid email, message >= 10 chars).
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const feedbackEl = document.getElementById("form-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";

    if (!name) {
      setFeedback("Please enter your name.", "error");
      nameInput?.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      setFeedback("Please enter a valid email address.", "error");
      emailInput?.focus();
      return;
    }

    if (message.length < 10) {
      setFeedback("Message must be at least 10 characters long.", "error");
      messageInput?.focus();
      return;
    }

    setFeedback("Message sent successfully! Thank you for reaching out.", "success");
    form.reset();
  });

  function setFeedback(text, type) {
    if (!feedbackEl) return;
    feedbackEl.textContent = text;
    feedbackEl.className = `form-feedback ${type}`;
  }
}
