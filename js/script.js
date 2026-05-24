/* ============================================================
   BIRTHDAY WEBSITE — VAISHNAVI 🌸
   script.js — All animations, interactions & magic
   ============================================================ */

'use strict';

/* ── Loader ──────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initHeroAnimations();
  }, 900);
});

/* ── Cursor Glow ─────────────────────────────────────────── */
const cursorGlow = document.getElementById('cursor-glow');
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorGlow.style.left = mouseX + 'px';
  cursorGlow.style.top  = mouseY + 'px';
});

/* ── Particle Canvas ─────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  const COLORS = ['#e8608a','#f4a0bc','#c49de8','#d9b8f0','#c9936a','#fce4ec'];
  const SYMBOLS = ['✦','✧','·','◦','꩜','*'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H + H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.5 + 0.2),
      size: Math.random() * 12 + 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      alpha: Math.random() * 0.5 + 0.1,
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.02,
    };
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    while (particles.length < 55) particles.push(createParticle());

    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.rot += p.rotV;
      if (p.y < -30) particles.splice(i, 1);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle   = p.color;
      ctx.font        = `${p.size}px serif`;
      ctx.fillText(p.sym, 0, 0);
      ctx.restore();
    });

    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  tick();
})();

/* ── Navbar scroll effect ────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile menu ─────────────────────────────────────────── */
const hamburger  = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── Countdown ───────────────────────────────────────────── */
function updateCountdown() {
  const target = new Date('2026-05-25T00:00:00').getTime();
  const now    = Date.now();
  const diff   = target - now;

  const countdownWrapper = document.getElementById('countdown-wrapper');
  const birthdayLive     = document.getElementById('birthday-live');

  if (diff <= 0) {
    // It's her birthday!
    document.getElementById('cd-days').textContent    = '00';
    document.getElementById('cd-hours').textContent   = '00';
    document.getElementById('cd-minutes').textContent = '00';
    document.getElementById('cd-seconds').textContent = '00';
    birthdayLive.style.display = 'block';
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-days').textContent    = String(days).padStart(2,'0');
  document.getElementById('cd-hours').textContent   = String(hours).padStart(2,'0');
  document.getElementById('cd-minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('cd-seconds').textContent = String(seconds).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ── GSAP Hero Animations ────────────────────────────────── */
function initHeroAnimations() {
  // Check if GSAP is available
  if (typeof gsap === 'undefined') {
    // Fallback CSS animation
    document.querySelectorAll('.hero-eyebrow, .hero-title, .hero-subtitle, .countdown-wrapper, .hero-cta').forEach(el => {
      el.style.opacity = '1';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to('#hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
    .to('#hero-title',   { opacity: 1, y: 0, duration: 1   }, '-=0.4')
    .to('#hero-subtitle',{ opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('#countdown-wrapper', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
    .to('.hero-cta',     { opacity: 1, y: 0, duration: 0.7 }, '-=0.3');

  // Parallax on scroll
  gsap.to('.hero-bg-gradient', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
    y: 120,
    ease: 'none',
  });

  // Trait cards stagger on scroll
  document.querySelectorAll('.trait-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.7,
        delay: i * 0.1,
        scrollTrigger: { trigger: card, start: 'top 88%' },
      }
    );
  });

  // Timeline items
  document.querySelectorAll('.tl-item').forEach((item, i) => {
    const dir = item.classList.contains('tl-left') ? -40 : 40;
    gsap.fromTo(item,
      { opacity: 0, x: dir },
      {
        opacity: 1, x: 0, duration: 0.7,
        scrollTrigger: { trigger: item, start: 'top 88%' },
      }
    );
  });

  // Gallery items stagger
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 30, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.6,
        delay: (i % 4) * 0.1,
        scrollTrigger: { trigger: '#gallery-grid', start: 'top 85%' },
      }
    );
  });

  // Section titles
  document.querySelectorAll('.section-title, .section-sub').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, scrollTrigger: { trigger: el, start: 'top 90%' } }
    );
  });

  // Message card
  gsap.fromTo('.message-card',
    { opacity: 0, scale: 0.96, y: 32 },
    { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.message-card', start: 'top 85%' } }
  );
}

/* ── Fallback reveal for non-GSAP environments ───────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.trait-card, .tl-item, .gallery-item, .reveal').forEach(el => io.observe(el));

/* ── Gallery Lightbox ────────────────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbClose   = document.getElementById('lb-close');
const lbPrev    = document.getElementById('lb-prev');
const lbNext    = document.getElementById('lb-next');

const galleryItems = document.querySelectorAll('.gallery-item');
const imgSrcs  = Array.from(galleryItems).map(item => item.querySelector('img').src);
const imgAlts  = Array.from(galleryItems).map(item => item.querySelector('img').alt);
let currentLbIndex = 0;

function openLightbox(index) {
  currentLbIndex = index;
  lbImg.src = imgSrcs[index];
  lbImg.alt = imgAlts[index];
  lbCaption.textContent = `Memory ${index + 1} of ${imgSrcs.length}`;
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
  item.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(i); });
});

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

lbPrev.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex - 1 + imgSrcs.length) % imgSrcs.length;
  openLightbox(currentLbIndex);
});
lbNext.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex + 1) % imgSrcs.length;
  openLightbox(currentLbIndex);
});

document.addEventListener('keydown', e => {
  if (lightbox.style.display !== 'none') {
    if (e.key === 'ArrowLeft') { currentLbIndex = (currentLbIndex - 1 + imgSrcs.length) % imgSrcs.length; openLightbox(currentLbIndex); }
    if (e.key === 'ArrowRight') { currentLbIndex = (currentLbIndex + 1) % imgSrcs.length; openLightbox(currentLbIndex); }
    if (e.key === 'Escape') closeLightbox();
  }
});

/* ── Compliment Cards Flip ───────────────────────────────── */
document.querySelectorAll('.compliment-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') card.classList.toggle('flipped'); });
});

/* ── Quotes Carousel ─────────────────────────────────────── */
const slides  = document.querySelectorAll('.quote-slide');
const dots    = document.querySelectorAll('.qdot');
let currentQ  = 0;
let qInterval;

function showQuote(i) {
  slides[currentQ].classList.remove('active');
  dots[currentQ].classList.remove('active');
  currentQ = (i + slides.length) % slides.length;
  slides[currentQ].classList.add('active');
  dots[currentQ].classList.add('active');
}

function startQuoteAuto() {
  qInterval = setInterval(() => showQuote(currentQ + 1), 5000);
}

document.getElementById('q-next').addEventListener('click', () => { clearInterval(qInterval); showQuote(currentQ + 1); startQuoteAuto(); });
document.getElementById('q-prev').addEventListener('click', () => { clearInterval(qInterval); showQuote(currentQ - 1); startQuoteAuto(); });
dots.forEach(d => {
  d.addEventListener('click', () => {
    clearInterval(qInterval);
    showQuote(parseInt(d.dataset.i));
    startQuoteAuto();
  });
});
startQuoteAuto();

/* ── Confetti ────────────────────────────────────────────── */
const confettiCanvas = document.getElementById('confetti-canvas');
const cc             = confettiCanvas.getContext('2d');
let confettiPieces   = [];
let confettiRunning  = false;

function launchConfetti() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  confettiCanvas.style.display = 'block';
  confettiPieces = [];
  confettiRunning = true;

  const COLORS = ['#e8608a','#f4a0bc','#c49de8','#ffd6e8','#c9936a','#fff','#d9b8f0','#ff8fab'];

  for (let i = 0; i < 200; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: Math.random() * 12 + 4,
      h: Math.random() * 6 + 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vy: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 6,
      alpha: 1,
    });
  }

  animateConfetti();
  setTimeout(stopConfetti, 5000);
}

function animateConfetti() {
  if (!confettiRunning) return;
  cc.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((p, i) => {
    p.y   += p.vy;
    p.x   += p.vx;
    p.rot += p.rotV;

    if (p.y > confettiCanvas.height + 20) {
      confettiPieces.splice(i, 1);
    }

    cc.save();
    cc.translate(p.x + p.w / 2, p.y + p.h / 2);
    cc.rotate((p.rot * Math.PI) / 180);
    cc.globalAlpha = p.alpha;
    cc.fillStyle   = p.color;
    cc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cc.restore();
  });

  requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  confettiRunning = false;
  cc.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiCanvas.style.display = 'none';
}

/* ── Surprise Button ─────────────────────────────────────── */
const surpriseBtn    = document.getElementById('surprise-btn');
const surprisePopup  = document.getElementById('surprise-popup');
const spClose        = document.getElementById('sp-close');
const wishesReveal   = document.getElementById('wishes-reveal');

surpriseBtn.addEventListener('click', () => {
  launchConfetti();
  surprisePopup.style.display = 'flex';
  document.body.style.overflow = 'hidden';
});

spClose.addEventListener('click', () => {
  surprisePopup.style.display = 'none';
  document.body.style.overflow = '';
  wishesReveal.style.display = 'block';
  wishesReveal.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ── Music Player ────────────────────────────────────────── */
const audio       = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause-btn');
const volumeSlider = document.getElementById('volume-slider');
const musicFill    = document.getElementById('music-fill');

audio.volume = 0.5;

playPauseBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().catch(() => {}); // User gesture required
    playPauseBtn.textContent = '⏸';
  } else {
    audio.pause();
    playPauseBtn.textContent = '▶';
  }
});

volumeSlider.addEventListener('input', () => {
  audio.volume = parseFloat(volumeSlider.value);
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    musicFill.style.width = pct + '%';
  }
});

audio.addEventListener('ended', () => {
  playPauseBtn.textContent = '▶';
});

/* ── Smooth scroll for nav links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Window resize ───────────────────────────────────────── */
window.addEventListener('resize', () => {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});
