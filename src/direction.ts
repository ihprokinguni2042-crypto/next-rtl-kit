export type Direction = 'rtl' | 'ltr';

const RTL_LANG_CODES = new Set(['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'ku', 'yi']);

/**
 * Determine text direction ('rtl' | 'ltr') from a BCP-47 locale tag.
 */
export function getDirection(locale: string): Direction {
  const base = locale.trim().toLowerCase().split(/[-_]/)[0] ?? '';
  return RTL_LANG_CODES.has(base) ? 'rtl' : 'ltr';
}

export function isRtlLocale(locale: string): boolean {
  return getDirection(locale) === 'rtl';
}

export interface LogicalClassOptions {
  start?: string;
  end?: string;
  text?: string;
  extra?: string;
}

/**
 * Join CSS logical property classes cleanly for RTL/LTR parity.
 */
export function rtlLogicalClass(options: LogicalClassOptions): string {
  return [options.start, options.end, options.text, options.extra]
    .filter((item): item is string => Boolean(item && item.trim() !== ''))
    .join(' ');
}
