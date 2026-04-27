/* ============================================================
   NEXUS — Main Script
   ============================================================ */

(function () {
  'use strict';

  /* --- Navigation ------------------------------------------ */
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay    = document.getElementById('overlay');

  // Sticky nav shadow on scroll
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Toggle mobile menu
  function setMenuState(open) {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', String(open));
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      setMenuState(!mobileMenu.classList.contains('open'));
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => setMenuState(false));
  }

  // Close on mobile link click
  document.querySelectorAll('.nav__mobile .nav__link').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  // Mark active nav link
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const isActive =
      href === currentFile ||
      (currentFile === '' && href === 'index.html') ||
      (currentFile === 'index.html' && href === 'index.html');
    link.classList.toggle('active', isActive);
  });

  /* --- Scroll-triggered animations (Intersection Observer) -- */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-fade-up').forEach(el => {
    fadeObserver.observe(el);
  });

  /* --- Stats counter animation ------------------------------ */
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1400;
    const fps      = 60;
    const steps    = Math.round(duration / (1000 / fps));
    let current    = 0;
    let frame      = 0;

    const timer = setInterval(() => {
      frame++;
      // Ease-out: slow down near the end
      const progress = 1 - Math.pow(1 - frame / steps, 3);
      current = Math.round(progress * target);
      el.textContent = current + suffix;
      if (frame >= steps) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, 1000 / fps);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stats__value[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  /* --- Contact form validation ------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    const rules = {
      name: {
        required: true,
        minLength: 2,
        messages: {
          required: 'Por favor, informe seu nome.',
          minLength: 'Nome deve ter ao menos 2 caracteres.',
        },
      },
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        messages: {
          required: 'Por favor, informe seu e-mail.',
          pattern: 'Informe um e-mail válido.',
        },
      },
      message: {
        required: true,
        minLength: 10,
        messages: {
          required: 'Por favor, escreva sua mensagem.',
          minLength: 'Mensagem deve ter ao menos 10 caracteres.',
        },
      },
    };

    function sanitize(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    function validateField(field) {
      const id      = field.id;
      const rule    = rules[id];
      const errorEl = document.getElementById(id + '-error');
      if (!rule) return true;

      const value = field.value.trim();
      let message = '';

      if (rule.required && !value) {
        message = rule.messages.required;
      } else if (rule.minLength && value.length < rule.minLength) {
        message = rule.messages.minLength;
      } else if (rule.pattern && !rule.pattern.test(value)) {
        message = rule.messages.pattern;
      }

      const isValid = !message;
      field.classList.toggle('form-control--error', !isValid);
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.toggle('visible', !isValid);
      }

      return isValid;
    }

    // Live validation
    contactForm.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('form-control--error')) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let allValid = true;
      contactForm.querySelectorAll('.form-control').forEach(field => {
        if (!validateField(field)) allValid = false;
      });

      if (!allValid) return;

      // Sanitize inputs before any use
      const name    = sanitize(document.getElementById('name').value.trim());
      const email   = sanitize(document.getElementById('email').value.trim());
      const message = sanitize(document.getElementById('message').value.trim());

      // In production, send `name`, `email`, `message` to your backend here.
      void name; void email; void message;

      // Show success state
      contactForm.setAttribute('aria-hidden', 'true');
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('visible');
    });
  }

})();
