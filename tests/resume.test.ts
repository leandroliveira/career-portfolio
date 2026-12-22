import { describe, expect, it } from 'vitest';
import { resumeData } from '../src/data/resume';
import {
  filterMilestonesByTrack,
  getAdjacentMilestoneId,
  resolveSelectedMilestone
} from '../src/utils/dom';

describe('resumeData integrity', () => {
  it('contains unique milestone IDs and covers past, current, and future phases', () => {
    const ids = resumeData.milestones.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);

    const phases = new Set(resumeData.milestones.map((m) => m.phase));
    expect(phases.has('past')).toBe(true);
    expect(phases.has('current')).toBe(true);
    expect(phases.has('future')).toBe(true);
  });

  it('includes all core requested technologies across milestones and capabilities', () => {
    const corpus = JSON.stringify(resumeData).toLowerCase();
    for (const tech of ['java', 'c#', 'php', 'angular', 'jsp', 'servlets']) {
      expect(corpus).toContain(tech);
    }
  });

  it('links every future goal horizon to an existing milestone ID', () => {
    const milestoneIds = new Set(resumeData.milestones.map((m) => m.id));
    for (const goal of resumeData.futureGoals) {
      expect(milestoneIds.has(goal.linkedMilestoneId)).toBe(true);
    }
  });
});

describe('timeline navigation helpers', () => {
  it('filters milestones by track and falls back to current milestone when selected ID is missing', () => {
    const devMilestones = filterMilestonesByTrack(resumeData.milestones, 'development');
    expect(devMilestones.some((m) => m.id === 'node-04-samsung')).toBe(true);
    expect(devMilestones.some((m) => m.id === 'node-08-lead-bsa-fde')).toBe(false);

    const resolved = resolveSelectedMilestone(devMilestones, 'non-existent-id');
    expect(resolved?.phase).toBe('current');
  });

  it('steps cleanly forward and backward within boundaries', () => {
    const all = resumeData.milestones;
    const firstId = all[0]!.id;
    const secondId = all[1]!.id;
    const lastId = all[all.length - 1]!.id;

    expect(getAdjacentMilestoneId(all, firstId, -1)).toBeNull();
    expect(getAdjacentMilestoneId(all, firstId, 1)).toBe(secondId);
    expect(getAdjacentMilestoneId(all, lastId, 1)).toBeNull();
  });
});
