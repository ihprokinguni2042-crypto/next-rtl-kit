'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getDirection, type Direction } from './direction.js';

export interface DirectionContextValue {
  dir: Direction;
  isRtl: boolean;
  locale: string;
  setLocale: (locale: string) => void;
  toggleDirection: () => void;
}

const DirectionContext = createContext<DirectionContextValue | null>(null);

export interface DirectionProviderProps {
  initialLocale?: string;
  fallbackLtrLocale?: string;
  fallbackRtlLocale?: string;
  syncDocument?: boolean;
  children: ReactNode;
}

export function DirectionProvider({
  initialLocale = 'ar-EG',
  fallbackLtrLocale = 'en',
  fallbackRtlLocale = 'ar',
  syncDocument = true,
  children,
}: DirectionProviderProps) {
  const [locale, setLocaleState] = useState(initialLocale);
  const dir = getDirection(locale);
  const isRtl = dir === 'rtl';

  useEffect(() => {
    if (!syncDocument || typeof document === 'undefined') {
      return;
    }

    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [dir, locale, syncDocument]);

  const setLocale = useCallback((nextLocale: string) => {
    setLocaleState(nextLocale);
  }, []);

  const toggleDirection = useCallback(() => {
    setLocaleState((prev) =>
      getDirection(prev) === 'rtl' ? fallbackLtrLocale : fallbackRtlLocale,
    );
  }, [fallbackLtrLocale, fallbackRtlLocale]);

  const value = useMemo<DirectionContextValue>(
    () => ({
      dir,
      isRtl,
      locale,
      setLocale,
      toggleDirection,
    }),
    [dir, isRtl, locale, setLocale, toggleDirection],
  );

  return (
    <DirectionContext.Provider value={value}>
      <div dir={dir}>{children}</div>
    </DirectionContext.Provider>
  );
}

export function useDirection(): DirectionContextValue {
  const context = useContext(DirectionContext);
  if (context === null) {
    throw new Error('useDirection must be used within a DirectionProvider.');
  }
  return context;
}
