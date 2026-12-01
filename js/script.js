/**
 * KaryaSite — Main Interactive Script (v2.0)
 * Mengatur:
 * 1. Konfigurasi dinamis WhatsApp, Instagram, Email
 * 2. Reusable renderers (Services, Portfolio, Pricing, Templates, FAQ)
 * 3. Mobile navigation & active nav state
 * 4. Template category filtering & Detail modal
 * 5. Scroll reveal animation & Back to Top button
 * 6. Validasi form kontak & pengiriman ke WhatsApp
 */

(function () {
  'use strict';

  const config = window.SITE_CONFIG || {
    whatsappNumber: '6285169843002',
    whatsappDisplay: '+62 851-6984-3002',
    instagramUsername: 'karyasite.id',
    email: 'karyasite4@gmail.com',
  };

  const services = Array.isArray(window.SERVICES_DATA) ? window.SERVICES_DATA : [];
  const portfolio = Array.isArray(window.PORTFOLIO_DATA) ? window.PORTFOLIO_DATA : [];
  const pricing = Array.isArray(window.PRICING_DATA) ? window.PRICING_DATA : [];
  const templates = Array.isArray(window.TEMPLATES_DATA) ? window.TEMPLATES_DATA : [];
  const faqs = Array.isArray(window.FAQ_DATA) ? window.FAQ_DATA : [];
  const articles = Array.isArray(window.ARTICLES_DATA) ? window.ARTICLES_DATA : [];

  window.KaryaSiteAnalytics = {
    track(eventName, payload) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, payload || {});
      }
      if (typeof window.va === 'function') {
        window.va('event', { name: eventName, data: payload || {} });
      }
    },
  };

  /* ==================== HELPERS ==================== */
  function buildWhatsAppUrl(message) {
    const cleanNumber = String(config.whatsappNumber).replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(message || 'Halo KaryaSite, saya ingin konsultasi mengenai pembuatan website.');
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

    const bindings = [
      { id: 'contact-wa-link', attr: 'href', val: defaultWaUrl },
      { id: 'contact-wa-display', prop: 'textContent', val: config.whatsappDisplay },
      { id: 'contact-ig-link', attr: 'href', val: igUrl },
      { id: 'contact-ig-display', prop: 'textContent', val: igHandle },
      { id: 'contact-email-link', attr: 'href', val: `mailto:${config.email}` },
      { id: 'contact-email-display', prop: 'textContent', val: config.email },
      { id: 'footer-ig-link', attr: 'href', val: igUrl },
      { id: 'footer-ig-display', prop: 'textContent', val: igHandle },
      { id: 'footer-wa-link', attr: 'href', val: defaultWaUrl },
      { id: 'footer-email-link', attr: 'href', val: `mailto:${config.email}` },
      { id: 'footer-email-display', prop: 'textContent', val: config.email },
      { id: 'floating-wa', attr: 'href', val: defaultWaUrl },
      { id: 'article-modal-wa', attr: 'href', val: defaultWaUrl },
    ];

    bindings.forEach((b) => {
      const el = document.getElementById(b.id);
      if (!el) return;
      if (b.attr) el.setAttribute(b.attr, b.val);
      if (b.prop) el[b.prop] = b.val;
    });

    document.querySelectorAll('[data-wa-trigger]').forEach((el) => {
      const msg = el.getAttribute('data-wa-trigger');
      el.setAttribute('href', buildWhatsAppUrl(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ==================== REUSABLE COMPONENT RENDERERS ==================== */
  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid || !services.length) return;

    grid.innerHTML = services
      .map(
        (srv, idx) => `
      <article class="service-card reveal ${idx % 3 === 1 ? 'reveal--delay-1' : idx % 3 === 2 ? 'reveal--delay-2' : ''}">
        <div class="service-card__icon">
          <i data-lucide="${srv.icon}" aria-hidden="true"></i>
        </div>
        <h3 class="service-card__title">${srv.title}</h3>
        <p class="service-card__desc">${srv.description}</p>
        ${srv.suitableFor ? `<p class="service-card__audience">${srv.suitableFor}</p>` : ''}
        ${srv.benefit ? `<p class="service-card__benefit">${srv.benefit}</p>` : ''}
        <ul class="service-card__features">
          ${(srv.features || [])
            .map((feat) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${feat}</span></li>`)
            .join('')}
        </ul>
        <a
          href="${buildWhatsAppUrl(srv.waMessage)}"
          target="_blank"
          rel="noopener noreferrer"
          class="service-card__link"
          style="margin-top: auto;"
        >
          <span>Konsultasi Layanan</span>
          <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
      </article>
    `
      )
      .join('');
  }

  function renderPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    const filterButtons = document.querySelectorAll('#portfolio-filters .filter-btn');
    if (!grid || !portfolio.length) return;

    function drawPortfolio(cat) {
      const list = cat === 'All' ? portfolio : portfolio.filter((item) => item.category === cat);
      grid.innerHTML = list
        .map(
          (item) => `
      <article class="portfolio-card">
        <div class="portfolio-card__media">
          <img
            src="${item.image}"
            alt="Preview ${item.title}"
            loading="lazy"
            decoding="async"
            width="640"
            height="400"
          />
          <span class="badge badge--demo portfolio-card__badge">${item.badge}</span>
        </div>
        <div class="portfolio-card__body">
          <div class="template-card__meta">
            <span class="badge">${item.category}</span>
            <button type="button" class="template-card__status" data-portfolio-detail-id="${item.id}" style="color: var(--color-blue); text-decoration: underline;">
              Detail Project
            </button>
          </div>
          <h3 class="portfolio-card__title">${item.title}</h3>
          <p class="portfolio-card__desc">${item.description}</p>
          <div class="portfolio-card__highlights">
            ${(item.highlights || []).map((h) => `<span>${h}</span>`).join('')}
          </div>
          <div class="template-card__tech">
            ${(item.techStack || []).map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="portfolio-card__actions">
            <a href="${item.previewUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-dark btn--sm">
              <i data-lucide="external-link" aria-hidden="true"></i>
              <span>Live Demo</span>
            </a>
            <a
              href="${buildWhatsAppUrl(`Halo KaryaSite, saya tertarik dengan contoh ${item.title} dan ingin konsultasi.`)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary btn--sm"
            >
              <i data-lucide="message-circle" aria-hidden="true"></i>
              <span>Konsultasi</span>
            </a>
          </div>
        </div>
      </article>
    `
        )
        .join('');
      refreshIcons();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-portfolio-cat') || 'All';
        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.classList.toggle('is-active', isSelected);
          b.setAttribute('aria-selected', String(isSelected));
        });
        drawPortfolio(selected);
      });
    });

    grid.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('[data-portfolio-detail-id]');
      if (!detailBtn) return;
      const found = portfolio.find((p) => p.id === detailBtn.getAttribute('data-portfolio-detail-id'));
      if (found) {
        openTemplateModal(
          {
            name: found.title,
            category: found.category,
            description: found.description,
            image: found.image,
            demoUrl: found.previewUrl,
            features: found.features || found.highlights || [],
            techStack: found.techStack || [],
          },
          detailBtn
        );
      }
    });

    drawPortfolio('All');
  }

  function renderPricing() {
    const grid = document.getElementById('pricing-grid');
    if (!grid || !pricing.length) return;

    grid.innerHTML = pricing
      .map(
        (pkg, idx) => `
      <article class="pricing-card ${pkg.featured ? 'pricing-card--featured' : ''} reveal ${idx === 1 ? 'reveal--delay-1' : idx === 2 ? 'reveal--delay-2' : ''}">
        ${pkg.badge ? `<span class="badge badge--accent pricing-card__badge">${pkg.badge}</span>` : ''}
        <h3 class="pricing-card__name">${pkg.name}</h3>
        <p class="pricing-card__target">Target: ${pkg.target}</p>
        <div class="pricing-card__price">${pkg.price}</div>
        <div class="pricing-card__estimate">
          <i data-lucide="clock" aria-hidden="true"></i>
          <span>Estimasi: ${pkg.estimate}</span>
        </div>
        <ul class="pricing-card__features">
          ${(pkg.features || [])
            .map((feat) => `<li><i data-lucide="check-circle-2" aria-hidden="true"></i><span>${feat}</span></li>`)
            .join('')}
        </ul>
        <a
          href="${buildWhatsAppUrl(pkg.waMessage)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn ${pkg.featured ? 'btn--accent' : 'btn--primary'} btn--full"
        >
          <i data-lucide="message-circle" aria-hidden="true"></i>
          <span>Pilih Paket</span>
        </a>
      </article>
    `
      )
      .join('');
  }

  function initFaq() {
    const list = document.getElementById('faq-list');
    if (!list || !faqs.length) return;

    list.innerHTML = faqs
      .map(
        (item, index) => `
      <div class="faq-item ${index === 0 ? 'is-open' : ''}">
        <button
          type="button"
          class="faq-question"
          aria-expanded="${index === 0 ? 'true' : 'false'}"
          aria-controls="faq-answer-${index}"
        >
          <span>${item.question}</span>
          <i data-lucide="chevron-down" aria-hidden="true"></i>
        </button>
        <div class="faq-answer" id="faq-answer-${index}" ${index === 0 ? '' : 'hidden'}>
          <p>${item.answer}</p>
        </div>
      </div>
    `
      )
      .join('');

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;

      const item = btn.closest('.faq-item');
      const answer = document.getElementById(btn.getAttribute('aria-controls'));
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (item) item.classList.toggle('is-open', !isExpanded);
      if (answer) answer.hidden = isExpanded;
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

    function handleScroll() {
      const scrollY = window.scrollY;
      if (navbar) navbar.classList.toggle('is-scrolled', scrollY > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 420);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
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

    const previewControl = hasDemo
      ? `<a href="${template.demoUrl}" class="btn btn--outline-dark btn--sm" target="_blank" rel="noopener noreferrer">
           <i data-lucide="external-link" aria-hidden="true"></i>
           <span>Live Preview</span>
         </a>`
      : `<button type="button" class="btn btn--outline-dark btn--sm" data-detail-id="${template.id}">
           <i data-lucide="eye" aria-hidden="true"></i>
           <span>Detail Konsep</span>
         </button>`;

    card.innerHTML = `
      <div class="template-card__media">
        <img
          src="${template.image}"
          alt="Preview ${template.name}"
          class="template-card__img"
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
        />
        <span class="badge badge--demo portfolio-card__badge">${template.badge || 'CONCEPT'}</span>
      </div>
      <div class="template-card__body">
        <div class="template-card__meta">
          <span class="badge">${template.category}</span>
          <button type="button" class="template-card__status" data-detail-id="${template.id}" style="color: var(--color-blue); text-decoration: underline;">
            Lihat Detail
          </button>
        </div>
        <h3 class="template-card__title">${template.name}</h3>
        ${template.priceLabel ? `<div class="template-card__price">${template.priceLabel}</div>` : ''}
        <p class="template-card__desc">${template.description}</p>
        <ul class="template-card__features">
          ${(template.features || [])
            .slice(0, 3)
            .map((feat) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${feat}</span></li>`)
            .join('')}
        </ul>
        <div class="template-card__tech">
          ${(template.techStack || []).map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div class="template-card__actions">
          ${previewControl}
          <a
            href="${buildWhatsAppUrl(`Halo KaryaSite, saya tertarik dengan template "${template.name}" (${template.category}) dan ingin konsultasi template ini.`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary btn--sm"
          >
            <i data-lucide="message-circle" aria-hidden="true"></i>
            <span>Konsultasi Template Ini</span>
          </a>
        </div>
      </div>
    `;

    return card;
  }

  function initTemplates() {
    const grid = document.getElementById('templates-grid');
    const emptyState = document.getElementById('templates-empty');
    const filterButtons = document.querySelectorAll('#template-filters .filter-btn');
    const searchInput = document.getElementById('template-search-input');

    if (!grid) return;

    let currentCategory = 'All';
    let currentQuery = '';

    function renderTemplates() {
      const q = currentQuery.trim().toLowerCase();
      const filtered = templates.filter((item) => {
        const matchesCat = currentCategory === 'All' || item.category === currentCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = [item.name, item.category, item.description, ...(item.features || [])]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

      grid.innerHTML = '';

      if (filtered.length === 0) {
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        const fragment = document.createDocumentFragment();
        filtered.forEach((template) => fragment.appendChild(createTemplateCard(template)));
        grid.appendChild(fragment);
      }

      refreshIcons();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-category') || 'All';
        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.classList.toggle('is-active', isSelected);
          b.setAttribute('aria-selected', String(isSelected));
        });
        window.KaryaSiteAnalytics.track('filter_template', { category: currentCategory });
        renderTemplates();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value || '';
        renderTemplates();
      });
    }

    grid.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('[data-detail-id]');
      if (!detailBtn) return;
      const found = templates.find((t) => t.id === detailBtn.getAttribute('data-detail-id'));
      if (found) openTemplateModal(found, detailBtn);
    });

    const resetBtn = document.getElementById('reset-template-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        currentCategory = 'All';
        currentQuery = '';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          const isAll = b.getAttribute('data-category') === 'All';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-selected', String(isAll));
        });
        renderTemplates();
      });
    }

    renderTemplates();
  }

  /* ==================== ARTICLES / SEO GUIDES ==================== */
  function initArticles() {
    const grid = document.getElementById('articles-grid');
    const modal = document.getElementById('article-modal');
    if (!grid || !articles.length) return;

    grid.innerHTML = articles
      .map(
        (art) => `
      <article class="article-card">
        <div class="article-card__meta">
          <span class="badge">${art.tag}</span>
          <span>${art.readTime}</span>
        </div>
        <h3 class="article-card__title">${art.title}</h3>
        <p class="article-card__summary">${art.summary}</p>
        <button type="button" class="btn btn--outline-dark btn--sm" data-article-id="${art.id}">
          <span>Baca Panduan</span>
          <i data-lucide="arrow-right" aria-hidden="true"></i>
        </button>
      </article>
    `
      )
      .join('');

    function closeArticleModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('modal-open');
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-article-id]');
      if (!btn || !modal) return;
      const art = articles.find((a) => a.id === btn.getAttribute('data-article-id'));
      if (!art) return;

      document.getElementById('article-modal-tag').textContent = `${art.tag} • ${art.readTime}`;
      document.getElementById('article-modal-title').textContent = art.title;
      document.getElementById('article-modal-content').innerHTML = art.content.map((p) => `<p>${p}</p>`).join('');

      modal.hidden = false;
      document.body.classList.add('modal-open');
      refreshIcons();
      document.getElementById('article-close-btn').focus();
    });

    if (modal) {
      modal.querySelectorAll('[data-article-close]').forEach((el) => el.addEventListener('click', closeArticleModal));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeArticleModal();
      });
    }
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
    const modalPrice = document.getElementById('modal-price');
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
    if (modalPrice) {
      if (template.priceLabel) {
        modalPrice.textContent = template.priceLabel;
        modalPrice.hidden = false;
      } else {
        modalPrice.textContent = '';
        modalPrice.hidden = true;
      }
    }
    if (modalDesc) modalDesc.textContent = template.description;
    if (modalFeatures) modalFeatures.innerHTML = (template.features || []).map((f) => `<li>${f}</li>`).join('');
    if (modalTech) modalTech.innerHTML = (template.techStack || []).map((t) => `<span class="tech-pill">${t}</span>`).join('');

    const hasDemo = Boolean(template.demoUrl && template.demoUrl.trim() !== '');
    if (modalDemoBtn) {
      if (hasDemo) {
        modalDemoBtn.href = template.demoUrl;
        modalDemoBtn.classList.remove('is-disabled');
        modalDemoBtn.removeAttribute('aria-disabled');
        modalDemoBtn.removeAttribute('tabindex');
        modalDemoBtn.innerHTML = '<i data-lucide="external-link" aria-hidden="true"></i><span>Live Preview</span>';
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

    modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeTemplateModal));
    const demoBtn = document.getElementById('modal-demo-btn');
    if (demoBtn) {
      demoBtn.addEventListener('click', (e) => {
        if (demoBtn.classList.contains('is-disabled')) e.preventDefault();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeTemplateModal();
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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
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
      if (nameInput.value.trim().length < 2) {
        setFieldError(nameInput, errorName, 'Mohon isi nama lengkap Anda (minimal 2 karakter).');
        isValid = false;
      } else setFieldError(nameInput, errorName, '');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        setFieldError(emailInput, errorEmail, 'Mohon masukkan alamat email yang valid.');
        isValid = false;
      } else setFieldError(emailInput, errorEmail, '');

      if (!serviceInput.value.trim()) {
        setFieldError(serviceInput, errorService, 'Silakan pilih layanan atau paket.');
        isValid = false;
      } else setFieldError(serviceInput, errorService, '');

      if (messageInput.value.trim().length < 10) {
        setFieldError(messageInput, errorMessage, 'Ceritakan kebutuhan Anda minimal 10 karakter.');
        isValid = false;
      } else setFieldError(messageInput, errorMessage, '');

      return isValid;
    }

    [nameInput, emailInput, serviceInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) validateForm();
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const waMessage = [
        'Halo KaryaSite, saya ingin konsultasi pembuatan website.',
        '',
        `Nama: ${nameInput.value.trim()}`,
        `Email: ${emailInput.value.trim()}`,
        `Kebutuhan/Paket: ${serviceInput.value.trim()}`,
        `Pesan: ${messageInput.value.trim()}`,
      ].join('\n');

      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = 'Data valid! Membuka WhatsApp KaryaSite...';
      }

      window.open(buildWhatsAppUrl(waMessage), '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }

  /* ==================== INIT ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderPortfolio();
    renderPricing();
    initTemplates();
    initArticles();
    initFaq();
    hydrateContactLinks();
    initNavigation();
    initModalEvents();
    initScrollReveal();
    initContactForm();
    refreshIcons();
  });
})();
