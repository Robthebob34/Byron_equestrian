'use client';

import { useEffect } from 'react';
import { getTheme } from '@/config/theme.config';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const theme = getTheme();
    const root = document.documentElement;
    
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-primary-hover', theme.primaryHover);
    root.style.setProperty('--color-secondary', theme.secondary);
    root.style.setProperty('--color-secondary-hover', theme.secondaryHover);
    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--color-accent-hover', theme.accentHover);
    root.style.setProperty('--color-background', theme.background);
    root.style.setProperty('--color-background-alt', theme.backgroundAlt);
    root.style.setProperty('--color-foreground', theme.foreground);
    root.style.setProperty('--color-foreground-muted', theme.foregroundMuted);
    root.style.setProperty('--color-border', theme.border);
    root.style.setProperty('--color-border-accent', theme.borderAccent);
  }, []);

  return <>{children}</>;
}
