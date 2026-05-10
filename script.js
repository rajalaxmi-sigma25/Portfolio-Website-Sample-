
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1800);
});


/* ─────────────────────────────────────────
   2. THEME TOGGLE (Dark / Light)
───────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}


/* ─────────────────────────────────────────
   3. CUSTOM CURSOR
───────────────────────────────────────── */
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;
let rafCursor;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  rafCursor = requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
const interactiveEls = 'a, button, .service-card, .tech-badge, .testimonial-card, .social-icon, .slider-btn, .dot';
document.querySelectorAll(interactiveEls).forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});

document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity  = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity  = '1';
  cursorRing.style.opacity = '0.6';
});


/* ─────────────────────────────────────────
   4. SCROLL PROGRESS BAR
───────────────────────────────────────── */
const progressBar = document.getElementById('scroll-progress');

function updateScrollProgress() {
  const scrolled   = window.scrollY;
  const totalHeight = document.body.scrollHeight - window.innerHeight;
  const progress   = totalHeight > 0 ? (scrolled / totalHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });


/* ─────────────────────────────────────────
   5. NAVBAR — scroll shrink + active link
───────────────────────────────────────── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function handleNavbar() {
  // Shrink on scroll
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlight
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}
window.addEventListener('scroll', handleNavbar, { passive: true });

// Hamburger
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});


/* ─────────────────────────────────────────
   6. SMOOTH SCROLL for anchor links
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ─────────────────────────────────────────
   7. TYPING EFFECT
───────────────────────────────────────── */
const typedEl  = document.getElementById('typedText');
const phrases  = ['Web Developer', 'Frontend Developer', 'AI/ML Enthusiast', 'UI Designer'];
let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;

function typeLoop() {
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 55 : 90);
}
setTimeout(typeLoop, 2800);


/* ─────────────────────────────────────────
   8. PARTICLE CANVAS
───────────────────────────────────────── */
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x   = Math.random() * canvas.width;
    this.y   = Math.random() * canvas.height;
    this.r   = Math.random() * 1.8 + 0.3;
    this.vx  = (Math.random() - 0.5) * 0.4;
    this.vy  = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.15;
    this.life  = 0;
    this.maxLife = Math.random() * 300 + 200;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.life > this.maxLife ||
        this.x < 0 || this.x > canvas.width ||
        this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
  draw() {
    const fade = Math.min(this.life / 30, (this.maxLife - this.life) / 30, 1);
    const isDark = html.getAttribute('data-theme') === 'dark';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = isDark
      ? `rgba(183,75,75,${this.alpha * fade})`
      : `rgba(183,75,75,${this.alpha * fade * 0.6})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.floor((canvas.width * canvas.height) / 8000);
  particles = Array.from({ length: count }, () => new Particle());
}
initParticles();

let mouseParticleX = -1000, mouseParticleY = -1000;
document.addEventListener('mousemove', (e) => {
  mouseParticleX = e.clientX;
  mouseParticleY = e.clientY;
});

function drawConnections() {
  const maxDist = 100;
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const dx = p.x - mouseParticleX;
    const dy = p.y - mouseParticleY;
    const d  = Math.sqrt(dx * dx + dy * dy);
    if (d < maxDist) {
      const fade = 1 - d / maxDist;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(183,75,75,${fade * 0.3})`;
      ctx.lineWidth = 0.8;
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouseParticleX, mouseParticleY);
      ctx.stroke();
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();


/* ─────────────────────────────────────────
   9. HERO IMAGE — 3D tilt + parallax
───────────────────────────────────────── */
const heroImgBox  = document.getElementById('heroImgBox');
const heroImgWrap = document.getElementById('heroImageWrap');

if (heroImgBox) {
  document.addEventListener('mousemove', (e) => {
    const { innerWidth, innerHeight } = window;
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const rx = ((e.clientY - cy) / cy) * -12;
    const ry = ((e.clientX - cx) / cx) *  12;

    heroImgBox.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;

    // Subtle parallax on whole wrap
    const px = (e.clientX - cx) * 0.015;
    const py = (e.clientY - cy) * 0.015;
    heroImgWrap.style.transform = `translate(${px}px, ${py}px)`;
  });

  document.addEventListener('mouseleave', () => {
    heroImgBox.style.transform = '';
    heroImgWrap.style.transform = '';
  });

  // Click pulse
  heroImgBox.addEventListener('click', () => {
    heroImgBox.classList.remove('clicked');
    void heroImgBox.offsetWidth; // reflow
    heroImgBox.classList.add('clicked');
  });
}


/* ─────────────────────────────────────────
   10. SCROLL REVEAL ANIMATIONS
───────────────────────────────────────── */
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


/* ─────────────────────────────────────────
   11. SKILL BARS — scroll-triggered fill
───────────────────────────────────────── */
const skillItems = document.querySelectorAll('.skill-item');
let skillsFilled = false;

const skillObserver = new IntersectionObserver((entries) => {
  if (entries.some(e => e.isIntersecting) && !skillsFilled) {
    skillsFilled = true;
    skillItems.forEach((item, i) => {
      const target  = item.dataset.percent;
      const fill    = item.querySelector('.skill-fill');
      const pctEl   = item.querySelector('.skill-pct');

      setTimeout(() => {
        fill.style.width = target + '%';
        animateCounter(pctEl, parseInt(target), 1400);
      }, i * 120);
    });
  }
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.round(start) + '%';
  }, 16);
}


/* ─────────────────────────────────────────
   12. TESTIMONIAL SLIDER
───────────────────────────────────────── */
const cards     = document.querySelectorAll('.testimonial-card');
const dotsWrap  = document.getElementById('sliderDots');
const prevBtn   = document.getElementById('prevBtn');
const nextBtn   = document.getElementById('nextBtn');
let current_slide = 0;
let autoSlide;

// Build dots
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsWrap.appendChild(dot);
});

function goToSlide(n) {
  cards[current_slide].classList.remove('active');
  dotsWrap.children[current_slide].classList.remove('active');
  current_slide = (n + cards.length) % cards.length;
  cards[current_slide].classList.add('active');
  dotsWrap.children[current_slide].classList.add('active');
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(current_slide + 1), 4500);
}
function stopAutoSlide() { clearInterval(autoSlide); }

prevBtn?.addEventListener('click', () => { stopAutoSlide(); goToSlide(current_slide - 1); startAutoSlide(); });
nextBtn?.addEventListener('click', () => { stopAutoSlide(); goToSlide(current_slide + 1); startAutoSlide(); });
startAutoSlide();

// Touch swipe on slider
let touchStartX = 0;
document.querySelector('.testimonial-slider')?.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
});
document.querySelector('.testimonial-slider')?.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    stopAutoSlide();
    goToSlide(current_slide + (diff > 0 ? 1 : -1));
    startAutoSlide();
  }
});


/* ─────────────────────────────────────────
   13. CONTACT FORM VALIDATION
───────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'name',    errId: 'nameError',    msg: 'Please enter your name.' },
    { id: 'email',   errId: 'emailError',   msg: 'Please enter a valid email.' },
    { id: 'subject', errId: 'subjectError', msg: 'Please enter a subject.' },
    { id: 'message', errId: 'messageError', msg: 'Please enter your message.' },
  ];

  fields.forEach(({ id, errId, msg }) => {
    const input = document.getElementById(id);
    const error = document.getElementById(errId);
    const val   = input.value.trim();

    if (!val) {
      error.textContent = msg;
      input.style.borderColor = '#ff6b6b';
      valid = false;
    } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      error.textContent = msg;
      input.style.borderColor = '#ff6b6b';
      valid = false;
    } else {
      error.textContent = '';
      input.style.borderColor = '';
    }
  });

  if (valid) {
    const btn     = contactForm.querySelector('button[type="submit"]');
    const success = document.getElementById('formSuccess');
    btn.disabled = true;
    btn.innerHTML = '<span>Sending…</span> <i class="fas fa-circle-notch fa-spin"></i>';

    setTimeout(() => {
      contactForm.reset();
      btn.disabled = false;
      btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 4000);
    }, 1600);
  }
});

// Clear errors on input
['name','email','subject','message'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', () => {
    const errEl = document.getElementById(id + 'Error');
    if (errEl) errEl.textContent = '';
    document.getElementById(id).style.borderColor = '';
  });
});


/* ─────────────────────────────────────────
   14. BACK TO TOP
───────────────────────────────────────── */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─────────────────────────────────────────
   15. PARALLAX ON SCROLL (subtle)
───────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const blobs = document.querySelectorAll('.blob');
  blobs.forEach((blob, i) => {
    const speed = (i + 1) * 0.08;
    blob.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });


/* ─────────────────────────────────────────
   16. SECTION STAGGER ANIMATIONS
       (service cards staggered)
───────────────────────────────────────── */
const serviceCards = document.querySelectorAll('.service-card');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
      }, delay);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

serviceCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  cardObserver.observe(card);
});


/* ─────────────────────────────────────────
   17. MOBILE — close menu on outside click
───────────────────────────────────────── */
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});


/* ─────────────────────────────────────────
   18. TECH BADGE hover ripple effect
───────────────────────────────────────── */
document.querySelectorAll('.tech-badge').forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    badge.style.setProperty('--glow', 'var(--accent-glow-soft)');
  });
});


/* ─────────────────────────────────────────
   19. TIMELINE CARDS stagger animation
───────────────────────────────────────── */
const timelineCards = document.querySelectorAll('.timeline-card');
const tlObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateX(0)';
      }, i * 80);
      tlObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

timelineCards.forEach(card => {
  card.style.opacity   = '0';
  card.style.transform = 'translateX(-30px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s';
  tlObserver.observe(card);
});


/* ─────────────────────────────────────────
   20. CONTACT ITEMS hover ripple
───────────────────────────────────────── */
document.querySelectorAll('.contact-item').forEach((item, i) => {
  item.style.opacity   = '0';
  item.style.transform = 'translateX(-30px)';
  item.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s, border-color 0.3s, box-shadow 0.3s`;
});

const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.contact-item').forEach(item => {
        item.style.opacity   = '1';
        item.style.transform = 'translateX(0)';
      });
      contactObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const contactSection = document.getElementById('contact');
if (contactSection) contactObserver.observe(contactSection);
