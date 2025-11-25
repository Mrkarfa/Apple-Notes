/**
 * Theme Configuration
 * Color palette and design tokens for light and dark themes
 */

export const colors = {
  light: {
    // Background colors
    background: {
      primary: '#FFFFFF',
      secondary: '#F5F5F5',
      tertiary: '#E5E5E5',
      elevated: '#FFFFFF',
    },
    // Text colors
    text: {
      primary: '#000000',
      secondary: '#666666',
      tertiary: '#999999',
      disabled: '#CCCCCC',
      inverse: '#FFFFFF',
    },
    // Brand colors
    brand: {
      primary: '#FFC000',
      secondary: '#FFD75C',
      tertiary: '#FFEEB8',
    },
    // Accent colors
    accent: {
      blue: '#007AFF',
      green: '#34C759',
      red: '#FF3B30',
      orange: '#FF9500',
      purple: '#AF52DE',
      pink: '#FF2D55',
      teal: '#5AC8FA',
      indigo: '#5856D6',
    },
    // UI Element colors
    border: {
      primary: '#E0E0E0',
      secondary: '#F0F0F0',
      focus: '#007AFF',
    },
    // Status colors
    status: {
      success: '#34C759',
      warning: '#FF9500',
      error: '#FF3B30',
      info: '#007AFF',
    },
    // Interactive elements
    interactive: {
      default: '#F5F5F5',
      hover: '#EBEBEB',
      active: '#E0E0E0',
      selected: '#007AFF',
    },
  },
  dark: {
    // Background colors
    background: {
      primary: '#000000',
      secondary: '#1C1C1E',
      tertiary: '#2C2C2E',
      elevated: '#1C1C1E',
    },
    // Text colors
    text: {
      primary: '#FFFFFF',
      secondary: '#EBEBF5',
      tertiary: '#8E8E93',
      disabled: '#3A3A3C',
      inverse: '#000000',
    },
    // Brand colors
    brand: {
      primary: '#FFD60A',
      secondary: '#FFE55C',
      tertiary: '#FFF1A3',
    },
    // Accent colors
    accent: {
      blue: '#0A84FF',
      green: '#30D158',
      red: '#FF453A',
      orange: '#FF9F0A',
      purple: '#BF5AF2',
      pink: '#FF375F',
      teal: '#64D2FF',
      indigo: '#5E5CE6',
    },
    // UI Element colors
    border: {
      primary: '#38383A',
      secondary: '#2C2C2E',
      focus: '#0A84FF',
    },
    // Status colors
    status: {
      success: '#30D158',
      warning: '#FF9F0A',
      error: '#FF453A',
      info: '#0A84FF',
    },
    // Interactive elements
    interactive: {
      default: '#2C2C2E',
      hover: '#38383A',
      active: '#48484A',
      selected: '#0A84FF',
    },
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
};

export const iconSizes = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 48,
};

/**
 * Get theme based on mode
 */
export const getTheme = (mode: 'light' | 'dark') => {
  return {
    colors: colors[mode],
    spacing,
    borderRadius,
    typography,
    shadows,
    iconSizes,
    mode,
  };
};

export type Theme = ReturnType<typeof getTheme>;
