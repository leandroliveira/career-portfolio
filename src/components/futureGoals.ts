import type { FutureGoalHorizon } from '../types/resume';
import { el } from '../utils/dom';

export function renderFutureGoalsSection(
  goals: FutureGoalHorizon[],
  onInspectMilestone: (milestoneId: string) => void
): HTMLElement {
  const section = el('section', 'bp-section');
  section.id = 'future-goals';

  const container = el('div', 'bp-container');
  const head = el('div', 'bp-section-head');
  const titleWrap = el('div');
  titleWrap.append(
    el('span', 'bp-code', 'SEC-03 // U.S. CAREER GOALS & TARGET ROLES'),
    el('h2', 'bp-section-title', 'Future Goals: U.S. Business/Systems Analyst & Forward Deployed Engineer'),
    el(
      'p',
      'bp-section-subtitle',
      'Focused on establishing a long-term U.S. career leveraging 15+ years of bilingual stakeholder analysis and hands-on enterprise software engineering.'
    )
  );
  head.append(titleWrap);

  const grid = el('div', 'bp-goals-grid');
  for (const goal of goals) {
    const card = el('article', 'bp-card bp-goal-card');

    const top = el('div');
    top.append(
      el('div', 'bp-goal-horizon', `${goal.code} • ${goal.horizon}`),
      el('h3', 'bp-goal-role', goal.targetRole),
      el('p', 'bp-goal-focus', goal.focusArea)
    );

    const objList = el('ul', 'bp-goal-objectives');
    for (const obj of goal.objectives) {
      objList.append(el('li', undefined, obj));
    }
    top.append(objList);

    const bottom = el('div');
    const enablersWrap = el('div', 'bp-tags');
    enablersWrap.style.marginBottom = '14px';
    for (const enabler of goal.enablers) {
      enablersWrap.append(el('span', 'bp-tag bp-tag-artifact', enabler));
    }

    const inspectBtn = el('button', 'bp-btn bp-goal-link-btn', 'Inspect on Timeline ^');
    inspectBtn.type = 'button';
    inspectBtn.addEventListener('click', () => {
      onInspectMilestone(goal.linkedMilestoneId);
    });

    bottom.append(enablersWrap, inspectBtn);
    card.append(top, bottom);
    grid.append(card);
  }

  container.append(head, grid);
  section.append(container);
  return section;
}
