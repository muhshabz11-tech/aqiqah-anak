async function tampilkanNamaTamu() {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  let namaTamu = "Tamu Undangan";

  if (token) {
    try {
      const response = await fetch('api/get_tamu.php?token=' + token);
      const result = await response.json();
      
      if (result.status === 'success') {
        namaTamu = result.nama;
      }
    } catch (e) {}
  }
  
  const namaElement = document.getElementById('guest-name') || document.getElementById('nama-tamu-placeholder');
  if (namaElement) {
    namaElement.innerText = namaTamu;
    namaElement.style.fontStyle = 'normal';
  }
}

tampilkanNamaTamu();

document.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var target = document.getElementById(btn.getAttribute('data-scroll-to'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

var revealEls = document.querySelectorAll('.reveal');
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(function (el) { observer.observe(el); });

(function () {
  var grid = document.getElementById('qr-grid');
  if (!grid) return;
  var pattern = [
    1,1,1,1,1,1,1,0,1,0,
    1,0,0,0,0,0,1,0,1,1,
    1,0,1,1,1,0,1,0,0,1,
    1,0,1,1,1,0,1,0,1,0,
    1,0,1,1,1,0,1,1,0,1,
    1,0,0,0,0,0,1,0,1,1,
    1,1,1,1,1,1,1,0,1,0,
    0,0,0,0,0,0,0,1,0,1,
    1,0,1,1,0,1,1,0,1,1,
    0,1,0,1,1,0,1,1,0,1
  ];
  var frag = document.createDocumentFragment();
  pattern.forEach(function (bit) {
    var px = document.createElement('div');
    px.className = bit ? 'qr-pixel' : 'qr-pixel qr-pixel--off';
    frag.appendChild(px);
  });
  grid.appendChild(frag);
})();

(function () {
  var sections = document.querySelectorAll('[data-route]');
  var ioRoute = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio > 0.3) {
        var route = e.target.getAttribute('data-route');
        history.replaceState(null, '', '#' + route);
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(function (s) { ioRoute.observe(s); });
})();

(function () {
  if (typeof gsap !== "undefined") {
    gsap.set(".hero__photo-wrapper", { visibility: "visible" });
    gsap.fromTo(".hero__photo-wrapper", 
      {
        opacity: 0,
        scale: 0.4,
        rotation: -15 
      }, 
      {
        opacity: 1,
        scale: 1,
        rotation: 0, 
        duration: 1.5,
        ease: "back.out(1.7)", 
        delay: 0.3 
      }
    );
  }
})();

(function () {
  const hamburger = document.getElementById('hamburger-btn');
  const overlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const views = document.querySelectorAll('.page-view');
  const loadedScripts = {};

  if (hamburger && overlay) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('active');
      overlay.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        overlay.classList.remove('active');
      });
    });
  }

  function router() {
    let hash = window.location.hash || '#home';
    let viewId = 'view-' + hash.replace('#', '');
    let targetView = document.getElementById(viewId);
    
    views.forEach(view => view.classList.remove('active'));
    
    if (targetView) {
      targetView.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      loadRouteScript(hash);
    } else {
      const homeView = document.getElementById('view-home');
      if (homeView) homeView.classList.add('active');
    }
  }

  function loadRouteScript(hash) {
    const routes = {
      '#galeri': 'galeri.js',
      '#booking': 'booking.js',
      '#prayer': 'prayer.js'
    };

    const scriptSrc = routes[hash];
    
    if (scriptSrc && !loadedScripts[scriptSrc]) {
      const script = document.createElement('script');
      script.src = scriptSrc;
      script.defer = true;
      document.body.appendChild(script);
      
      loadedScripts[scriptSrc] = true;
    }
  }

  window.addEventListener('hashchange', router);
  window.addEventListener('load', router);
})();

(function initBGM() {
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  if (!audio || !musicBtn) return;

  let hasStarted = false;
  let isPlaying = false;

  const playMusic = () => {
    audio.play().then(() => {
      isPlaying = true;
      musicBtn.classList.remove('paused');
      musicBtn.classList.add('playing');
    }).catch((err) => {});
  };

  const pauseMusic = () => {
    audio.pause();
    isPlaying = false;
    musicBtn.classList.remove('playing');
    musicBtn.classList.add('paused');
  };

  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    hasStarted = true;
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  const startOnInteraction = () => {
    if (!hasStarted) {
      playMusic();
      hasStarted = true;
      document.body.removeEventListener('click', startOnInteraction);
      document.body.removeEventListener('touchstart', startOnInteraction);
      window.removeEventListener('scroll', startOnInteraction);
    }
  };

  document.body.addEventListener('click', startOnInteraction, { once: true });
  document.body.addEventListener('touchstart', startOnInteraction, { once: true, passive: true });
  window.addEventListener('scroll', startOnInteraction, { once: true, passive: true });
  
  musicBtn.classList.remove('playing');
  musicBtn.classList.add('paused');
})();
(function initFamilySlideshow() {
  const wrappers = document.querySelectorAll('.foto-keluarga-wrapper');
  wrappers.forEach(wrapper => {
    let slides = wrapper.querySelectorAll('.slide');
    let currentIndex = 0;
    if (slides.length <= 1) return; // Abaikan jika foto hanya 1 atau tidak ada
    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 2000);
  });
})();