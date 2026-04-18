document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  const DOM = {
    sidebar: document.querySelector(".sidebar"),
    menuBtn: document.querySelector(".topbar__menu-button"),
    views: document.querySelectorAll(".view"),
    navLinks: document.querySelectorAll(".sidebar__link"),
    modal: document.getElementById("comment-detail-modal"),
    modalCloseBtn: document.querySelector(".modal__close"),
    modalBackdrop: document.querySelector(".modal__backdrop"),
    appMain: document.getElementById("app")
  };

  let isMobileMenuOpen = false;

  function init() {
    setupEventListeners();
    setupScrollAnimations();
    handleRouteSwitch();
    
    if (window.innerWidth < 768 && DOM.sidebar) {
      gsap.set(DOM.sidebar, { y: "100%" });
    }
  }

  function setupEventListeners() {
    window.addEventListener("hashchange", handleRouteSwitch);

    if (DOM.menuBtn) {
      DOM.menuBtn.addEventListener("click", toggleMobileMenu);
    }

    DOM.navLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768 && isMobileMenuOpen) {
          toggleMobileMenu();
        }
      });
    });

    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest(".comment-item__action");
      if (actionBtn) openModal();
    });

    if (DOM.modalCloseBtn) {
      DOM.modalCloseBtn.addEventListener("click", closeModal);
    }

    if (DOM.modalBackdrop) {
      DOM.modalBackdrop.addEventListener("click", closeModal);
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth >= 768 && DOM.sidebar) {
          gsap.set(DOM.sidebar, { clearProps: "all" });
          isMobileMenuOpen = false;
        } else if (window.innerWidth < 768 && !isMobileMenuOpen) {
          gsap.set(DOM.sidebar, { y: "100%" });
        }
      }, 150);
    });
  }

  function handleRouteSwitch() {
    const hash = window.location.hash || "#dashboard";
    const targetViewId = `${hash.replace("#", "")}-view`;
    const targetView = document.getElementById(targetViewId);

    if (!targetView) return;

    DOM.views.forEach(view => {
      if (view.id !== targetViewId) {
        view.style.display = "none";
      }
    });

    targetView.style.display = "block";
    animateViewIn(targetView);
  }

  function animateViewIn(view) {
    const header = view.querySelector(".view__header");
    const cards = view.querySelectorAll(".stat-card");
    const panels = view.querySelectorAll(".panel");
    const charts = view.querySelectorAll(".chart");
    const listItems = view.querySelectorAll(".comment-item, .finance-item");

    const tl = gsap.timeline();

    if (header) {
      tl.fromTo(header,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    }

    if (cards.length) {
      tl.fromTo(cards,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(1.2)" },
        "-=0.2"
      );
    }

    if (panels.length) {
      tl.fromTo(panels,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
        "-=0.3"
      );
    }

    if (charts.length) {
      gsap.fromTo(charts,
        { opacity: 0, scaleY: 0.9, transformOrigin: "bottom center" },
        { opacity: 1, scaleY: 1, duration: 0.6, ease: "power3.out", delay: 0.3 }
      );
    }

    if (listItems.length) {
      gsap.fromTo(listItems,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: "power2.out", delay: 0.2 }
      );
    }
  }

  function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    
    if (isMobileMenuOpen) {
      gsap.to(DOM.sidebar, {
        y: "0%",
        duration: 0.4,
        ease: "power3.out"
      });
    } else {
      gsap.to(DOM.sidebar, {
        y: "100%",
        duration: 0.3,
        ease: "power2.in"
      });
    }
  }

  function openModal() {
    if (!DOM.modal) return;
    
    DOM.modal.hidden = false;
    
    const tl = gsap.timeline();
    
    tl.fromTo(".modal__backdrop",
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    )
    .fromTo(".modal__content",
      { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.4)" },
      "-=0.2"
    );
  }

  function closeModal() {
    if (!DOM.modal) return;

    const tl = gsap.timeline({
      onComplete: () => {
        DOM.modal.hidden = true;
      }
    });

    tl.to(".modal__content", {
      opacity: 0,
      scale: 0.95,
      y: 10,
      duration: 0.2,
      ease: "power2.in"
    })
    .to(".modal__backdrop", {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in"
    }, "-=0.1");
  }

  function setupScrollAnimations() {
    if (typeof ScrollTrigger === "undefined") return;

    const panels = document.querySelectorAll(".panel");
    
    panels.forEach(panel => {
      gsap.fromTo(panel,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 95%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }

  window.addEventListener("load", init);
});