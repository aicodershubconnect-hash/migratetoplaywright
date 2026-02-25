/* ============================================================
   QA Elite — script.js
   Particle Hero | Counters | Scroll Fx | Nav | Form
   ============================================================ */

'use strict';

/* ── AOS Init ── */
AOS.init({
  duration: 700,
  once: true,
  easing: 'ease-out-cubic',
  offset: 60,
});

/* ============================================================
   PARTICLE CANVAS
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles, animId;

  const CONFIG = {
    count: 80,
    maxDist: 130,
    speed: 0.4,
    dotRadius: 1.8,
    lineOpacity: 0.18,
    colors: ['#6c63ff', '#00d4ff', '#ff6b9d', '#ffbe0b'],
  };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
  }

  function randomColor() {
    return CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.count; i++) {
      particles.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - 0.5) * CONFIG.speed * 2,
        vy: (Math.random() - 0.5) * CONFIG.speed * 2,
        r:  CONFIG.dotRadius + Math.random() * 1.5,
        color: randomColor(),
        alpha: 0.4 + Math.random() * 0.5,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* Connections */
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.maxDist) {
          const strength = 1 - dist / CONFIG.maxDist;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,99,255,${strength * CONFIG.lineOpacity})`;
          ctx.lineWidth = strength * 0.8;
          ctx.stroke();
        }
      }
    }

    /* Dots */
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, '0');
      ctx.fill();
    });
  }

  function update() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
  }

  /* Mouse repulsion */
  let mouse = { x: -9999, y: -9999 };
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  function applyMouseForce() {
    const radius = 120;
    particles.forEach(p => {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < radius) {
        const force = (radius - dist) / radius;
        p.vx += (dx / dist) * force * 0.4;
        p.vy += (dy / dist) * force * 0.4;
        const maxSpeed = CONFIG.speed * 3;
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > maxSpeed) {
          p.vx = (p.vx / spd) * maxSpeed;
          p.vy = (p.vy / spd) * maxSpeed;
        }
      } else {
        /* drift back to normal speed */
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > CONFIG.speed) {
          p.vx *= 0.98;
          p.vy *= 0.98;
        }
      }
    });
  }

  function loop() {
    update();
    applyMouseForce();
    draw();
    animId = requestAnimationFrame(loop);
  }

  function init() {
    resize();
    createParticles();
    if (animId) cancelAnimationFrame(animId);
    loop();
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  init();
})();

/* ============================================================
   NAVBAR — scroll class + mobile toggle
   ============================================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const toggle    = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  /* Scroll */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else                      navbar.classList.remove('scrolled');
  });

  /* Mobile toggle */
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* Close on link click */
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* Active link highlight */
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 90;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
})();

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step     = 16;
    const steps    = duration / step;
    let count = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(count);
      }
    }, step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   SMOOTH SCROLL for all anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
    const y = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});

/* ============================================================
   BACK TO TOP
   ============================================================ */
(function initBackTop() {
  const btn = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   CONTACT FORM — Toast on submit
   ============================================================ */
(function initForm() {
  const form  = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn  = form.querySelector('button[type="submit"]');
    const span = btn.querySelector('span');
    const originalText = span.textContent;

    /* Loading state */
    span.textContent = 'Sending…';
    btn.disabled = true;

    /* Simulate async send (replace with actual fetch/EmailJS call) */
    setTimeout(() => {
      span.textContent = originalText;
      btn.disabled = false;
      form.reset();
      showToast();
    }, 1500);
  });

  function showToast() {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
  }
})();

/* ============================================================
   SERVICE CARDS — tilt effect on hover
   ============================================================ */
(function initTilt() {
  const cards = document.querySelectorAll('.service-card, .why-card, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const tiltX = ((y - cy) / cy) * -6;
      const tiltY = ((x - cx) / cx) *  6;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ============================================================
   TYPING EFFECT — hero title accent word
   ============================================================ */
(function initTyping() {
  const words = ['Automation Testing', 'QA Frameworks', 'CI/CD Pipelines', 'Mobile Testing', 'Performance Testing'];
  const el    = document.querySelector('.title-gradient');
  if (!el) return;

  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingTimer;

  function type() {
    const current = words[wordIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, --charIdx);
    } else {
      el.textContent = current.substring(0, ++charIdx);
    }

    let delay = isDeleting ? 60 : 90;

    if (!isDeleting && charIdx === current.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      delay = 400;
    }

    typingTimer = setTimeout(type, delay);
  }

  /* Start after 1.8s to let AOS settle */
  setTimeout(type, 1800);
})();

/* ============================================================
   NEWSLETTER — quick UI feedback
   ============================================================ */
(function initNewsletter() {
  const nlForm = document.querySelector('.nl-form');
  if (!nlForm) return;
  const btn   = nlForm.querySelector('button');
  const input = nlForm.querySelector('input');

  btn.addEventListener('click', () => {
    if (!input.value || !input.value.includes('@')) {
      input.style.borderColor = '#ff6b9d';
      setTimeout(() => input.style.borderColor = '', 1500);
      return;
    }
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg,#06ffa5,#00d4ff)';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      input.value = '';
    }, 2500);
  });
})();

/* ============================================================
   SCROLL-TRIGGERED GLOW for Stats Section
   ============================================================ */
(function initStatGlow() {
  const section = document.querySelector('.stats-section');
  if (!section) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        section.style.background = 'linear-gradient(180deg, transparent 0%, rgba(108,99,255,0.04) 50%, transparent 100%)';
      }
    });
  }, { threshold: 0.2 });

  observer.observe(section);
})();
