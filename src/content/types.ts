export type BrandFront = 'Wolf' | 'Flow' | 'Flower';

export type TrainingModality = 'Online' | 'Presencial' | 'In Company';

export interface TrainingCourse {
  id: string;
  title: string;
  front: BrandFront;
  frontLabel: string;
  audience: string;
  modalities: TrainingModality[];
  workload: string;
  topics: string[];
}

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  frontLead: string;
  bio: string;
  linkedin: string;
}

export interface CaseStudy {
  id: string;
  clientLabel: string;
  front: string;
  challenge: string;
  action: string;
  resultMetric: string;
  authorizedQuote: string;
  authorName: string;
  authorRole: string;
}

export interface SiteImage {
  src: string;
  alt: string;
}
