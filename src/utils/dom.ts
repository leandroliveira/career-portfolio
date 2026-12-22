import type { TimelineMilestone, TrackFilter } from '../types/resume';

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

export function filterMilestonesByTrack(
  milestones: TimelineMilestone[],
  filter: TrackFilter
): TimelineMilestone[] {
  if (filter === 'all') {
    return milestones;
  }
  return milestones.filter((item) => item.tracks.includes(filter));
}

export function resolveSelectedMilestone(
  milestones: TimelineMilestone[],
  selectedId: string | null
): TimelineMilestone | undefined {
  if (milestones.length === 0) {
    return undefined;
  }
  if (selectedId) {
    const match = milestones.find((item) => item.id === selectedId);
    if (match) {
      return match;
    }
  }
  return milestones.find((item) => item.phase === 'current') ?? milestones[0];
}

export function getAdjacentMilestoneId(
  milestones: TimelineMilestone[],
  currentId: string,
  direction: -1 | 1
): string | null {
  const index = milestones.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return null;
  }
  const target = milestones[index + direction];
  return target ? target.id : null;
}
