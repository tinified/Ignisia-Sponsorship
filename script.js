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

  track.addEventListener('click', (e) => {
    const node = e.target.closest('.timeline-node');
    if (!node) return;

    const index = Number(node.dataset.phase);
    const data = phases[index];
    if (!data) return;

    track.querySelectorAll('.timeline-node').forEach((n) => n.classList.remove('active'));
    node.classList.add('active');

    badge.textContent = data.badge;
    title.textContent = data.title;
    desc.textContent = data.desc;
  });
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

  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      openConciergeModal(true);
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
    'For that specific question, you can directly connect with <strong>Ansh Thakare</strong> (Sponsorship Lead) at <strong>+91 92261 39414</strong> or <strong>ignisia@mitwpu.edu.in</strong> — he\'ll sort it out right away!',
    'That\'s best answered directly by our Sponsorship Lead! Reach out to <strong>Ansh Thakare</strong> on <strong>+91 92261 39414</strong> (WhatsApp/Call) or <strong>ignisia@mitwpu.edu.in</strong>.',
    'For custom queries, logistics, or MOU details like this, please connect directly with <strong>Ansh Thakare</strong> at <strong>+91 92261 39414</strong> or <strong>ignisia@mitwpu.edu.in</strong>.'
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
        { label: 'Email Ansh', href: 'mailto:ignisia@mitwpu.edu.in?subject=Ignisia%202027%20Sponsorship%20Query' },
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
            a.addEventListener('click', () => {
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
