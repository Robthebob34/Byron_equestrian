/**
 * Byron Equestrian Theme Configuration
 * 
 * Change the ACTIVE_THEME variable to switch between themes:
 * - 'blackWhite' - Classic black and white
 * - 'blackWhiteGold' - Premium black, white, and gold
 * - 'blackWhiteSilver' - Elegant black, white, and silver
 */

export type ThemeName = 'blackWhite' | 'blackWhiteGold' | 'blackWhiteSilver';

// ============================================
// CHANGE THIS VALUE TO SWITCH THEMES
// ============================================
export const ACTIVE_THEME: ThemeName = 'blackWhiteGold';

export interface ThemeColors {
  primary: string;
  primaryHover: string;
  secondary: string;
  secondaryHover: string;
  accent: string;
  accentHover: string;
  background: string;
  backgroundAlt: string;
  foreground: string;
  foregroundMuted: string;
  border: string;
  borderAccent: string;
}

export const themes: Record<ThemeName, ThemeColors> = {
  blackWhite: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    secondary: '#ffffff',
    secondaryHover: '#f5f5f5',
    accent: '#333333',
    accentHover: '#4d4d4d',
    background: '#ffffff',
    backgroundAlt: '#f8f8f8',
    foreground: '#000000',
    foregroundMuted: '#666666',
    border: '#e5e5e5',
    borderAccent: '#000000',
  },
  blackWhiteGold: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    secondary: '#ffffff',
    secondaryHover: '#f5f5f5',
    accent: '#c9a227',
    accentHover: '#d4b23d',
    background: '#ffffff',
    backgroundAlt: '#faf9f6',
    foreground: '#000000',
    foregroundMuted: '#666666',
    border: '#e5e5e5',
    borderAccent: '#c9a227',
  },
  blackWhiteSilver: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    secondary: '#ffffff',
    secondaryHover: '#f5f5f5',
    accent: '#a8a9ad',
    accentHover: '#c0c0c0',
    background: '#ffffff',
    backgroundAlt: '#f7f7f8',
    foreground: '#000000',
    foregroundMuted: '#666666',
    border: '#e5e5e5',
    borderAccent: '#a8a9ad',
  },
};

export const getTheme = (): ThemeColors => themes[ACTIVE_THEME];

export const getThemeName = (): string => {
  const names: Record<ThemeName, string> = {
    blackWhite: 'Classic',
    blackWhiteGold: 'Gold Premium',
    blackWhiteSilver: 'Silver Elegance',
  };
  return names[ACTIVE_THEME];
};
