import './styles/tokens.css';
import './styles/blueprint.css';
import { resumeData } from './data/resume';
import { renderHero, renderTopBar } from './components/hero';
import { createTimelineSection } from './components/timeline';
import { renderCapabilitiesSection } from './components/skillsMatrix';
import { renderFutureGoalsSection } from './components/futureGoals';
import { renderFooter } from './components/footer';
import { el } from './utils/dom';

function bootstrap(): void {
  const root = document.getElementById('app');
  if (!root) {
    throw new Error('Mount element #app not found');
  }

  const shell = el('div', 'bp-shell');
  const main = el('main');

  const timeline = createTimelineSection(resumeData.milestones);

  main.append(
    renderHero(resumeData.profile, resumeData.metrics),
    timeline.element,
    renderCapabilitiesSection(resumeData.capabilities),
    renderFutureGoalsSection(resumeData.futureGoals, (milestoneId) => {
      timeline.focusMilestone(milestoneId);
    })
  );

  shell.append(
    renderTopBar(resumeData.profile, () => window.print()),
    main,
    renderFooter(resumeData.profile)
  );

  root.replaceChildren(shell);
}

bootstrap();
