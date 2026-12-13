/* ==========================================================================
   Khadija Ali — Portfolio Interactivity
   ========================================================================== */

const PROJECTS = [
  {
    id: 'aura-botanics',
    title: 'Aura Botanics',
    categoryLabel: 'Brand Identity & Packaging',
    categories: ['branding', 'packaging', 'marketing'],
    year: '2026',
    resultBadge: '4.4x Launch ROAS',
    summary: 'Complete visual identity, luxury frosted packaging system, and Meta launch campaign for a clean botanical skincare line.',
    image: 'assets/work-aura.jpg',
    imageAlt: 'Aura Botanics frosted amber dropper bottle and embossed linen gift box on travertine stone',
    challenge: 'Aura Botanics entered a crowded clean-beauty market with a clinical look that failed to justify its premium price point or stand out in paid social feeds.',
    strategy: 'Crafted an earthy, apothecary-modern identity pairing tactile linen textures with serif elegance, paired with UGC-led and editorial static Meta ad funnels.',
    kpis: [
      { value: '4.4x', label: 'Meta Launch ROAS' },
      { value: '+214%', label: 'Landing Conversion Lift' },
      { value: '3.2M', label: 'Campaign Impressions' }
    ],
    deliverables: ['Visual Identity', 'Packaging System', 'Brand Guidelines', 'Meta Ad Creatives', 'Launch Funnel']
  },
  {
    id: 'verve-collective',
    title: 'Verve Collective',
    categoryLabel: 'Social Creative & Paid Growth',
    categories: ['social', 'marketing'],
    year: '2026',
    resultBadge: '+180% Direct Sales',
    summary: 'Editorial Instagram carousel direction, seasonal lookbook creative, and high-converting retargeting sequences.',
    image: 'assets/work-verve.jpg',
    imageAlt: 'Verve Collective editorial Instagram carousel ad layouts displayed on three smartphones',
    challenge: 'Verve had strong organic aesthetics but struggled with ad creative fatigue and stagnant return-on-ad-spend across seasonal collections.',
    strategy: 'Built a modular carousel and Stories design system allowing rapid weekly creative hooks, anchored by cohesive burnt-sienna editorial typography.',
    kpis: [
      { value: '+180%', label: 'Direct Online Revenue' },
      { value: '3.1x', label: 'Instagram Engagement' },
      { value: '-34%', label: 'Cost Per Acquisition' }
    ],
    deliverables: ['Social Design System', 'Carousel Ad Suite', 'Creative Testing Matrix', 'Retargeting Copy']
  },
  {
    id: 'kora-roasters',
    title: 'Kora Roasters',
    categoryLabel: 'Packaging & Visual Identity',
    categories: ['branding', 'packaging'],
    year: '2025',
    resultBadge: '38 Retail Stockists',
    summary: 'Artisanal specialty coffee packaging, custom geometric crest, and wholesale lookbook for an emerging roastery.',
    image: 'assets/work-kora.jpg',
    imageAlt: 'Kora Roasters matte charcoal and kraft specialty coffee pouches with geometric crest',
    challenge: 'Kora needed packaging that felt both craft-roasted and unmistakably modern to win shelf space in specialty grocers and boost online subscriptions.',
    strategy: 'Designed matte charcoal and warm kraft pouches with a geometric crest and color-coded origin bands, supported by a wholesale digital pitch kit.',
    kpis: [
      { value: '38', label: 'New Retail Stockists' },
      { value: '+145%', label: 'Subscription Signups' },
      { value: '96%', label: 'Customer Recall Score' }
    ],
    deliverables: ['Logo & Crest Design', 'Coffee Pouch Packaging', 'Print Collateral', 'Subscription Landing Assets']
  },
  {
    id: 'lumina-pay',
    title: 'Lumina Pay',
    categoryLabel: 'Performance Marketing & UI',
    categories: ['marketing', 'social'],
    year: '2025',
    resultBadge: '-41% Blended CAC',
    summary: 'B2B fintech growth campaign, dark-mode performance creative suite, and conversion-focused product visuals.',
    image: 'assets/work-lumina.jpg',
    imageAlt: 'Lumina Pay performance marketing dashboard and dark glass fintech card on stone desk',
    challenge: 'Lumina Pay needed to communicate enterprise trust and modern speed to finance leaders while cutting rising LinkedIn and Google acquisition costs.',
    strategy: 'Paired sleek dark-espresso and champagne-gold UI product renders with benefit-first LinkedIn thought-leader ads and retargeting landing modules.',
    kpis: [
      { value: '-41%', label: 'Blended CAC' },
      { value: '5.2%', label: 'Demo Page Conversion' },
      { value: '2,400+', label: 'Qualified B2B Leads' }
    ],
    deliverables: ['Campaign Art Direction', 'LinkedIn & Google Ads', 'UI Mockup Renders', 'Lead Gen Funnel']
  },
  {
    id: 'maison-solis',
    title: 'Maison Solis',
    categoryLabel: 'Editorial Brand Identity',
    categories: ['branding', 'packaging'],
    year: '2025',
    resultBadge: '2.9x Brand Valuation',
    summary: 'Monogram identity, tactile cotton-paper stationery, and architectural brand publication for a boutique design studio.',
    image: 'assets/work-solis.svg',
    imageAlt: 'Maison Solis embossed stationery and editorial print spread on linen surface',
    challenge: 'Maison Solis sought an elevated print and digital presence worthy of ultra-luxury residential hospitality clients.',
    strategy: 'Developed a timeless serif wordmark, blind-embossed stationery suite, and minimalist editorial lookbook reflecting spatial calm and warmth.',
    kpis: [
      { value: '+165%', label: 'Inbound Retainer Inquiries' },
      { value: '2.9x', label: 'Avg. Project Ticket' },
      { value: '12', label: 'Global Press Features' }
    ],
    deliverables: ['Monogram System', 'Editorial Print Book', 'Stationery Suite', 'Art Direction']
  },
  {
    id: 'noor-atelier',
    title: 'Noor Atelier',
    categoryLabel: 'Lifecycle Email & Digital Growth',
    categories: ['marketing', 'social'],
    year: '2026',
    resultBadge: '39% Email Revenue Share',
    summary: 'Full Klaviyo email design overhaul, automated retention flows, and responsive launch campaign templates.',
    image: 'assets/work-noor.svg',
    imageAlt: 'Noor Atelier tablet and smartphone displaying luxury email marketing and web layout',
    challenge: 'Noor Atelier relied heavily on paid acquisition with low repeat purchase rates and inconsistent visual storytelling in their newsletters.',
    strategy: 'Rebuilt all 7 core automated email flows with editorial modular layouts, editorial copywriting, and VIP early-access campaign launches.',
    kpis: [
      { value: '39%', label: 'Total Store Revenue from Email' },
      { value: '48.4%', label: 'Avg. Campaign Open Rate' },
      { value: '+64%', label: '90-Day Repeat Orders' }
    ],
    deliverables: ['Klaviyo Flow Design', 'Email Copywriting', 'Landing Page UI', 'Retention Strategy']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('case-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const form = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');
  const serviceChips = document.querySelectorAll('#service-chips .chip');
  const toast = document.getElementById('toast');

  // Sticky Header Scroll State
  const handleScroll = () => {
    if (window.scrollY > 18) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Menu Drawer
  const setDrawerOpen = (isOpen) => {
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('open');
    setDrawerOpen(!isOpen);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // Render Portfolio Cards
  function renderProjects(filter = 'all') {
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

    portfolioGrid.innerHTML = filtered.map((project) => `
      <article class="work-card" tabindex="0" data-project-id="${project.id}" aria-label="Open case study for ${project.title}">
        <div class="work-thumb">
          <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" />
          <span class="work-hover-pill">View Case Study &rarr;</span>
        </div>
        <div class="work-card-body">
          <div class="work-meta-top">
            <span class="work-category">${project.categoryLabel}</span>
            <span class="work-result-badge">${project.resultBadge}</span>
          </div>
          <h3 class="work-title">${project.title}</h3>
          <p class="work-summary">${project.summary}</p>
        </div>
      </article>
    `).join('');

    portfolioGrid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.projectId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.projectId);
        }
      });
    });
  }

  renderProjects('all');

  // Filter Bar Logic
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

  // Case Study Modal Logic
  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    modalBody.innerHTML = `
      <img src="${project.image}" alt="${project.imageAlt}" class="modal-hero-img" />
      <div class="modal-kicker">${project.categoryLabel} &bull; ${project.year}</div>
      <h2 class="modal-title" id="modal-title">${project.title}</h2>
      <p style="color: var(--text-secondary); margin: 0;">${project.summary}</p>

      <div class="modal-kpi-grid">
        ${project.kpis.map((kpi) => `
          <div class="modal-kpi">
            <strong>${kpi.value}</strong>
            <span>${kpi.label}</span>
          </div>
        `).join('')}
      </div>

      <div class="modal-columns">
        <div class="modal-block">
          <h4>The Challenge</h4>
          <p>${project.challenge}</p>
        </div>
        <div class="modal-block">
          <h4>Creative &amp; Growth Strategy</h4>
          <p>${project.strategy}</p>
        </div>
      </div>

      <div class="modal-tags">
        ${project.deliverables.map((item) => `<span>${item}</span>`).join('')}
      </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Service Chips Selection (Multi-select)
  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  // Toast Helper
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 3600);
  }

  // Social Pill Demo Feedback
  document.querySelectorAll('.social-pill').forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`${pill.dataset.social} portfolio profile ready to link with your live URL.`);
    });
  });

  // Inquiry Form Validation & Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const selectedServices = Array.from(serviceChips)
      .filter((c) => c.classList.contains('active'))
      .map((c) => c.dataset.value);

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    formFeedback.className = 'form-feedback';

    if (!name || !emailValid || !message) {
      formFeedback.classList.add('error');
      formFeedback.textContent = 'Please enter your name, a valid email address, and brief project details.';
      return;
    }

    const serviceText = selectedServices.length ? selectedServices.join(', ') : 'General Creative Inquiry';
    formFeedback.classList.add('success');
    formFeedback.textContent = `Thank you, ${name}! Your ${serviceText} brief has been prepared for Khadija Ali.`;
    showToast('Inquiry received! Khadija responds within 24 hours.');
    form.reset();
    serviceChips.forEach((c, idx) => c.classList.toggle('active', idx === 0));
  });

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
