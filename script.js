
/* ==========================================
   R&R BURGERS
   CINEMATIC INTERACTION ENGINE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const body = document.body;

  /* ==========================================
     01. CINEMATIC LOADER
  ========================================== */

  const loader = document.getElementById("loader");

  body.classList.add("loading");

  let loaderFinished = false;

  function finishLoader() {
    if (loaderFinished) return;

    loaderFinished = true;

    if (loader) {
      loader.classList.add("hidden");
    }

    setTimeout(() => {
      body.classList.remove("loading");
    }, 850);
  }

  window.addEventListener("load", () => {
    setTimeout(finishLoader, 900);
  });

  // Evita que o carregamento fique preso
  setTimeout(finishLoader, 3500);


  /* ==========================================
     02. HEADER ANIMATION
  ========================================== */

  const header = document.getElementById("header");

  function updateHeader() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* ==========================================
     03. MOBILE NAVIGATION
  ========================================== */

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  function closeMenu() {
    if (!menuToggle || !nav) return;

    menuToggle.classList.remove("active");
    nav.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && nav) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", event => {

      const clickedInsideMenu =
        nav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }

    });

  }


  /* ==========================================
     04. SCROLL REVEAL
  ========================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("active");
    });

  }


  /* ==========================================
     05. 3D BURGER EXPERIENCE
  ========================================== */

  const burgerScene = document.getElementById("burgerScene");
  const heroBurger = document.getElementById("heroBurger");
  const hero = document.querySelector(".hero");

  let pointerX = 0;
  let pointerY = 0;
  let scrollProgress = 0;

  const isDesktop =
    window.matchMedia("(pointer: fine)").matches;

  function updateBurgerTransform() {

    if (!heroBurger) return;

    const rotateX = pointerY + (scrollProgress * 10);
    const rotateY = pointerX + (scrollProgress * 16);

    const scale = 1 - (scrollProgress * 0.07);

    heroBurger.style.transform = `
      translateZ(35px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${scale})
    `;

  }

  if (burgerScene && heroBurger && isDesktop) {

    burgerScene.addEventListener("pointermove", event => {

      const rect = burgerScene.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const positionX =
        (event.clientX - centerX) / (rect.width / 2);

      const positionY =
        (event.clientY - centerY) / (rect.height / 2);

      pointerX = positionX * 13;
      pointerY = positionY * -10;

      updateBurgerTransform();

    });

    burgerScene.addEventListener("pointerleave", () => {

      pointerX = 0;
      pointerY = 0;

      updateBurgerTransform();

    });

  }


  /* ==========================================
     06. BURGER SCROLL ANIMATION
  ========================================== */

  function updateBurgerOnScroll() {

    if (!hero || !heroBurger) return;

    const rect = hero.getBoundingClientRect();

    const heroHeight = hero.offsetHeight;

    const progress = Math.min(
      1,
      Math.max(0, -rect.top / heroHeight)
    );

    scrollProgress = progress;

    updateBurgerTransform();

  }


  /* ==========================================
     07. CURSOR GLOW
  ========================================== */

  const cursorGlow = document.querySelector(".cursor-glow");

  if (cursorGlow && isDesktop) {

    window.addEventListener("pointermove", event => {

      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";

      cursorGlow.style.opacity = "1";

    }, {
      passive: true
    });

    document.addEventListener("pointerleave", () => {
      cursorGlow.style.opacity = "0";
    });

  }


  /* ==========================================
     08. SMOOTH SCROLL
  ========================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  /* ==========================================
     09. MENU CARD EFFECTS
  ========================================== */

  const menuCards = document.querySelectorAll(".menu-card");

  menuCards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 100}ms`;

    if (isDesktop) {

      card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 35;
        const rotateY = (x - centerX) / 35;

        card.style.transform = `
          translateY(-8px)
          perspective(900px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
        `;

      });

      card.addEventListener("pointerleave", () => {

        card.style.transform = "";

      });

    }

  });


  /* ==========================================
     10. IMAGE OPTIMIZATION
  ========================================== */

  document.querySelectorAll(".experience-image img, .menu-image img, .about-image img").forEach(img => {

    img.loading = "lazy";
    img.decoding = "async";

  });


  /* ==========================================
     11. SCROLL PERFORMANCE
  ========================================== */

  let scrollScheduled = false;

  window.addEventListener("scroll", () => {

    if (scrollScheduled) return;

    scrollScheduled = true;

    requestAnimationFrame(() => {

      updateBurgerOnScroll();

      scrollScheduled = false;

    });

  }, {
    passive: true
  });

  updateBurgerOnScroll();


  /* ==========================================
     12. PAGE READY
  ========================================== */

  console.log(
    "%c R&R BURGERS ",
    "background:#D71920;color:white;font-size:20px;font-weight:900;padding:12px;"
  );

  console.log(
    "Premium Cinematic Experience carregada."
  );

});
