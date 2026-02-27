/* =========================================================
   PORTFOLIO – script.js  (DevGent style)
   ========================================================= */

// ── NAV: sticky shadow ──────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 20
    ? 'rgba(255, 255, 255, 0.95)'
    : 'rgba(255, 255, 255, 0.8)';
  nav.style.boxShadow = window.scrollY > 20
    ? '0 10px 30px rgba(0, 0, 0, 0.05)'
    : 'none';
}, { passive: true });

// ── NAV: active link highlight ──────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const secObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinkEls.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (active) active.style.color = 'var(--c-accent-2)';
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(s => secObserver.observe(s));

// ── MOBILE NAV ──────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  const [s1, s2, s3] = hamburger.querySelectorAll('span');
  if (open) {
    s1.style.transform = 'translateY(7px) rotate(45deg)';
    s2.style.opacity = '0';
    s3.style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    s1.style.transform = s2.style.opacity = s3.style.transform = '';
  }
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = s.style.opacity = '';
    });
  });
});

// ── SCROLL REVEAL ───────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, _) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    // Compute stagger from siblings with same animation class
    const parent = el.parentElement;
    const siblings = parent ? [...parent.querySelectorAll(
      '[data-reveal], .skill-block, .cert-card, .project-item'
    )] : [el];
    const idx = siblings.indexOf(el);
    const delay = Math.max(0, idx * 80);

    setTimeout(() => el.classList.add('visible'), delay);
    revealObserver.unobserve(el);
  });
}, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

document.querySelectorAll(
  '[data-reveal], .skill-block, .cert-card, .project-item'
).forEach(el => revealObserver.observe(el));

// ── ACCORDION: project items ────────────────────────────────
document.querySelectorAll('.project-item').forEach((item, index) => {
  const header = item.querySelector('.project-header');
  const body = item.querySelector('.project-body');
  const arrow = item.querySelector('.project-arrow');

  if (!header || !body) return;

  // Auto-open the first one (AYURSUTRA)
  if (index === 0) {
    body.classList.add('open');
    item.classList.add('active-project');
    if (arrow) {
      arrow.textContent = '↓';
      arrow.style.color = 'var(--c-accent-2)';
    }
  }

  header.addEventListener('click', () => {
    const isOpen = body.classList.contains('open');

    // Close all
    document.querySelectorAll('.project-item').forEach(p => p.classList.remove('active-project'));
    document.querySelectorAll('.project-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.project-arrow').forEach(a => {
      a.textContent = '→';
      a.style.transform = '';
      a.style.color = '';
    });

    if (!isOpen) {
      body.classList.add('open');
      item.classList.add('active-project');
      if (arrow) {
        arrow.textContent = '↓';
        arrow.style.color = 'var(--c-accent-2)';
      }
    }
  });
});


// ── HERO: entrance animation ────────────────────────────────
window.addEventListener('load', () => {
  const els = [
    ['.hero-badge', 0],
    ['.hero-headline', 80],
    ['.hero-desc', 160],
    ['.hero-stack', 220],
    ['.hero-ctas', 280],
    ['.hero-links', 340],
    ['.hero-visual', 120],
  ];

  els.forEach(([sel, delay]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = sel === '.hero-visual' ? 'translateY(20px)' : 'translateY(16px)';
    el.style.transition = `opacity .65s ease ${delay}ms, transform .65s ease ${delay}ms`;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      })
    );
  });
});

// ── PROJECT MODAL ────────────────────────────────────────────
const rpaCard = document.getElementById('rpaCard');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalSheet = document.getElementById('modalSheet');

function openModal() {
  modalBackdrop.classList.add('open');
  modalBackdrop.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';   // lock page scroll
  // Focus the close button for accessibility
  setTimeout(() => modalClose && modalClose.focus(), 100);
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (rpaCard) rpaCard.focus();
}

// Open: click on featured card
if (rpaCard) {
  rpaCard.addEventListener('click', openModal);
  // Also allow keyboard (Enter / Space)
  rpaCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });
}

// Close: × button
if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

// Close: click on backdrop (outside the sheet)
if (modalBackdrop) {
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
}

// Close: Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
    closeModal();
  }
});

// ── CERTIFICATE VIEWER MODAL ────────────────────────────────
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalClose = document.getElementById('certModalClose');
const certModalBackdrop = document.getElementById('certModalBackdrop');

function openCertModal(imgSrc) {
  if (!certModal || !certModalImg) return;
  certModalImg.src = imgSrc;
  certModal.classList.add('open');
  certModal.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  // Clear src after transition
  setTimeout(() => { if (certModalImg) certModalImg.src = ''; }, 300);
}

document.querySelectorAll('.cert-viewer-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const imgSrc = link.getAttribute('href');
    openCertModal(imgSrc);
  });
});

if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);

// Close Cert Modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && certModal && certModal.classList.contains('open')) {
    closeCertModal();
  }
});


