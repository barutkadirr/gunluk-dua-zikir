
export interface Dua {
  id: string;
  title: string;
  arabic: string;
  translation: string;
  description: string;
  targetCount?: number;
}

export interface AppSettings {
  notificationsEnabled: boolean;
  notificationTime: string;
  isPremium: boolean;
  selectedCity?: string;
  language: string;
}

export type TabType = 'home' | 'prayers' | 'zikir' | 'settings' | 'ramadan' | 'menu' | 'qibla' | 'mosques' | 'kazalar' | 'hatim' | 'assistant' | 'calendar' | 'esmaulhusna';

export type TranslationDict = Record<string, Record<string, string>>;

export interface Hatim {
  id: string;
  title: string;
  completedJuz: number[];
  startDate: string;
  isCompleted: boolean;
}

export interface KazaState {
  fajr: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
  witr: number;
}

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
}

// Added RamadanState interface to fix missing type error
export interface RamadanState {
  hatimCount: number;
  sahurTime: string;
  sahurEnabled: boolean;
  iftarTime: string;
  iftarEnabled: boolean;
  diaryNote: string;
  sadaqaEnabled: boolean;
}
