(() => {
  // Mobile navigation toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });
  }

  // Reusable modal/lightbox controller
  const modal = document.querySelector("[data-modal]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalImage = document.querySelector("[data-modal-image]");
  const modalDescription = document.querySelector("[data-modal-description]");
  const modalMeta = document.querySelector("[data-modal-meta]");
  const modalClose = document.querySelector("[data-modal-close]");
  let lastFocused = null;

  function openModal({ title, image, alt, description, meta }) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title || "";
    if (modalImage) {
      modalImage.src = image || "";
      modalImage.alt = alt || title || "";
      modalImage.hidden = !image;
    }
    if (modalDescription) {
      modalDescription.textContent = description || "";
      modalDescription.hidden = !description;
    }
    if (modalMeta) {
      modalMeta.textContent = meta || "";
      modalMeta.hidden = !meta;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal({
        title: trigger.dataset.title,
        image: trigger.dataset.image,
        alt: trigger.dataset.alt,
        description: trigger.dataset.description,
        meta: trigger.dataset.meta,
      });
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Copy email helper on About/Contact page
  const copyBtn = document.querySelector("[data-copy-email]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copyEmail;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Static mailto contact form handler
  const contactForm = document.querySelector("[data-mailto-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const message = contactForm.querySelector('[name="message"]').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
      const body = encodeURIComponent(
        `Name: ${name}\nReply-To: ${email}\n\n${message}`
      );
      window.location.href = `mailto:nithinsvs@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
