document.documentElement.classList.add('js');

// ================= REVEAL =================
const revealEls = document.querySelectorAll('.reveal');
function show(el) {
  const d = parseInt(el.dataset.delay || 0, 10);
  setTimeout(() => el.classList.add('visible'), d);
}
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// ================= NAVBAR =================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ================= PARALLAX =================
const parallaxLayer = document.getElementById('parallaxLayer');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxLayer.style.transform = `translateY(${y * 0.25}px)`;
}, { passive: true });

// ================= PARTÍCULAS DOURADAS =================
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }

function createParticle() {
  return {
    x: Math.random() * W,
    y: H + Math.random() * 120,
    r: Math.random() * 2.2 + 0.5,
    speedY: Math.random() * 0.6 + 0.2,
    drift: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.55 + 0.2,
    hue: Math.random() > 0.4 ? 'gold' : 'lilac',
    phase: Math.random() * Math.PI * 2
  };
}

function initParticles() {
  particles = [];
  const count = Math.min(60, Math.floor(W / 22));
  for (let i = 0; i < count; i++) {
    const p = createParticle();
    p.y = Math.random() * H;
    particles.push(p);
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p) => {
    p.y -= p.speedY;
    p.x += Math.sin(p.phase) * 0.3 + p.drift;
    p.phase += 0.015;
    if (p.y < -20) Object.assign(p, createParticle());
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    if (p.hue === 'gold') {
      ctx.fillStyle = `rgba(229, 184, 34, ${p.alpha})`;
      ctx.shadowColor = 'rgba(229, 184, 34, 0.9)';
    } else {
      ctx.fillStyle = `rgba(201, 179, 214, ${p.alpha})`;
      ctx.shadowColor = 'rgba(201, 179, 214, 0.9)';
    }
    ctx.shadowBlur = 12;
    ctx.fill();
  });
  ctx.shadowBlur = 0;
  if (!reduce) requestAnimationFrame(drawParticles);
}

if (canvas && !reduce) {
  resize(); initParticles(); requestAnimationFrame(drawParticles);
  addEventListener('resize', () => { resize(); initParticles(); });
}
