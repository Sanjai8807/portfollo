// ===========================
// AOS INIT
// ===========================
AOS.init({
  duration: 700,
  once: true,
  offset: 60,
  easing: 'ease-out-cubic'
});

// ===========================
// TYPED.JS
// ===========================
new Typed('#typed-text', {
  strings: ['Full Stack Developer', 'React.js Developer', 'Node.js Developer', 'UI/UX Enthusiast'],
  typeSpeed: 60,
  backSpeed: 35,
  backDelay: 2000,
  loop: true
});

// ===========================
// SWIPER
// ===========================
new Swiper('.testimonial-swiper', {
  loop: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  slidesPerView: 1,
  spaceBetween: 24
});

// ===========================
// STICKY NAV + SCROLLSPY
// ===========================
const navbar = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Scrolled class
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll spy
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) current = section.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// ===========================
// BACK TO TOP
// ===========================
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth'
      });
      // Close mobile menu
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        toggler.click();
      }
    }
  });
});

// ===========================
// ANIMATED PROGRESS BARS
// ===========================
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-bar').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.width = width;
        }, 100);
      });
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
  // Reset bars initially
  card.querySelectorAll('.progress-bar').forEach(bar => {
    bar.dataset.width = bar.style.width;
    bar.style.width = '0%';
  });
  progressObserver.observe(card);
});
