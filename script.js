/* =========================================================
   IGNISIA 2027 · INTERACTIVE SPONSORSHIP EXPERIENCE
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initSilkCanvases();
  initScrollUI();
  initRevealAndCounters();
  initMascotInteractions();
  initIndustryMatcher();
  initTimelineScrubber();
  initCampusTabs();
  initTierConfigurator();
  initCopyAndModal();
  initIgnixQA();
  initCustomCursor();
  initDeckMode();
  initScreenNavigation();
});

/* ---------------------------------------------------------
   1. FLOWING VIOLET SILK-RIBBON CANVAS (HERO & FOOTER)
   --------------------------------------------------------- */
function initSilkCanvases() {
  const canvases = ['heroCanvas', 'footerCanvas']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!canvases.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  canvases.forEach((canvas) => {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let time = Math.random() * 100;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRibbon = () => {
      ctx.clearRect(0, 0, width, height);

      const ribbons = [
        { amp: 55, freq: 0.0024, speed: 0.008, yBase: height * 0.38, width: 120, color: 'rgba(130, 88, 255, 0.16)' },
        { amp: 70, freq: 0.0019, speed: -0.006, yBase: height * 0.56, width: 160, color: 'rgba(180, 145, 255, 0.12)' },
        { amp: 42, freq: 0.0031, speed: 0.011, yBase: height * 0.72, width: 90, color: 'rgba(108, 71, 255, 0.18)' },
        { amp: 32, freq: 0.0026, speed: 0.009, yBase: height * 0.48, width: 2.2, color: 'rgba(224, 208, 255, 0.25)' }
      ];

      ribbons.forEach((r, idx) => {
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 18) {
          const wave =
            Math.sin(x * r.freq + time * r.speed * 60 + idx) * r.amp +
            Math.cos(x * r.freq * 0.65 - time * 0.35 + idx) * (r.amp * 0.45);
          const y = r.yBase + wave;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      });
    };

    const loop = () => {
      time += 0.014;
      drawRibbon();
      if (!prefersReducedMotion) {
        requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    loop();
  });
}

/* ---------------------------------------------------------
   2. SCROLL PROGRESS, NAVBAR & MOBILE DRAWER
   --------------------------------------------------------- */
function initScrollUI() {
  const progress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, scrolled)}%`;
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 36);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ---------------------------------------------------------
   3. REVEAL ON SCROLL & NUMBER COUNTERS
   --------------------------------------------------------- */
function initRevealAndCounters() {
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter');

  const animateCounter = (el) => {
    if (el.dataset.animated) return;
    el.dataset.animated = 'true';
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = `${value.toLocaleString('en-IN')}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((el) => observer.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((c) => counterObserver.observe(c));
}

/* ---------------------------------------------------------
   4. INTERACTIVE IGNIX MASCOT
   --------------------------------------------------------- */
function initMascotInteractions() {
  const stage = document.getElementById('mascotStage');
  const mascot = document.getElementById('ignixMascot');
  const speechText = document.getElementById('ignixSpeechText');
  const heroAskBtn = document.getElementById('heroAskIgnixBtn');

  if (!mascot || !speechText) return;

  const lines = [
    '4 months of visibility · 1,140 finalists! Click me ✨',
    '2,500+ registrants & 50+ industry jurors on campus 🚀',
    'NVIDIA & Cybage joined us in 2026 — your brand next? 💜',
    'Name a prize in any of our 7 competitions from ₹75,000 🏆',
    'Get your full Impact Report & Finalist CV book in 2 weeks 📊'
  ];
  let idx = 0;

  const cycleSpeech = () => {
    idx = (idx + 1) % lines.length;
    speechText.textContent = lines[idx];
    mascot.classList.add('is-excited');
    clearTimeout(window.__ignixExcitedTimer);
    window.__ignixExcitedTimer = setTimeout(() => {
      mascot.classList.remove('is-excited');
    }, 1600);
  };

  mascot.addEventListener('click', (e) => {
    if (e.target.closest('#heroAskIgnixBtn')) return;
    cycleSpeech();
  });

  if (heroAskBtn) {
    heroAskBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof window.__openIgnixChat === 'function') {
        window.__openIgnixChat();
      }
    });
  }

  mascot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cycleSpeech();
    }
  });

  if (stage) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      mascot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    stage.addEventListener('mouseleave', () => {
      mascot.style.transform = '';
    });
  }
}

/* ---------------------------------------------------------
   5. INDUSTRY TRACK MATCHER
   --------------------------------------------------------- */
function initIndustryMatcher() {
  const filterWrap = document.getElementById('industryFilters');
  const cards = document.querySelectorAll('#competitionsGrid .comp-card[data-industry]');

  if (!filterWrap || !cards.length) return;

  filterWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;

    filterWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.remove('is-dimmed', 'is-highlighted');
      if (filter === 'all') return;
      if (card.dataset.industry === filter) {
        card.classList.add('is-highlighted');
      } else {
        card.classList.add('is-dimmed');
      }
    });
  });
}

/* ---------------------------------------------------------
   6. 4-MONTH TIMELINE SCRUBBER
   --------------------------------------------------------- */
function initTimelineScrubber() {
  const track = document.getElementById('timelineTrack');
  const badge = document.getElementById('phaseBadge');
  const title = document.getElementById('phaseTitle');
  const desc = document.getElementById('phaseDesc');

  if (!track || !badge || !title || !desc) return;

  const phases = [
    {
      badge: 'DECEMBER · CAMPAIGN LAUNCH',
      title: 'Official Brand Reveal & Press Launch',
      desc: 'Sponsor logos go live on the Ignisia 2027 website, launch announcement reels, partner college posters, and international university outreach.'
    },
    {
      badge: 'DEC – JAN · REGISTRATIONS',
      title: '2,500+ Student Registrations Across India & Abroad',
      desc: 'Continuous social media spotlights, dedicated sponsor promotion posts, and problem statement releases to drive developer & student adoption.'
    },
    {
      badge: '30 JAN – 10 FEB 2027 · ONLINE ROUND 1',
      title: 'Online Screening & Product Adoption Phase',
      desc: 'All 7 competitions run online Round 1. Sponsors offering APIs, cloud credits, or custom challenges see direct hands-on adoption across hundreds of teams.'
    },
    {
      badge: '2–3 APRIL 2027 · ON CAMPUS',
      title: 'Grand Finale at MIT-WPU Pune',
      desc: '285 shortlisted teams (1,140 finalists) compete across Vyas Building, Atri Building, and Vivekananda Hall. Full stage branding, booth footfall, speaking slots, and named prizes announced live.'
    },
    {
      badge: 'WITHIN 2 WEEKS AFTER · ROI',
      title: 'Measured Impact Report & Finalist CV Book',
      desc: 'Receive your custom impact dossier with reach & footfall numbers, high-res photos and aftermovie clips, social analytics, and consented finalist CVs.'
    }
  ];

  let currentPhase = 3;
  const detailBox = document.getElementById('timelineDetail');

  track.addEventListener('click', (e) => {
    const node = e.target.closest('.timeline-node');
    if (!node) return;

    const index = Number(node.dataset.phase);
    const data = phases[index];
    if (!data) return;

    currentPhase = index;
    track.querySelectorAll('.timeline-node').forEach((n) => n.classList.remove('active'));
    node.classList.add('active');

    badge.textContent = data.badge;
    title.textContent = data.title;
    desc.textContent = data.desc;
  });

  if (detailBox) {
    const openPhaseScreen = () => {
      if (typeof window.__openScreen === 'function') {
        window.__openScreen(`phase-${currentPhase}`);
      }
    };
    detailBox.addEventListener('click', openPhaseScreen);
    detailBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPhaseScreen();
      }
    });
  }
}

/* ---------------------------------------------------------
   7. CAMPUS EXPERIENCE TOGGLE
   --------------------------------------------------------- */
function initCampusTabs() {
  const buttons = document.querySelectorAll('[data-campus-tab]');
  const brandPanel = document.getElementById('campusBrand');
  const crowdPanel = document.getElementById('campusCrowd');

  if (!buttons.length || !brandPanel || !crowdPanel) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.dataset.campusTab;
      brandPanel.classList.toggle('active', tab === 'brand');
      crowdPanel.classList.toggle('active', tab === 'crowd');
    });
  });
}

/* ---------------------------------------------------------
   8. INTERACTIVE TIER MATRIX & PACKAGE CONFIGURATOR
   --------------------------------------------------------- */
const tierData = {
  title: {
    name: 'Title Sponsor',
    tag: 'TITLE SPONSOR · EXCLUSIVE',
    price: '₹3,00,000',
    modalValue: 'Title Sponsor (₹3,00,000 - Exclusive)',
    details:
      'Exclusive naming rights: "MIT-WPU International Tech Fest – Ignisia 2027, presented by [Your Brand]". Guest of honour with speaking slot, XL logo on all creatives & participant kits, premium booth & full 4-month digital campaign.'
  },
  stage: {
    name: 'Stage Partner',
    tag: 'STAGE PARTNER · ON STAGE',
    price: 'from ₹2,00,000',
    modalValue: 'Stage Partner (from ₹2,00,000)',
    details:
      'Company representative invited on stage as a guest at the inauguration or valedictory with formal recognition, plus a named prize, logo on all creatives, campus booth & digital promotion.'
  },
  track: {
    name: 'Track Sponsor',
    tag: 'TRACK SPONSOR · NAMED PRIZE',
    price: 'from ₹75,000',
    modalValue: 'Track Sponsor (from ₹75,000)',
    details:
      'An entire prize is named after your brand — announced on stage and printed on winners\' certificates. Includes logo on all creatives, campus booth on both days & digital promotion.'
  },
  booth: {
    name: 'Booth Partner',
    tag: 'BOOTH PARTNER · ON CAMPUS',
    price: 'from ₹55,000',
    modalValue: 'Booth Partner (from ₹55,000)',
    details:
      'Dedicated booth at MIT-WPU Campus on both finale days (2–3 April 2027) to showcase products, engage thousands of students, or run live hiring — plus digital promotion.'
  },
  digital: {
    name: 'Digital Partner',
    tag: 'DIGITAL PARTNER · ONLINE',
    price: '₹25,000',
    modalValue: 'Digital Partner (₹25,000)',
    details:
      'Logo featured on the Ignisia 2027 website and social channels, plus a dedicated promotional post across our 4-month campaign.'
  }
};

const packageState = {
  tier: 'title',
  brand: '',
  track: 'Agentic AI Hackathon',
  addons: new Set()
};

function initTierConfigurator() {
  const matrix = document.getElementById('tierMatrix');
  const brandInput = document.getElementById('brandNameInput');
  const trackPickerGroup = document.getElementById('trackPickerGroup');
  const trackSelect = document.getElementById('namedTrackSelect');
  const addonPills = document.getElementById('addonPills');
  const lockBtn = document.getElementById('lockPackageBtn');

  const headingEl = document.getElementById('selectedTierHeading');
  const detailsEl = document.getElementById('selectedTierDetails');
  const tagEl = document.getElementById('ticketTierTag');
  const priceEl = document.getElementById('ticketPrice');
  const previewLineEl = document.getElementById('ticketPreviewLine');
  const addonsSummaryEl = document.getElementById('ticketAddonsSummary');
  const campusPreviewBrand = document.getElementById('campusPreviewBrand');

  const renderPreview = () => {
    const t = tierData[packageState.tier];
    const safeBrand = packageState.brand.trim() || '[Your Brand]';

    if (headingEl) headingEl.textContent = t.name;
    if (detailsEl) detailsEl.textContent = t.details;
    if (tagEl) tagEl.textContent = t.tag;
    if (priceEl) priceEl.textContent = t.price;
    if (campusPreviewBrand) campusPreviewBrand.textContent = safeBrand;

    if (trackPickerGroup) {
      trackPickerGroup.style.display = packageState.tier === 'track' ? 'block' : 'none';
    }

    if (previewLineEl) {
      if (packageState.tier === 'title') {
        previewLineEl.innerHTML = `MIT-WPU Ignisia 2027, presented by <strong>${escapeHtml(safeBrand)}</strong>`;
      } else if (packageState.tier === 'track') {
        previewLineEl.innerHTML = `<strong>${escapeHtml(safeBrand)}</strong> Prize for ${escapeHtml(packageState.track)}`;
      } else if (packageState.tier === 'stage') {
        previewLineEl.innerHTML = `Stage Guest &amp; Named Prize by <strong>${escapeHtml(safeBrand)}</strong>`;
      } else if (packageState.tier === 'booth') {
        previewLineEl.innerHTML = `On-Campus Showcase &amp; Hiring Booth · <strong>${escapeHtml(safeBrand)}</strong>`;
      } else {
        previewLineEl.innerHTML = `Official Digital Partner · <strong>${escapeHtml(safeBrand)}</strong>`;
      }
    }

    if (addonsSummaryEl) {
      const list = Array.from(packageState.addons);
      addonsSummaryEl.innerHTML = list.length
        ? `<span>Add-ons:</span> ${escapeHtml(list.join(', '))}`
        : `<span>Add-ons:</span> None selected yet`;
    }
  };

  if (matrix) {
    matrix.addEventListener('click', (e) => {
      const cell = e.target.closest('[data-tier]');
      if (!cell) return;
      const tier = cell.dataset.tier;
      if (!tierData[tier]) return;

      packageState.tier = tier;
      matrix.querySelectorAll('[data-tier]').forEach((el) => {
        el.classList.toggle('is-selected', el.dataset.tier === tier);
      });
      renderPreview();
    });
  }

  if (brandInput) {
    brandInput.addEventListener('input', (e) => {
      packageState.brand = e.target.value;
      renderPreview();
    });
  }

  if (trackSelect) {
    trackSelect.addEventListener('change', (e) => {
      packageState.track = e.target.value;
      renderPreview();
    });
  }

  if (addonPills) {
    addonPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.addon-pill');
      if (!btn) return;
      const addon = btn.dataset.addon;
      if (packageState.addons.has(addon)) {
        packageState.addons.delete(addon);
        btn.classList.remove('active');
      } else {
        packageState.addons.add(addon);
        btn.classList.add('active');
      }
      renderPreview();
    });
  }

  const openTierScreenBtn = document.getElementById('openSelectedTierScreenBtn');

  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      openConciergeModal(true);
    });
  }

  if (openTierScreenBtn) {
    openTierScreenBtn.addEventListener('click', () => {
      if (typeof window.__openScreen === 'function') {
        window.__openScreen(`tier-${packageState.tier}`);
      }
    });
  }

  renderPreview();
}

/* ---------------------------------------------------------
   9. CLIPBOARD COPY, TOAST & CONCIERGE MODAL
   --------------------------------------------------------- */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function openConciergeModal(prefillFromConfigurator = false) {
  const modal = document.getElementById('conciergeModal');
  const orgInput = document.getElementById('orgInput');
  const tierSelect = document.getElementById('tierSelectInput');
  const notesInput = document.getElementById('notesInput');

  if (!modal) return;

  if (prefillFromConfigurator) {
    const t = tierData[packageState.tier];
    if (orgInput && packageState.brand.trim()) {
      orgInput.value = packageState.brand.trim();
    }
    if (tierSelect && t) {
      tierSelect.value = t.modalValue;
    }
    if (notesInput) {
      const parts = [];
      if (packageState.tier === 'track') {
        parts.push(`Preferred Named Prize Track: ${packageState.track}`);
      }
      if (packageState.addons.size > 0) {
        parts.push(`Requested Add-ons: ${Array.from(packageState.addons).join(', ')}`);
      }
      notesInput.value = parts.join('\n');
    }
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeConciergeModal() {
  const modal = document.getElementById('conciergeModal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function initCopyAndModal() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Contact: ${value}`);
      }
    });
  });

  const openBtn = document.getElementById('openConciergeBtn');
  const closeBtn = document.getElementById('closeModalBtn');
  const modal = document.getElementById('conciergeModal');
  const form = document.getElementById('conciergeForm');
  const copyBriefBtn = document.getElementById('copyBriefBtn');

  if (openBtn) openBtn.addEventListener('click', () => openConciergeModal(true));
  if (closeBtn) closeBtn.addEventListener('click', closeConciergeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeConciergeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeConciergeModal();
    }
  });

  const buildBriefText = () => {
    const org = (document.getElementById('orgInput')?.value || '[Company Name]').trim();
    const person = (document.getElementById('contactPersonInput')?.value || '[Contact Name]').trim();
    const tier = document.getElementById('tierSelectInput')?.value || 'Sponsorship Inquiry';
    const notes = (document.getElementById('notesInput')?.value || 'None').trim();

    return [
      `Hello Ignisia 2027 Team (Ansh Thakare),`,
      ``,
      `We would like to discuss a sponsorship partnership for MIT-WPU International Tech Fest – Ignisia 2027 (2–3 April 2027).`,
      ``,
      `• Organisation: ${org}`,
      `• Contact: ${person}`,
      `• Preferred Tier: ${tier}`,
      `• Add-ons / Notes: ${notes}`,
      ``,
      `Looking forward to connecting on a call!`
    ].join('\n');
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const org = (document.getElementById('orgInput')?.value || 'Partner').trim();
      const subject = encodeURIComponent(`Ignisia 2027 Sponsorship Inquiry – ${org}`);
      const body = encodeURIComponent(buildBriefText());
      window.location.href = `mailto:tanviyedake2@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client with pre-filled brief!');
      closeConciergeModal();
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const brief = buildBriefText();
      try {
        await navigator.clipboard.writeText(brief);
        showToast('Brief copied! Ready to paste on WhatsApp (+91 92261 39414).');
      } catch {
        showToast('Unable to copy automatically — please use Open Email Draft.');
      }
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

/* ---------------------------------------------------------
   10. BOTTOM-RIGHT "ASK IGNIX" SPONSOR Q&A ASSISTANT
   --------------------------------------------------------- */
function initIgnixQA() {
  const fabBtn = document.getElementById('ignixFabBtn');
  const panel = document.getElementById('ignixChatPanel');
  const closeBtn = document.getElementById('closeChatBtn');
  const messagesEl = document.getElementById('ignixChatMessages');
  const quickChips = document.getElementById('ignixQuickChips');
  const form = document.getElementById('ignixChatForm');
  const input = document.getElementById('ignixChatInput');

  if (!fabBtn || !panel || !messagesEl || !form || !input) return;

  const togglePanel = (open) => {
    const shouldOpen = typeof open === 'boolean' ? open : panel.hidden;
    panel.hidden = !shouldOpen;
    fabBtn.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) {
      setTimeout(() => input.focus(), 60);
    }
  };

  window.__openIgnixChat = () => togglePanel(true);

  fabBtn.addEventListener('click', () => togglePanel());
  if (closeBtn) closeBtn.addEventListener('click', () => togglePanel(false));

  const knowledge = [
    {
      phrases: ['title sponsor', 'exclusive title', 'presented by', '3 lakh', '3,00,000', '300000'],
      keywords: ['title', 'exclusive'],
      answer:
        '<strong>Title Sponsor (Exclusive — ₹3,00,000):</strong> Only 1 slot available. The fest is presented as <em>"MIT-WPU International Tech Fest – Ignisia 2027, presented by [Your Brand]"</em>, with guest-of-honour stage seating, a speaking slot, named prize, XL logo on all creatives &amp; participant kits, and a premium both-day booth.',
      actions: [
        { label: 'Preview Title Sponsor', href: '#tiers' },
        { label: 'Connect with Ansh', href: '#contact' }
      ]
    },
    {
      phrases: ['stage partner', 'guest of honour', 'speaking slot', '2 lakh', '2,00,000', '200000'],
      keywords: ['stage'],
      answer:
        '<strong>Stage Partner (from ₹2,00,000):</strong> A company representative is invited on stage as a formal guest at the inauguration or valedictory. Also includes a named prize, logo on all creatives, a both-day campus booth, and full digital promotion.',
      actions: [{ label: 'See Stage Partner', href: '#tiers' }]
    },
    {
      phrases: ['track sponsor', 'named prize', '75,000', '75000'],
      keywords: ['prize'],
      answer:
        '<strong>Track Sponsor (from ₹75,000):</strong> Name an entire competition prize after your brand (e.g., <em>"[Brand] Prize for the Agentic AI Hackathon"</em>) — announced on stage and printed on winners\' certificates. Includes logo on all creatives, campus booth &amp; digital promotion.',
      actions: [{ label: 'Pick Your Track', href: '#tiers' }]
    },
    {
      phrases: ['booth partner', 'campus booth', 'stall', '55,000', '55000'],
      keywords: ['booth', 'showcase'],
      answer:
        '<strong>Booth Partner (from ₹55,000):</strong> Get a dedicated booth on campus across both finale days (2–3 April 2027) right next to the student crowd to showcase products, run demos, or recruit — plus digital promotion.',
      actions: [{ label: 'View Campus Setup', href: '#campus' }]
    },
    {
      phrases: ['digital partner', '25,000', '25000', 'online only'],
      keywords: ['digital', 'social'],
      answer:
        '<strong>Digital Partner (₹25,000):</strong> Your logo featured on the official Ignisia 2027 website and social channels, plus a dedicated promotional post across our campaign.',
      actions: [{ label: 'View Digital Tier', href: '#tiers' }]
    },
    {
      phrases: ['tiers', 'pricing', 'packages', 'how much', 'cost', 'budget', 'rate', 'fee'],
      keywords: ['tier', 'price', 'package', 'pricing'],
      answer:
        'Our 5 tiers range from <strong>₹25,000</strong> to <strong>₹3,00,000</strong> (each tier includes all benefits below it):<br>• <strong>Title Sponsor:</strong> ₹3,00,000 (Exclusive)<br>• <strong>Stage Partner:</strong> from ₹2,00,000<br>• <strong>Track Sponsor:</strong> from ₹75,000<br>• <strong>Booth Partner:</strong> from ₹55,000<br>• <strong>Digital Partner:</strong> ₹25,000',
      actions: [
        { label: 'Interactive Tier Builder', href: '#tiers' },
        { label: 'Request Call', modal: true }
      ]
    },
    {
      phrases: ['prize pool', '3,75,000', '375000', 'cash prize'],
      keywords: ['pool', 'reward'],
      answer:
        'Ignisia 2027 features a total prize pool of <strong>₹3,75,000</strong> across 7 competitions, judged by <strong>50+ industry experts</strong>.',
      actions: [{ label: 'Explore Competitions', href: '#competitions' }]
    },
    {
      phrases: ['how many', 'finalists', 'registrations', 'footfall', 'audience', 'crowd', 'students'],
      keywords: ['audience', 'finalists', 'registrants', 'footfall', 'reach'],
      answer:
        'You\'ll reach <strong>2,500+</strong> registering students from across India &amp; partner universities abroad, <strong>1,140 on-campus finalists</strong> (285 shortlisted teams), <strong>50 industry jurors</strong>, plus <strong>thousands of MIT-WPU students</strong> on campus both days.',
      actions: [{ label: 'See The Opportunity', href: '#opportunity' }]
    },
    {
      phrases: ['7 competitions', 'which competition', 'agentic ai', 'flagfall', 'abstra', 'designverse', 'roboquest', 'syntrix', 'buildcon', 'innovision'],
      keywords: ['competitions', 'competition', 'hackathon', 'cybersecurity', 'robotics', 'electronics', 'civil'],
      answer:
        'There are <strong>7 competitions across 3 categories</strong>:<br>• <strong>Ignisia (24h):</strong> Agentic AI Hackathon (global) &amp; FlagFall CTF<br>• <strong>Technophilia (Sat):</strong> Abstra/Designverse (design), RoboQuest (mechanical), Syntrix (electronics), Buildcon (civil)<br>• <strong>Innovision (Fri):</strong> Project &amp; Poster Expo (Open + MIT-WPU track).',
      actions: [{ label: 'Filter by Your Industry', href: '#competitions' }]
    },
    {
      phrases: ['when is', 'what date', 'where is', 'venue', 'location', 'schedule', 'timing', 'round 1'],
      keywords: ['dates', 'date', 'venue', 'pune', 'april', 'hall', 'building'],
      answer:
        '<strong>Online Round 1:</strong> 30 Jan – 10 Feb 2027.<br><strong>Grand Finale:</strong> <strong>2–3 April 2027</strong> (Fri 5:00–9:30 PM &amp; Sat 11:00 AM–5:00 PM) at <strong>Vyas Building, Atri Building &amp; Vivekananda Hall, MIT-WPU Campus, Pune</strong>.',
      actions: [{ label: 'View 4-Month Timeline', href: '#timeline' }]
    },
    {
      phrases: ['four months', '4 months', 'brand presence', 'launch to finale'],
      keywords: ['timeline', 'campaign', 'months'],
      answer:
        'Your brand stays visible for <strong>4 continuous months</strong>: December Launch → Dec–Jan Registrations → Jan–Feb Round 1 → 2–3 April Grand Finale → Impact Report within 2 weeks after.',
      actions: [{ label: 'Scrub Timeline', href: '#timeline' }]
    },
    {
      phrases: ['in-kind', 'inkind', 'cloud credits', 'hardware', 'merchandise', 'kits', 'vouchers'],
      keywords: ['kind', 'credits', 'apis', 'internships'],
      answer:
        '<strong>In-Kind Partners</strong> can support via Cloud credits &amp; APIs, Hardware, Prizes &amp; vouchers, Kits/merchandise for 1,140 finalists, Media outreach, or Internships. Benefits are agreed in writing based on support value.',
      actions: [{ label: 'See In-Kind Options', href: '#in-kind' }]
    },
    {
      phrases: ['impact report', 'cv book', 'hiring desk', 'jury seat', 'problem statement', 'add-on', 'addon'],
      keywords: ['hiring', 'recruit', 'jury', 'outcome', 'outcomes', 'analytics'],
      answer:
        'Every partner receives a measured <strong>Impact Report within 2 weeks</strong> (reach, footfall, photos/video, social analytics). Add-ons on request include <strong>Jury Seats, Problem Statements, Hiring Desk</strong>, and the consented <strong>Finalist CV Book</strong>.',
      actions: [{ label: 'Configure Add-ons', href: '#tiers' }]
    },
    {
      phrases: ['track record', '2026', 'nvidia', 'cybage', 'incubex', 'past partner'],
      keywords: ['nvidia', 'cybage', 'incubex', 'history', 'previous'],
      answer:
        'In 2026 we hosted <strong>Ignisia \'26</strong> (1,600+ applicants, 452 teams, guests from <strong>NVIDIA &amp; Cybage</strong>) and <strong>INCUBEX 2026</strong> (400+ innovators, 10 sponsors &amp; bodies including Auxipower, Unstop, Operforce, IET, IEEE, IIC &amp; ISTE).',
      actions: [{ label: 'View Track Record', href: '#track-record' }]
    }
  ];

  const anshFallbacks = [
    'For that specific question, you can directly connect with <strong>Ansh Thakare</strong> (Sponsorship Lead) at <strong>+91 92261 39414</strong> or <strong>tanviyedake2@gmail.com</strong> — he\'ll sort it out right away!',
    'That\'s best answered directly by our Sponsorship Lead! Reach out to <strong>Ansh Thakare</strong> on <strong>+91 92261 39414</strong> (WhatsApp/Call) or <strong>tanviyedake2@gmail.com</strong>.',
    'For custom queries, logistics, or MOU details like this, please connect directly with <strong>Ansh Thakare</strong> at <strong>+91 92261 39414</strong> or <strong>tanviyedake2@gmail.com</strong>.'
  ];
  let fallbackIdx = 0;

  const findAnswer = (query) => {
    const q = query.toLowerCase().trim();
    let best = null;
    let bestScore = 0;

    knowledge.forEach((item) => {
      let score = 0;
      item.phrases.forEach((p) => {
        if (q.includes(p)) score += 5;
      });
      item.keywords.forEach((kw) => {
        const re = new RegExp(`\\b${kw}\\b`, 'i');
        if (re.test(q)) score += 2;
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    if (best && bestScore >= 2) return best;

    const reply = anshFallbacks[fallbackIdx];
    fallbackIdx = (fallbackIdx + 1) % anshFallbacks.length;

    return {
      answer: reply,
      actions: [
        { label: 'WhatsApp Ansh', href: 'https://wa.me/919226139414?text=Hi%20Ansh%2C%20I%20have%20a%20question%20about%20sponsoring%20Ignisia%202027.', external: true },
        { label: 'Email Ansh', href: 'mailto:tanviyedake2@gmail.com?subject=Ignisia%202027%20Sponsorship%20Query' },
        { label: 'Open Inquiry Brief', modal: true }
      ]
    };
  };

  const appendMessage = (html, sender, actions = []) => {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = html;

    if (actions.length) {
      const linkRow = document.createElement('div');
      linkRow.className = 'chat-msg-links';
      actions.forEach((act) => {
        if (act.modal) {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = act.label;
          b.addEventListener('click', () => openConciergeModal(true));
          linkRow.appendChild(b);
        } else {
          const a = document.createElement('a');
          a.href = act.href;
          a.textContent = act.label;
          if (act.external) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          } else if (act.href.startsWith('#')) {
            a.addEventListener('click', (e) => {
              if (typeof window.__closeScreen === 'function') {
                window.__closeScreen(true);
              }
              if (typeof window.__jumpToSection === 'function' && document.body.classList.contains('deck-mode')) {
                e.preventDefault();
                window.__jumpToSection(act.href);
              }
              if (window.innerWidth < 640) togglePanel(false);
            });
          }
          linkRow.appendChild(a);
        }
      });
      div.appendChild(linkRow);
    }

    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const handleQuestion = (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    appendMessage(escapeHtml(text), 'user');
    const match = findAnswer(text);
    setTimeout(() => {
      appendMessage(match.answer, 'bot', match.actions);
    }, 180);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleQuestion(val);
  });

  if (quickChips) {
    quickChips.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-q]');
      if (!btn) return;
      handleQuestion(btn.dataset.q);
    });
  }
}

/* ---------------------------------------------------------
   11. SELF-HOSTED CUSTOM IMAGE CURSOR
   --------------------------------------------------------- */
function initCustomCursor() {
  const cursorEl = document.getElementById('customCursor');
  if (!cursorEl) return;

  let loaded = false;
  let enabled = false;
  let rafPending = false;
  let mouseX = -100;
  let mouseY = -100;

  const markLoaded = () => {
    if (cursorEl.naturalWidth > 0) loaded = true;
  };

  if (cursorEl.complete) markLoaded();
  else cursorEl.addEventListener('load', markLoaded);

  const updatePos = () => {
    rafPending = false;
    cursorEl.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    if (!loaded && cursorEl.complete && cursorEl.naturalWidth > 0) loaded = true;
    if (!loaded) return;

    if (!enabled) {
      enabled = true;
      document.body.classList.add('has-custom-cursor');
    }

    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorEl.classList.add('is-visible');
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updatePos);
    }

    const interactive = e.target.closest(
      'a, button, summary, input, select, textarea, [role="button"], .tier-col, .timeline-node, .filter-pill, .addon-pill'
    );
    cursorEl.classList.toggle('is-hovering', Boolean(interactive));
  });

  document.addEventListener('mouseleave', () => {
    cursorEl.classList.remove('is-visible');
  });

  document.addEventListener('mousedown', () => {
    if (enabled) cursorEl.classList.add('is-pressed');
  });

  document.addEventListener('mouseup', () => {
    cursorEl.classList.remove('is-pressed');
  });
}

/* ---------------------------------------------------------
   12. SLIDE VIEW (DECK MODE) CONTROLLER
   --------------------------------------------------------- */
function initDeckMode() {
  const modeBtn = document.getElementById('deckModeBtn');
  const modeLabel = document.getElementById('deckModeLabel');
  const navBar = document.getElementById('deckNavBar');
  const prevBtn = document.getElementById('deckPrevBtn');
  const nextBtn = document.getElementById('deckNextBtn');
  const counterEl = document.getElementById('deckCounter');
  const titleEl = document.getElementById('deckCurrentTitle');

  const sections = Array.from(document.querySelectorAll('main > section'));
  if (!modeBtn || !navBar || !sections.length) return;

  const sectionNames = {
    hero: 'Ignisia 2027 Overview',
    'track-record': 'Track Record · 2026',
    opportunity: 'The Opportunity',
    competitions: '3 Categories · 7 Competitions',
    'why-partner': 'Six Reasons to Partner',
    timeline: '4-Month Brand Presence',
    campus: 'On-Campus Experience',
    tiers: 'Partnership Tiers',
    'in-kind': 'In-Kind & Impact Report',
    contact: 'Partner Contact'
  };

  let isDeckMode = false;
  let activeIndex = 0;

  const renderDeck = () => {
    sections.forEach((sec, i) => {
      sec.classList.toggle('deck-active', isDeckMode && i === activeIndex);
      if (isDeckMode && i === activeIndex) {
        sec.scrollTop = 0;
        sec.querySelectorAll('.reveal').forEach((r) => r.classList.add('in-view'));
        sec.querySelectorAll('.counter').forEach((c) => {
          const target = Number(c.dataset.target || 0);
          const suffix = c.dataset.suffix || '';
          c.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
        });
      }
    });

    const id = sections[activeIndex]?.id || 'hero';
    if (counterEl) counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${sections.length}`;
    if (titleEl) titleEl.textContent = sectionNames[id] || 'Screen';
    window.dispatchEvent(new Event('resize'));
  };

  const setDeckMode = (enable) => {
    isDeckMode = enable;
    document.body.classList.toggle('deck-mode', enable);
    modeBtn.classList.toggle('active', enable);
    if (modeLabel) modeLabel.textContent = enable ? 'Scroll View' : 'Slide View';
    navBar.hidden = !enable;
    if (enable) {
      renderDeck();
    } else {
      sections.forEach((sec) => sec.classList.remove('deck-active'));
      window.dispatchEvent(new Event('resize'));
    }
  };

  const jumpToSectionId = (hashOrId) => {
    const cleanId = String(hashOrId).replace('#', '');
    const idx = sections.findIndex((s) => s.id === cleanId);
    if (idx === -1) return false;
    activeIndex = idx;
    if (isDeckMode) {
      renderDeck();
      return true;
    }
    sections[idx].scrollIntoView({ behavior: 'smooth' });
    return true;
  };

  window.__jumpToSection = jumpToSectionId;

  modeBtn.addEventListener('click', () => setDeckMode(!isDeckMode));

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + sections.length) % sections.length;
      renderDeck();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % sections.length;
      renderDeck();
    });
  }

  // Intercept in-page anchor links when Slide View is active
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    if (!isDeckMode) return;
    const href = link.getAttribute('href');
    if (href && href.length > 1 && jumpToSectionId(href)) {
      e.preventDefault();
    }
  });
}

/* ---------------------------------------------------------
   13. FULL-SCREEN SUB-PAGE ENGINE (CLICK ANYTHING -> NEW SCREEN)
   --------------------------------------------------------- */
function initScreenNavigation() {
  const overlay = document.getElementById('screenOverlay');
  const bodyEl = document.getElementById('screenBody');
  const breadcrumbEl = document.getElementById('screenBreadcrumb');
  const backBtn = document.getElementById('screenBackBtn');
  const prevBtn = document.getElementById('screenPrevBtn');
  const nextBtn = document.getElementById('screenNextBtn');

  if (!overlay || !bodyEl) return;

  const screens = {
    'hero-dates': {
      theme: 'cosmic',
      crumb: 'SCHEDULE · DATES & VENUE',
      eyebrow: 'MARK YOUR CALENDAR',
      title: '2–3 April 2027 · <span class="serif-italic text-lavender">Grand Finale</span>',
      subtitle: 'From online Round 1 screening in January to a two-day international finale across MIT-WPU Campus, Pune.',
      badge: '4-Month Campaign',
      metrics: [
        { val: 'Dec 2026', label: 'Official Launch & Brand Reveal' },
        { val: '30 Jan – 10 Feb', label: 'Online Round 1 Across All 7 Tracks' },
        { val: 'Fri 2 Apr · 5–9:30 PM', label: 'Finale Day 1 · Innovision & Hackathon Kick-off' },
        { val: 'Sat 3 Apr · 11 AM–5 PM', label: 'Finale Day 2 · Technophilia, Stalls & Valedictory' }
      ],
      heading: 'Where Everything Unfolds',
      bullets: [
        'Vyas Building — Competition arenas & technical mentoring zones.',
        'Atri Building — Finalist hubs, sponsor booths & project demonstrations.',
        'Vivekananda Hall — Inauguration, Title Sponsor address & Valedictory awards.',
        'Continuous partner updates from December launch through the post-event Impact Report.'
      ],
      ctaTitle: 'Lock in all 4 months of visibility',
      ctaCopy: 'Title, Stage, Track, Booth and Digital partners all join the campaign from launch through April.',
      tier: 'title',
      related: ['org-mitwpu', 'phase-3', 'tier-title']
    },

    'org-mitwpu': {
      theme: 'lavender',
      crumb: 'ORGANISERS · MIT-WPU PUNE',
      eyebrow: 'HOST UNIVERSITY & CLUB',
      title: 'Dr. Vishwanath Karad <span class="serif-italic text-violet">MIT-WPU, Pune</span>',
      subtitle: 'Organised by the Department of Polytechnic and Skill Development, MIT World Peace University, with the support of Ignisia Club.',
      badge: 'Est. 1983 · Pune',
      metrics: [
        { val: '3 Venues', label: 'Vyas, Atri & Vivekananda Hall' },
        { val: 'Global', label: 'India & Partner Universities Abroad' },
        { val: '1,000s', label: 'MIT-WPU Students Across All Schools' }
      ],
      heading: 'Organising Leadership & Governance',
      bullets: [
        'Vivaan Mathur — President, Ignisia Club.',
        'Dr. Jyoti Mante (Khurpade) — Programme Head, CSE & AIDS, Dept. of Polytechnic & Skill Development.',
        'Dr. Nitin Khedkar — Director, Polytechnic & Dean, Integrated Education & Upskilling, MIT-WPU Pune.',
        'Official university payment channels & written MOU governance for every sponsorship tier.'
      ],
      ctaTitle: 'Partner with MIT-WPU & Ignisia',
      ctaCopy: 'Direct sponsorship inquiries are handled by Ansh Thakare (+91 92261 39414 · tanviyedake2@gmail.com).',
      tier: 'title',
      related: ['ignisia-26', 'incubex-26', 'campus-stage']
    },

    'hero-competitions': {
      theme: 'lavender',
      crumb: 'THE FEST · OVERVIEW',
      eyebrow: '3 CATEGORIES · 7 COMPETITIONS',
      title: 'Seven stages for <span class="serif-italic text-violet">every engineering discipline.</span>',
      subtitle: 'Every competition begins with an online Round 1 (30 Jan – 10 Feb 2027), shortlisting 285 finalist teams for the Pune campus finale.',
      badge: '₹3,75,000 Pool',
      metrics: [
        { val: '24 Hours', label: 'Ignisia: Agentic AI Hackathon & FlagFall CTF' },
        { val: '4 Tracks', label: 'Technophilia: Abstra, RoboQuest, Syntrix, Buildcon' },
        { val: '2 Tracks', label: 'Innovision: Open Track & MIT-WPU Track' }
      ],
      heading: 'Pick Any Track Below to Open Its Full Screen',
      bullets: [
        'Agentic AI Hackathon (Global) — Ideal for AI, cloud, SaaS & developer tool brands.',
        'FlagFall (CTF) — Ideal for cybersecurity & InfoSec teams.',
        'Abstra (Designverse) — Ideal for product & design studios.',
        'RoboQuest, Syntrix & Buildcon — Robotics, semiconductors/IoT & civil infrastructure.',
        'Innovision — Project & poster competition ideal for R&D, IP, investors & incubators.'
      ],
      ctaTitle: 'Name a prize in any competition',
      ctaCopy: 'Track Sponsors (from ₹75,000) name an entire competition prize announced on stage & on winners\' certificates.',
      tier: 'track',
      related: ['comp-ai', 'comp-flagfall', 'comp-abstra', 'comp-roboquest', 'comp-syntrix', 'comp-buildcon', 'comp-innovision']
    },

    'hero-prizepool': {
      theme: 'cosmic',
      crumb: 'AWARDS · ₹3,75,000 PRIZE POOL',
      eyebrow: 'NAMED PRIZES & REWARDS',
      title: '₹3,75,000 <span class="serif-italic text-lavender">total prize pool.</span>',
      subtitle: 'Put your brand name on the awards announced live on stage and printed permanently on every winner\'s certificate.',
      badge: 'From ₹75,000',
      metrics: [
        { val: '₹3,75,000', label: 'Total Cash & Prize Pool' },
        { val: '7 Tracks', label: 'Eligible for Brand-Named Prizes' },
        { val: '50 Jurors', label: 'Industry Experts Judging Finalists' }
      ],
      heading: 'How Named Prizes Work for Sponsors',
      bullets: [
        'Title Sponsor (₹3,00,000), Stage Partner (from ₹2,00,000) & Track Sponsor (from ₹75,000) all include a Named Prize.',
        'Example: "[Your Brand] Prize for the Agentic AI Hackathon" — announced on stage at Vivekananda Hall.',
        'Your brand name and logo appear directly on winners\' certificates & digital announcements.',
        'In-Kind Prizes & Vouchers can also boost winner rewards across tracks.'
      ],
      ctaTitle: 'Put your name on a Grand Finale trophy',
      ctaCopy: 'Choose which competition aligns with your product or hiring pipeline.',
      tier: 'track',
      related: ['tier-track', 'tier-stage', 'tier-title']
    },

    'ignisia-26': {
      theme: 'lavender',
      crumb: 'TRACK RECORD · 2026',
      eyebrow: 'CASE STUDY · APRIL 2026',
      title: 'Ignisia \'26 · <span class="serif-italic text-violet">National AI Hackathon</span>',
      subtitle: 'Our 24-hour national-level AI hackathon on 3rd & 4th April 2026 drew massive student participation and elite industry guests.',
      badge: '1,600+ Applicants',
      metrics: [
        { val: '1,600+', label: 'Student Applicants Nationwide' },
        { val: '452', label: 'Competing Teams' },
        { val: 'NVIDIA & Cybage', label: 'Industry Guests & Experts' },
        { val: '24 Hours', label: 'Continuous Build & Judging' }
      ],
      heading: 'What Ignisia \'26 Proved',
      bullets: [
        'Strong execution by Dept. of Polytechnic & Skill Development + Dept. of Computer Engineering & Technology with Ignisia Club.',
        'Professional society collaboration including SWE, CSI & IEEE student chapters.',
        'High-energy grand finale awarding top builders on campus — now scaling internationally for Ignisia 2027.'
      ],
      ctaTitle: 'Join our 2027 international expansion',
      ctaCopy: '2027 expands from 452 teams to 2,500+ registrants across India and partner universities abroad.',
      tier: 'title',
      related: ['incubex-26', 'opp-registrants', 'tier-title']
    },

    'incubex-26': {
      theme: 'lavender',
      crumb: 'TRACK RECORD · 2026',
      eyebrow: 'CASE STUDY · PROJECT EXPO',
      title: 'INCUBEX 2026 · <span class="serif-italic text-violet">National Project Expo</span>',
      subtitle: 'A high-footfall campus innovation expo backed by 10 industry sponsors and professional engineering bodies.',
      badge: '10 Partners',
      metrics: [
        { val: '400+', label: 'Student Innovators Showcasing' },
        { val: '10', label: 'Sponsors & Professional Bodies' },
        { val: 'Live Booths', label: 'High-Density Campus Footfall' }
      ],
      heading: 'Backed by Industry & Professional Bodies',
      bullets: [
        'Title Sponsor: Auxipower Dynamic Technologies Pvt. Ltd.',
        'Platform & Co-Partners: Unstop (Powered By) and Operforce (Co-Powered By).',
        'Associate Sponsors: Ztudium, AIM Investments, and MindOrbit.',
        'In Association With: IET, IEEE MIT-WPU Student Branch, Institution\'s Innovation Council (MoE), and ISTE.'
      ],
      ctaTitle: 'Put your brand at the centre of 2027',
      ctaCopy: 'Reserve a campus booth (from ₹55,000) or full Title/Stage/Track sponsorship.',
      tier: 'booth',
      related: ['ignisia-26', 'partner-auxipower', 'tier-booth']
    },

    'opp-registrants': {
      theme: 'cosmic',
      crumb: 'THE OPPORTUNITY · REACH',
      eyebrow: 'NATIONAL & INTERNATIONAL REACH',
      title: '2,500+ <span class="serif-italic text-lavender">registering students.</span>',
      subtitle: 'Outreach runs across colleges across India and MIT-WPU partner universities abroad from December through April.',
      badge: '4-Month Funnel',
      metrics: [
        { val: '2,500+', label: 'Expected Student Registrants' },
        { val: 'India + Abroad', label: 'Partner Colleges & Universities' },
        { val: 'Dec – Apr', label: 'Continuous Brand Exposure' }
      ],
      heading: 'How Sponsors Capture This Funnel',
      bullets: [
        'Brand logos appear on launch posters, website, registration portals and social campaigns from December.',
        'Problem statements and API/cloud toolkits reach all 2,500+ registrants before Online Round 1 (30 Jan – 10 Feb).',
        'Dedicated digital promotion posts keep your brand top-of-mind across 4 months.'
      ],
      ctaTitle: 'Start reaching 2,500+ builders early',
      ctaCopy: 'Even our entry Digital Partner tier (₹25,000) puts your logo across the full digital campaign.',
      tier: 'digital',
      related: ['opp-finalists', 'phase-1', 'tier-digital']
    },

    'opp-finalists': {
      theme: 'cosmic',
      crumb: 'THE OPPORTUNITY · COHORT',
      eyebrow: 'PRE-SCREENED TOP TALENT',
      title: '1,140 finalists <span class="serif-italic text-lavender">on campus.</span>',
      subtitle: '285 shortlisted teams survive Online Round 1 screening and converge at MIT-WPU Pune for the 2-day Grand Finale.',
      badge: '285 Shortlisted Teams',
      metrics: [
        { val: '1,140', label: 'Pre-Screened Finalists' },
        { val: '285', label: 'Shortlisted Competing Teams' },
        { val: '7 Tracks', label: 'AI, Cyber, Design, Mech, ECE, Civil, R&D' },
        { val: '2 Weeks', label: 'Finalist CV Book Delivered Post-Event' }
      ],
      heading: 'Built for Early Talent Acquisition',
      bullets: [
        'Skip cold resumes — every finalist on campus has already cleared Round 1 technical screening.',
        'Run on-site technical screenings or fast-track interviews with an optional Hiring Desk add-on.',
        'Receive the consented Finalist CV Book within 2 weeks after the event.'
      ],
      ctaTitle: 'Hire directly from the top 285 teams',
      ctaCopy: 'Add a Hiring Desk, Jury Seats, or the Finalist CV Book to any sponsorship package.',
      tier: 'booth',
      related: ['opp-jurors', 'reason-1', 'outcomes-report']
    },

    'opp-jurors': {
      theme: 'cosmic',
      crumb: 'THE OPPORTUNITY · JURY',
      eyebrow: 'THOUGHT LEADERSHIP',
      title: '50 <span class="serif-italic text-lavender">industry jurors.</span>',
      subtitle: 'Domain leaders across AI, software, cybersecurity, design, robotics, electronics and civil engineering evaluate builds live.',
      badge: 'Jury Seats Add-On',
      metrics: [
        { val: '50+', label: 'Industry Jurors & Mentors' },
        { val: '7 Juries', label: 'Dedicated Track Evaluation Panels' },
        { val: 'Add-On', label: 'Jury Seats Available on Request' }
      ],
      heading: 'Join the Judging Table',
      bullets: [
        'Seat your engineering leads or founders directly on competition evaluation panels.',
        'Spot standout problem-solvers live during Q&A and prototype demos.',
        'Pair Jury Seats with a Custom Problem Statement to evaluate how candidates solve your real challenges.'
      ],
      ctaTitle: 'Request Jury Seats for your team',
      ctaCopy: 'Jury seats can be added to any sponsorship package on request.',
      tier: 'track',
      related: ['reason-5', 'reason-3', 'tier-stage']
    },

    'opp-campus-crowd': {
      theme: 'cosmic',
      crumb: 'THE OPPORTUNITY · CAMPUS',
      eyebrow: 'FULL-CAMPUS FOOTFALL',
      title: '1,000s of <span class="serif-italic text-lavender">MIT-WPU students.</span>',
      subtitle: 'Beyond the 1,140 finalists, students from every school across MIT-WPU visit the festival grounds across both days.',
      badge: '2–3 April 2027',
      metrics: [
        { val: '1,000s', label: 'MIT-WPU Students Across Schools' },
        { val: 'Fri 5–9:30 PM', label: 'Evening Fest, Demos & Kick-off' },
        { val: 'Sat 11 AM–5 PM', label: 'Full-Day Finals, Stalls & Valedictory' }
      ],
      heading: 'Why Campus Footfall Multiplies ROI',
      bullets: [
        'Student clubs run interactive stalls across campus driving continuous crowd movement.',
        'Games, food, performances and live project demos keep energy high all day.',
        'Sponsor booths and hiring desks sit right at the centre of the action.'
      ],
      ctaTitle: 'Claim your central campus booth',
      ctaCopy: 'Available with Booth Partner (from ₹55,000), Track Sponsor, Stage Partner, and Title Sponsor.',
      tier: 'booth',
      related: ['campus-booth', 'campus-clubs', 'tier-booth']
    },

    'cat-ignisia': {
      theme: 'cosmic',
      crumb: 'CATEGORY 01 · IGNISIA',
      eyebrow: '24-HOUR GLOBAL FLAGSHIP',
      title: 'Ignisia <span class="serif-italic text-lavender">24-Hour Sprint</span>',
      subtitle: 'Two flagship 24-hour competitions — the Agentic AI Hackathon (open worldwide) and FlagFall (Capture The Flag).',
      badge: '2 Competitions · 24 Hrs',
      metrics: [
        { val: '24 Hours', label: 'Overnight Build & Exploit Marathon' },
        { val: 'Worldwide', label: 'Open to Global Student Teams' },
        { val: '2 Tracks', label: 'Agentic AI & Cybersecurity CTF' }
      ],
      heading: 'Competitions Inside Ignisia',
      bullets: [
        'Agentic AI Hackathon — Multi-step autonomous AI agents, workflows, cloud APIs and real developer tools.',
        'FlagFall — High-pressure Capture-The-Flag cybersecurity challenge spanning web, crypto, forensics & binary challenges.'
      ],
      ctaTitle: 'Sponsor the 24-Hour Flagship',
      ctaCopy: 'Ideal for AI labs, cloud platforms, SaaS, dev-tools, and cybersecurity companies.',
      tier: 'track',
      related: ['comp-ai', 'comp-flagfall', 'tier-track']
    },

    'cat-technophilia': {
      theme: 'lavender',
      crumb: 'CATEGORY 02 · TECHNOPHILIA',
      eyebrow: 'SATURDAY MULTIDISCIPLINARY FINALS',
      title: 'Technophilia · <span class="serif-italic text-violet">4 Core Tracks</span>',
      subtitle: 'Four specialized engineering and design competitions running on Saturday, 3 April 2027.',
      badge: '4 Competitions · Saturday',
      metrics: [
        { val: 'Abstra', label: 'Product & Design (Designverse)' },
        { val: 'RoboQuest', label: 'Mechanical & Robotics' },
        { val: 'Syntrix', label: 'Electronics, VLSI & IoT' },
        { val: 'Buildcon', label: 'Civil & Infrastructure' }
      ],
      heading: 'Reach Beyond Software Into Core Engineering',
      bullets: [
        'Connect directly with top design, mechanical, robotics, electronics, semiconductor and civil engineering talent.',
        'Each track can have its own Track Sponsor (from ₹75,000) with a named prize.'
      ],
      ctaTitle: 'Own a Technophilia competition',
      ctaCopy: 'Select any of the 4 tracks to open its dedicated deep-dive screen.',
      tier: 'track',
      related: ['comp-abstra', 'comp-roboquest', 'comp-syntrix', 'comp-buildcon']
    },

    'cat-innovision': {
      theme: 'lavender',
      crumb: 'CATEGORY 03 · INNOVISION',
      eyebrow: 'FRIDAY PROJECT & POSTER EXPO',
      title: 'Innovision · <span class="serif-italic text-violet">R&D Showcase</span>',
      subtitle: 'Project and poster competition running Friday, 2 April 2027 with both an Open Track and an MIT-WPU Track.',
      badge: '2 Tracks · Friday',
      metrics: [
        { val: 'Open Track', label: 'External Colleges & International Entries' },
        { val: 'MIT-WPU Track', label: 'Top University Student Innovations' },
        { val: 'R&D / IP', label: 'Built for Investors, Labs & Incubators' }
      ],
      heading: 'Discover Prototypes Ready for Incubation',
      bullets: [
        'Evaluate working hardware/software prototypes and research posters directly with student inventors.',
        'Ideal for R&D teams, patent/IP scouts, venture funds, and startup incubators.'
      ],
      ctaTitle: 'Partner with Innovision',
      ctaCopy: 'Sponsor a named R&D prize or join as an evaluation juror.',
      tier: 'track',
      related: ['comp-innovision', 'incubex-26', 'tier-track']
    },

    'comp-ai': {
      theme: 'cosmic',
      crumb: 'COMPETITION · 01 / 07',
      eyebrow: 'IGNISIA · 24 HOURS · WORLDWIDE',
      title: 'Agentic AI <span class="serif-italic text-lavender">Hackathon</span>',
      subtitle: '24-hour global hackathon where teams architect autonomous AI agents, tool-using workflows, and production-ready applications.',
      badge: 'AI · Cloud · SaaS · DevTools',
      metrics: [
        { val: '24 Hours', label: 'Non-Stop Campus Finale Sprint' },
        { val: 'Global', label: 'Open to Students Worldwide' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Why AI, Cloud & SaaS Brands Sponsor This Track',
      bullets: [
        'Put your LLM APIs, SDKs, or cloud credits directly into hundreds of builds via Round 1 & the 24-hr finale.',
        'Name the headline award: "[Your Brand] Prize for the Agentic AI Hackathon".',
        'Set a custom business problem statement and review finalist architectures live as a juror.'
      ],
      ctaTitle: 'Own the Agentic AI Hackathon',
      ctaCopy: 'Lock in Track Sponsor (from ₹75,000) or supply Cloud Credits & APIs in kind.',
      tier: 'track',
      trackName: 'Agentic AI Hackathon',
      related: ['comp-flagfall', 'inkind-cloud', 'tier-track']
    },

    'comp-flagfall': {
      theme: 'cosmic',
      crumb: 'COMPETITION · 02 / 07',
      eyebrow: 'IGNISIA · 24 HOURS · CTF',
      title: 'FlagFall · <span class="serif-italic text-lavender">Capture The Flag</span>',
      subtitle: '24-hour offensive & defensive cybersecurity competition testing web exploitation, cryptography, forensics, and reverse engineering.',
      badge: 'Cybersecurity · InfoSec',
      metrics: [
        { val: '24 Hours', label: 'Intense Live CTF Leaderboard' },
        { val: 'Hands-On', label: 'Real Security Problem-Solvers' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Why Cybersecurity Teams Love FlagFall',
      bullets: [
        'Identify high-signal security talent proven under live leaderboard pressure.',
        'Sponsor custom CTF challenges or name the official FlagFall award after your security brand.',
        'Recruit top scorers directly via an on-campus Hiring Desk & Finalist CV Book.'
      ],
      ctaTitle: 'Sponsor FlagFall CTF',
      ctaCopy: 'Directly engage India\'s next wave of ethical hackers and security engineers.',
      tier: 'track',
      trackName: 'FlagFall (CTF)',
      related: ['comp-ai', 'opp-finalists', 'tier-track']
    },

    'comp-abstra': {
      theme: 'lavender',
      crumb: 'COMPETITION · 03 / 07',
      eyebrow: 'TECHNOPHILIA · DESIGN',
      title: 'Abstra <span class="serif-italic text-violet">(Designverse)</span>',
      subtitle: 'Product design, UI/UX systems, and industrial creative challenge running Saturday during Technophilia.',
      badge: 'Product & Design Studios',
      metrics: [
        { val: 'Saturday', label: '3 April 2027 · Campus Finals' },
        { val: 'Design + UX', label: 'End-to-End Product Thinking' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Built for Product & Design Teams',
      bullets: [
        'Spot emerging UI/UX, interaction, and product designers solving real user flows.',
        'Provide a real design brief as a problem statement and critique finalists live as a juror.',
        'Name the Abstra / Designverse prize after your studio or SaaS design platform.'
      ],
      ctaTitle: 'Sponsor Abstra (Designverse)',
      ctaCopy: 'Connect with creative engineers and designers across India & partner universities.',
      tier: 'track',
      trackName: 'Abstra (Designverse)',
      related: ['comp-roboquest', 'comp-innovision', 'tier-track']
    },

    'comp-roboquest': {
      theme: 'lavender',
      crumb: 'COMPETITION · 04 / 07',
      eyebrow: 'TECHNOPHILIA · MECHANICAL',
      title: 'RoboQuest · <span class="serif-italic text-violet">Robotics & Mech</span>',
      subtitle: 'High-octane mechanical engineering and autonomous robotics competition held Saturday on campus.',
      badge: 'Robotics · Automotive · Hardware',
      metrics: [
        { val: 'Saturday', label: '3 April 2027 · Live Arena' },
        { val: 'Hardware', label: 'Mechanics, Actuation & Control' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Ideal for Robotics, Mobility & Manufacturing Brands',
      bullets: [
        'Watch mechanical & mechatronics teams test physical bots in high-energy live rounds.',
        'Contribute hardware components/kits in kind or name the RoboQuest championship prize.',
        'Recruit hands-on mechanical and robotics builders directly from the pit area.'
      ],
      ctaTitle: 'Power RoboQuest 2027',
      ctaCopy: 'Great fit for automotive, EV, robotics, CAD/CAM, and industrial automation companies.',
      tier: 'track',
      trackName: 'RoboQuest',
      related: ['comp-syntrix', 'inkind-hardware', 'tier-track']
    },

    'comp-syntrix': {
      theme: 'lavender',
      crumb: 'COMPETITION · 05 / 07',
      eyebrow: 'TECHNOPHILIA · ELECTRONICS',
      title: 'Syntrix · <span class="serif-italic text-violet">Electronics & IoT</span>',
      subtitle: 'Embedded systems, PCB/circuit design, and IoT engineering competition running Saturday during Technophilia.',
      badge: 'Electronics · Semiconductors · IoT',
      metrics: [
        { val: 'Saturday', label: '3 April 2027 · Lab & Arena' },
        { val: 'Embedded', label: 'Sensors, MCUs, VLSI & IoT' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Ideal for Semiconductor, Embedded & IoT Companies',
      bullets: [
        'Get your dev boards, sensors, or microcontrollers into the hands of finalists.',
        'Evaluate hardware builds firsthand alongside 50+ industry jurors.',
        'Name the official Syntrix prize and meet top ECE/embedded engineering finalists.'
      ],
      ctaTitle: 'Sponsor Syntrix 2027',
      ctaCopy: 'Ideal for chipmakers, embedded tools, hardware startups, and IoT platforms.',
      tier: 'track',
      trackName: 'Syntrix',
      related: ['comp-roboquest', 'inkind-hardware', 'tier-track']
    },

    'comp-buildcon': {
      theme: 'lavender',
      crumb: 'COMPETITION · 06 / 07',
      eyebrow: 'TECHNOPHILIA · CIVIL',
      title: 'Buildcon · <span class="serif-italic text-violet">Civil & Infra</span>',
      subtitle: 'Structural design, smart infrastructure, and sustainable construction engineering competition.',
      badge: 'Construction · Infrastructure',
      metrics: [
        { val: 'Saturday', label: '3 April 2027 · Campus Finals' },
        { val: 'Structural', label: 'Design, Materials & Sustainability' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Ideal for Civil, Real Estate & Infra Leaders',
      bullets: [
        'Engage next-generation civil and structural engineering talent with practical infrastructure challenges.',
        'Name the Buildcon award announced on stage and printed on winners\' certificates.',
        'Run on-campus product demos or graduate trainee recruitment across both days.'
      ],
      ctaTitle: 'Sponsor Buildcon 2027',
      ctaCopy: 'Built for construction tech, EPC, materials, urban infra, and engineering consultancies.',
      tier: 'track',
      trackName: 'Buildcon',
      related: ['comp-innovision', 'tier-track', 'tier-booth']
    },

    'comp-innovision': {
      theme: 'lavender',
      crumb: 'COMPETITION · 07 / 07',
      eyebrow: 'FRIDAY · OPEN & MIT-WPU TRACKS',
      title: 'Innovision · <span class="serif-italic text-violet">Project & Poster Expo</span>',
      subtitle: 'Cross-disciplinary project and research poster exhibition on Friday, 2 April 2027 featuring both an Open Track and an MIT-WPU Track.',
      badge: 'R&D · IP · Investors · Incubators',
      metrics: [
        { val: 'Friday', label: '2 April 2027 · Evening Showcase' },
        { val: '2 Tracks', label: 'Open Track & MIT-WPU Track' },
        { val: 'from ₹75,000', label: 'Track Sponsor Named Prize' }
      ],
      heading: 'Ideal for R&D Labs, Investors & Incubators',
      bullets: [
        'Tour live student prototypes and poster presentations across software, AI, hardware and core engineering.',
        'Identify early-stage patentable ideas, student founders, and research collaborators.',
        'Offer incubation grants, fellowships, internships or a named Innovision prize.'
      ],
      ctaTitle: 'Sponsor Innovision 2027',
      ctaCopy: 'Bridge industry R&D directly with pre-screened university innovators.',
      tier: 'track',
      trackName: 'Innovision Project Expo',
      related: ['cat-innovision', 'incubex-26', 'tier-track']
    },

    'reason-1': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 01 / 06',
      eyebrow: 'REASON 01',
      title: 'Pre-screened <span class="serif-italic text-violet">Talent Pipeline</span>',
      subtitle: 'Meet 1,140 finalists who have already passed Online Round 1 across AI, computing, electronics, mechanical, civil and design.',
      badge: 'Hiring & Internships',
      metrics: [
        { val: '2,500+', label: 'Initial Student Funnel' },
        { val: '1,140', label: 'Shortlisted Campus Finalists' },
        { val: 'CV Book', label: 'Consented Finalist Resumes' }
      ],
      heading: 'Turn Two Campus Days Into a Full-Year Hiring Funnel',
      bullets: [
        'Observe technical problem-solving live instead of relying only on paper resumes.',
        'Add a dedicated Hiring Desk right at your booth for on-spot interviews.',
        'Offer internships in kind or receive the consented Finalist CV Book within 2 weeks.'
      ],
      ctaTitle: 'Build your 2027 early-talent pipeline',
      ctaCopy: 'Recommended: Booth Partner (from ₹55,000) or Track Sponsor (from ₹75,000) + Hiring Desk.',
      tier: 'booth',
      related: ['reason-2', 'opp-finalists', 'tier-booth']
    },

    'reason-2': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 02 / 06',
      eyebrow: 'REASON 02',
      eyebrowLabel: 'DEVELOPER & BUILDER ADOPTION',
      title: 'Hands-on <span class="serif-italic text-violet">Product Adoption</span>',
      subtitle: 'Put your APIs, cloud credits, developer tools, CAD/simulation software, or hardware boards directly inside hundreds of student builds.',
      badge: '100s of Builds',
      metrics: [
        { val: '285 Teams', label: 'Building Live at the Finale' },
        { val: 'Jan – Apr', label: 'Adoption Window From Round 1' },
        { val: 'In-Kind OK', label: 'Credits, APIs & Hardware Welcome' }
      ],
      heading: 'Drive Real Usage, Not Just Banner Impressions',
      bullets: [
        'Students integrate your developer tools or cloud credits from Round 1 all the way through the 24-hour finale.',
        'Combine Cloud Credits / Hardware in kind with a Track Prize for maximum adoption.',
        'Capture direct developer feedback and real showcase demos built on your stack.'
      ],
      ctaTitle: 'Put your tools inside 285+ finalist builds',
      ctaCopy: 'Great fit for Cloud, AI APIs, SaaS, DevTools, and Semiconductor/Hardware brands.',
      tier: 'track',
      related: ['reason-3', 'inkind-cloud', 'comp-ai']
    },

    'reason-3': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 03 / 06',
      eyebrow: 'REASON 03',
      title: 'Real-World <span class="serif-italic text-violet">Problem Ownership</span>',
      subtitle: 'Set an authentic engineering or business challenge and watch top multidisciplinary teams engineer prototypes in 24 hours.',
      badge: 'Problem Statement Add-On',
      metrics: [
        { val: 'Custom Brief', label: 'Problem Statements on Request' },
        { val: '7 Tracks', label: 'Software, Hardware, Design & Civil' },
        { val: 'Live Demos', label: 'Judged On Campus 2–3 April' }
      ],
      heading: 'Crowdsourced R&D With Pre-Screened Engineers',
      bullets: [
        'Add a custom Problem Statement to any sponsorship package on request.',
        'Pair with Jury Seats so your technical leads evaluate every submitted prototype.',
        'Reward the winning team with a Named Prize announced on stage.'
      ],
      ctaTitle: 'Set a challenge at Ignisia 2027',
      ctaCopy: 'Problem Statements can be added to any sponsorship tier on request.',
      tier: 'track',
      related: ['reason-5', 'opp-jurors', 'tier-track']
    },

    'reason-4': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 04 / 06',
      eyebrow: 'REASON 04',
      title: 'Four Months of <span class="serif-italic text-violet">Brand Visibility</span>',
      subtitle: 'Your brand stays active from December launch through registrations, Round 1, the April finale, and post-event media.',
      badge: 'Dec 2026 – Apr 2027',
      metrics: [
        { val: '4 Months', label: 'Continuous Multi-Stage Campaign' },
        { val: 'All Creatives', label: 'Backdrops, Standees, Kits, Certs' },
        { val: '2 Weeks', label: 'Post-Event Impact Analytics' }
      ],
      heading: 'Every Touchpoint Covered',
      bullets: [
        'Website, launch reels, and regular partner updates from December onwards.',
        'Printed visibility on main stage backdrop, campus banners, standees, kits, and certificates.',
        'Aftermovie clips, photography and social analytics delivered within 2 weeks after the finale.'
      ],
      ctaTitle: 'Explore the 4-month visibility timeline',
      ctaCopy: 'Even Digital Partner (₹25,000) stays live across the campaign.',
      tier: 'stage',
      related: ['phase-0', 'phase-3', 'tier-digital']
    },

    'reason-5': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 05 / 06',
      eyebrow: 'REASON 05',
      title: 'Executive <span class="serif-italic text-violet">Thought Leadership</span>',
      subtitle: 'Take the stage as Guest of Honour, speak at the inauguration or valedictory, judge finalists, and present a prize named after your brand.',
      badge: 'Stage & Jury',
      metrics: [
        { val: 'Speaking Slot', label: 'Title Sponsor Ceremony Address' },
        { val: 'Guest on Stage', label: 'Title & Stage Partner Ceremonies' },
        { val: 'Named Prize', label: 'Title, Stage & Track Tiers' }
      ],
      heading: 'Command Authority in Front of 1,140+ Builders & Faculty',
      bullets: [
        'Title Sponsor receives an exclusive speaking slot plus Guest of Honour presence at inauguration and valedictory.',
        'Stage Partners (from ₹2,00,000) receive formal on-stage recognition as a guest.',
        'Jury seats place your experts alongside 50+ industry leaders.'
      ],
      ctaTitle: 'Claim your stage presence',
      ctaCopy: 'Recommended: Title Sponsor (₹3,00,000) or Stage Partner (from ₹2,00,000).',
      tier: 'stage',
      related: ['tier-title', 'tier-stage', 'campus-speaking']
    },

    'reason-6': {
      theme: 'lavender',
      crumb: 'WHY PARTNER · 06 / 06',
      eyebrow: 'REASON 06',
      title: 'Cross-Border <span class="serif-italic text-violet">International Reach</span>',
      subtitle: 'Position your brand across colleges across India and MIT-WPU\'s partner universities abroad.',
      badge: 'Global Student Reach',
      metrics: [
        { val: 'Worldwide', label: 'Agentic AI Hackathon Open Globally' },
        { val: 'Partner Unis', label: 'International University Outreach' },
        { val: 'Pan-India', label: 'Inter-Collegiate Participation' }
      ],
      heading: 'An International Stage in Pune',
      bullets: [
        'Outreach extends beyond Pune to colleges nationwide and MIT-WPU partner institutions abroad.',
        'Digital promotion and Online Round 1 carry your brand internationally before the campus finale.',
        'Ideal for global tech brands, cloud platforms, and international recruiters.'
      ],
      ctaTitle: 'Sponsor an international tech fest',
      ctaCopy: 'Connect with students across India and partner universities abroad.',
      tier: 'title',
      related: ['opp-registrants', 'comp-ai', 'tier-title']
    },

    'tier-title': {
      theme: 'cosmic',
      crumb: 'TIER 01 · EXCLUSIVE',
      eyebrow: 'ONE TITLE SPONSOR ONLY',
      title: 'Title Sponsor · <span class="serif-italic text-lavender">₹3,00,000</span>',
      subtitle: 'The fest is officially presented as "MIT-WPU International Tech Fest – Ignisia 2027, presented by [Your Brand]".',
      badge: '₹3,00,000 · Exclusive',
      metrics: [
        { val: '1 Slot Only', label: 'Exclusive Naming Rights' },
        { val: 'XL Logo', label: 'Backdrop, Standees, Kits & Certs' },
        { val: 'Speaking Slot', label: 'Inauguration & Valedictory Guest' },
        { val: 'Premium Booth', label: 'Both Days at MIT-WPU Campus' }
      ],
      heading: 'Complete Title Sponsor Deliverables',
      bullets: [
        'Exclusive Title: Presented as "MIT-WPU International Tech Fest – Ignisia 2027, presented by [Sponsor]".',
        'Stage as Guest: Company representatives invited as guests of honour at inauguration & valedictory with a speaking slot.',
        'Named Prize: A prize of your choice named after your brand.',
        'Logo on All Creatives: Extra-large logo on main backdrop, banners, standees, website, social media, certificates & participant kits.',
        'Premium Booth Space at the venue on both days + dedicated digital posts from launch to finale.'
      ],
      ctaTitle: 'Reserve the Exclusive Title Slot',
      ctaCopy: 'Only 1 Title Sponsor slot exists for Ignisia 2027. Includes all benefits of lower tiers.',
      tier: 'title',
      related: ['tier-stage', 'tier-track', 'campus-speaking']
    },

    'tier-stage': {
      theme: 'lavender',
      crumb: 'TIER 02 · ON STAGE',
      eyebrow: 'FORMAL STAGE RECOGNITION',
      title: 'Stage Partner · <span class="serif-italic text-violet">from ₹2,00,000</span>',
      subtitle: 'Be invited on stage as an honoured guest at the inauguration or valedictory, alongside full creatives, a named prize, booth & digital reach.',
      badge: 'from ₹2,00,000',
      metrics: [
        { val: 'On Stage', label: 'Inauguration or Valedictory Guest' },
        { val: 'Named Prize', label: 'Brand-Named Competition Award' },
        { val: 'Both Days', label: 'On-Campus Booth + All Creatives' }
      ],
      heading: 'Stage Partner Deliverables',
      bullets: [
        'Stage as Guest: Company representative invited on stage as a guest at inauguration or valedictory with formal recognition.',
        'Named Prize: An entire competition prize named after your brand.',
        'Logo on All Creatives: Featured across backdrop, banners, standees, website, social media & certificates.',
        'On-Campus Booth across both days + full digital campaign.'
      ],
      ctaTitle: 'Lock in Stage Partner',
      ctaCopy: 'Includes all Track, Booth, and Digital Partner benefits.',
      tier: 'stage',
      related: ['tier-title', 'tier-track', 'reason-5']
    },

    'tier-track': {
      theme: 'lavender',
      crumb: 'TIER 03 · NAMED PRIZE',
      eyebrow: 'OWN A COMPETITION',
      title: 'Track Sponsor · <span class="serif-italic text-violet">from ₹75,000</span>',
      subtitle: 'Name an entire competition prize after your brand — announced live on stage and printed on every winner\'s certificate.',
      badge: 'from ₹75,000',
      metrics: [
        { val: 'Named Prize', label: 'e.g. "[Brand] Prize for Agentic AI"' },
        { val: 'All Creatives', label: 'Backdrop, Standees, Website, Certs' },
        { val: 'Both Days', label: 'Campus Booth + Digital Campaign' }
      ],
      heading: 'Track Sponsor Deliverables',
      bullets: [
        'Named Prize: Entire prize named after your brand, announced on stage and printed on winners\' certificates.',
        'Logo on All Creatives: Logo on backdrop, banners, standees, website, social media & certificates.',
        'Campus Booth on both days (2–3 April 2027) for demos or hiring.',
        'Dedicated digital promotion across the 4-month campaign.'
      ],
      ctaTitle: 'Claim a Track Sponsorship',
      ctaCopy: 'Pick any of our 7 competitions to align directly with your domain.',
      tier: 'track',
      related: ['comp-ai', 'comp-flagfall', 'tier-booth']
    },

    'tier-booth': {
      theme: 'lavender',
      crumb: 'TIER 04 · ON CAMPUS',
      eyebrow: 'DIRECT STUDENT ENGAGEMENT',
      title: 'Booth Partner · <span class="serif-italic text-violet">from ₹55,000</span>',
      subtitle: 'Get a dedicated booth at MIT-WPU Campus across both finale days to showcase products, run demos, or conduct recruitment.',
      badge: 'from ₹55,000',
      metrics: [
        { val: 'Both Days', label: '2–3 April 2027 · Central Campus' },
        { val: '1,140 + 1,000s', label: 'Finalists & MIT-WPU Crowd' },
        { val: 'Digital Promo', label: 'Website & Social Campaign Included' }
      ],
      heading: 'Booth Partner Deliverables',
      bullets: [
        'Dedicated on-campus booth across both finale days (Fri 2 Apr & Sat 3 Apr).',
        'Ideal for product trials, developer evangelism, brand activations, or campus hiring.',
        'Includes digital promotion across Ignisia\'s website and social channels.',
        'Note: Sponsors bring their own booth materials; space is allocated based on venue layout.'
      ],
      ctaTitle: 'Book Your Campus Booth',
      ctaCopy: 'Add a Hiring Desk or Finalist CV Book on request.',
      tier: 'booth',
      related: ['campus-booth', 'tier-track', 'tier-digital']
    },

    'tier-digital': {
      theme: 'lavender',
      crumb: 'TIER 05 · ONLINE',
      eyebrow: '4-MONTH DIGITAL PRESENCE',
      title: 'Digital Partner · <span class="serif-italic text-violet">₹25,000</span>',
      subtitle: 'Cost-effective brand presence across the Ignisia 2027 website, social channels, and a dedicated promotional post.',
      badge: '₹25,000',
      metrics: [
        { val: '₹25,000', label: 'Accessible Entry Sponsorship' },
        { val: 'Website + Social', label: 'Official Logo Placement' },
        { val: 'Dedicated Post', label: 'Spotlight Across Campaign' }
      ],
      heading: 'Digital Partner Deliverables',
      bullets: [
        'Official brand logo displayed on the Ignisia 2027 website and social media handles.',
        'Dedicated promotional spotlight post during our 4-month outreach campaign.',
        'Reach 2,500+ registering students across India and partner universities abroad.'
      ],
      ctaTitle: 'Become a Digital Partner',
      ctaCopy: 'Great entry point or add-on for brand awareness.',
      tier: 'digital',
      related: ['tier-booth', 'opp-registrants', 'phase-1']
    },

    'outcomes-report': {
      theme: 'cosmic',
      crumb: 'MEASURED OUTCOMES · ROI',
      eyebrow: 'POST-EVENT ACCOUNTABILITY',
      title: 'Your Impact Report, <span class="serif-italic text-lavender">within 2 weeks.</span>',
      subtitle: 'Every Ignisia 2027 partner receives transparent post-event metrics, media assets, and consented candidate data within 14 days.',
      badge: 'Delivered in 2 Weeks',
      metrics: [
        { val: 'Reach & Footfall', label: 'Verified Registration & Campus Counts' },
        { val: 'Photos & Video', label: 'High-Res Event & Stage Media' },
        { val: 'Social Analytics', label: 'Impressions & Post Performance' },
        { val: 'CV Book', label: 'Consented Finalist Resumes' }
      ],
      heading: 'What Arrives in Your Post-Event Dossier',
      bullets: [
        'Comprehensive reach and on-campus footfall breakdown.',
        'Curated high-resolution photos and aftermovie video clips featuring your brand.',
        'Social media performance & campaign engagement analytics.',
        'Finalist CV Book shared strictly with participant consent (available as an add-on).'
      ],
      ctaTitle: 'Sponsor with confidence and measured ROI',
      ctaCopy: 'Connect with Ansh Thakare to customize your tier and reporting needs.',
      tier: 'title',
      related: ['opp-finalists', 'phase-4', 'inkind-cloud']
    }
  };

  // Add Past Partner screens dynamically
  const pastPartners = [
    ['partner-auxipower', 'AUXIPOWER', 'Title Sponsor · INCUBEX 2026', 'Auxipower Dynamic Technologies Pvt. Ltd. served as Title Sponsor for INCUBEX 2026, anchoring stage branding, expo visibility, and student innovation awards.'],
    ['partner-unstop', 'unstop', 'Powered By · INCUBEX 2026', 'Unstop powered student registrations, discovery, and nationwide competition outreach across campus innovation communities.'],
    ['partner-operforce', 'Operforce', 'Co-Powered By · INCUBEX 2026', 'Operforce partnered as Co-Powered By sponsor for INCUBEX 2026, connecting enterprise AI platforms directly with campus builders.'],
    ['partner-ztudium', 'ztudium', 'Associate Sponsor · INCUBEX 2026', 'Ztudium backed INCUBEX 2026 as an Associate Sponsor supporting innovation and deep-tech outreach.'],
    ['partner-aim', 'AIM Investments', 'Associate Sponsor · INCUBEX 2026', 'AIM Investments joined INCUBEX 2026 as an Associate Sponsor supporting student innovators and entrepreneurship.'],
    ['partner-mindorbit', 'MindOrbit', 'Associate Sponsor · INCUBEX 2026', 'MindOrbit partnered with INCUBEX 2026 as an Associate Sponsor engaging campus tech talent.'],
    ['partner-iet', 'IET', 'In Association With · INCUBEX 2026', 'The Institution of Engineering and Technology (IET) collaborated in association with INCUBEX 2026 to champion engineering excellence.'],
    ['partner-ieee', 'IEEE MIT-WPU', 'In Association With · INCUBEX 2026', 'IEEE MIT-WPU Student Branch partnered to mobilize technical communities and judging excellence.'],
    ['partner-iic', 'IIC (MoE Initiative)', 'In Association With · INCUBEX 2026', 'Institution\'s Innovation Council (Ministry of Education Initiative) backed student innovation and prototyping at INCUBEX 2026.'],
    ['partner-iste', 'ISTE', 'In Association With · INCUBEX 2026', 'Indian Society for Technical Education (ISTE) supported technical outreach and inter-collegiate participation.']
  ];

  pastPartners.forEach(([id, name, role, desc]) => {
    screens[id] = {
      theme: 'lavender',
      crumb: 'PAST PARTNERS · 2026',
      eyebrow: role,
      title: `${name} · <span class="serif-italic text-violet">2026 Partner</span>`,
      subtitle: desc,
      badge: 'INCUBEX 2026',
      metrics: [
        { val: '400+', label: 'Student Innovators Reached' },
        { val: '10', label: 'Industry Partners & Bodies' },
        { val: 'MIT-WPU', label: 'Campus Innovation Showcase' }
      ],
      heading: 'Join the 2027 Partner Lineup',
      bullets: [
        'Ignisia 2027 scales this foundation to 2,500+ registrants and 1,140 campus finalists across 7 competitions.',
        'Partnerships range from ₹25,000 Digital Partner to ₹3,00,000 Exclusive Title Sponsor, plus In-Kind options.'
      ],
      ctaTitle: 'Put your brand in the 2027 lineup',
      ctaCopy: 'Let\'s find the right tier for your brand goals.',
      tier: 'track',
      related: ['incubex-26', 'ignisia-26', 'tier-title']
    };
  });

  // Add Timeline Phase screens
  const phaseScreens = [
    ['phase-0', 'DECEMBER 2026', 'Campaign Launch', 'Official brand reveal on the Ignisia 2027 website, launch announcement reels, campus posters, and international university outreach.'],
    ['phase-1', 'DEC 2026 – JAN 2027', 'Registrations Surge', 'Multi-college registration push targeting 2,500+ students across India & partner universities abroad with dedicated sponsor spotlight posts.'],
    ['phase-2', '30 JAN – 10 FEB 2027', 'Online Round 1', 'All 7 competitions run online screening rounds — driving direct hands-on adoption of sponsor APIs, cloud credits, and problem statements.'],
    ['phase-3', '2–3 APRIL 2027', 'Grand Finale on Campus', '285 shortlisted teams (1,140 finalists) compete across Vyas, Atri & Vivekananda Hall with full stage, booth, speaking & award branding.'],
    ['phase-4', 'WITHIN 2 WEEKS AFTER', 'Measured Impact Report', 'Partners receive verified reach & footfall metrics, photos & video, social media analytics, and the consented Finalist CV Book.']
  ];

  phaseScreens.forEach(([id, date, title, desc]) => {
    screens[id] = {
      theme: 'cosmic',
      crumb: `4-MONTH TIMELINE · ${date}`,
      eyebrow: date,
      title: `<span class="serif-italic text-lavender">${title}</span>`,
      subtitle: desc,
      badge: date,
      metrics: [
        { val: '4 Months', label: 'Continuous Brand Presence' },
        { val: 'Progress Updates', label: 'Sent to Partners at Every Stage' },
        { val: 'All Tiers', label: 'Digital Visibility Included' }
      ],
      heading: 'Why 4 Months Beats a 2-Day Event',
      bullets: [
        'Repeated student impressions across December launch, registrations, Round 1, and April finale.',
        'Partners receive milestone updates from the organising team throughout the entire cycle.'
      ],
      ctaTitle: 'Lock your spot before December launch',
      ctaCopy: 'Early partners capture the entire 4-month campaign from Day 1.',
      tier: 'title',
      related: ['phase-0', 'phase-1', 'phase-2', 'phase-3', 'phase-4']
    };
  });

  // Add Campus Activation screens
  const campusScreens = [
    ['campus-stage', 'Stage & Main Backdrop', 'Title & Stage Partner branding commands the main auditorium backdrop at Vivekananda Hall for both Inauguration and Valedictory.'],
    ['campus-booth', 'Both-Day Campus Booth', 'Dedicated booth space on 2–3 April right next to finalist hubs and thousands of visiting MIT-WPU students for demos or recruitment.'],
    ['campus-named-prize', 'On-Stage Named Prize', 'Your custom competition award announced live on stage and permanently printed on every winner\'s certificate.'],
    ['campus-creatives', 'Logo on All Creatives', 'Featured across the main stage backdrop, campus banners, standees, website, social media, certificates, and Title Sponsor participant kits.'],
    ['campus-speaking', 'Executive Speaking Slot', 'Exclusive Title Sponsor speaking slot as Guest of Honour during Inauguration and Valedictory ceremonies.'],
    ['campus-digital', 'Digital & Social Campaign', 'Dedicated sponsor spotlight posts across Ignisia\'s website and social channels from launch in December through April.'],
    ['campus-clubs', 'Student Club Stalls Ecosystem', 'Multiple MIT-WPU student clubs host interactive stalls across campus, driving high organic student footfall past sponsor booths.'],
    ['campus-games', 'Games, Food & Live Demos', 'Contests, performances, food zones and live student project demos keep energy and dwell time high across Friday evening & Saturday.']
  ];

  campusScreens.forEach(([id, title, desc]) => {
    screens[id] = {
      theme: 'lavender',
      crumb: 'ON CAMPUS · 2–3 APRIL 2027',
      eyebrow: 'MIT-WPU CAMPUS EXPERIENCE',
      title: `<span class="serif-italic text-violet">${title}</span>`,
      subtitle: desc,
      badge: 'Vyas · Atri · Vivekananda Hall',
      metrics: [
        { val: 'Fri 5–9:30 PM', label: '2 April 2027 Campus Schedule' },
        { val: 'Sat 11 AM–5 PM', label: '3 April 2027 Campus Schedule' },
        { val: '1,140 + 1,000s', label: 'Finalists & Campus Audience' }
      ],
      heading: 'On-Site Logistics & Readiness',
      bullets: [
        'Booth space is allocated by the organising committee based on availability and venue layout.',
        'Sponsors bring their own booth branding materials; brand assets must reach the team before the print deadline.',
        'Sponsor stalls and optional Hiring Desks are positioned centrally next to the action.'
      ],
      ctaTitle: 'Bring your brand to MIT-WPU campus',
      ctaCopy: 'Included in Booth (from ₹55,000), Track (from ₹75,000), Stage & Title packages.',
      tier: 'booth',
      related: ['campus-stage', 'campus-booth', 'tier-booth']
    };
  });

  // Add In-Kind screens
  const inkindScreens = [
    ['inkind-cloud', 'Cloud Credits & APIs', 'Provide compute credits, LLM APIs, or SaaS developer tiers to power every AI and software team across Round 1 and the 24-hour finale.'],
    ['inkind-prizes', 'Prizes & Vouchers', 'Contribute winner hardware prizes, software licenses, or gift vouchers boosting the ₹3,75,000 fest prize pool.'],
    ['inkind-hardware', 'Hardware & Components', 'Supply microcontroller kits, sensors, actuators, or electronics boards directly to RoboQuest, Syntrix, and Innovision builders.'],
    ['inkind-kits', 'Kits & Merchandise', 'Co-brand t-shirts, swag, lanyards, or welcome kits distributed to 1,140 shortlisted campus finalists.'],
    ['inkind-media', 'Media & Community Outreach', 'Partner as a media, tech community, or ecosystem amplifier expanding international reach across colleges and developer networks.'],
    ['inkind-internships', 'Internships & Fast-Track Offers', 'Offer paid internships or fast-track interview loops to top-performing Ignisia 2027 finalists.']
  ];

  inkindScreens.forEach(([id, title, desc]) => {
    screens[id] = {
      theme: 'lavender',
      crumb: 'IN-KIND SPONSORSHIP',
      eyebrow: 'SUPPORT IN KIND',
      title: `<span class="serif-italic text-violet">${title}</span>`,
      subtitle: desc,
      badge: 'Agreed in Writing (MOU)',
      metrics: [
        { val: 'Flexible', label: 'Benefits Matched to Value of Support' },
        { val: '1,140', label: 'On-Campus Finalists Reached' },
        { val: '2 Weeks', label: 'Full Impact Report Included' }
      ],
      heading: 'How In-Kind Partnerships Work',
      bullets: [
        'In-kind contributions are welcomed across cloud credits, software tools, hardware, prizes, kits, F&B, media, or internships.',
        'Deliverables (logos, booth access, digital spotlights, or CV book) are agreed in writing based on the value of support.',
        'Combine in-kind support with any monetary tier for amplified brand ownership.'
      ],
      ctaTitle: 'Propose an In-Kind Partnership',
      ctaCopy: 'Open our inquiry brief with "In-Kind Partner" pre-selected.',
      tier: 'inkind',
      related: ['outcomes-report', 'inkind-cloud', 'inkind-kits']
    };
  });

  const screenOrder = Object.keys(screens);
  let currentScreenId = null;

  const renderScreen = (id, pushHash = true) => {
    const data = screens[id];
    if (!data) return;

    currentScreenId = id;
    overlay.classList.remove('theme-cosmic', 'theme-lavender');
    overlay.classList.add(data.theme === 'lavender' ? 'theme-lavender' : 'theme-cosmic');
    if (breadcrumbEl) breadcrumbEl.textContent = data.crumb;

    const safeBrand = (packageState.brand || '').trim() || '[Your Brand]';
    const relatedHtml = (data.related || [])
      .filter((rid) => screens[rid])
      .map((rid) => `<button type="button" class="screen-jump-chip" data-screen="${rid}">${screens[rid].crumb.split('·').pop().trim()} ↗</button>`)
      .join('');

    const metricsHtml = (data.metrics || [])
      .map((m) => `<div class="screen-metric-box"><strong>${m.val}</strong><span>${m.label}</span></div>`)
      .join('');

    const bulletsHtml = (data.bullets || [])
      .map((b) => `<li>${b}</li>`)
      .join('');

    const previewBadgeText = data.trackName
      ? `${escapeHtml(safeBrand)} Prize for ${escapeHtml(data.trackName)}`
      : data.tier === 'title'
      ? `MIT-WPU Ignisia 2027, presented by ${escapeHtml(safeBrand)}`
      : `${escapeHtml(safeBrand)} · Official Partner of Ignisia 2027`;

    bodyEl.innerHTML = `
      <div class="screen-surface">
        <div class="screen-header-flex">
          <div class="eyebrow ${data.theme === 'lavender' ? 'eyebrow-dark' : 'eyebrow-light'}">
            <span class="eyebrow-pill"></span>
            <span>${data.eyebrow}</span>
          </div>
          <span class="screen-price-pill">${data.badge}</span>
        </div>

        <h1 class="screen-title">${data.title}</h1>
        <p class="screen-subtitle">${data.subtitle}</p>

        <div class="screen-metrics-row">${metricsHtml}</div>

        <div class="screen-columns">
          <div class="screen-box">
            <h3>${data.heading}</h3>
            <ul class="screen-checklist">${bulletsHtml}</ul>
          </div>

          <aside class="screen-sponsor-card">
            <div>
              <small>LIVE BRAND PREVIEW</small>
              <h4>${data.ctaTitle}</h4>
              <p style="margin-top:0.5rem;opacity:0.88;font-size:0.92rem;">${data.ctaCopy}</p>
              <div style="margin-top:1rem;padding:0.85rem;border-radius:12px;background:rgba(255,255,255,0.1);border:1px dashed rgba(217,204,255,0.45);font-size:0.9rem;">
                <strong style="color:#d9ccff;">${previewBadgeText}</strong>
              </div>
            </div>

            <div class="screen-cta-group">
              <button type="button" class="btn btn-primary btn-full" id="screenLockBtn">
                Request This Partnership →
              </button>
              <a class="btn btn-ghost btn-full" href="https://wa.me/919226139414?text=Hi%20Ansh%2C%20I%20was%20looking%20at%20Ignisia%202027%20and%20would%20like%20to%20discuss%20sponsoring." target="_blank" rel="noopener noreferrer">
                WhatsApp Ansh (+91 92261 39414)
              </a>
            </div>
          </aside>
        </div>

        ${relatedHtml ? `<div class="screen-links-grid">${relatedHtml}</div>` : ''}
      </div>
    `;

    const lockBtn = document.getElementById('screenLockBtn');
    if (lockBtn) {
      lockBtn.addEventListener('click', () => {
        if (data.tier && tierData[data.tier]) {
          packageState.tier = data.tier;
        }
        if (data.trackName) {
          packageState.track = data.trackName;
        }
        openConciergeModal(true);
        if (data.tier === 'inkind') {
          const sel = document.getElementById('tierSelectInput');
          if (sel) sel.value = 'In-Kind Partner';
        }
      });
    }

    overlay.hidden = false;
    overlay.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    if (pushHash) {
      history.pushState({ screenId: id }, '', `#screen/${id}`);
    }
  };

  const closeScreen = (updateHistory = true) => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    currentScreenId = null;
    document.body.style.overflow = '';
    if (updateHistory && window.location.hash.startsWith('#screen/')) {
      history.pushState({}, '', window.location.pathname + window.location.search);
    }
  };

  window.__openScreen = (id) => renderScreen(id, true);
  window.__closeScreen = (updateHistory = true) => closeScreen(updateHistory);

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-screen]');
    if (!trigger) return;
    const screenId = trigger.dataset.screen;
    if (!screenId || !screens[screenId]) return;
    e.preventDefault();
    renderScreen(screenId, true);
  });

  document.addEventListener('keydown', (e) => {
    const active = document.activeElement;
    if ((e.key === 'Enter' || e.key === ' ') && active && active.hasAttribute('data-screen')) {
      const screenId = active.dataset.screen;
      if (screens[screenId]) {
        e.preventDefault();
        renderScreen(screenId, true);
      }
    }
    if (e.key === 'Escape' && !overlay.hidden) {
      closeScreen(true);
    }
    if (!overlay.hidden && e.key === 'ArrowRight') {
      const i = screenOrder.indexOf(currentScreenId);
      renderScreen(screenOrder[(i + 1) % screenOrder.length], true);
    }
    if (!overlay.hidden && e.key === 'ArrowLeft') {
      const i = screenOrder.indexOf(currentScreenId);
      renderScreen(screenOrder[(i - 1 + screenOrder.length) % screenOrder.length], true);
    }
  });

  if (backBtn) backBtn.addEventListener('click', () => closeScreen(true));

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const i = screenOrder.indexOf(currentScreenId);
      renderScreen(screenOrder[(i - 1 + screenOrder.length) % screenOrder.length], true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const i = screenOrder.indexOf(currentScreenId);
      renderScreen(screenOrder[(i + 1) % screenOrder.length], true);
    });
  }

  window.addEventListener('popstate', () => {
    const h = window.location.hash;
    if (h.startsWith('#screen/')) {
      const id = h.replace('#screen/', '');
      if (screens[id]) renderScreen(id, false);
    } else {
      closeScreen(false);
    }
  });

  // Open directly if URL loads with #screen/<id>
  if (window.location.hash.startsWith('#screen/')) {
    const initialId = window.location.hash.replace('#screen/', '');
    if (screens[initialId]) renderScreen(initialId, false);
  }
}
