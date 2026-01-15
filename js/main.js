// ============================================
// JONATHAN RK - PORTFOLIO
// Premium JavaScript Functionality
// ============================================

// WhatsApp Form Handler (Global Scope)
function enviarWhatsApp(event) {
  event.preventDefault();

  // Get form values
  const nome = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const assunto = document.getElementById("assunto").value;
  const mensagem = document.getElementById("message").value;

  // Format message for WhatsApp
  let texto = `🚀 *Nova Solicitação de Projeto*\n\n`;
  texto += `👤 *Nome:* ${nome}\n`;
  texto += `📧 *E-mail:* ${email}\n`;
  texto += `📌 *Assunto:* ${assunto}\n\n`;
  texto += `📝 *Descrição do Projeto:*\n${mensagem}`;

  // Encode message for URL
  const textoCodedURL = encodeURIComponent(texto);

  // WhatsApp number
  const numeroWhatsApp = "554799790495";

  // Create WhatsApp link
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoCodedURL}`;

  // Update button state
  const submitBtn = document.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  submitBtn.disabled = true;

  // Open WhatsApp in new tab
  window.open(linkWhatsApp, "_blank");

  // Reset form after delay
  setTimeout(() => {
    document.getElementById("contactForm").reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 1500);

  return false;
}

// Main Application
document.addEventListener("DOMContentLoaded", () => {
  // ===== DOM ELEMENTS =====
  const preloader = document.querySelector(".preloader");
  const header = document.querySelector(".header");
  const navMenu = document.querySelector(".nav-menu");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelectorAll(".nav-link");

  const backToTopBtn = document.getElementById("backToTop");

  // ===== PRELOADER =====
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hide");
      setTimeout(() => {
        preloader.style.display = "none";
        // Start animations after preloader
        initAnimations();
      }, 500);
    }, 800);
  });

  // ===== SWIPER INITIALIZATION =====
  const portfolioSwiper = new Swiper(".portfolio-swiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // ===== MOBILE MENU =====
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close menu on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });



  // ===== SCROLL EFFECTS =====
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Header scroll effect
    if (scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Back to top button
    if (scrollY > 500) {
      backToTopBtn.classList.add("active");
    } else {
      backToTopBtn.classList.remove("active");
    }

    // Update active nav link
    updateActiveNavLink();
  });

  // Back to top click
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // ===== ACTIVE NAV LINK =====
  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // ===== TYPING EFFECT =====
  function initTypingEffect() {
    const typingElement = document.querySelector(".typing-text");
    if (!typingElement) return;

    const phrases = [
      "React & TypeScript",
      "interfaces modernas",
      "código limpo",
      "experiências incríveis",
      "aplicações performáticas",
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Pause before next phrase
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing after a delay
    setTimeout(type, 1500);
  }

  // ===== COUNTER ANIMATION =====
  function initCounterAnimation() {
    const statNumbers = document.querySelectorAll(".stat-number");
    if (!statNumbers.length) return;

    const observerOptions = {
      threshold: 0.5,
      rootMargin: "0px",
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = parseInt(target.getAttribute("data-target"));
          animateCounter(target, targetValue);
          counterObserver.unobserve(target);
        }
      });
    }, observerOptions);

    statNumbers.forEach((stat) => {
      counterObserver.observe(stat);
    });
  }

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50; // 50 steps
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target + "+";
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current) + "+";
      }
    }, stepTime);
  }

  // ===== SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      ".service-card, .portfolio-card, .about-image, .about-text, .contact-info, .contact-form, .trabalho-card"
    );

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          animationObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach((element, index) => {
      element.classList.add("fade-up");
      element.style.transitionDelay = `${index * 0.1}s`;
      animationObserver.observe(element);
    });
  }

  // ===== FLOATING ICONS ANIMATION =====
  function initFloatingIcons() {
    const floatingIcons = document.querySelectorAll(".floating-icon");
    
    floatingIcons.forEach((icon, index) => {
      // Random initial delay
      icon.style.animationDelay = `${index * 1.5}s`;
    });
  }

  // ===== PARALLAX EFFECT (subtle) =====
  function initParallax() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        const parallaxElements = hero.querySelectorAll(".floating-icon");
        parallaxElements.forEach((el, index) => {
          const speed = 0.1 + index * 0.05;
          el.style.transform = `translateY(${scrollY * speed}px)`;
        });
      }
    });
  }

  // ===== SMOOTH REVEAL FOR SECTIONS =====
  function initSectionReveal() {
    const sections = document.querySelectorAll(".section");
    
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // ===== INITIALIZE ALL ANIMATIONS =====
  function initAnimations() {
    initTypingEffect();
    initCounterAnimation();
    initScrollAnimations();
    initFloatingIcons();
    initParallax();
    initSectionReveal();
  }

  // ===== FORM VALIDATION ENHANCEMENT =====
  const formInputs = document.querySelectorAll(".form-group input, .form-group textarea");
  
  formInputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.parentElement.classList.add("focused");
    });
    
    input.addEventListener("blur", () => {
      if (!input.value) {
        input.parentElement.classList.remove("focused");
      }
    });
    
    // Add validation styling
    input.addEventListener("input", () => {
      if (input.validity.valid && input.value) {
        input.style.borderColor = "#10b981"; // Success green
      } else if (!input.validity.valid && input.value) {
        input.style.borderColor = "#ef4444"; // Error red
      } else {
        input.style.borderColor = ""; // Reset to default
      }
    });
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // ===== LAZY LOADING FOR IMAGES =====
  function initLazyLoading() {
    const images = document.querySelectorAll("img[data-src]");
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => {
      imageObserver.observe(img);
    });
  }

  initLazyLoading();

  // ===== KEYBOARD NAVIGATION =====
  document.addEventListener("keydown", (e) => {
    // ESC closes mobile menu
    if (e.key === "Escape") {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });

  // ===== PERFORMANCE: Debounce scroll events =====
  let scrollTimeout;
  const originalScrollHandler = window.onscroll;
  
  window.addEventListener("scroll", () => {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
      // Scroll handling is already optimized above
    });
  });
  // ===== DRAGGABLE ICONS =====
  function initDraggableIcons() {
    const icons = document.querySelectorAll(".tech-icon");

    icons.forEach((icon) => {
      let isDragging = false;
      let startX, startY, initialLeft, initialTop;

      const onStart = (e) => {
        // Prevent default only for mouse events to avoid blocking scroll on touch
        if (e.type === "mousedown") e.preventDefault();
        
        isDragging = true;
        icon.classList.add("is-dragging");

        const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

        startX = clientX;
        startY = clientY;

        const rect = icon.getBoundingClientRect();
        const parentRect = icon.offsetParent.getBoundingClientRect();
        
        initialLeft = rect.left - parentRect.left;
        initialTop = rect.top - parentRect.top;

        document.addEventListener(e.type.includes("touch") ? "touchmove" : "mousemove", onMove, { passive: false });
        document.addEventListener(e.type.includes("touch") ? "touchend" : "mouseup", onEnd);
      };

      const onMove = (e) => {
        if (!isDragging) return;
        
        // Prevent scroll when dragging on touch devices
        if (e.cancelable) e.preventDefault();

        const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - startX;
        const deltaY = clientY - startY;

        icon.style.left = `${initialLeft + deltaX}px`;
        icon.style.top = `${initialTop + deltaY}px`;
      };

      const onEnd = () => {
        isDragging = false;
        icon.classList.remove("is-dragging");

        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onEnd);
        document.removeEventListener("touchmove", onMove);
        document.removeEventListener("touchend", onEnd);
      };

      icon.addEventListener("mousedown", onStart);
      icon.addEventListener("touchstart", onStart, { passive: true });
    });
  }

  initDraggableIcons();
});

// ===== ADD DYNAMIC STYLES =====
const dynamicStyles = document.createElement("style");
dynamicStyles.textContent = `
  /* Section visibility animation */
  .section {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  
  .section.section-visible {
    opacity: 1;
    transform: translateY(0);
  }
  
  /* Form group focus state */
  .form-group.focused label {
    color: var(--primary);
  }
  
  /* Hero sections never hidden */
  .hero {
    opacity: 1 !important;
    transform: none !important;
  }
`;
document.head.appendChild(dynamicStyles);
