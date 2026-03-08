/* ============================================
   NEXASOFT — JAVASCRIPT (UX Expert Edition)
   ============================================ */

// ── SCROLL PROGRESS BAR ──
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = pct + '%';
}, { passive: true });

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── ACTIVE NAV LINK (smooth indicator) ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const setActiveLink = () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 180) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
};
window.addEventListener('scroll', setActiveLink, { passive: true });

// ── HAMBURGER / MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileBackdrop = document.getElementById('mobile-backdrop');
const mobileClose = document.getElementById('mobile-close');

const openMenu = () => {
  hamburger.classList.add('active');
  mobileMenu.classList.add('open');
  mobileBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeMenu = () => {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  mobileBackdrop.classList.remove('open');
  document.body.style.overflow = '';
};
hamburger.addEventListener('click', openMenu);
mobileClose.addEventListener('click', closeMenu);
mobileBackdrop.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-link, .mobile-menu .btn').forEach(el => {
  el.addEventListener('click', closeMenu);
});

// ── REVEAL ON SCROLL (varied by class) ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

// ── COUNTER ANIMATION ──
function animateCounter(el, target, duration = 1600) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(start);
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.getAttribute('data-target')));
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.count').forEach(el => counterObserver.observe(el));

// ── PARTICLES (light, subtle) ──
(function() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }, { passive: true });
  const pts = Array.from({ length: 36 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
    r: Math.random() * 1.4 + .4, a: Math.random() * .09 + .03
  }));
  let mx = W / 2, my = H / 2;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      const dx = p.x - mx, dy = p.y - my;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 80) { p.vx += dx / d * .01; p.vy += dy / d * .01; }
      p.vx *= .988; p.vy *= .988;
      p.x = (p.x + p.vx + W) % W;
      p.y = (p.y + p.vy + H) % H;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10,22,40,${p.a})`;
      ctx.fill();
    });
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(10,22,40,${(1 - d / 90) * .035})`;
          ctx.lineWidth = .6; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── TYPEWRITER ──
(function() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;
  const words = ['Exceptional', 'Scalable', 'Impactful', 'Beautiful', 'Reliable'];
  let wi = 0, ci = words[0].length, del = false;
  el.textContent = words[0];
  setTimeout(function tick() {
    const w = words[wi];
    if (!del) {
      el.textContent = w.slice(0, ci + 1); ci++;
      if (ci === w.length) { del = true; return setTimeout(tick, 2200); }
    } else {
      el.textContent = w.slice(0, ci - 1); ci--;
      if (ci === 0) { del = false; wi = (wi + 1) % words.length; return setTimeout(tick, 350); }
    }
    setTimeout(tick, del ? 48 : 82);
  }, 2800);
})();

// ── SERVICE CARD TILT ──
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / r.width;
    const dy = (e.clientY - r.top - r.height / 2) / r.height;
    card.style.transform = `translateY(-5px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg)`;
    card.style.transition = 'box-shadow .32s, border-color .32s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = '';
  });
});

// ── FORM SUBMIT ──
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  btn.innerHTML = '<span>Sending…</span>';
  btn.disabled = true; btn.style.opacity = '.7';
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span> <span class="arrow">→</span>';
    btn.disabled = false; btn.style.opacity = '';
    document.getElementById('contact-form').reset();
    showToast('Message sent! We\'ll respond within 24 hours.');
  }, 1800);
}

function showToast(msg) {
  const t = document.getElementById('toast-el');
  t.querySelector('div div:first-child').textContent = 'Message Sent!';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4500);
}

// ── NEWSLETTER ──
function subscribeNewsletter() {
  const input = document.getElementById('newsletter-email');
  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#EF4444';
    setTimeout(() => { input.style.borderColor = ''; }, 2000);
    return;
  }
  input.value = '';
  showToast('You\'re subscribed! 🎉');
}

// ── BACK TO TOP ──
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  btt.classList.toggle('visible', window.scrollY > 600);
}, { passive: true });
