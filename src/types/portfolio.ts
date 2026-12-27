export type GalleryCategory =
  | 'All'
  | 'Portraits'
  | 'Department'
  | 'Events'
  | 'Mentorship'
  | 'Workshops'
  | 'Atmosphere';

export type MilestoneCategory =
  | 'Education'
  | 'Experience'
  | 'Teaching'
  | 'Leadership'
  | 'Academic Contributions'
  | 'Departmental Initiatives'
  | 'Awards & Recognitions';

export interface VerifiedStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  category: MilestoneCategory;
  title: string;
  subtitle: string;
  description: string;
  isCurrent?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'wide' | 'landscape';
  isUserUpload?: boolean;
}

export interface ContactDetails {
  institution: string;
  email: string;
  phone: string;
  linkedin: string;
}

export interface ProfileData {
  portraitUrl: string | null;
  aboutBiography: string;
  academicBackgroundNote: string;
  contact: ContactDetails;
  verifiedStats: VerifiedStat[];
  milestones: JourneyMilestone[];
  gallery: GalleryItem[];
}

export interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
