import type { Lang } from './translations';

const MONTHS: Record<string, string> = {
  Dec: 'ديسمبر',
  Nov: 'نوفمبر',
};

/** Localize the sample dates (e.g. "27 Dec 2026" -> "27 ديسمبر 2026"). */
export function localizedDate(value: string, lang: Lang): string {
  if (lang === 'en') return value;
  return value.replace(/\b(Dec|Nov)\b/g, (month) => MONTHS[month] ?? month);
}

/** Localize AM/PM markers in sample times. */
export function localizedTime(value: string, lang: Lang): string {
  if (lang === 'en') return value;
  return value.replace(/\b(AM|PM)\b/g, (part) => (part === 'AM' ? 'ص' : 'م'));
}
