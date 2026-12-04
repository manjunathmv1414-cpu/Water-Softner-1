export type PageId = 'home' | 'services' | 'projects' | 'about' | 'faq' | 'contact';

export type DiagramType = 'resin-bed' | 'valve-assembly' | 'duplex-commercial';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  sector: 'residential' | 'commercial' | 'both';
  summary: string;
  description: string;
  deliverables: string[];
  specs: {
    label: string;
    value: string;
  }[];
  imageSrc?: string;
  imageAlt?: string;
  diagramType?: DiagramType;
  turnaround: string;
  warranty: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  client: string;
  location: string;
  category: 'Installation' | 'Resin Re-Bedding' | 'Valve & Tank Repair' | 'Commercial';
  year: string;
  challenge: string;
  solution: string;
  outcomeHeadline: string;
  metrics: {
    label: string;
    before: string;
    after: string;
  }[];
  imageSrc?: string;
  imageAlt?: string;
  diagramType?: DiagramType;
}

export interface FaqItem {
  id: string;
  category: 'Installation' | 'Maintenance' | 'Resin Media' | 'Valve & Tank Repairs';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  serviceContext: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credential: string;
  experience: string;
  bio: string;
}

export interface PageMeta {
  title: string;
  description: string;
}
