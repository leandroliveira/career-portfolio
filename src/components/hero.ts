import type { ImpactMetric, Profile } from '../types/resume';
import { el } from '../utils/dom';

export function renderTopBar(profile: Profile, onPrint: () => void): HTMLElement {
  const header = el('header', 'bp-topbar');
  const inner = el('div', 'bp-container bp-topbar-inner');

  const brand = el('div', 'bp-brand');
  const mark = el('span', 'bp-brand-mark', 'LA');
  mark.setAttribute('aria-hidden', 'true');
  brand.append(mark, el('span', undefined, profile.shortName));

  const nav = el('nav', 'bp-nav');
  nav.setAttribute('aria-label', 'Primary sections');

  const links = [
    { href: '#timeline', label: '01. Career Path' },
    { href: '#capabilities', label: '02. Tech & Analysis' },
    { href: '#future-goals', label: '03. Future Goals' },
    { href: '#contact', label: '04. Contact' }
  ];

  for (const link of links) {
    const a = el('a', undefined, link.label);
    a.href = link.href;
    nav.append(a);
  }

  const printBtn = el('button', 'bp-btn', 'Print / Save PDF');
  printBtn.type = 'button';
  printBtn.addEventListener('click', onPrint);

  inner.append(brand, nav, printBtn);
  header.append(inner);
  return header;
}

export function renderHero(profile: Profile, metrics: ImpactMetric[]): HTMLElement {
  const section = el('section', 'bp-hero');
  section.id = 'overview';

  const container = el('div', 'bp-container');
  const card = el('div', 'bp-card bp-hero-grid');

  // Left column: identity & narrative
  const mainCol = el('div');

  const badges = el('div', 'bp-badge-row');
  badges.append(
    el('span', 'bp-pill bp-pill-accent', profile.specCode),
    el('span', 'bp-pill', profile.yearsExperience),
    el('span', 'bp-pill bp-pill-future', 'Goal: U.S. BSA / Forward Deployed Engineer')
  );

  const name = el('h1', 'bp-hero-name', profile.name);
  const headline = el('p', 'bp-hero-headline', profile.headline);
  const sub = el('p', 'bp-hero-sub', profile.subheadline);
  const summary = el('p', 'bp-hero-summary', profile.summary);

  const actions = el('div', 'bp-hero-actions');
  const exploreLink = el('a', 'bp-btn bp-btn-primary', 'Explore Career Blueprint');
  exploreLink.href = '#timeline';

  const goalsLink = el('a', 'bp-btn', 'View U.S. Career Goals');
  goalsLink.href = '#future-goals';

  const linkedinContact = profile.contacts.find((c) => c.label === 'LinkedIn');
  actions.append(exploreLink, goalsLink);
  if (linkedinContact) {
    const liBtn = el('a', 'bp-btn', 'LinkedIn Profile');
    liBtn.href = linkedinContact.href;
    liBtn.target = '_blank';
    liBtn.rel = 'noopener noreferrer';
    actions.append(liBtn);
  }

  mainCol.append(badges, name, headline, sub, summary, actions);

  // Right column: technical specification sheet
  const specCol = el('aside', 'bp-spec-sheet');
  specCol.setAttribute('aria-label', 'Candidate specification summary');

  const dossierHead = el('div', 'bp-dossier-head');
  if (profile.photoUrl) {
    const avatarFrame = el('div', 'bp-avatar-frame');
    const img = el('img', 'bp-avatar-img');
    img.src = profile.photoUrl;
    img.alt = profile.photoAlt ?? profile.name;
    img.width = 92;
    img.height = 92;
    avatarFrame.append(img);
    dossierHead.append(avatarFrame);
  }

  const dossierTitle = el('div', 'bp-dossier-meta');
  dossierTitle.append(
    el('div', 'bp-code', 'CANDIDATE // SPECIFICATION'),
    el('div', 'bp-dossier-title', 'Technical Profile'),
    el('div', 'bp-dossier-fig', 'FIG-01 // PORTRAIT')
  );
  dossierHead.append(dossierTitle);

  const specList = el('ul', 'bp-spec-list');

  const specItems = [
    { label: 'Location', value: profile.location },
    { label: 'Work Authorization', value: profile.workAuthorization },
    { label: 'Languages', value: profile.languages },
    { label: 'Dual Resume Focus', value: 'Systems / Business Analysis + Java & Full-Stack Web' },
    { label: 'Core Web Stack', value: 'Java, Spring Boot, C#, PHP, Angular, JSP, Servlets' }
  ];

  for (const item of specItems) {
    const li = el('li', 'bp-spec-item');
    li.append(el('span', 'bp-spec-label', item.label), el('span', 'bp-spec-value', item.value));
    specList.append(li);
  }

  specCol.append(dossierHead, specList);
  card.append(mainCol, specCol);
  container.append(card);

  // KPI strip
  const kpiGrid = el('div', 'bp-kpi-grid');
  for (const metric of metrics) {
    const kpiCard = el('article', 'bp-kpi-card');
    kpiCard.append(
      el('span', 'bp-code', metric.code),
      el('div', 'bp-kpi-value', metric.value),
      el('div', 'bp-kpi-label', metric.label),
      el('div', 'bp-kpi-context', metric.context)
    );
    kpiGrid.append(kpiCard);
  }
  container.append(kpiGrid);

  section.append(container);
  return section;
}
