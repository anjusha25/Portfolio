/* =========================================================
   EDITORIAL PORTFOLIO SCRIPTS — ANJUSHA B S
   Scroll-Scrubbed Cinematic Engine, Reveals, Timeline & Nav
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  let prefersReducedMotion = reducedMotionQuery.matches;
  let hasFinePointer = finePointerQuery.matches;

  if (!prefersReducedMotion) {
    root.classList.add('js-motion');
  }

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const lerp = (start, end, factor) => start + (end - start) * factor;

  // -------------------------------------------------------
  // 1. Dynamic Footer Year
  // -------------------------------------------------------
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------
  // 2. Sticky Navbar & Active Section Highlighting
  // -------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const ambientGlow = document.querySelector('.ambient-glow');

  function updateNavbar(scrollY) {
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    let currentId = '';
    const nearBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

    if (nearBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].getAttribute('id') || '';
    } else {
      sections.forEach((section) => {
        const top = section.offsetTop - 160;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentId = section.getAttribute('id') || '';
        }
      });
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const hrefId = href.replace('#', '');
      link.classList.toggle('active', hrefId !== '' && hrefId === currentId);
    });
  }

  // -------------------------------------------------------
  // 3. Mobile Navigation Menu
  // -------------------------------------------------------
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

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // -------------------------------------------------------
  // 4. IntersectionObserver Scroll Reveals & Staggers
  // -------------------------------------------------------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const staggerEls = Array.from(document.querySelectorAll('.reveal-stagger'));
  const skillsContainer = document.querySelector('.skills-tags');
  const skillTags = Array.from(document.querySelectorAll('.skill-tag'));
  const contactList = document.querySelector('.contact-links');
  const contactRows = Array.from(document.querySelectorAll('.contact-row'));
  const zivoraCard = document.querySelector('.project-card-zivora');
  const zivoraTags = zivoraCard
    ? Array.from(zivoraCard.querySelectorAll('.project-tags span'))
    : [];

  function revealAllImmediately() {
    revealEls.forEach((el) => el.classList.add('visible'));
    staggerEls.forEach((el) => el.classList.add('visible'));
    skillTags.forEach((tag) => tag.classList.add('in-view'));
    contactRows.forEach((row) => row.classList.add('in-view'));
    zivoraTags.forEach((tag) => tag.classList.add('tag-visible'));
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealAllImmediately();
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const staggerObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = staggerEls.indexOf(entry.target);
            const delay = Math.max(index, 0) * 140;
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('visible');
            window.setTimeout(() => {
              entry.target.style.transitionDelay = '';
            }, delay + 850);

            if (entry.target === zivoraCard && zivoraTags.length > 0) {
              zivoraTags.forEach((tag, tagIdx) => {
                const tagDelay = delay + 220 + tagIdx * 55;
                tag.style.transitionDelay = `${tagDelay}ms`;
                tag.classList.add('tag-visible');
                window.setTimeout(() => {
                  tag.style.transitionDelay = '';
                }, tagDelay + 550);
              });
            }

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    staggerEls.forEach((el) => staggerObserver.observe(el));

    if (skillsContainer && skillTags.length > 0) {
      const skillsObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              skillTags.forEach((tag, idx) => {
                const delay = idx * 45;
                tag.style.transitionDelay = `${delay}ms`;
                tag.classList.add('in-view');
                window.setTimeout(() => {
                  tag.style.transitionDelay = '';
                }, delay + 620);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18, rootMargin: '0px 0px -30px 0px' }
      );
      skillsObserver.observe(skillsContainer);
    }

    if (contactList && contactRows.length > 0) {
      const contactObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              contactRows.forEach((row, idx) => {
                const delay = idx * 75;
                row.style.transitionDelay = `${delay}ms`;
                row.classList.add('in-view');
                window.setTimeout(() => {
                  row.style.transitionDelay = '';
                }, delay + 620);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
      );
      contactObserver.observe(contactList);
    }
  }

  // -------------------------------------------------------
  // 5. Scroll-Scrubbed Quote Word Preparation
  // -------------------------------------------------------
  const quotePanel = document.querySelector('.quote-panel');
  const quoteTextEl = document.querySelector('.quote-text');
  const quoteMarkEl = document.querySelector('.quote-mark');
  const quoteRuleEl = document.querySelector('.quote-rule');
  let quoteWords = [];

  if (quoteTextEl && !prefersReducedMotion) {
    const rawText = quoteTextEl.textContent.trim().replace(/\s+/g, ' ');
    quoteTextEl.setAttribute('aria-label', rawText);
    const words = rawText.split(' ');
    const fragment = document.createDocumentFragment();

    words.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'quote-word';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      fragment.appendChild(span);
      if (idx < words.length - 1) {
        fragment.appendChild(document.createTextNode(' '));
      }
      quoteWords.push(span);
    });

    quoteTextEl.textContent = '';
    quoteTextEl.appendChild(fragment);
  }

  // -------------------------------------------------------
  // 6. Interactive Spotlight & Magnetic Buttons (Desktop)
  // -------------------------------------------------------
  const spotlightCards = Array.from(
    document.querySelectorAll('.project-card, .edu-item, .process-step, a.contact-row')
  );

  spotlightCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });

  const magneticEls = Array.from(document.querySelectorAll('.btn, .nav-link-accent'));
  magneticEls.forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--mag-x', `${(relX * 9).toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${(relY * 7).toFixed(2)}px`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });

  // -------------------------------------------------------
  // 7. Hero Portrait 3D Studio Tilt & Pointer Tracking
  // -------------------------------------------------------
  const heroSection = document.getElementById('hero');
  const heroCopy = document.querySelector('.hero-copy');
  const portraitFrame = document.querySelector('.portrait-frame');
  const portraitImg = document.querySelector('.portrait-img');

  const pointer = {
    normX: 0,
    normY: 0,
    smoothX: 0,
    smoothY: 0,
  };

  const portraitTilt = {
    active: false,
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    targetSheenX: 76,
    targetSheenY: 22,
    currentSheenX: 76,
    currentSheenY: 22,
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      pointer.normX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.normY = (event.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  if (portraitFrame) {
    portraitFrame.addEventListener('pointerenter', () => {
      if (!hasFinePointer || prefersReducedMotion || window.innerWidth <= 820) return;
      portraitTilt.active = true;
    });

    portraitFrame.addEventListener('pointermove', (event) => {
      if (!hasFinePointer || prefersReducedMotion || window.innerWidth <= 820) return;
      const rect = portraitFrame.getBoundingClientRect();
      const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      portraitTilt.targetY = (px - 0.5) * 8.5;
      portraitTilt.targetX = (0.5 - py) * 7.5;
      portraitTilt.targetSheenX = px * 100;
      portraitTilt.targetSheenY = py * 100;
    });

    portraitFrame.addEventListener('pointerleave', () => {
      portraitTilt.active = false;
      portraitTilt.targetX = 0;
      portraitTilt.targetY = 0;
    });
  }

  // Zivora Project Card Gentle 3D Perspective Tilt (Desktop Fine Pointer)
  const zivoraTilt = {
    active: false,
    targetX: 0,
    targetY: 0,
    targetLift: 0,
    currentX: 0,
    currentY: 0,
    currentLift: 0,
  };

  if (zivoraCard) {
    zivoraCard.addEventListener('pointerenter', () => {
      if (!hasFinePointer || prefersReducedMotion || window.innerWidth <= 820) return;
      zivoraTilt.active = true;
      zivoraTilt.targetLift = -7;
    });

    zivoraCard.addEventListener('pointermove', (event) => {
      if (!hasFinePointer || prefersReducedMotion || window.innerWidth <= 820) return;
      const rect = zivoraCard.getBoundingClientRect();
      const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      zivoraTilt.targetY = (px - 0.5) * 9.0;
      zivoraTilt.targetX = (0.5 - py) * 7.5;
    });

    zivoraCard.addEventListener('pointerleave', () => {
      zivoraTilt.active = false;
      zivoraTilt.targetX = 0;
      zivoraTilt.targetY = 0;
      zivoraTilt.targetLift = 0;
    });
  }

  // -------------------------------------------------------
  // 8. Fixed Scroll-Scrubbed Cinematic Canvas Backdrop
  // -------------------------------------------------------
  const canvas = document.getElementById('cinematicCanvas');
  const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;

  // Choreographed studio lighting keyframes mapped to scroll progress [0..1]
  const stageKeyframes = [
    { p: 0.0, lx: 0.74, ly: 0.44, rx: 0.16, ry: 0.22, cx: 0.72, cy: 0.48, scale: 1.0 },
    { p: 0.24, lx: 0.28, ly: 0.5, rx: 0.82, ry: 0.34, cx: 0.32, cy: 0.52, scale: 1.12 },
    { p: 0.48, lx: 0.68, ly: 0.46, rx: 0.22, ry: 0.62, cx: 0.64, cy: 0.48, scale: 0.96 },
    { p: 0.7, lx: 0.24, ly: 0.5, rx: 0.8, ry: 0.52, cx: 0.28, cy: 0.5, scale: 1.08 },
    { p: 0.86, lx: 0.5, ly: 0.48, rx: 0.5, ry: 0.48, cx: 0.5, cy: 0.48, scale: 1.18 },
    { p: 1.0, lx: 0.72, ly: 0.5, rx: 0.24, ry: 0.42, cx: 0.68, cy: 0.5, scale: 1.02 },
  ];

  function sampleStage(progress) {
    const p = clamp(progress, 0, 1);
    for (let i = 0; i < stageKeyframes.length - 1; i += 1) {
      const a = stageKeyframes[i];
      const b = stageKeyframes[i + 1];
      if (p >= a.p && p <= b.p) {
        const rawT = (p - a.p) / (b.p - a.p || 1);
        const t = rawT * rawT * (3 - 2 * rawT); // smoothstep
        return {
          lx: lerp(a.lx, b.lx, t),
          ly: lerp(a.ly, b.ly, t),
          rx: lerp(a.rx, b.rx, t),
          ry: lerp(a.ry, b.ry, t),
          cx: lerp(a.cx, b.cx, t),
          cy: lerp(a.cy, b.cy, t),
          scale: lerp(a.scale, b.scale, t),
        };
      }
    }
    return stageKeyframes[stageKeyframes.length - 1];
  }

  let canvasWidth = window.innerWidth;
  let canvasHeight = window.innerHeight;
  let particles = [];

  function createParticles(width, height) {
    const count = width < 768 ? 18 : 34;
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const depth = 0.35 + ((i * 37) % 100) / 150; // deterministic spread in [0.35..1.01]
      const isCrimson = i % 3 !== 0;
      list.push({
        x: ((i * 197.3) % 100) / 100 * width,
        y: ((i * 83.7) % 100) / 100 * height,
        depth,
        radius: (isCrimson ? 1.05 : 0.85) + depth * 1.1,
        speedY: 4 + depth * 9,
        driftPhase: i * 1.37,
        isCrimson,
        alpha: (isCrimson ? 0.24 : 0.14) * depth,
      });
    }
    return list;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = createParticles(canvasWidth, canvasHeight);
  }

  function drawCanvas(progress, velocity, timeSec, dt) {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;
    const minDim = Math.min(w, h);
    const stage = sampleStage(progress);

    ctx.clearRect(0, 0, w, h);

    // 1. Choreographed dual volumetric crimson studio lights
    const pxOffset = pointer.smoothX * (w < 768 ? 0 : 28);
    const pyOffset = pointer.smoothY * (w < 768 ? 0 : 20);

    const light1X = stage.lx * w + pxOffset;
    const light1Y = stage.ly * h + pyOffset;
    const light1R = Math.max(w * 0.44, 340);

    const grad1 = ctx.createRadialGradient(light1X, light1Y, 0, light1X, light1Y, light1R);
    grad1.addColorStop(0, 'rgba(215, 25, 32, 0.14)');
    grad1.addColorStop(0.45, 'rgba(139, 0, 0, 0.06)');
    grad1.addColorStop(1, 'rgba(8, 8, 8, 0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, w, h);

    const light2X = stage.rx * w - pxOffset * 0.6;
    const light2Y = stage.ry * h - pyOffset * 0.6;
    const light2R = Math.max(w * 0.34, 260);

    const grad2 = ctx.createRadialGradient(light2X, light2Y, 0, light2X, light2Y, light2R);
    grad2.addColorStop(0, 'rgba(139, 0, 0, 0.11)');
    grad2.addColorStop(0.55, 'rgba(79, 0, 0, 0.035)');
    grad2.addColorStop(1, 'rgba(8, 8, 8, 0)');
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle architectural editorial hairline vertical rails
    const gridShift = Math.sin(progress * Math.PI * 1.5) * 18;
    const cols = w < 768 ? 3 : 5;
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i += 1) {
      const gx = (w / cols) * i + gridShift * (i % 2 === 0 ? 0.5 : -0.5);
      ctx.strokeStyle =
        i === Math.floor(cols / 2)
          ? 'rgba(215, 25, 32, 0.055)'
          : 'rgba(255, 255, 255, 0.022)';
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }

    // 3. Scroll-scrubbed 3D perspective architectural rings
    const centerX = stage.cx * w + pxOffset * 0.45;
    const centerY = stage.cy * h + pyOffset * 0.35;
    const baseRadius = minDim * (w < 768 ? 0.36 : 0.31) * stage.scale;

    const rings = [
      {
        r: baseRadius * 1.18,
        tilt: 0.46 + Math.sin(progress * Math.PI * 2.2) * 0.18,
        rot: progress * Math.PI * 1.45 - 0.35 + pointer.smoothX * 0.08,
        color: 'rgba(215, 25, 32, 0.13)',
        accentArc: true,
        ticks: 24,
      },
      {
        r: baseRadius * 0.86,
        tilt: 0.62 + Math.cos(progress * Math.PI * 2.0) * 0.16,
        rot: -progress * Math.PI * 1.15 + 0.65 - pointer.smoothY * 0.06,
        color: 'rgba(255, 255, 255, 0.055)',
        accentArc: false,
        ticks: 0,
      },
      {
        r: baseRadius * 0.56,
        tilt: 0.38 + Math.sin(progress * Math.PI * 3.0 + 1.2) * 0.15,
        rot: progress * Math.PI * 2.1 + 1.1,
        color: 'rgba(215, 25, 32, 0.09)',
        accentArc: true,
        ticks: 0,
      },
    ];

    rings.forEach((ring, idx) => {
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(ring.rot);

      // Base orbital ellipse
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.r, ring.r * ring.tilt, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = idx === 0 ? 1.1 : 0.85;
      ctx.stroke();

      // Highlighted crimson arc segment scrubbed by scroll
      if (ring.accentArc) {
        const arcStart = progress * Math.PI * (idx === 0 ? 4.2 : -3.4) + timeSec * 0.12;
        const arcLength = Math.PI * (idx === 0 ? 0.36 : 0.28);
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.r, ring.r * ring.tilt, 0, arcStart, arcStart + arcLength);
        ctx.strokeStyle = idx === 0 ? 'rgba(215, 25, 32, 0.42)' : 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = idx === 0 ? 1.6 : 1.1;
        ctx.stroke();

        // Luminous node traveling along the scrubbed arc head
        const headX = Math.cos(arcStart + arcLength) * ring.r;
        const headY = Math.sin(arcStart + arcLength) * ring.r * ring.tilt;
        ctx.beginPath();
        ctx.arc(headX, headY, idx === 0 ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? 'rgba(215, 25, 32, 0.82)' : 'rgba(255, 255, 255, 0.38)';
        ctx.fill();
      }

      // Precision architectural degree ticks on outer ring
      if (ring.ticks > 0) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
        ctx.lineWidth = 0.8;
        for (let t = 0; t < ring.ticks; t += 1) {
          const angle = (t / ring.ticks) * Math.PI * 2;
          const x1 = Math.cos(angle) * (ring.r - 4);
          const y1 = Math.sin(angle) * (ring.r - 4) * ring.tilt;
          const x2 = Math.cos(angle) * (ring.r + 4);
          const y2 = Math.sin(angle) * (ring.r + 4) * ring.tilt;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      ctx.restore();
    });

    // 4. Minimal depth embers reacting to scroll momentum
    const velocityPush = clamp(velocity * 0.08, -14, 14);
    for (let i = 0; i < particles.length; i += 1) {
      const pt = particles[i];
      if (!prefersReducedMotion) {
        pt.y -= (pt.speedY * dt + velocityPush * pt.depth);
        pt.x += Math.sin(timeSec * 0.55 + pt.driftPhase) * 4 * dt * pt.depth;

        if (pt.y < -12) pt.y = h + 12;
        if (pt.y > h + 12) pt.y = -12;
        if (pt.x < -12) pt.x = w + 12;
        if (pt.x > w + 12) pt.x = -12;
      }

      const drawX = pt.x + pxOffset * 0.25 * pt.depth;
      const drawY = pt.y + pyOffset * 0.25 * pt.depth;

      ctx.beginPath();
      ctx.arc(drawX, drawY, pt.radius, 0, Math.PI * 2);
      ctx.fillStyle = pt.isCrimson
        ? `rgba(215, 25, 32, ${pt.alpha.toFixed(3)})`
        : `rgba(255, 255, 255, ${pt.alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  resizeCanvas();

  // -------------------------------------------------------
  // 9. Scroll-Scrubbed Section Controllers
  // -------------------------------------------------------
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const timeline = document.getElementById('processTimeline');
  const timelineProgress = document.getElementById('timelineProgress');
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  const workspaceFrame = document.querySelector('.workspace-frame');

  function updateScrollDrivenDOM(smoothY, rawY, progress, dt) {
    const vh = window.innerHeight || 1;
    const isCompact = window.innerWidth <= 820;
    const scrollDelta = rawY - smoothY;

    // A. Navbar scroll progress bar & ambient glow drift
    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (ambientGlow && !prefersReducedMotion) {
      const gx = -progress * 90 + pointer.smoothX * 18;
      const gy = progress * 60 + pointer.smoothY * 14;
      ambientGlow.style.setProperty('--ambient-x', `${gx.toFixed(1)}px`);
      ambientGlow.style.setProperty('--ambient-y', `${gy.toFixed(1)}px`);
    }

    // B. Hero scroll-scrubbed camera & studio portrait lighting
    if (heroSection && !prefersReducedMotion) {
      const rect = heroSection.getBoundingClientRect();
      const virtualTop = rect.top + scrollDelta;
      const heroSpan = Math.max(rect.height * 0.85, 360);
      const heroProgress = clamp(-virtualTop / heroSpan, 0, 1);

      if (heroCopy) {
        const copyShift = isCompact ? -heroProgress * 20 : -heroProgress * 42;
        const copyOpacity = isCompact ? 1 - heroProgress * 0.3 : 1 - heroProgress * 0.72;
        heroCopy.style.setProperty('--hero-copy-y', `${copyShift.toFixed(2)}px`);
        heroCopy.style.setProperty('--hero-copy-opacity', copyOpacity.toFixed(3));
      }

      if (portraitFrame) {
        const tiltDamp = 1 - Math.exp(-8 * dt);
        const scrollTiltX = isCompact ? 0 : heroProgress * 4.2;
        const scrollTiltY = isCompact ? 0 : -heroProgress * 5.0;

        const targetX = portraitTilt.active ? portraitTilt.targetX : scrollTiltX;
        const targetY = portraitTilt.active ? portraitTilt.targetY : scrollTiltY;
        const targetSheenX = portraitTilt.active
          ? portraitTilt.targetSheenX
          : 76 - heroProgress * 56;
        const targetSheenY = portraitTilt.active
          ? portraitTilt.targetSheenY
          : 22 + heroProgress * 52;

        portraitTilt.currentX = lerp(portraitTilt.currentX, targetX, tiltDamp);
        portraitTilt.currentY = lerp(portraitTilt.currentY, targetY, tiltDamp);
        portraitTilt.currentSheenX = lerp(portraitTilt.currentSheenX, targetSheenX, tiltDamp);
        portraitTilt.currentSheenY = lerp(portraitTilt.currentSheenY, targetSheenY, tiltDamp);

        const pShift = isCompact ? heroProgress * 14 : heroProgress * 30;
        const pScale = isCompact ? 1 + heroProgress * 0.02 : 1 + heroProgress * 0.045;

        portraitFrame.style.setProperty('--portrait-y', `${pShift.toFixed(2)}px`);
        portraitFrame.style.setProperty('--portrait-scale', pScale.toFixed(4));
        portraitFrame.style.setProperty('--tilt-x', `${portraitTilt.currentX.toFixed(2)}deg`);
        portraitFrame.style.setProperty('--tilt-y', `${portraitTilt.currentY.toFixed(2)}deg`);
        portraitFrame.style.setProperty('--sheen-x', `${portraitTilt.currentSheenX.toFixed(1)}%`);
        portraitFrame.style.setProperty('--sheen-y', `${portraitTilt.currentSheenY.toFixed(1)}%`);
        portraitFrame.style.setProperty(
          '--sheen-opacity',
          (0.45 + heroProgress * 0.45 + (portraitTilt.active ? 0.25 : 0)).toFixed(2)
        );
      }

      if (portraitImg) {
        const imgScale = 1 + heroProgress * (isCompact ? 0.04 : 0.075);
        const imgShift = -heroProgress * (isCompact ? 6 : 12);
        portraitImg.style.setProperty('--portrait-img-scale', imgScale.toFixed(4));
        portraitImg.style.setProperty('--portrait-img-y', `${imgShift.toFixed(2)}px`);
      }
    }

    // C. Project Cards scroll-linked thumbnail parallax & Zivora 3D tilt
    if (!prefersReducedMotion && projectCards.length > 0) {
      const maxShift = isCompact ? 6 : 10;
      projectCards.forEach((card) => {
        const thumb = card.querySelector('.project-thumb');
        if (!thumb) return;
        const rect = card.getBoundingClientRect();
        const virtualTop = rect.top + scrollDelta;
        if (virtualTop > vh + 120 || virtualTop + rect.height < -120) return;
        const centerOffset = (virtualTop + rect.height * 0.5 - vh * 0.5) / (vh * 0.75);
        const parallaxY = clamp(centerOffset * maxShift, -maxShift, maxShift);
        thumb.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);
      });

      if (zivoraCard) {
        const tiltDamp = 1 - Math.exp(-9 * dt);
        const targetX = isCompact || !hasFinePointer ? 0 : zivoraTilt.targetX;
        const targetY = isCompact || !hasFinePointer ? 0 : zivoraTilt.targetY;
        const targetLift = isCompact || !hasFinePointer ? 0 : zivoraTilt.targetLift;

        zivoraTilt.currentX = lerp(zivoraTilt.currentX, targetX, tiltDamp);
        zivoraTilt.currentY = lerp(zivoraTilt.currentY, targetY, tiltDamp);
        zivoraTilt.currentLift = lerp(zivoraTilt.currentLift, targetLift, tiltDamp);

        zivoraCard.style.setProperty('--card-tilt-x', `${zivoraTilt.currentX.toFixed(2)}deg`);
        zivoraCard.style.setProperty('--card-tilt-y', `${zivoraTilt.currentY.toFixed(2)}deg`);
        zivoraCard.style.setProperty('--card-lift', `${zivoraTilt.currentLift.toFixed(2)}px`);
      }
    }

    // D. Scroll-synchronized Work Process timeline & active step illumination
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const virtualTop = rect.top + scrollDelta;
      const viewportTrigger = vh * 0.64;
      const totalHeight = rect.height;
      const progressPx = clamp(viewportTrigger - virtualTop, 0, totalHeight);
      const percent = totalHeight > 0 ? (progressPx / totalHeight) * 100 : 0;

      timelineProgress.style.height = `${percent.toFixed(2)}%`;
      timelineProgress.classList.toggle('is-active', percent > 1.5 && percent < 99.5);

      let currentStepIndex = -1;
      processSteps.forEach((step, idx) => {
        const stepRect = step.getBoundingClientRect();
        const stepVirtualTop = stepRect.top + scrollDelta;
        const markerY = stepVirtualTop + 39; // matches .step-marker center
        const reached = markerY <= viewportTrigger + 6 || percent >= 99;
        step.classList.toggle('is-reached', reached);
        if (reached) {
          currentStepIndex = idx;
        }
      });

      processSteps.forEach((step, idx) => {
        step.classList.toggle(
          'is-current',
          idx === currentStepIndex && percent > 2 && percent < 99.5
        );
      });
    }

    // E. Scroll-scrubbed Quote Panel word illumination & parallax
    if (quotePanel && !prefersReducedMotion) {
      const rect = quotePanel.getBoundingClientRect();
      const virtualTop = rect.top + scrollDelta;
      const startY = vh * 0.88;
      const endY = vh * 0.28;
      const quoteProgress = clamp((startY - virtualTop) / (startY - endY), 0, 1);

      if (quoteWords.length > 0) {
        const count = quoteWords.length;
        const windowSize = 0.26;
        for (let i = 0; i < count; i += 1) {
          const wordStart = (i / count) * (1 - windowSize);
          const wordProgress = clamp((quoteProgress - wordStart) / windowSize, 0, 1);
          quoteWords[i].style.setProperty('--word-p', wordProgress.toFixed(3));
        }
      }

      if (quoteMarkEl) {
        const markY = (0.5 - quoteProgress) * (isCompact ? 14 : 26);
        quoteMarkEl.style.setProperty('--quote-mark-y', `${markY.toFixed(2)}px`);
      }

      if (quoteRuleEl) {
        const ruleScale = 0.25 + quoteProgress * 0.95;
        quoteRuleEl.style.setProperty('--quote-rule-scale', ruleScale.toFixed(3));
      }
    }

    // F. Contact Workspace SVG frame architectural parallax
    if (workspaceFrame && !prefersReducedMotion) {
      const rect = workspaceFrame.getBoundingClientRect();
      const virtualTop = rect.top + scrollDelta;
      if (virtualTop <= vh + 120 && virtualTop + rect.height >= -120) {
        const centerOffset = (virtualTop + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
        const shift = clamp(centerOffset * (isCompact ? 8 : 15), -15, 15);
        workspaceFrame.style.setProperty('--workspace-y', `${shift.toFixed(2)}px`);
      }
    }
  }

  // -------------------------------------------------------
  // 10. Unified requestAnimationFrame Loop (60fps+ Damped)
  // -------------------------------------------------------
  let targetScrollY = window.scrollY;
  let smoothScrollY = window.scrollY;
  let rafId = null;
  let lastFrameTime = performance.now();

  function getMaxScroll() {
    return Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  }

  function renderFrame(now) {
    const dt = clamp((now - lastFrameTime) / 1000, 0.001, 0.05);
    lastFrameTime = now;

    targetScrollY = window.scrollY;

    if (prefersReducedMotion) {
      smoothScrollY = targetScrollY;
    } else {
      const scrollAlpha = 1 - Math.exp(-10 * dt);
      smoothScrollY = lerp(smoothScrollY, targetScrollY, scrollAlpha);
      if (Math.abs(targetScrollY - smoothScrollY) < 0.05) {
        smoothScrollY = targetScrollY;
      }

      const pointerAlpha = 1 - Math.exp(-6.5 * dt);
      pointer.smoothX = lerp(pointer.smoothX, pointer.normX, pointerAlpha);
      pointer.smoothY = lerp(pointer.smoothY, pointer.normY, pointerAlpha);
    }

    const maxScroll = getMaxScroll();
    const progress = clamp(smoothScrollY / maxScroll, 0, 1);
    const velocity = targetScrollY - smoothScrollY;

    updateNavbar(targetScrollY);
    updateScrollDrivenDOM(smoothScrollY, targetScrollY, progress, dt);
    drawCanvas(progress, velocity, now * 0.001, dt);

    if (!prefersReducedMotion && !document.hidden) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (rafId !== null || document.hidden) return;
    lastFrameTime = performance.now();
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // Passive scroll listener (keeps reduced-motion mode responsive too)
  let reducedTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      targetScrollY = window.scrollY;
      if (prefersReducedMotion && !reducedTicking) {
        reducedTicking = true;
        window.requestAnimationFrame(() => {
          const progress = clamp(window.scrollY / getMaxScroll(), 0, 1);
          updateNavbar(window.scrollY);
          updateScrollDrivenDOM(window.scrollY, window.scrollY, progress, 0.016);
          reducedTicking = false;
        });
      }
    },
    { passive: true }
  );

  // Resize & visibility lifecycle
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    hasFinePointer = finePointerQuery.matches;
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeCanvas();
      if (prefersReducedMotion) {
        const progress = clamp(window.scrollY / getMaxScroll(), 0, 1);
        drawCanvas(progress, 0, 0, 0.016);
      }
    }, 120);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (!prefersReducedMotion) {
      startLoop();
    }
  });

  // React if user toggles OS reduced-motion setting live
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (event) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        root.classList.remove('js-motion');
        stopLoop();
        revealAllImmediately();
        const progress = clamp(window.scrollY / getMaxScroll(), 0, 1);
        drawCanvas(progress, 0, 0, 0.016);
      } else {
        root.classList.add('js-motion');
        startLoop();
      }
    });
  }

  // Initial sync & kick off loop
  const initialProgress = clamp(window.scrollY / getMaxScroll(), 0, 1);
  updateNavbar(window.scrollY);
  updateScrollDrivenDOM(window.scrollY, window.scrollY, initialProgress, 0.016);
  drawCanvas(initialProgress, 0, 0, 0.016);

  if (!prefersReducedMotion) {
    startLoop();
  }
});
