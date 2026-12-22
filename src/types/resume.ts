export type MilestonePhase = 'past' | 'current' | 'future';

export type ResumeTrack = 'analyst' | 'development' | 'architecture';

export type TrackFilter = 'all' | ResumeTrack;

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface Profile {
  specCode: string;
  name: string;
  shortName: string;
  headline: string;
  subheadline: string;
  location: string;
  workAuthorization: string;
  languages: string;
  yearsExperience: string;
  summary: string;
  photoUrl?: string;
  photoAlt?: string;
  contacts: ContactLink[];
  education: {
    degree: string;
    institution: string;
    location: string;
    year: string;
  };
}

export interface ImpactMetric {
  code: string;
  value: string;
  label: string;
  context: string;
}

export interface TimelineMilestone {
  id: string;
  code: string;
  phase: MilestonePhase;
  tracks: ResumeTrack[];
  period: string;
  role: string;
  analystPerspectiveTitle?: string;
  developmentPerspectiveTitle?: string;
  organization: string;
  location: string;
  summary: string;
  impactMetric?: string;
  analystHighlights: string[];
  engineeringHighlights: string[];
  architectureNotes: string;
  techStack: string[];
  artifacts: string[];
}

export interface CapabilityGroup {
  code: string;
  title: string;
  track: ResumeTrack;
  description: string;
  items: string[];
}

export interface FutureGoalHorizon {
  code: string;
  horizon: string;
  targetRole: string;
  focusArea: string;
  linkedMilestoneId: string;
  objectives: string[];
  enablers: string[];
}

export interface ResumeData {
  profile: Profile;
  metrics: ImpactMetric[];
  milestones: TimelineMilestone[];
  capabilities: CapabilityGroup[];
  futureGoals: FutureGoalHorizon[];
}
