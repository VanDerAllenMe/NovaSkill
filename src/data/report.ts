export type MonthKey = 'june' | 'july' | 'august';

export interface MonthStats {
  key: MonthKey;
  label: string;
  warm: number;
  hot: number;
}

export const MONTHS: MonthStats[] = [
  { key: 'june', label: 'Июнь', warm: 92, hot: 9 },
  { key: 'july', label: 'Июль', warm: 127, hot: 14 },
  { key: 'august', label: 'Август', warm: 176, hot: 18 },
];

export const SPEED = {
  medianFirstTouch: '8 ч 40 мин',
  within15min: 6,
  within3h: 34,
  automationFirst: 65,
};

export const TEAM = {
  headcount: 12,
  perShift: 9.2,
  callsPerDay: 96,
  messagesPerDay: 118,
  phoneMinutes: 128,
  activityHours: 6.2,
};

export const LAUNCH = {
  avgContacts: 420,
  peakContacts: 690,
  peakHot: 86,
  days: 2,
};

export const EVENING_SHARE = 64;

export const ASSUMPTIONS = {
  workHoursPerDay: 48,
  shiftHours: 7,
  schedule: '5/2',
};

export const FUNNEL = {
  warm: { dialog: 64, order: 18, paid: 7 },
  hot: { dialog: 82, order: 61, paid: 43 },
};

export const fmtInt = (v: number) => v.toLocaleString('ru-RU');

export const fmtDecimal = (v: number) =>
  v.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
