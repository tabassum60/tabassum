document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Sticky navbar shadow on scroll
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile menu toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Animated stat counters
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    };

    requestAnimationFrame(step);
  };

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Program track filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const programCards = document.querySelectorAll(".program-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      programCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      questionBtn.setAttribute("aria-expanded", String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : "0px";
    });
  });

  // Enrollment modal & form
  const enrollModal = document.getElementById("enrollModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openEnrollBtns = document.querySelectorAll(".open-enroll-btn");
  const enrollForm = document.getElementById("enrollForm");
  const toast = document.getElementById("toast");

  let toastTimer = null;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  };

  const openModal = () => {
    enrollModal.classList.add("open");
    enrollModal.setAttribute("aria-hidden", "false");
    document.getElementById("studentName").focus();
  };

  const closeModal = () => {
    enrollModal.classList.remove("open");
    enrollModal.setAttribute("aria-hidden", "true");
  };

  openEnrollBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeModalBtn.addEventListener("click", closeModal);

  enrollModal.addEventListener("click", (e) => {
    if (e.target === enrollModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && enrollModal.classList.contains("open")) {
      closeModal();
    }
  });

  enrollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const contact = document.getElementById("studentEmail").value.trim();
    const program = document.getElementById("programSelect").value;

    if (!name || !contact) {
      showToast("Please enter both your name and email or phone.");
      return;
    }

    closeModal();
    enrollForm.reset();
    showToast(`Thanks, ${name}! Your ${program} inquiry has been received.`);
  });
});
