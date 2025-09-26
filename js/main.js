// Função para enviar mensagem via WhatsApp (ESCOPO GLOBAL)
function enviarWhatsApp(event) {
  event.preventDefault();

  // Pega os valores dos campos
  const nome = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const assunto = document.getElementById("assunto").value;
  const mensagem = document.getElementById("message").value;

  // Formata a mensagem para o WhatsApp
  let texto = `Olá! Gostaria de solicitar um orçamento:\n\n`;
  texto += `Nome: ${nome}\n`;
  texto += `E-mail: ${email}\n`;
  texto += `Assunto: ${assunto}\n\n`;
  texto += `Descrição do Projeto: ${mensagem}`;

  // Codifica a mensagem para URL
  const textoCodedURl = encodeURIComponent(texto);

  // Número do WhatsApp
  const numeroWhatsApp = "554799790495";

  // Cria o link do WhatsApp
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoCodedURl}`;

  // Altera o botão para "Enviando..."
  const submitBtn = document.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML =
    '<i class="fab fa-whatsapp"></i><span>Enviando...</span>';
  submitBtn.disabled = true;

  // Abre o WhatsApp em uma nova aba
  window.open(linkWhatsApp, "_blank");

  // Limpa o formulário e restaura o botão após um breve delay
  setTimeout(() => {
    document.getElementById("contactForm").reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 1000);

  return false;
}

document.addEventListener("DOMContentLoaded", () => {
  // Elementos DOM
  const preloader = document.querySelector(".preloader");
  const header = document.querySelector(".header");
  const navMenu = document.querySelector(".nav-menu");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelectorAll(".nav-link");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const backToTopBtn = document.getElementById("backToTop");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-card");

  // Inicializar Swiper para o portfólio
  const portfolioSwiper = new Swiper(".portfolio-swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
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
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // Inicializar Swiper para os depoimentos
  const testimonialsSwiper = new Swiper(".testimonials-swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 8000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // Remover preloader após carregamento
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hide");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 300);
    }, 500);
  });

  // Alternar menu mobile
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Fechar menu ao clicar em um link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Alternar tema claro/escuro
  themeToggleBtn.addEventListener("click", () => {
    if (document.body.getAttribute("data-theme") === "dark") {
      document.body.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      document.body.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // Verificar tema salvo
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
  }

  // Header fixo ao rolar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Mostrar/ocultar botão "voltar ao topo"
    if (window.scrollY > 500) {
      backToTopBtn.classList.add("active");
    } else {
      backToTopBtn.classList.remove("active");
    }

    // Ativar link de navegação com base na seção visível
    updateActiveNavLink();
  });

  // Voltar ao topo
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Atualizar link ativo no menu
  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 100;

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

  // Filtro de portfólio
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remover classe ativa de todos os botões
      filterBtns.forEach((btn) => btn.classList.remove("active"));
      // Adicionar classe ativa ao botão clicado
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      // Filtrar itens do portfólio
      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 100);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });

      // Atualizar o Swiper após filtrar
      portfolioSwiper.update();
    });
  });

  // Inicialização do formulário
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.setAttribute("onsubmit", "return enviarWhatsApp(event)");
  }

  // Animações ao rolar (Intersection Observer)
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      ".fade-in, .fade-up, .fade-right"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });
  };

  // Adicionar classes de animação aos elementos
  const setupAnimations = () => {
    // Seção Sobre
    document.querySelector(".about-image").classList.add("fade-right");
    document.querySelector(".about-text").classList.add("fade-up");

    // Seção Serviços
    document.querySelectorAll(".service-card").forEach((card, index) => {
      card.classList.add("fade-up");
      card.style.animationDelay = `${index * 0.1}s`;
    });

    // Seção Portfólio
    document.querySelectorAll(".portfolio-card").forEach((item, index) => {
      item.classList.add("fade-in");
      item.style.animationDelay = `${index * 0.1}s`;
    });

    // Seção Depoimentos
    document.querySelectorAll(".testimonial-card").forEach((item, index) => {
      item.classList.add("fade-in");
      item.style.animationDelay = `${index * 0.1}s`;
    });

    // Seção Como eu Trabalho
    document.querySelectorAll(".trabalho-card").forEach((card, index) => {
      card.classList.add("fade-up");
      card.style.animationDelay = `${index * 0.1}s`;
    });

    // Seção Contato
    document.querySelector(".contact-info").classList.add("fade-right");
    document.querySelector(".contact-form").classList.add("fade-up");
  };

  // Inicializar animações
  setupAnimations();
  animateOnScroll();

  // Adicionar estilos CSS para animações
  const addAnimationStyles = () => {
    const style = document.createElement("style");
    style.textContent = `
            .fade-in, .fade-up, .fade-right {
                opacity: 0;
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            .fade-up {
                transform: translateY(30px);
            }
            
            .fade-right {
                transform: translateX(30px);
            }
            
            .fade-in.visible, .fade-up.visible, .fade-right.visible {
                opacity: 1;
                transform: translate(0);
            }
        `;
    document.head.appendChild(style);
  };

  addAnimationStyles();

  // Animação de digitação para o título principal
  const typeWriter = () => {
    const titleElement = document.querySelector(".hero-content h1 span");
    if (!titleElement) return;

    const text = titleElement.textContent;
    titleElement.textContent = "";
    titleElement.style.borderRight = "0.1em solid var(--primary-color)";

    let i = 0;
    const speed = 100; // velocidade da digitação em ms

    function type() {
      if (i < text.length) {
        titleElement.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        // Remover cursor após digitação
        setTimeout(() => {
          titleElement.style.borderRight = "none";
        }, 1000);
      }
    }

    setTimeout(type, 1000);
  };

  // Iniciar animação de digitação após preloader
  setTimeout(typeWriter, 1000);
});
