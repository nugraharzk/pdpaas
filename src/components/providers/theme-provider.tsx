'use client';

import { ThemeProvider as NextThemeProvider, type ThemeProviderProps } from 'next-themes';
import { type ReactNode } from 'react';

type ProviderProps = ThemeProviderProps & {
  children: ReactNode;
};

export function ThemeProvider({ children, ...props }: ProviderProps) {
  return <NextThemeProvider {...props}>{children}</NextThemeProvider>;
}
