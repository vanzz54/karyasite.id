/**
 * KaryaSite — Main Interactive Script
 * Mengatur:
 * 1. Konfigurasi dinamis WhatsApp, Instagram, Email
 * 2. Mobile navigation & active nav state
 * 3. Template category filtering & dynamic rendering
 * 4. Template detail modal (termasuk status Live Demo)
 * 5. Scroll reveal animation & Back to Top button
 * 6. Validasi form kontak & pengiriman ke WhatsApp
 */

(function () {
  'use strict';

  const config = window.SITE_CONFIG || {
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    instagramUsername: 'karyasite.id',
    email: 'halo@karyasite.id',
  };

  const templates = Array.isArray(window.TEMPLATES_DATA) ? window.TEMPLATES_DATA : [];

  /* ==================== HELPERS ==================== */
  function buildWhatsAppUrl(message) {
    const cleanNumber = String(config.whatsappNumber).replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(message || 'Halo KaryaSite, saya ingin konsultasi pembuatan website.');
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }

  function buildInstagramUrl() {
    const cleanUser = String(config.instagramUsername).replace(/^@/, '').trim();
    return `https://instagram.com/${cleanUser}`;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ==================== CONTACT CONFIG HYDRATION ==================== */
  function hydrateContactLinks() {
    const igUrl = buildInstagramUrl();
    const igHandle = `@${String(config.instagramUsername).replace(/^@/, '').trim()}`;
    const defaultWaUrl = buildWhatsAppUrl('Halo KaryaSite, saya ingin konsultasi mengenai pembuatan website.');

    const waLink = document.getElementById('contact-wa-link');
    const waDisplay = document.getElementById('contact-wa-display');
    const igLink = document.getElementById('contact-ig-link');
    const igDisplay = document.getElementById('contact-ig-display');
    const emailLink = document.getElementById('contact-email-link');
    const emailDisplay = document.getElementById('contact-email-display');

    const footerIgLink = document.getElementById('footer-ig-link');
    const footerIgDisplay = document.getElementById('footer-ig-display');
    const footerWaLink = document.getElementById('footer-wa-link');
    const footerEmailLink = document.getElementById('footer-email-link');
    const footerEmailDisplay = document.getElementById('footer-email-display');

    if (waLink) waLink.href = defaultWaUrl;
    if (waDisplay) waDisplay.textContent = config.whatsappDisplay;

    if (igLink) igLink.href = igUrl;
    if (igDisplay) igDisplay.textContent = igHandle;

    if (emailLink) emailLink.href = `mailto:${config.email}`;
    if (emailDisplay) emailDisplay.textContent = config.email;

    if (footerIgLink) footerIgLink.href = igUrl;
    if (footerIgDisplay) footerIgDisplay.textContent = igHandle;
    if (footerWaLink) footerWaLink.href = defaultWaUrl;
    if (footerEmailLink) footerEmailLink.href = `mailto:${config.email}`;
    if (footerEmailDisplay) footerEmailDisplay.textContent = config.email;

    // Bind WhatsApp triggers on CTA & service cards
    document.querySelectorAll('[data-wa-trigger]').forEach((el) => {
      const msg = el.getAttribute('data-wa-trigger');
      el.setAttribute('href', buildWhatsAppUrl(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ==================== NAVBAR & MOBILE MENU ==================== */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger-btn');
    const nav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav__link');
    const backToTop = document.getElementById('back-to-top');

    function closeMenu() {
      if (!hamburger || !nav) return;
      hamburger.classList.remove('is-open');
      nav.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }

    if (hamburger && nav) {
      hamburger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        hamburger.classList.toggle('is-open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
          closeMenu();
        }
      });
    }

    // Sticky scroll state & Back to Top visibility
    function handleScroll() {
      const scrollY = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollY > 16);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollY > 420);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Highlight active section in navbar
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                const href = link.getAttribute('href');
                link.classList.toggle('is-active', href === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );

      sections.forEach((section) => navObserver.observe(section));
    }
  }

  /* ==================== TEMPLATE SHOWCASE & FILTERING ==================== */
  function createTemplateCard(template) {
    const hasDemo = Boolean(template.demoUrl && template.demoUrl.trim() !== '');
    const card = document.createElement('article');
    card.className = 'template-card';
    card.setAttribute('data-category', template.category);

    const demoControl = hasDemo
      ? `<a href="${template.demoUrl}" class="btn btn--outline-dark btn--sm" target="_blank" rel="noopener noreferrer">
           <i data-lucide="external-link" aria-hidden="true"></i>
           <span>Live Demo</span>
         </a>`
      : `<button type="button" class="btn btn--outline-dark btn--sm is-disabled" disabled aria-disabled="true" title="Demo belum tersedia">
           <i data-lucide="clock" aria-hidden="true"></i>
           <span>Demo Segera Hadir</span>
         </button>`;

    card.innerHTML = `
      <div class="template-card__media">
        <img
          src="${template.image}"
          alt="Preview ${template.name}"
          class="template-card__img"
          loading="lazy"
          width="640"
          height="400"
        />
      </div>
      <div class="template-card__body">
        <div class="template-card__meta">
          <span class="badge">${template.category}</span>
          <span class="template-card__status">${hasDemo ? 'Demo Tersedia' : 'Segera Hadir'}</span>
        </div>
        <h3 class="template-card__title">${template.name}</h3>
        <p class="template-card__desc">${template.description}</p>
        <div class="template-card__actions">
          ${demoControl}
          <button type="button" class="btn btn--primary btn--sm" data-detail-id="${template.id}">
            <i data-lucide="eye" aria-hidden="true"></i>
            <span>Detail Template</span>
          </button>
        </div>
      </div>
    `;

    return card;
  }

  function initTemplates() {
    const grid = document.getElementById('templates-grid');
    const emptyState = document.getElementById('templates-empty');
    const filterButtons = document.querySelectorAll('#template-filters .filter-btn');

    if (!grid) return;

    function renderTemplates(category) {
      const filtered =
        category === 'All'
          ? templates
          : templates.filter((item) => item.category === category);

      grid.innerHTML = '';

      if (filtered.length === 0) {
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        const fragment = document.createDocumentFragment();
        filtered.forEach((template) => {
          fragment.appendChild(createTemplateCard(template));
        });
        grid.appendChild(fragment);
      }

      refreshIcons();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedCategory = btn.getAttribute('data-category') || 'All';

        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.classList.toggle('is-active', isSelected);
          b.setAttribute('aria-selected', String(isSelected));
        });

        renderTemplates(selectedCategory);
      });
    });

    // Event delegation for Detail Template buttons
    grid.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('[data-detail-id]');
      if (!detailBtn) return;

      const templateId = detailBtn.getAttribute('data-detail-id');
      const found = templates.find((t) => t.id === templateId);
      if (found) {
        openTemplateModal(found, detailBtn);
      }
    });

    renderTemplates('All');
  }

  /* ==================== TEMPLATE DETAIL MODAL ==================== */
  let lastFocusedElement = null;

  function openTemplateModal(template, triggerEl) {
    const modal = document.getElementById('template-modal');
    if (!modal) return;

    lastFocusedElement = triggerEl || document.activeElement;

    const modalImg = document.getElementById('modal-image');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalFeatures = document.getElementById('modal-features');
    const modalTech = document.getElementById('modal-tech');
    const modalDemoBtn = document.getElementById('modal-demo-btn');
    const modalOrderBtn = document.getElementById('modal-order-btn');

    if (modalImg) {
      modalImg.src = template.image;
      modalImg.alt = `Preview ${template.name}`;
    }
    if (modalCategory) modalCategory.textContent = template.category;
    if (modalTitle) modalTitle.textContent = template.name;
    if (modalDesc) modalDesc.textContent = template.description;

    if (modalFeatures) {
      modalFeatures.innerHTML = (template.features || [])
        .map((feat) => `<li>${feat}</li>`)
        .join('');
    }

    if (modalTech) {
      modalTech.innerHTML = (template.techStack || [])
        .map((tech) => `<span class="tech-pill">${tech}</span>`)
        .join('');
    }

    const hasDemo = Boolean(template.demoUrl && template.demoUrl.trim() !== '');
    if (modalDemoBtn) {
      if (hasDemo) {
        modalDemoBtn.href = template.demoUrl;
        modalDemoBtn.classList.remove('is-disabled');
        modalDemoBtn.removeAttribute('aria-disabled');
        modalDemoBtn.removeAttribute('tabindex');
        modalDemoBtn.innerHTML = '<i data-lucide="external-link" aria-hidden="true"></i><span>Live Demo</span>';
      } else {
        modalDemoBtn.removeAttribute('href');
        modalDemoBtn.classList.add('is-disabled');
        modalDemoBtn.setAttribute('aria-disabled', 'true');
        modalDemoBtn.setAttribute('tabindex', '-1');
        modalDemoBtn.innerHTML = '<i data-lucide="clock" aria-hidden="true"></i><span>Demo Segera Hadir</span>';
      }
    }

    if (modalOrderBtn) {
      const waText = `Halo KaryaSite, saya tertarik dengan template "${template.name}" (${template.category}) dan ingin konsultasi lebih lanjut.`;
      modalOrderBtn.href = buildWhatsAppUrl(waText);
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    refreshIcons();

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeTemplateModal() {
    const modal = document.getElementById('template-modal');
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove('modal-open');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function initModalEvents() {
    const modal = document.getElementById('template-modal');
    if (!modal) return;

    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeTemplateModal);
    });

    const demoBtn = document.getElementById('modal-demo-btn');
    if (demoBtn) {
      demoBtn.addEventListener('click', (e) => {
        if (demoBtn.classList.contains('is-disabled')) {
          e.preventDefault();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeTemplateModal();
      }
    });
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ==================== CONTACT FORM VALIDATION ==================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('input-name');
    const emailInput = document.getElementById('input-email');
    const serviceInput = document.getElementById('input-service');
    const messageInput = document.getElementById('input-message');
    const feedback = document.getElementById('form-feedback');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorService = document.getElementById('error-service');
    const errorMessage = document.getElementById('error-message');

    function setFieldError(input, errorEl, message) {
      if (!input || !errorEl) return;
      input.classList.toggle('is-invalid', Boolean(message));
      errorEl.textContent = message;
    }

    function validateForm() {
      let isValid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const serviceVal = serviceInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, 'Mohon isi nama lengkap Anda (minimal 2 karakter).');
        isValid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        setFieldError(emailInput, errorEmail, 'Mohon masukkan alamat email yang valid.');
        isValid = false;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (!serviceVal) {
        setFieldError(serviceInput, errorService, 'Silakan pilih jenis kebutuhan website.');
        isValid = false;
      } else {
        setFieldError(serviceInput, errorService, '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, 'Ceritakan kebutuhan Anda minimal 10 karakter.');
        isValid = false;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      return isValid;
    }

    [nameInput, emailInput, serviceInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateForm();
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const waMessage = [
        `Halo KaryaSite, saya ingin konsultasi pembuatan website.`,
        ``,
        `Nama: ${nameInput.value.trim()}`,
        `Email: ${emailInput.value.trim()}`,
        `Layanan: ${serviceInput.value.trim()}`,
        `Pesan: ${messageInput.value.trim()}`,
      ].join('\n');

      const waUrl = buildWhatsAppUrl(waMessage);

      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = 'Data valid! Mengarahkan Anda ke WhatsApp KaryaSite...';
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }

  /* ==================== INIT ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateContactLinks();
    initNavigation();
    initTemplates();
    initModalEvents();
    initScrollReveal();
    initContactForm();
    refreshIcons();
  });
})();
