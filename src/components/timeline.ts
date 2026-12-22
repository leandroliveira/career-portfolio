import type { MilestonePhase, TimelineMilestone, TrackFilter } from '../types/resume';
import {
  el,
  filterMilestonesByTrack,
  getAdjacentMilestoneId,
  resolveSelectedMilestone
} from '../utils/dom';

const PHASE_LABELS: Record<MilestonePhase, string> = {
  past: 'Completed',
  current: 'Current Role',
  future: 'Future Target'
};

const TRACK_OPTIONS: { id: TrackFilter; label: string }[] = [
  { id: 'all', label: 'All Milestones' },
  { id: 'analyst', label: 'Systems & Business Analysis' },
  { id: 'development', label: 'Software Engineering' },
  { id: 'architecture', label: 'U.S. Career Goals' }
];

export interface TimelineController {
  element: HTMLElement;
  focusMilestone: (milestoneId: string) => void;
}

export function createTimelineSection(milestones: TimelineMilestone[]): TimelineController {
  let activeFilter: TrackFilter = 'all';
  let selectedId: string | null =
    milestones.find((m) => m.phase === 'current')?.id ?? milestones[0]?.id ?? null;

  const section = el('section', 'bp-section');
  section.id = 'timeline';

  const container = el('div', 'bp-container');
  const head = el('div', 'bp-section-head');

  const titleWrap = el('div');
  titleWrap.append(
    el('span', 'bp-code', 'SEC-01 // INTERACTIVE CAREER & ROADMAP TIMELINE'),
    el('h2', 'bp-section-title', 'Career Path & U.S. Role Trajectory'),
    el(
      'p',
      'bp-section-subtitle',
      'Select any milestone node (or filter by Systems/BA vs. Engineering track) to inspect deliverables, dual-resume perspectives, and architecture notes.'
    )
  );

  const filterBar = el('div', 'bp-track-filters');
  filterBar.setAttribute('role', 'group');
  filterBar.setAttribute('aria-label', 'Filter career milestones by track');

  head.append(titleWrap, filterBar);

  const layout = el('div', 'bp-timeline-layout');
  const rail = el('div', 'bp-rail');
  rail.setAttribute('role', 'tablist');
  rail.setAttribute('aria-label', 'Career milestones');
  rail.setAttribute('aria-orientation', 'vertical');

  const inspector = el('article', 'bp-card bp-inspector');
  inspector.setAttribute('role', 'tabpanel');
  inspector.setAttribute('aria-live', 'polite');

  layout.append(rail, inspector);
  container.append(head, layout);
  section.append(container);

  function renderFilterButtons(): void {
    filterBar.replaceChildren();
    for (const option of TRACK_OPTIONS) {
      const btn = el('button', 'bp-filter-btn', option.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(activeFilter === option.id));
      btn.addEventListener('click', () => {
        activeFilter = option.id;
        render();
      });
      filterBar.append(btn);
    }
  }

  function renderInspector(
    visibleMilestones: TimelineMilestone[],
    selected: TimelineMilestone | undefined
  ): void {
    inspector.replaceChildren();
    if (!selected) {
      inspector.append(el('p', undefined, 'No milestones match the selected track.'));
      return;
    }

    inspector.id = `panel-${selected.id}`;
    inspector.setAttribute('aria-labelledby', `tab-${selected.id}`);

    const insHead = el('div', 'bp-inspector-head');
    const metaWrap = el('div');

    const topBadges = el('div', 'bp-badge-row');
    const phasePill = el(
      'span',
      `bp-phase-tag bp-phase-${selected.phase}`,
      `${selected.code} • ${PHASE_LABELS[selected.phase]}`
    );
    topBadges.append(phasePill);

    if (selected.analystPerspectiveTitle && activeFilter === 'analyst') {
      topBadges.append(el('span', 'bp-pill bp-pill-accent', 'Analyst Resume Lens'));
    } else if (selected.developmentPerspectiveTitle && activeFilter === 'development') {
      topBadges.append(el('span', 'bp-pill bp-pill-accent', 'Engineering Resume Lens'));
    }

    const displayRole =
      activeFilter === 'analyst' && selected.analystPerspectiveTitle
        ? selected.analystPerspectiveTitle
        : activeFilter === 'development' && selected.developmentPerspectiveTitle
          ? selected.developmentPerspectiveTitle
          : selected.role;

    const roleHeading = el('h3', 'bp-inspector-role', displayRole);
    const orgLine = el(
      'div',
      'bp-inspector-meta',
      `${selected.organization} — ${selected.location} | ${selected.period}`
    );
    metaWrap.append(topBadges, roleHeading, orgLine);

    const stepControls = el('div', 'bp-step-controls');
    const prevId = getAdjacentMilestoneId(visibleMilestones, selected.id, -1);
    const nextId = getAdjacentMilestoneId(visibleMilestones, selected.id, 1);

    const prevBtn = el('button', 'bp-btn', '<- Prev');
    prevBtn.type = 'button';
    prevBtn.disabled = prevId === null;
    prevBtn.addEventListener('click', () => {
      if (prevId) {
        selectedId = prevId;
        render();
      }
    });

    const nextBtn = el('button', 'bp-btn', 'Next ->');
    nextBtn.type = 'button';
    nextBtn.disabled = nextId === null;
    nextBtn.addEventListener('click', () => {
      if (nextId) {
        selectedId = nextId;
        render();
      }
    });

    stepControls.append(prevBtn, nextBtn);
    insHead.append(metaWrap, stepControls);
    inspector.append(insHead);

    inspector.append(el('p', 'bp-inspector-summary', selected.summary));

    if (selected.impactMetric) {
      inspector.append(el('div', 'bp-impact-banner', `IMPACT // ${selected.impactMetric}`));
    }

    // Dual-lens breakdown (Systems/Business Analysis + Software Engineering)
    const dualGrid = el('div', 'bp-dual-columns');

    if (selected.analystHighlights.length > 0) {
      const analystBox = el('div', 'bp-lens-box');
      analystBox.append(
        el(
          'h4',
          'bp-lens-title',
          selected.phase === 'future'
            ? 'Business & Architecture Strategy'
            : 'Systems & Business Analysis Deliverables'
        )
      );
      const list = el('ul', 'bp-lens-list');
      for (const bullet of selected.analystHighlights) {
        list.append(el('li', undefined, bullet));
      }
      analystBox.append(list);
      dualGrid.append(analystBox);
    }

    if (selected.engineeringHighlights.length > 0) {
      const engBox = el('div', 'bp-lens-box');
      engBox.append(
        el(
          'h4',
          'bp-lens-title',
          selected.phase === 'future'
            ? 'Technical Architecture & Modernization'
            : 'Software Engineering & Stack Delivery'
        )
      );
      const list = el('ul', 'bp-lens-list');
      for (const bullet of selected.engineeringHighlights) {
        list.append(el('li', undefined, bullet));
      }
      engBox.append(list);
      dualGrid.append(engBox);
    }

    inspector.append(dualGrid);

    const archBox = el('div', 'bp-arch-note');
    archBox.append(
      el('div', 'bp-arch-note-label', 'Architecture & Career Synthesis'),
      el('p', undefined, selected.architectureNotes)
    );
    inspector.append(archBox);

    const tagSection = el('div', 'bp-tag-section');

    const stackGroup = el('div');
    stackGroup.append(el('div', 'bp-tag-group-label', 'Technology Stack'));
    const stackWrap = el('div', 'bp-tags');
    for (const tech of selected.techStack) {
      stackWrap.append(el('span', 'bp-tag', tech));
    }
    stackGroup.append(stackWrap);

    const artifactGroup = el('div');
    artifactGroup.append(el('div', 'bp-tag-group-label', 'Key Artifacts & Standards'));
    const artifactWrap = el('div', 'bp-tags');
    for (const artifact of selected.artifacts) {
      artifactWrap.append(el('span', 'bp-tag bp-tag-artifact', artifact));
    }
    artifactGroup.append(artifactWrap);

    tagSection.append(stackGroup, artifactGroup);
    inspector.append(tagSection);
  }

  function render(): void {
    renderFilterButtons();
    const visible = filterMilestonesByTrack(milestones, activeFilter);
    const selected = resolveSelectedMilestone(visible, selectedId);
    selectedId = selected?.id ?? null;

    rail.replaceChildren();
    for (const item of visible) {
      const isSelected = selected?.id === item.id;
      const btn = el('button', 'bp-node-btn');
      btn.type = 'button';
      btn.id = `tab-${item.id}`;
      btn.dataset.phase = item.phase;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('aria-controls', `panel-${item.id}`);
      btn.tabIndex = isSelected ? 0 : -1;

      const top = el('div', 'bp-node-top');
      top.append(
        el('span', 'bp-node-period', item.period),
        el('span', `bp-phase-tag bp-phase-${item.phase}`, PHASE_LABELS[item.phase])
      );

      const nodeTitle =
        activeFilter === 'analyst' && item.analystPerspectiveTitle
          ? item.analystPerspectiveTitle
          : activeFilter === 'development' && item.developmentPerspectiveTitle
            ? item.developmentPerspectiveTitle
            : item.role;

      btn.append(
        top,
        el('div', 'bp-node-role', nodeTitle),
        el('div', 'bp-node-org', item.organization)
      );

      btn.addEventListener('click', () => {
        selectedId = item.id;
        render();
      });

      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = getAdjacentMilestoneId(visible, item.id, 1);
          if (next) {
            selectedId = next;
            render();
            document.getElementById(`tab-${next}`)?.focus();
          }
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = getAdjacentMilestoneId(visible, item.id, -1);
          if (prev) {
            selectedId = prev;
            render();
            document.getElementById(`tab-${prev}`)?.focus();
          }
        }
      });

      rail.append(btn);
    }

    renderInspector(visible, selected);
  }

  render();

  return {
    element: section,
    focusMilestone(milestoneId: string) {
      activeFilter = 'all';
      selectedId = milestoneId;
      render();
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
}
