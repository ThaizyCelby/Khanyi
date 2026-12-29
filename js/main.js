// =====================================================
// VERIFIED DATA (Single Source of Truth from KMR PDF)
// =====================================================
const CORE_VALUES = [
  { num: '01', title: 'Integrity',    icon: 'shield-check', note: 'Doing what is right across every site operation, contract commitment, and partner relationship.' },
  { num: '02', title: 'Transparency', icon: 'eye',          note: 'Clear reporting and open communication with clients, employees, authorities, and host communities.' },
  { num: '03', title: 'Fairness',     icon: 'scale',        note: 'Balanced, respectful standards across our workforce, subcontractors, and procurement engagements.' },
  { num: '04', title: 'Excellence',   icon: 'award',        note: 'Disciplined operational execution focused on consistent quality rather than crisis management.' },
  { num: '05', title: 'Speed',        icon: 'zap',          note: 'Agile mobilization and prompt, cost-effective delivery tailored to urgent site schedules.' },
];

const DIVISIONS = [
  {
    id: 'mining',
    tabLabel: 'Mining & Drilling',
    eyebrow: 'Division 01 · Opencast & Drilling',
    title: 'Mining Operations & Specialist Drilling',
    image: '../images/site_04.webp',
    alt: 'Modern mining drill rig working on a terraced rock bench',
    description:
      'We specialize in opencast mining across hard rock, coal, chrome, and quarry sites—supported by an experienced team delivering end-to-end drilling, blasting, loading, hauling, excavation, environmental mining planning, and corrosion services.',
    highlights: [
      'Directional, horizontal, and vertical drilling',
      'Full drill-and-blast execution with blast design & monitoring',
      'Load, haul, and bulk site excavation',
      'Environmental mining planning & corrosion services',
    ],
    ctaService: 'Mining Operations',
    badges: ['Hard Rock', 'Coal', 'Chrome', 'Quarry'],
  },
  {
    id: 'trenchless',
    tabLabel: 'Trenchless',
    eyebrow: 'Division 02 · Underground Infrastructure',
    title: 'Trenchless Solutions & Pipe Infrastructure',
    image: '../images/site_05.webp',
    alt: 'Horizontal directional drilling rig installing underground pipeline beside a road',
    description:
      'From conception to completion, we execute safe, non-disruptive underground installations for drainage, water, gas, communication, electric, and chemical lines beneath roads, rivers, buildings, structures, existing services, gardens, and driveways.',
    highlights: [
      'Guided Auger Boring & Auger Boring',
      'Horizontal Directional Drilling (HDD)',
      'Impact Moling & Pipe Bursting',
      'Sewer & irrigation lines, cable bridges & pipe jacking',
    ],
    ctaService: 'Trenchless Solutions',
    badges: ['Under Roads', 'Rivers', 'Buildings', 'Zero Disruption'],
  },
  {
    id: 'petroleum',
    tabLabel: 'Petroleum & Lubricants',
    eyebrow: 'Division 03 · Bulk Energy Supply',
    title: 'Petroleum Products & High-Tech Lubricants',
    image: '../images/site_06.webp',
    alt: 'Golden synthetic industrial lubricant pouring onto heavy machinery steel gears',
    description:
      'We supply and deliver bulk petroleum products straight to client premises—keeping heavy fleets, generators, and plant machinery operating reliably with premium high-tech oils, industrial lubricants, and specialty formulations.',
    highlights: [
      'Direct-to-site bulk diesel and paraffin delivery',
      'High-tech industrial oils and heavy-duty lubricants',
      'Specialty products matched to diverse machinery',
      'Responsive turnaround across Emalahleni & surrounds',
    ],
    ctaService: 'Petroleum Supply',
    badges: ['Bulk Diesel', 'Paraffin', 'Lubricants', 'Specialty Oils'],
  },
  {
    id: 'logistics',
    tabLabel: 'Plant & Low-Bed',
    eyebrow: 'Division 04 · Fleet Mobilization',
    title: 'Machinery Supply & Low-Bed Transport',
    image: '../images/site_07.webp',
    alt: 'Multi-axle low-bed trailer transporting a tracked yellow excavator on a highway',
    description:
      'Rapid site mobilization pairing reliable plant hire with dedicated multi-axle low-bed heavy machinery transport—moving excavators and critical equipment safely between mines, quarries, and municipal sites.',
    highlights: [
      'Heavy machinery supply (Plant Hire)',
      'Low-bed abnormal load transport',
      'Reliable mobilization for remote mine sites',
      'Aligned with project timelines and safety rules',
    ],
    ctaService: 'Transport (Low-Bed)',
    badges: ['Plant Hire', 'Low-Bed', 'Site Mobilization'],
  },
];

const SUPPLY_LINES = [
  { icon: 'hard-hat', title: 'Mining Supply',    detail: 'Engineering supply, Personal Protective Equipment (PPE), plus mining project design and management.', service: 'Mining Supply' },
  { icon: 'gem',      title: 'Ore Supply',       detail: 'Dependable sourcing and supply across coal, iron, chrome, and industrial minerals.',                   service: 'Ore Supply' },
  { icon: 'compass',  title: 'Drilling Services', detail: 'Precision directional, horizontal, and vertical drilling tailored to site geology.',                    service: 'Drilling Services' },
  { icon: 'layers',   title: 'Pipe & Cable Bridges', detail: 'Sewer and irrigation pipe infrastructure, pipe jacking, and engineered cable bridges.',              service: 'Trenchless Solutions' },
];

const PROJECTS = [
  { id: 'loskop',       name: 'Loskop Coal Mine',        role: 'Mining Contractor',           category: 'contractor',  sector: 'Coal Mining',         summary: 'Delivered contract opencast mining operations at Loskop Coal Mine, executing disciplined site support aligned with production targets.' },
  { id: 'black-chrome', name: 'Black Chrome Mine',       role: 'Sub-contracting',             category: 'subcontract', sector: 'Chrome Mining',       summary: 'Executed specialized sub-contracting services supporting ongoing chrome extraction operations with dependable turnaround.' },
  { id: 'sekhukhune',   name: 'Sekhukhune Municipality', role: 'Levelling & Trenchless Solutions', category: 'municipal', sector: 'Public Infrastructure', summary: 'Completed site levelling alongside non-disruptive trenchless underground installation work for Sekhukhune Municipality.' },
  { id: 'sithemba',     name: 'Sithemba Coal Mine',      role: 'Mining Contractor',           category: 'contractor',  sector: 'Coal Mining',         summary: 'Contracted for full mining operations support at Sithemba Coal Mine, prioritizing consistent delivery and safe site practice.' },
  { id: 'marriana',     name: 'Marriana Mining',         role: 'Mining Contractor',           category: 'contractor',  sector: 'Mining Operations',   summary: 'Partnered as a mining contractor delivering reliable workforce coordination and operational support across site activities.' },
  { id: 'gracelica',    name: 'Gracelica Mining (Silica)', role: 'Mining Contractor',         category: 'contractor',  sector: 'Silica Mining',       summary: 'Served as mining contractor on silica operations, maintaining dependable service delivery and compliance throughout.' },
];

const STANDARDS_DATA = {
  hse: {
    label: 'Health & Safety Commitment',
    title: 'Zero-Compromise Workplace Protection',
    image: '../images/site_14.webp',
    alt: 'Clean mining personal protective equipment laid flat on dark slate surface',
    intro:
      'We are committed to ensuring every employee works in a safe, healthy environment where proactive precautions minimize risk through adequate supervision, training, and equipment.',
    badge: 'Revised Every 2 Years',
    badgeDetail: 'Safety, Health, AIDS & Environmental policies are reviewed at least every second year to stay aligned with updated legislation.',
    items: [
      { icon: 'heart-pulse',    label: 'Personal injury & illness prevention' },
      { icon: 'shield-alert',   label: 'Damage control for property & environment' },
      { icon: 'gavel',          label: 'Full compliance with applicable legislation' },
      { icon: 'clipboard-check', label: 'Compliance with company policies' },
      { icon: 'user-check',     label: 'Strict operational Code of Conduct' },
      { icon: 'lock',           label: 'Site conservation & security' },
    ],
    actionLabel: 'Request Safety Briefing',
    actionService: 'Safety Briefing', /* PATCH: was 'Mining Supply' — now matches the option below */
  },
  env: {
    label: 'General Environmental Policy',
    title: 'ISO 14001 Environmental Management Approach',
    image: '../images/site_15.webp',
    alt: 'Aerial view of a rehabilitated terraced green mining landscape with clear water pond',
    intro:
      'Protecting air, water, and soil quality is an obligation—not a choice. We manage operations cautiously so present and future generations continue to benefit from healthy ecosystems.',
    badge: 'Policy Available on Request',
    badgeDetail: 'We maintain transparent relations with employees, relevant authorities, and host communities.',
    items: [
      { icon: 'leaf',          label: 'Responsible land, raw material & resource use' },
      { icon: 'activity',      label: 'ISO 14001 monitoring & performance auditing' },
      { icon: 'file-check',    label: 'Strict conformance to environmental legislation' },
      { icon: 'cpu',           label: 'Best affordable preventive technology' },
      { icon: 'recycle',       label: 'Waste reduction, recovery & recycling' },
      { icon: 'trees',         label: 'Rehabilitation of previously mined areas' },
      { icon: 'trending-up',   label: 'Continual environmental improvement' },
      { icon: 'users',         label: 'Employee, client & supplier awareness' },
    ],
    actionLabel: 'Request Full Environmental Policy',
    actionService: 'Environmental Policy Request',
  },
};

const INQUIRY_SERVICE_OPTIONS = [
  'Mining Operations',
  'Drilling Services',
  'Trenchless Solutions',
  'Petroleum Supply',
  'Mining Supply',
  'Machinery Supply (Plant Hire)',
  'Ore Supply',
  'Transport (Low-Bed)',
  'Safety Briefing',              /* PATCH: was missing — standards CTA couldn't prefill */
  'Environmental Policy Request',
];

const PROJECT_FILTERS = [
  { id: 'all',          label: 'All Projects (6)' },
  { id: 'contractor',   label: 'Mining Contractor (4)' },
  { id: 'subcontract',  label: 'Sub-contracting (1)' },
  { id: 'municipal',    label: 'Municipal (1)' },
];

// =====================================================
// STATE
// =====================================================
let activeValueIdx = 0;
let activeDivisionId = 'mining';
let activeProjectFilter = 'all';
let activeStandardTab = 'hse';

// =====================================================
// HELPERS
// =====================================================
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* PATCH: new — escape user-controlled strings before writing via innerHTML.
   Without this, the contact form was vulnerable to stored DOM XSS. */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  const txt = document.getElementById('toast-message');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.remove('opacity-0', 'translate-y-3');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-3');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

function copyText(str) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(str).then(() => showToast('Copied to clipboard')).catch(() => fallbackCopy(str));
  } else {
    fallbackCopy(str);
  }
}

function fallbackCopy(str) {
  const ta = document.createElement('textarea');
  ta.value = str;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Copied to clipboard');
  } catch (e) {
    showToast('Unable to copy');
  }
  document.body.removeChild(ta);
}

function jumpToInquiry(serviceName, presetNote) {
  const isInPagesDir = window.location.pathname.includes('/pages/');
  const contactUrl = isInPagesDir ? 'contact.html' : 'pages/contact.html';
  const sel = document.getElementById('inq-service');
  const msg = document.getElementById('inq-message');
  const contactPage = document.body.classList.contains('contact-page') || document.getElementById('inq-service');

  if (contactPage && sel && INQUIRY_SERVICE_OPTIONS.includes(serviceName)) {
    sel.value = serviceName;
  }
  if (presetNote && msg) {
    msg.value = presetNote;
  }

  if (!contactPage) {
    const url = new URL(contactUrl, window.location.href);
    if (serviceName) url.searchParams.set('service', serviceName);
    if (presetNote) url.searchParams.set('msg', presetNote);
    window.location.href = url.toString();
  } else {
    const target = document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// =====================================================
// RENDER: CORE VALUES (about.html)
// =====================================================
function renderValues() {
  const list = document.getElementById('values-list');
  const detail = document.getElementById('value-detail');
  const idxLabel = document.getElementById('value-index-label');
  if (!list || !detail || !idxLabel) return;

  list.innerHTML = CORE_VALUES.map((v, i) => {
    const isActive = i === activeValueIdx;
    return `
      <button type="button" role="tab" aria-selected="${isActive}" data-val-idx="${i}"
        class="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 border ${
          isActive
            ? 'bg-white/12 border-amberforge/70 text-white shadow-lg'
            : 'bg-white/[0.03] border-white/5 text-white/65 hover:bg-white/[0.07] hover:text-white'
        }">
        <span class="flex items-center gap-3.5">
          <span class="font-mono text-xs ${isActive ? 'text-amberforge' : 'text-white/40'}">${v.num}</span>
          <span class="font-display font-semibold text-base">${v.title}</span>
        </span>
        <i data-lucide="${v.icon}" class="w-4 h-4 ${isActive ? 'text-amberforge' : 'text-white/35'}"></i>
      </button>
    `;
  }).join('');

  const active = CORE_VALUES[activeValueIdx];
  idxLabel.textContent = `${active.num} / 05`;
  detail.innerHTML = `
    <div class="panel-animate">
      <div class="text-xs uppercase tracking-widest text-amberforge font-semibold mb-1.5">${active.title} in Practice</div>
      <p class="text-sm text-white/80 leading-relaxed">${active.note}</p>
    </div>
  `;

  list.querySelectorAll('[data-val-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeValueIdx = Number(btn.dataset.valIdx);
      renderValues();
    });
  });

  refreshIcons();
}

// =====================================================
// RENDER: DIVISIONS & SUPPORTING SUPPLY LINES (capabilities.html)
// =====================================================
function renderDivisionTabs() {
  const container = document.getElementById('division-tabs');
  if (!container) return;
  container.innerHTML = DIVISIONS.map((d) => {
    const isActive = d.id === activeDivisionId;
    return `
      <button type="button" role="tab" aria-selected="${isActive}" data-div-id="${d.id}"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
          isActive
            ? 'bg-amberforge text-obsidian border-amberforge shadow-lg shadow-amberforge/20'
            : 'bg-white/5 text-white/75 border-white/10 hover:bg-white/12 hover:text-white'
        }">
        ${d.tabLabel}
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-div-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.divId === activeDivisionId) return;
      activeDivisionId = btn.dataset.divId;
      renderDivisionTabs();
      renderDivisionShowcase();
    });
  });
}

function renderDivisionShowcase() {
  const box = document.getElementById('division-showcase');
  if (!box) return;
  const d = DIVISIONS.find((x) => x.id === activeDivisionId) || DIVISIONS[0];

  box.innerHTML = `
    <div class="grid lg:grid-cols-12 panel-animate">
      <div class="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] overflow-hidden bg-black">
        <img src="${d.image}" alt="${d.alt}" class="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slatebed/30"></div>
        <div class="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          ${d.badges.map((b) => `<span class="px-2.5 py-1 rounded-md bg-obsidian/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">${b}</span>`).join('')}
        </div>
      </div>
      <div class="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div class="text-xs font-bold uppercase tracking-[0.2em] text-amberforge mb-2.5">${d.eyebrow}</div>
          <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight mb-4">${d.title}</h3>
          <p class="text-sm sm:text-base text-white/75 leading-relaxed mb-6">${d.description}</p>

          <ul class="space-y-3 mb-8">
            ${d.highlights.map((h) => `
              <li class="flex items-start gap-3 text-sm text-white/90">
                <span class="mt-0.5 w-5 h-5 rounded-full bg-amberforge/15 text-amberforge flex items-center justify-center shrink-0">
                  <i data-lucide="check" class="w-3.5 h-3.5"></i>
                </span>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10">
          <button type="button" id="division-cta-btn" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amberforge hover:bg-[#b77c24] text-obsidian font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5">
            <span>Inquire About ${d.tabLabel}</span>
            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  const ctaBtn = document.getElementById('division-cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      jumpToInquiry(d.ctaService, `Inquiry regarding ${d.title}. Please share availability and pricing.`);
    });
  }

  refreshIcons();
}

function renderSupplyCards() {
  const grid = document.getElementById('supply-cards');
  if (!grid) return;
  grid.innerHTML = SUPPLY_LINES.map((s) => `
    <button type="button" data-supply-service="${s.service}" data-supply-title="${s.title}"
      class="group text-left p-5 rounded-2xl bg-slatebed border border-white/10 hover:border-amberforge/50 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between">
      <div>
        <div class="w-10 h-10 rounded-xl bg-white/5 text-amberforge group-hover:bg-amberforge group-hover:text-obsidian flex items-center justify-center mb-4 transition-colors">
          <i data-lucide="${s.icon}" class="w-5 h-5"></i>
        </div>
        <h4 class="font-display font-bold text-base text-white mb-1.5">${s.title}</h4>
        <p class="text-xs sm:text-sm text-white/65 leading-relaxed">${s.detail}</p>
      </div>
      <div class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amberforge opacity-85 group-hover:opacity-100">
        <span>Request quote</span>
        <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"></i>
      </div>
    </button>
  `).join('');

  grid.querySelectorAll('[data-supply-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToInquiry(btn.dataset.supplyService, `Inquiry regarding ${btn.dataset.supplyTitle}.`);
    });
  });

  refreshIcons();
}

// =====================================================
// RENDER: PROJECTS & FILTER + MODAL (projects.html)
// =====================================================
function renderProjectFilters() {
  const container = document.getElementById('project-filters');
  if (!container) return;
  container.innerHTML = PROJECT_FILTERS.map((f) => {
    const isActive = f.id === activeProjectFilter;
    return `
      <button type="button" data-proj-filter="${f.id}" aria-pressed="${isActive}"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
          isActive
            ? 'bg-obsidian text-white border-obsidian shadow-sm'
            : 'bg-stonebg text-[#454E57] border-[#DED8CC] hover:border-obsidian/40 hover:text-obsidian'
        }">
        ${f.label}
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-proj-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProjectFilter = btn.dataset.projFilter;
      renderProjectFilters();
      renderProjectsGrid();
    });
  });
}

function renderProjectsGrid() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  const filtered = activeProjectFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeProjectFilter);

  grid.innerHTML = filtered.map((p, idx) => `
    <article class="group bg-stonebg hover:bg-white rounded-2xl p-6 border border-[#E5E0D6] hover:border-amberforge/60 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex flex-col justify-between panel-animate cursor-pointer"
      style="animation-delay:${idx * 0.04}s" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.name}">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
            p.category === 'municipal'
              ? 'bg-amberforge/15 text-[#9A6519]'
              : p.category === 'subcontract'
                ? 'bg-slate-200 text-slate-700'
                : 'bg-kmr/10 text-kmr'
          }">${p.role}</span>
          <i data-lucide="arrow-up-right" class="w-4 h-4 text-[#8A939E] group-hover:text-kmr transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
        </div>
        <h3 class="font-display font-bold text-xl text-obsidian mb-1.5 group-hover:text-kmr transition-colors">${p.name}</h3>
        <div class="text-xs font-medium text-[#6B747E] mb-3">${p.sector}</div>
        <p class="text-sm text-[#4A535C] leading-relaxed">${p.summary}</p>
      </div>
      <div class="mt-5 pt-4 border-t border-[#E5E0D6] flex items-center justify-between text-xs font-semibold text-obsidian/70 group-hover:text-kmr">
        <span>Inspect Engagement</span>
        <span class="font-mono text-[#9AA2AC]">0${PROJECTS.findIndex((x) => x.id === p.id) + 1}</span>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-project-id]').forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  refreshIcons();
}

function openProjectModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('modal-project-badge').textContent = p.role;
  document.getElementById('modal-project-title').textContent = p.name;
  document.getElementById('modal-project-role').textContent = p.role;
  document.getElementById('modal-project-sector').textContent = p.sector;
  document.getElementById('modal-project-summary').textContent = p.summary;

  const inquireBtn = document.getElementById('modal-inquire-btn');
  inquireBtn.onclick = () => {
    closeProjectModal();
    const svc = p.category === 'municipal' ? 'Trenchless Solutions' : 'Mining Operations';
    jumpToInquiry(svc, `Discussing a similar scope to the ${p.name} (${p.role}) engagement.`);
  };

  const modal = document.getElementById('project-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  /* PATCH: focus the close button so keyboard/screen-reader users land inside the dialog */
  const closeBtn = document.getElementById('close-project-modal');
  if (closeBtn) closeBtn.focus();

  refreshIcons();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

// =====================================================
// RENDER: HEALTH, SAFETY & ENVIRONMENTAL TOGGLE (standards.html)
// =====================================================
function renderStandardsPanel() {
  const panel = document.getElementById('standards-panel');
  if (!panel) return;
  const data = STANDARDS_DATA[activeStandardTab];

  document.querySelectorAll('.standard-tab-btn').forEach((btn) => {
    const isActive = btn.dataset.standardTab === activeStandardTab;
    btn.setAttribute('aria-selected', String(isActive));
    btn.className = isActive
      ? 'standard-tab-btn px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 bg-obsidian text-white shadow-sm'
      : 'standard-tab-btn px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-[#454E57] hover:text-obsidian';
  });

  panel.innerHTML = `
    <div class="grid lg:grid-cols-12 panel-animate">
      <div class="lg:col-span-5 relative min-h-[260px] lg:min-h-full overflow-hidden bg-obsidian">
        <img src="${data.image}" alt="${data.alt}" class="w-full h-full object-cover object-center" />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent"></div>
        <div class="absolute bottom-5 left-5 right-5">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amberforge text-obsidian text-xs font-bold uppercase tracking-wider mb-2">
            <i data-lucide="shield" class="w-3.5 h-3.5"></i>
            <span>${data.badge}</span>
          </div>
          <p class="text-xs text-white/90 leading-relaxed">${data.badgeDetail}</p>
        </div>
      </div>

      <div class="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div class="text-xs font-bold uppercase tracking-[0.2em] text-kmr mb-2">${data.label}</div>
          <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-obsidian leading-tight mb-4">${data.title}</h3>
          <p class="text-sm sm:text-base text-[#454E57] leading-relaxed mb-7">${data.intro}</p>

          <div class="grid sm:grid-cols-2 gap-3.5 mb-8">
            ${data.items.map((item) => `
              <div class="flex items-start gap-3 p-3.5 rounded-xl bg-stonebg border border-[#E5E0D6]">
                <span class="w-8 h-8 rounded-lg bg-white text-kmr border border-[#E5E0D6] flex items-center justify-center shrink-0">
                  <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                </span>
                <span class="text-xs sm:text-sm font-medium text-obsidian leading-snug pt-1">${item.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-5 border-t border-[#E5E0D6] flex flex-wrap items-center justify-between gap-4">
          <span class="text-xs text-[#6B747E]">Transparent compliance &amp; community accountability</span>
          <button type="button" id="standards-cta-btn" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian hover:bg-slatebed text-white text-sm font-semibold transition-colors">
            <span>${data.actionLabel}</span>
            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  const ctaBtn = document.getElementById('standards-cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      jumpToInquiry(data.actionService, `Please share your ${data.label} documentation.`);
    });
  }

  refreshIcons();
}

// =====================================================
// INITIALIZE: CONTACT FORM (contact.html)
// =====================================================
function initForm() {
  const sel = document.getElementById('inq-service');
  if (!sel) return;

  sel.innerHTML = INQUIRY_SERVICE_OPTIONS
    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
    .join('');

  const params = new URLSearchParams(window.location.search);
  const svcParam = params.get('service');
  const msgParam = params.get('msg');
  if (svcParam && INQUIRY_SERVICE_OPTIONS.includes(svcParam)) {
    sel.value = svcParam;
  }
  const msgEl = document.getElementById('inq-message');
  if (msgParam && msgEl) msgEl.value = msgParam;

  const form = document.getElementById('inquiry-form');
  const errBox = document.getElementById('inq-error');
  const wrapper = document.getElementById('inquiry-form-wrapper');
  const success = document.getElementById('inquiry-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inq-name').value.trim();
    const company = document.getElementById('inq-company').value.trim();
    const email = document.getElementById('inq-email').value.trim();
    const phone = document.getElementById('inq-phone').value.trim();
    const service = sel.value;
    const message = document.getElementById('inq-message').value.trim();

    if (!name || !email || !message) {
      errBox.textContent = 'Please complete your name, email address, and project scope.';
      errBox.classList.remove('hidden');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = 'Please enter a valid email address.';
      errBox.classList.remove('hidden');
      return;
    }
    errBox.classList.add('hidden');

    const ref = 'KMR-' + Math.floor(100000 + Math.random() * 900000);
    try {
      localStorage.setItem('kmr_last_inquiry', JSON.stringify({ ref, name, company, email, phone, service, ts: new Date().toISOString() }));
    } catch (err) { /* sandbox safe */ }

    document.getElementById('inquiry-success-summary').textContent =
      `Thank you, ${name}. Your inquiry reference is ${ref}. You can also launch it directly in your email client below.`;

    /* PATCH: every interpolated value now passes through escapeHtml() */
    document.getElementById('inquiry-receipt-details').innerHTML = `
      <div class="flex justify-between gap-2"><span class="text-[#6B747E]">Reference</span><span class="font-mono font-semibold text-obsidian">${escapeHtml(ref)}</span></div>
      <div class="flex justify-between gap-2"><span class="text-[#6B747E]">Service</span><span class="font-semibold text-obsidian">${escapeHtml(service)}</span></div>
      ${company ? `<div class="flex justify-between gap-2"><span class="text-[#6B747E]">Organization</span><span class="font-semibold text-obsidian">${escapeHtml(company)}</span></div>` : ''}
      <div class="flex justify-between gap-2"><span class="text-[#6B747E]">Reply Email</span><span class="font-semibold text-obsidian">${escapeHtml(email)}</span></div>
    `;

    const subject = encodeURIComponent(`[${ref}] ${service} Inquiry — ${company || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${company || 'N/A'}\nPhone: ${phone || 'N/A'}\nEmail: ${email}\nService: ${service}\n\nScope:\n${message}`
    );
    document.getElementById('mailto-fallback-link').href = `mailto:info@khanyimining.co.za?subject=${subject}&body=${body}`;

    wrapper.classList.add('hidden');
    success.classList.remove('hidden');
    refreshIcons();
    showToast('Inquiry ready to send');
  });

  document.getElementById('new-inquiry-btn').addEventListener('click', () => {
    form.reset();
    success.classList.add('hidden');
    wrapper.classList.remove('hidden');
  });
}

// =====================================================
// SCROLL EFFECTS, COUNTERS & NAV SPY (all pages)
// =====================================================
function initScrollFeatures() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  /* PATCH: only hash links become section spies.
     Original code called querySelector('about.html') etc. which always returned
     null and did wasted DOM work on every scroll frame. */
  const sections = navLinks
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => document.querySelector(href))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    if (header) header.classList.toggle('scrolled', y > 40);

    if (sections.length) {
      let current = '';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom > 160) current = '#' + sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === current);
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  document.querySelectorAll('[data-counter]').forEach((el) => {
    const target = parseInt(el.dataset.counter, 10);
    const start = parseInt(el.dataset.start || '0', 10);
    const duration = 900;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (target - start) * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* PATCH: DELETED initSeamlessVideoLoop().
   It restarted video at duration - 0.3s, which cut the final frames and
   fought the native `loop` attribute — causing visible jumps. Native `loop`
   is correct; let the browser handle it. */

// =====================================================
// INITIALIZE
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  const isAbout        = !!document.getElementById('values-list');
  const isCapabilities = !!document.getElementById('division-tabs');
  const isProjects     = !!document.getElementById('projects-grid');
  const isStandards    = !!document.getElementById('standards-panel');
  const isContact      = !!document.getElementById('inq-service');

  if (isAbout)        renderValues();
  if (isCapabilities) { renderDivisionTabs(); renderDivisionShowcase(); renderSupplyCards(); }
  if (isProjects)     { renderProjectFilters(); renderProjectsGrid(); }
  if (isStandards)    renderStandardsPanel();
  if (isContact)      initForm();

  initScrollFeatures();

  if (isStandards) {
    document.querySelectorAll('.standard-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.standardTab === activeStandardTab) return;
        activeStandardTab = btn.dataset.standardTab;
        renderStandardsPanel();
      });
    });
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy));
  });

  document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToInquiry(btn.dataset.prefillService, '');
    });
  });

  if (isProjects) {
    document.getElementById('close-project-modal').addEventListener('click', closeProjectModal);
    document.getElementById('modal-close-secondary').addEventListener('click', closeProjectModal);
    document.getElementById('project-modal-backdrop').addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });

    /* PATCH: projects.html has a #video-play-btn that previously had no handler.
       Wire it up so the field video plays on click. */
    const playBtn = document.getElementById('video-play-btn');
    const fieldVideo = document.getElementById('field-video');
    if (playBtn && fieldVideo) {
      playBtn.addEventListener('click', () => {
        if (fieldVideo.paused) {
          fieldVideo.play().catch(() => {});
        } else {
          fieldVideo.pause();
        }
      });
      fieldVideo.addEventListener('play', () => {
        playBtn.innerHTML = '<i data-lucide="pause" class="w-5 h-5" aria-hidden="true"></i>';
        refreshIcons();
      });
      fieldVideo.addEventListener('pause', () => {
        playBtn.innerHTML = '<i data-lucide="play" class="w-5 h-5 ml-0.5" aria-hidden="true"></i>';
        refreshIcons();
      });
    }
  }

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  refreshIcons();
});