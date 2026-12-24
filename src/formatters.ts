export type ArabCurrencyCode = 'EGP' | 'SAR' | 'AED' | 'KWD' | 'QAR' | 'BHD' | 'OMR' | 'JOD';

export interface CurrencyFormatOptions {
  locale?: string;
  easternDigits?: boolean;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export interface ArabicDateFormatOptions {
  locale?: string;
  easternDigits?: boolean;
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
}

function applyNumberingSystem(locale: string, easternDigits: boolean): string {
  const base = locale.split('-u-')[0] ?? locale;
  return easternDigits ? `${base}-u-nu-arab` : `${base}-u-nu-latn`;
}

/**
 * Format monetary amounts in Arab currencies with optional Eastern/Western digits.
 */
export function formatArabicCurrency(
  amount: number,
  currency: ArabCurrencyCode | (string & {}),
  options: CurrencyFormatOptions = {},
): string {
  const {
    locale = 'ar-EG',
    easternDigits = false,
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options;

  const resolvedLocale = applyNumberingSystem(locale, easternDigits);

  return new Intl.NumberFormat(resolvedLocale, {
    style: 'currency',
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(amount);
}

/**
 * Format a Date in Arabic Gregorian calendar.
 */
export function formatArabicDate(
  date: Date | number | string,
  options: ArabicDateFormatOptions = {},
): string {
  const {
    locale = 'ar-EG',
    easternDigits = false,
    dateStyle = 'long',
  } = options;

  const parsed = date instanceof Date ? date : new Date(date);
  const resolvedLocale = applyNumberingSystem(locale, easternDigits);

  return new Intl.DateTimeFormat(resolvedLocale, { dateStyle }).format(parsed);
}

/**
 * Format a Date in the Islamic (Hijri) calendar in Arabic.
 */
export function formatHijriDate(
  date: Date | number | string,
  options: ArabicDateFormatOptions = {},
): string {
  const {
    locale = 'ar-SA',
    easternDigits = false,
    dateStyle = 'long',
  } = options;

  const parsed = date instanceof Date ? date : new Date(date);
  const base = locale.split('-u-')[0] ?? locale;
  const nu = easternDigits ? 'arab' : 'latn';
  const resolvedLocale = `${base}-u-ca-islamic-umalqura-nu-${nu}`;

  return new Intl.DateTimeFormat(resolvedLocale, { dateStyle }).format(parsed);
}
