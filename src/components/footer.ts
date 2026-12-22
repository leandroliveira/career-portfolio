import type { Profile } from '../types/resume';
import { el } from '../utils/dom';

export function renderFooter(profile: Profile): HTMLElement {
  const footer = el('footer', 'bp-footer');
  footer.id = 'contact';

  const container = el('div', 'bp-container');
  const grid = el('div', 'bp-footer-grid');

  // Contact Card
  const contactCard = el('section', 'bp-card bp-footer-card');
  contactCard.append(
    el('span', 'bp-code', 'SEC-04 // CONTACT & AVAILABILITY'),
    el('h2', 'bp-section-title', 'Ready for U.S. Long-Term Roles'),
    el(
      'p',
      'bp-section-subtitle',
      `${profile.workAuthorization} • ${profile.languages}. Open to Business/Systems Analyst, Forward Deployed Engineer, and Senior Java/Full-Stack Engineer roles in the U.S.`
    )
  );

  const contactGrid = el('div', 'bp-contact-grid');
  for (const contact of profile.contacts) {
    const item = el('div', 'bp-contact-item');
    item.append(el('div', 'bp-spec-label', contact.label));
    if (contact.href.startsWith('#')) {
      item.append(el('div', 'bp-spec-value', contact.value));
    } else {
      const link = el('a', 'bp-spec-value', contact.value);
      link.href = contact.href;
      if (contact.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      item.append(link);
    }
    contactGrid.append(item);
  }
  contactCard.append(contactGrid);

  // Education & Credentials Card
  const eduCard = el('section', 'bp-card bp-footer-card');
  eduCard.append(
    el('span', 'bp-code', 'CRED // EDUCATION & FOUNDATION'),
    el('h3', 'bp-edu-title', profile.education.degree),
    el(
      'p',
      'bp-cap-desc',
      `${profile.education.institution} — ${profile.education.location} (${profile.education.year})`
    ),
    el(
      'div',
      'bp-arch-note',
      undefined
    )
  );
  const noteBox = eduCard.querySelector('.bp-arch-note');
  if (noteBox) {
    noteBox.append(
      el('div', 'bp-arch-note-label', 'Unified Resume Architecture'),
      el(
        'p',
        undefined,
        'Single source of truth stored in src/data/resume.ts, combining Systems/Business Analysis and Software Engineering records.'
      )
    );
  }

  grid.append(contactCard, eduCard);
  container.append(
    grid,
    el(
      'p',
      'bp-revision-note',
      `${profile.specCode} • ${profile.name} • ${profile.location}`
    )
  );
  footer.append(container);
  return footer;
}
