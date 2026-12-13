document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

   
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  
  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

 
  const typingElement = document.getElementById("typingText");
  const typingPhrases = [
    "siswa dari kelas XIG",
    "anggota informatika man lumajang",
    "Pembelajar yang Antusias"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypingEffect() {
    if (!typingElement) return;

    const currentPhrase = typingPhrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 55 : 95;

    
    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      delay = 350;
    }

    setTimeout(runTypingEffect, delay);
  }

  runTypingEffect();

  
  const revealElements = document.querySelectorAll(".reveal");
  const skillCards = document.querySelectorAll(".skill-card");

  
  function animateSkillBar(card) {
    const targetPercent = Number(card.getAttribute("data-progress")) || 0;
    const fill = card.querySelector(".progress-fill");
    if (fill) {
      fill.style.width = `${targetPercent}%`;
    }
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            if (entry.target.classList.contains("skill-card")) {
              animateSkillBar(entry.target);
            }

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
   
    revealElements.forEach((el) => el.classList.add("is-visible"));
    skillCards.forEach(animateSkillBar);
  }

  
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  function openLightbox(item) {
    const img = item.querySelector("img");
    const caption = item.querySelector(".gallery-caption");
    if (!img || !lightboxModal || !lightboxImage) return;

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = caption ? caption.textContent : img.alt;
    }

    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
    if (lightboxImage) lightboxImage.src = "";
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));

    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightboxModal && lightboxModal.classList.contains("active")) {
      closeLightbox();
    }
  });

  
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});