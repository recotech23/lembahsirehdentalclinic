export type Lang = 'en' | 'bm';
export type Theme = 'light' | 'dark';
export type RouteId = 'home' | 'about' | 'treatments' | 'braces' | 'guide' | 'dentist' | 'contact';
export type ServiceId = 'scaling' | 'braces' | 'wisdom' | 'checkup';
export type CareTab = 'single' | 'plans';

export interface PhotoMeta {
  base: string;
  fallback: string;
  widths: number[];
  width: number;
  height: number;
}

export interface DayInfo {
  day: number;
  isOpen: boolean;
  minutes: number;
  hydrated: boolean;
}

export interface UpcomingDay {
  key: string;
  shortDay: string;
  dateNum: string;
  fullLabel: string;
  isTuesday: boolean;
  isToday: boolean;
  isDisabled: boolean;
  disabledReason: 'tuesday' | 'ended' | null;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface DentistProfile {
  id: string;
  name: string;
  role: string;
  photoKey?: string;
  photoAlt?: string;
  photoObjectPosition?: string;
  qualifications: string;
  credentials: string;
  areasOfPractice: string[];
  languages: string[];
  bio: string;
  verificationNote?: string;
  isPlaceholderPortrait?: boolean;
}

export interface BookingRequestOptions {
  service?: ServiceId;
  contextNote?: string;
}
