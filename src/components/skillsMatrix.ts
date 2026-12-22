import type { CapabilityGroup } from '../types/resume';
import { el } from '../utils/dom';

export function renderCapabilitiesSection(capabilities: CapabilityGroup[]): HTMLElement {
  const section = el('section', 'bp-section');
  section.id = 'capabilities';

  const container = el('div', 'bp-container');
  const head = el('div', 'bp-section-head');
  const titleWrap = el('div');
  titleWrap.append(
    el('span', 'bp-code', 'SEC-02 // CAPABILITY MATRIX'),
    el('h2', 'bp-section-title', 'Analysis, Engineering & Cloud Stack'),
    el(
      'p',
      'bp-section-subtitle',
      'A combined capability blueprint merging Business & Systems Analysis methodologies with enterprise Java, C#, PHP, Angular, JSP/Servlet, and cloud-native delivery.'
    )
  );
  head.append(titleWrap);

  const grid = el('div', 'bp-cap-grid');
  for (const group of capabilities) {
    const card = el('article', 'bp-card bp-cap-card');
    card.append(
      el('span', 'bp-code', group.code),
      el('h3', undefined, group.title),
      el('p', 'bp-cap-desc', group.description)
    );

    const tags = el('div', 'bp-tags');
    for (const item of group.items) {
      tags.append(el('span', 'bp-tag', item));
    }
    card.append(tags);
    grid.append(card);
  }

  container.append(head, grid);
  section.append(container);
  return section;
}
