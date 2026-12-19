/* =========================================================
   EDITORIAL PORTFOLIO SCRIPTS — ANJUSHA B S
   Hero Reveals, Scroll Animations, Timeline Progress & Nav
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky Navbar State & Active Section Link Highlighting
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateNavbar() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 150;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const hrefId = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', hrefId === currentId);
    });
  }

  // 4. Mobile Navigation Menu
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  function closeMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  // 5. Intersection Observer for Scroll Reveals & Staggered Project Cards
  const revealEls = document.querySelectorAll('.reveal');
  const staggerEls = document.querySelectorAll('.reveal-stagger');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    staggerEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -45px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const staggerObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(staggerEls).indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.max(index, 0) * 120}ms`;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    staggerEls.forEach((el) => staggerObserver.observe(el));
  }

  // 6. Animated Process Timeline & Scroll Updates
  const timeline = document.getElementById('processTimeline');
  const timelineProgress = document.getElementById('timelineProgress');
  let ticking = false;

  function updateScrollEffects() {
    updateNavbar();

    // Animated vertical progress line in Work Process section
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const totalHeight = rect.height;
      const progressPx = Math.min(Math.max(viewportMid - rect.top, 0), totalHeight);
      const percent = totalHeight > 0 ? (progressPx / totalHeight) * 100 : 0;
      timelineProgress.style.height = `${percent.toFixed(1)}%`;
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Initial sync
  updateScrollEffects();
});
