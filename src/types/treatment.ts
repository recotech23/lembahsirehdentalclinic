import type { FaqItem, ServiceId } from './site';

export interface TreatmentHeroData {
  eyebrow: string;
  title: string;
  titleItalic?: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  photoKey: string;
  photoAlt: string;
  photoCaption: string;
  photoObjectPosition?: string;
  secondaryPhotoKey?: string;
  secondaryPhotoAlt?: string;
  reassuranceNote: string;
}

export interface TreatmentOverviewData {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  keyPointsTitle: string;
  keyPoints: string[];
}

export interface TreatmentSuitabilityItem {
  title: string;
  description: string;
}

export interface TreatmentSuitabilityData {
  eyebrow: string;
  heading: string;
  lead: string;
  items: TreatmentSuitabilityItem[];
  clinicalDisclaimer: string;
}

export interface TreatmentBalanceData {
  eyebrow: string;
  heading: string;
  lead: string;
  benefitsTitle: string;
  benefits: string[];
  considerationsTitle: string;
  considerations: string[];
  expectationNote: string;
}

export type ProcessVisualKey =
  | 'consultation'
  | 'assessment'
  | 'planning'
  | 'fitting'
  | 'followup'
  | 'retention';

export interface TreatmentProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  visualKey?: ProcessVisualKey;
  photoKey?: string;
  photoAlt?: string;
}

export interface TreatmentProcessData {
  eyebrow: string;
  heading: string;
  lead: string;
  steps: TreatmentProcessStep[];
}

export interface TreatmentFaqData {
  eyebrow: string;
  heading: string;
  lead: string;
  items: FaqItem[];
}

export interface RelatedTreatmentItem {
  id: ServiceId;
  title: string;
  tag: string;
  description: string;
  ctaLabel: string;
  anchorHref: string;
  bookingLabel: string;
}

export interface TreatmentRelatedData {
  eyebrow: string;
  heading: string;
  lead: string;
  items: RelatedTreatmentItem[];
}

export interface TreatmentCtaData {
  eyebrow: string;
  heading: string;
  supportingCopy: string;
  primaryCta: string;
  directWhatsAppLabel: string;
  callLabel: string;
  inquiryNotice: string;
}

export interface TreatmentDetailData {
  id: ServiceId;
  slug: string;
  breadcrumbHomeLabel: string;
  breadcrumbTreatmentsLabel: string;
  breadcrumbCurrentLabel: string;
  whatsAppPrefill: string;
  bookingContextNote: string;
  hero: TreatmentHeroData;
  overview: TreatmentOverviewData;
  suitability: TreatmentSuitabilityData;
  balance: TreatmentBalanceData;
  process: TreatmentProcessData;
  faq: TreatmentFaqData;
  related: TreatmentRelatedData;
  cta: TreatmentCtaData;
}
