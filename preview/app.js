/* ==========================================================================
   Prince Boateng Asare — Interactive Portfolio Preview Controller
   Zero heavy runtime dependencies; uses native <dialog>, CSS transitions,
   :user-invalid ARIA sync, and IntersectionObserver reveals.
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  const announcer = document.getElementById('live-announcer');
  let announceTimer;

  function announce(message) {
    if (!announcer) return;
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => { announcer.textContent = message; }, 120);
  }

  /* ------------------------------------------------------------------------
     1. Dual-Personality Mode Switch (Executive <-> Technical)
     ------------------------------------------------------------------------ */
  const modeButtons = document.querySelectorAll('[data-mode-trigger]');

  function setMode(mode, persist = true) {
    const next = mode === 'technical' ? 'technical' : 'executive';
    root.dataset.mode = next;
    modeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.modeTrigger === next ? 'true' : 'false');
    });
    if (persist) {
      try { localStorage.setItem('pba-mode', next); } catch (_) {}
      announce(`Switched to ${next === 'technical' ? 'Technical' : 'Executive'} view.`);
    }
  }

  // Sync initial aria-pressed from FOUC script state
  setMode(root.dataset.mode || 'executive', false);

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.modeTrigger));
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'pba-mode' && (e.newValue === 'executive' || e.newValue === 'technical')) {
      setMode(e.newValue, false);
    }
    if (e.key === 'pba-color-scheme') {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
    }
  });

  /* ------------------------------------------------------------------------
     2. Two-State Color Scheme Toggle (Modern Web Guidance pattern)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function currentRenderedScheme() {
    if (schemeMeta.content === 'dark') return 'dark';
    if (schemeMeta.content === 'light') return 'light';
    return darkQuery.matches ? 'dark' : 'light';
  }

  themeToggle?.addEventListener('click', () => {
    const systemScheme = darkQuery.matches ? 'dark' : 'light';
    const target = currentRenderedScheme() === 'dark' ? 'light' : 'dark';
    if (target === systemScheme) {
      schemeMeta.content = 'light dark';
      try { localStorage.removeItem('pba-color-scheme'); } catch (_) {}
    } else {
      schemeMeta.content = target;
      try { localStorage.setItem('pba-color-scheme', target); } catch (_) {}
    }
    announce(`Theme switched to ${target} mode.`);
  });

  /* ------------------------------------------------------------------------
     3. Project Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectRows = document.querySelectorAll('.project-row');
  const emptyState = document.getElementById('projects-empty');
  const resetFilterBtn = document.getElementById('reset-filter');

  function applyFilter(category) {
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.filter === category ? 'true' : 'false');
    });
    let visibleCount = 0;
    projectRows.forEach((row) => {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
      if (match) {
        row.classList.add('is-visible');
        visibleCount++;
      }
    });
    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });
  resetFilterBtn?.addEventListener('click', () => applyFilter('all'));

  /* ------------------------------------------------------------------------
     4. Native <dialog> Case Study Drawer Data & Handler
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    rawsrc: {
      category: 'UX Design & Development',
      title: 'rawsrc Commodities Marketplace',
      metrics: '80% user agreeability · 100% CTA conversion · AAA+ accessibility',
      challenge:
        'The commodities market suffered from mistrust between buyers and suppliers, fragmented supply chains, and unequal access to fair trading platforms. Users needed a transparent environment where they could trade confidently.',
      approach:
        'Ran discovery research to pinpoint trust barriers, sketched low-fidelity wireframes across landing, registration, and produce pages, and iterated high-fidelity prototypes with strict focus on navigation clarity and contrast.',
      impact:
        'Achieved an AAA+ color contrast rating verified with WebAIM tools and lifted primary POST button conversion to 100% by isolating it as a clear standalone action. Usability testing recorded 80% agreeability and maneuverability.',
      techNotes:
        'Token-level contrast calibration (WebAIM AAA+), isolated primary action hierarchy, moderated task-completion usability tests across registration and produce posting.'
    },
    payall: {
      category: 'Mobile App Design',
      title: 'payall Payment App',
      metrics: 'One app for local payments · 3 core UX principles',
      challenge:
        'Shoppers faced friction juggling multiple payment apps, long checkout bottlenecks, and time constraints at neighborhood shops. They wanted one calm, trustworthy tool covering every local purchase.',
      approach:
        'Mapped MVP user stories for finding nearby shops, checking proximity, searching items, comparing prices, and completing checkout. Iterated wireframes and ran usability sessions to strip unnecessary taps.',
      impact:
        'Structured the product around Efficiency, Convenience, and Less Hustle. Test participants reported feeling relaxed and secure leaving physical wallets behind. Architected for Flutter delivery on Android, iOS, and Web.',
      techNotes:
        'Cross-platform Flutter UI architecture target, proximity-first discovery flow, card onboarding state machine, and price comparison cards.'
    },
    wenotek: {
      category: 'Software Engineering',
      title: 'WENOTEK Training Platform',
      metrics: '300 youth trained in Flutter · Enterprise delivery & docs',
      challenge:
        'Organizations needed engineers who could ship reliable enterprise software while transferring modern development skills to growing teams.',
      approach:
        'Balanced three engineering pillars: Training (Flutter curriculum and hands-on mentorship), Development (enterprise client solutions and e-voting app design), and Writing (technical docs and SEO content).',
      impact:
        'Trained 300 youth in mobile app development using Flutter, delivered enterprise software initiatives, and established repeatable knowledge-sharing standards.',
      techNotes:
        'Flutter mobile curriculum, e-voting UI/UX flow design, technical documentation systems, and SEO content pipeline.'
    },
    'aiti-kace': {
      category: 'Research & Development',
      title: 'AITI-KACE Research & Development',
      metrics: 'National ICT impact · World Bank / eTransform',
      challenge:
        'Ghana’s growing technology sector required skilled practitioners and research-backed digital platforms to accelerate national transformation.',
      approach:
        'Worked at the Ghana-India Kofi Annan Centre of Excellence in ICT across three tracks: digital teacher training (eTransform/World Bank), internal HR software engineering, and nationwide UX needs assessments.',
      impact:
        'Contributed to national technology initiatives that sparked ecosystem ventures including STEMAIDE Africa and IoT Network Hub Africa, expanding local technical capacity.',
      techNotes:
        'Internal HR software architecture, multi-region UX synthesis, train-the-trainer curriculum engineering, and applied ICT R&D.'
    },
    'design-lab': {
      category: 'Brand Identity',
      title: 'Identity Design Lab',
      metrics: '3 concepts · Psychometric alignment · Programmatic SVG',
      challenge:
        'Needed a personal identity capturing both Executive discipline (results and order) and Technical precision (code and systems) using raw SVG and CSS.',
      approach:
        'Built an interactive lab exploring three philosophies: 01. The Structural Reformer, 02. Absolute Clarity (Swiss Style), and 03. The Digital Architect.',
      impact:
        'Adopted 02. Absolute Clarity for its unpretentious confidence and instant legibility from 16px favicon to billboard scale.',
      techNotes:
        'Pure vector SVG marks using currentColor and CSS custom properties, zero raster asset dependency, seamless light/dark polarity.'
    }
  };

  const projectDialog = document.getElementById('project-dialog');
  const projectDialogCat = document.getElementById('project-dialog-cat');
  const projectDialogBody = document.getElementById('project-dialog-body');
  const projectDialogCta = document.getElementById('project-dialog-cta');

  function openProject(id) {
    const p = PROJECTS[id];
    if (!p || !projectDialog) return;
    const isTech = root.dataset.mode === 'technical';
    projectDialogCat.textContent = p.category;
    projectDialogBody.innerHTML = `
      <h2 id="project-dialog-title" class="drawer-title">${p.title}</h2>
      <p class="project-outcome">${p.metrics}</p>
      <div class="drawer-section">
        <h3>01 / The Challenge</h3>
        <p>${p.challenge}</p>
      </div>
      <div class="drawer-section">
        <h3>02 / The Approach</h3>
        <p>${p.approach}</p>
      </div>
      <div class="drawer-section">
        <h3>03 / The Impact</h3>
        <p>${p.impact}</p>
      </div>
      ${isTech ? `
      <div class="drawer-section">
        <h3>04 / Technical Notes</h3>
        <p class="mono" style="font-size: 0.85rem; line-height: 1.65;">${p.techNotes}</p>
      </div>` : ''}
    `;
    projectDialog.showModal();
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.openProject));
  });

  projectDialogCta?.addEventListener('click', () => {
    projectDialog?.close();
  });

  // Insight Reader Dialog
  const insightDialog = document.getElementById('insight-dialog');
  document.getElementById('open-insight-btn')?.addEventListener('click', () => insightDialog?.showModal());

  // Mobile Nav Dialog
  const mobileNavDialog = document.getElementById('mobile-nav-dialog');
  document.getElementById('mobile-menu-open')?.addEventListener('click', () => mobileNavDialog?.showModal());
  mobileNavDialog?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNavDialog.close());
  });

  // Close buttons
  document.getElementById('project-dialog-close')?.addEventListener('click', () => projectDialog?.close());
  document.getElementById('insight-dialog-close')?.addEventListener('click', () => insightDialog?.close());
  document.getElementById('mobile-nav-close')?.addEventListener('click', () => mobileNavDialog?.close());
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.closeDialog)?.close());
  });

  // Safari light-dismiss fallback for <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Identity Design Lab
     ------------------------------------------------------------------------ */
  const CONCEPTS = {
    reformer: {
      title: 'The Structural Reformer',
      desc: 'Order from Chaos. A geometric monogram relying on pure architectural forms where shared vertical strokes imply decisive efficiency.',
      svg: `<svg class="lab-specimen-svg" viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Structural Reformer monogram">
        <rect x="24" y="18" width="12" height="84" fill="currentColor"/>
        <path d="M36 18H74C90 18 100 28 100 42C100 56 90 66 74 66H36V52H72C80 52 86 48 86 42C86 36 80 32 72 32H36V18Z" fill="currentColor"/>
        <rect x="108" y="18" width="12" height="84" fill="var(--active-accent)"/>
        <path d="M120 18H154C168 18 176 26 176 38C176 47 170 54 162 57C172 60 180 68 180 80C180 94 170 102 154 102H120V88H152C160 88 166 84 166 78C166 72 160 66 150 66H120V52H150C158 52 162 47 162 41C162 35 158 32 150 32H120V18Z" fill="currentColor"/>
        <line x1="204" y1="22" x2="204" y2="98" stroke="var(--border-strong)" stroke-width="1"/>
        <text x="224" y="56" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="18" font-weight="600">Prince Boateng</text>
        <text x="224" y="80" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.2">ASARE // 01</text>
      </svg>`
    },
    clarity: {
      title: 'Absolute Clarity',
      desc: 'No symbols, no metaphors. Just the initials and name presented with disciplined Swiss spacing and an authoritative period. Legible from 16px favicon to billboard.',
      svg: `<svg class="lab-specimen-svg" viewBox="0 0 380 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Absolute Clarity Swiss monogram">
        <text x="24" y="82" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="72" font-weight="700" letter-spacing="-4">PB<tspan fill="var(--active-accent)">.</tspan></text>
        <line x1="158" y1="24" x2="158" y2="96" stroke="var(--border-strong)" stroke-width="1"/>
        <text x="180" y="56" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.5">Prince Boateng Asare</text>
        <text x="180" y="80" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.2">SWISS STYLE // SELECTED</text>
      </svg>`
    },
    architect: {
      title: 'The Digital Architect',
      desc: 'Code as Art. Angle brackets frame the monogram, signaling that human judgment sits at the center of the engineered system.',
      svg: `<svg class="lab-specimen-svg" viewBox="0 0 380 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Digital Architect monogram">
        <text x="18" y="76" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="42" font-weight="600" letter-spacing="-2"><tspan fill="var(--active-accent)">&lt;</tspan>PB<tspan fill="var(--active-accent)">/&gt;</tspan></text>
        <text x="196" y="56" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="14" font-weight="500">// Prince Boateng</text>
        <text x="196" y="78" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="11">role: "Creative Reformer"</text>
      </svg>`
    }
  };

  let activeConcept = 'clarity';
  let labTimer;
  const labCanvas = document.getElementById('lab-canvas');
  const labTitle = document.getElementById('lab-stage-title');
  const labDesc = document.getElementById('lab-stage-desc');
  const labTabs = document.querySelectorAll('[data-concept]');

  function renderConcept(key, animate = true) {
    const c = CONCEPTS[key];
    if (!c || !labCanvas) return;
    activeConcept = key;
    clearTimeout(labTimer);
    labTabs.forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.concept === key ? 'true' : 'false'));
    const apply = () => {
      labCanvas.innerHTML = c.svg;
      labTitle.textContent = c.title;
      labDesc.textContent = c.desc;
      labCanvas.classList.remove('is-switching');
    };
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    labCanvas.classList.add('is-switching');
    labTimer = setTimeout(apply, 90);
  }

  renderConcept('clarity', false);
  labTabs.forEach((btn) => btn.addEventListener('click', () => renderConcept(btn.dataset.concept)));

  // Copy helpers
  async function copyWithFeedback(text, labelEl, defaultText) {
    try {
      await navigator.clipboard.writeText(text);
      labelEl.textContent = 'Copied';
      announce(`${defaultText} succeeded.`);
    } catch (_) {
      labelEl.textContent = 'Copy unavailable';
    }
    setTimeout(() => { labelEl.textContent = defaultText; }, 1600);
  }

  document.getElementById('copy-svg-btn')?.addEventListener('click', () => {
    const label = document.getElementById('copy-svg-label');
    if (label && CONCEPTS[activeConcept]) {
      copyWithFeedback(CONCEPTS[activeConcept].svg, label, 'Copy SVG');
    }
  });

  document.getElementById('copy-essay-code')?.addEventListener('click', () => {
    const code = document.getElementById('essay-code')?.textContent || '';
    const label = document.getElementById('copy-essay-label');
    if (label) copyWithFeedback(code, label, 'Copy snippet');
  });

  /* ------------------------------------------------------------------------
     6. Accessible Form Validation (:user-invalid + ARIA sync + Submit State)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const submitLabel = document.getElementById('contact-submit-label');
  const successBox = document.getElementById('contact-success');
  const successSummary = document.getElementById('contact-success-summary');
  const resetBtn = document.getElementById('contact-reset');

  function linkError(el, shown) {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  if (form) {
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const touched = new WeakSet();
    let submitted = false;
    const fields = form.querySelectorAll('input, select, textarea');

    fields.forEach((el) => el.setAttribute('aria-invalid', 'false'));

    function syncField(el, announceErr = false) {
      if (!el.matches?.('input, select, textarea')) return;
      const shouldShowFallback = submitted || (!supportsUserInvalid && touched.has(el));
      const isInvalid = supportsUserInvalid && !submitted
        ? el.matches(':user-invalid')
        : (shouldShowFallback && !el.validity.valid);
      el.classList.toggle('user-invalid-fallback', shouldShowFallback && !el.validity.valid);
      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      linkError(el, isInvalid);
      if (isInvalid && announceErr && el.dataset.error) {
        const msg = document.getElementById(el.dataset.error)?.textContent?.trim();
        if (msg) announce(msg);
      }
    }

    form.addEventListener('blur', (e) => {
      touched.add(e.target);
      syncField(e.target, true);
    }, true);

    form.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncField(e.target, false);
    });

    form.addEventListener('invalid', (e) => {
      touched.add(e.target);
      syncField(e.target, false);
    }, true);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        submitted = true;
        fields.forEach((el) => {
          touched.add(el);
          syncField(el, false);
        });
        const firstInvalid = form.querySelector(':invalid');
        firstInvalid?.focus();
        announce('Please fix the highlighted form fields before sending.');
        return;
      }

      submitted = false;

      // Simulated submitting state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Sending...</span>`;

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const project = form.elements.project.value || 'General inquiry';
      const timeline = form.elements.timeline.value || 'Flexible';

      setTimeout(() => {
        form.hidden = true;
        successSummary.textContent = `Thanks, ${name}. Captured ${project} (timeline: ${timeline}) for reply to ${email}. Connect a real backend endpoint when deploying.`;
        successBox.hidden = false;
        successBox.focus();
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span id="contact-submit-label">Send Message</span>`;
        announce('Inquiry captured in preview mode.');
      }, 480);
    });

    resetBtn?.addEventListener('click', () => {
      form.reset();
      submitted = false;
      form.hidden = false;
      successBox.hidden = true;
      fields.forEach((el) => {
        touched.delete(el);
        el.classList.remove('user-invalid-fallback');
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
      });
      form.elements.name.focus();
    });
  }

  /* ------------------------------------------------------------------------
     7. Subtle Scroll Reveal (transform + opacity only, once)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
    reveals.forEach((el) => observer.observe(el));
  }
})();
