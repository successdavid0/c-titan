/* =============================================
   CRYPTO TITAN — Victoria Afolaji
   Portfolio JavaScript
   ============================================= */

(function () {
  'use strict';

  // ---- Page routing ----
  const pages = ['home', 'about', 'portfolio', 'services', 'pow', 'contact'];
  let currentPage = 'home';

  function showPage(id) {
    if (!pages.includes(id)) return;
    currentPage = id;

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    // Show target
    const target = document.getElementById('page-' + id);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav link
    document.querySelectorAll('[data-page="' + id + '"]').forEach(el => {
      if (el.classList.contains('nav-link')) el.classList.add('active');
    });

    // Close mobile nav
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.remove('open');

    // Trigger reveal animations after page load
    setTimeout(triggerReveal, 100);
  }

  // ---- Wire all [data-page] elements ----
  function bindNav() {
    document.querySelectorAll('[data-page]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const page = this.getAttribute('data-page');
        showPage(page);
      });
    });
  }

  // ---- Mobile nav toggle ----
  function bindMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  // ---- Navbar scroll effect ----
  function bindScrollEffect() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ---- Reveal on scroll ----
  function setupReveal() {
    const targets = document.querySelectorAll(
      '.role-card, .service-card, .portfolio-card, .pow-card, .stat, .about-role-item, .contact-link'
    );
    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.05) + 's';
    });
  }

  function triggerReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => {
      observer.observe(el);
    });
  }

  // ---- Contact form ----
  function bindContactForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate submission (replace with real endpoint)
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        success.classList.add('visible');
        form.reset();
        setTimeout(() => success.classList.remove('visible'), 5000);
      }, 1200);
    });
  }

  // ---- Hero entrance animation ----
  function animateHero() {
    const els = document.querySelectorAll(
      '.hero-eyebrow, .hero-title, .hero-subtitle, .hero-tagline, .hero-ctas'
    );
    els.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.transitionDelay = (0.1 + i * 0.12) + 's';
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  }

  // ---- Typing effect for CRYPTO TITAN ----
  function setupTypingEffect() {
    // Subtle letter-by-letter glow pulse on hero title
    const titanEl = document.querySelector('.title-titan');
    if (!titanEl) return;

    let dir = 1;
    let opacity = 0.3;
    setInterval(() => {
      opacity += dir * 0.01;
      if (opacity >= 1) dir = -1;
      if (opacity <= 0.3) dir = 1;
      titanEl.style.textShadow = `0 0 ${Math.round(40 + opacity * 80)}px rgba(200,20,40,${opacity})`;
    }, 30);
  }

  // ---- Image click to zoom (lightbox) ----
  function bindImageZoom() {
    const overlay = document.createElement('div');
    overlay.id = 'imgOverlay';
    overlay.style.cssText = `
      display:none;position:fixed;inset:0;z-index:999;
      background:rgba(0,0,0,0.92);
      align-items:center;justify-content:center;
      cursor:zoom-out;
    `;
    const zoomed = document.createElement('img');
    zoomed.style.cssText = `
      max-width:90vw;max-height:90vh;
      object-fit:contain;
      border:1px solid rgba(200,20,40,0.3);
      box-shadow:0 0 80px rgba(200,20,40,0.2);
    `;
    overlay.appendChild(zoomed);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', () => {
      overlay.style.display = 'none';
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') overlay.style.display = 'none';
    });

    document.addEventListener('click', (e) => {
      const img = e.target.closest('.pow-img-wrap img, .hero-img');
      if (!img) return;
      zoomed.src = img.src;
      overlay.style.display = 'flex';
    });
  }

  // ---- Init ----
  function init() {
    bindNav();
    bindMobileNav();
    bindScrollEffect();
    setupReveal();
    bindContactForm();
    bindImageZoom();
    showPage('home');
    animateHero();
    setupTypingEffect();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
