// ZİHİN KORUYUCU Theme System
// Complete design tokens for consistent, accessible UI

import {
  colors,
  darkColors,
  spacing,
  space,
  typography,
  fontFamilies,
  fontSizes,
  lineHeights,
  fontWeights,
  borderRadius,
  shadows,
  darkShadows,
  animation,
  zIndex,
  breakpoints,
} from './tokens';

// Re-export tokens for direct import
export {
  colors,
  darkColors,
  spacing,
  space,
  typography,
  fontFamilies,
  fontSizes,
  lineHeights,
  fontWeights,
  borderRadius,
  shadows,
  darkShadows,
  animation,
  zIndex,
  breakpoints,
};

export type ThemeMode = 'light' | 'dark' | 'system';

export interface Theme {
  mode: ThemeMode;
  colors: typeof colors | typeof darkColors;
  spacing: typeof spacing;
  space: typeof space;
  typography: typeof typography;
  fontFamilies: typeof fontFamilies;
  fontSizes: typeof fontSizes;
  lineHeights: typeof lineHeights;
  fontWeights: typeof fontWeights;
  borderRadius: BorderRadius;
  shadows: Shadows;
  transitions: Transitions;
  breakpoints: Breakpoints;
  zIndex: ZIndex;
}

export interface BorderRadius {
  none: 0;
  xs: 4;
  sm: 8;
  md: 12;
  lg: 16;
  xl: 24;
  full: 9999;
}

export interface Shadows {
  none: ShadowStyle;
  xs: ShadowStyle;
  sm: ShadowStyle;
  md: ShadowStyle;
  lg: ShadowStyle;
  xl: ShadowStyle;
  inner: ShadowStyle;
}

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number; // Android
}

export interface Transitions {
  fast: number;
  normal: number;
  slow: number;
  easing: {
    easeIn: string;
    easeOut: string;
    easeInOut: string;
  };
}

export interface Breakpoints {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface ZIndex {
  hide: -1;
  base: 0;
  dropdown: 1000;
  sticky: 1100;
  fixed: 1200;
  modalBackdrop: 1300;
  modal: 1400;
  popover: 1500;
  tooltip: 1600;
  toast: 1700;
}

// ============================================
// LIGHT THEME
// ============================================

export const lightTheme: Theme = {
  mode: 'light',
  colors,
  spacing,
  space,
  typography,
  fontFamilies,
  fontSizes,
  lineHeights,
  fontWeights,
  borderRadius: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    xs: {
      shadowColor: colors.shadow.light,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 1,
    },
    sm: {
      shadowColor: colors.shadow.light,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: colors.shadow.medium,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: colors.shadow.dark,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 1,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: colors.shadow.dark,
      shadowOffset: { width: 0, height: 16 },
      shadowOpacity: 1,
      shadowRadius: 24,
      elevation: 12,
    },
    inner: {
      shadowColor: colors.shadow.light,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 0,
    },
  },
  transitions: {
    fast: 150,
    normal: 250,
    slow: 350,
    easing: {
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
    },
  },
  breakpoints: {
    sm: 320,
    md: 375,
    lg: 414,
    xl: 768,
    xxl: 1024,
  },
  zIndex: {
    hide: -1,
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    modalBackdrop: 1300,
    modal: 1400,
    popover: 1500,
    tooltip: 1600,
    toast: 1700,
  },
};

// ============================================
// DARK THEME
// ============================================

export const darkTheme: Theme = {
  ...lightTheme,
  mode: 'dark',
  colors: darkColors,
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    xs: {
      shadowColor: darkColors.shadow.light,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 1,
    },
    sm: {
      shadowColor: darkColors.shadow.light,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: darkColors.shadow.medium,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: darkColors.shadow.dark,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 1,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: darkColors.shadow.dark,
      shadowOffset: { width: 0, height: 16 },
      shadowOpacity: 1,
      shadowRadius: 24,
      elevation: 12,
    },
    inner: {
      shadowColor: darkColors.shadow.light,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 0,
    },
  },
};

// ============================================
// THEME UTILITIES
// ============================================

export const getTheme = (mode: ThemeMode): Theme => {
  switch (mode) {
    case 'dark':
      return darkTheme;
    case 'light':
      return lightTheme;
    case 'system':
    default:
      // In React Native, system theme is handled by useColorScheme
      // This is a fallback
      return lightTheme;
  }
};

export const createTheme = (mode: ThemeMode = 'light'): Theme => getTheme(mode);

// Component-specific theme overrides
export const componentThemes = {
  button: {
    primary: {
      backgroundColor: colors.primary[700],
      color: colors.text.inverse,
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    secondary: {
      backgroundColor: colors.surface.secondary,
      color: colors.text.primary,
      borderWidth: 1,
      borderColor: colors.border.main,
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    outline: {
      backgroundColor: 'transparent',
      color: colors.primary[700],
      borderWidth: 2,
      borderColor: colors.primary[700],
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.text.primary,
      borderWidth: 0,
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.lg,
    },
    danger: {
      backgroundColor: colors.error.main,
      color: colors.text.inverse,
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
  },
  card: {
    default: {
      backgroundColor: colors.surface.primary,
      borderRadius: 16,
      padding: space.lg,
      ...lightTheme.shadows.sm,
    },
    elevated: {
      backgroundColor: colors.surface.primary,
      borderRadius: 16,
      padding: space.lg,
      ...lightTheme.shadows.md,
    },
    outlined: {
      backgroundColor: colors.surface.primary,
      borderRadius: 16,
      padding: space.lg,
      borderWidth: 1,
      borderColor: colors.border.light,
    },
  },
  input: {
    default: {
      backgroundColor: colors.surface.secondary,
      borderWidth: 1,
      borderColor: colors.border.light,
      borderRadius: 12,
      paddingVertical: space.md,
      paddingHorizontal: space.lg,
      color: colors.text.primary,
    },
    focused: {
      borderColor: colors.primary[700],
      borderWidth: 2,
    },
    error: {
      borderColor: colors.error.main,
      borderWidth: 2,
    },
    disabled: {
      backgroundColor: colors.surface.disabled,
      color: colors.text.disabled,
    },
  },
  badge: {
    default: {
      backgroundColor: colors.primary[100],
      color: colors.primary[800],
      borderRadius: space.full,
      paddingVertical: space.xs,
      paddingHorizontal: space.sm,
    },
    success: {
      backgroundColor: colors.success.bg,
      color: colors.success.text,
    },
    warning: {
      backgroundColor: colors.warning.bg,
      color: colors.warning.text,
    },
    error: {
      backgroundColor: colors.error.bg,
      color: colors.error.text,
    },
    info: {
      backgroundColor: colors.info.bg,
      color: colors.info.text,
    },
  },
  riskIndicator: {
    low: {
      backgroundColor: colors.risk.low + '20',
      color: colors.risk.low,
      borderColor: colors.risk.low,
    },
    moderate: {
      backgroundColor: colors.risk.moderate + '20',
      color: colors.risk.moderate,
      borderColor: colors.risk.moderate,
    },
    high: {
      backgroundColor: colors.risk.high + '20',
      color: colors.risk.high,
      borderColor: colors.risk.high,
    },
    critical: {
      backgroundColor: colors.risk.critical + '20',
      color: colors.risk.critical,
      borderColor: colors.risk.critical,
    },
  },
} as const;

// ============================================
// ACCESSIBILITY
// ============================================

export const accessibility = {
  // Minimum touch target size (48x48dp per WCAG)
  minTouchTarget: 48,

  // Focus ring
  focusRing: {
    width: 2,
    color: colors.primary[700],
    offset: 2,
  },

  // Reduced motion
  reducedMotion: {
    transitionDuration: 0,
  },

  // High contrast mode adjustments
  highContrast: {
    light: {
      ...colors,
      primary: {
        ...colors.primary,
        700: '#1B5E20',
        800: '#0D3D11',
      },
      text: {
        ...colors.text,
        primary: '#000000',
        secondary: '#1A1A1A',
      },
    },
    dark: {
      ...darkColors,
      primary: {
        ...darkColors.primary,
        300: '#A5D6A7',
        400: '#81C784',
      },
      text: {
        ...darkColors.text,
        primary: '#FFFFFF',
        secondary: '#F5F5F5',
      },
    },
  },
} as const;

// ============================================
// RTL SUPPORT
// ============================================

export const rtl = {
  // Logical properties mapping
  marginStart: 'marginLeft',
  marginEnd: 'marginRight',
  paddingStart: 'paddingLeft',
  paddingEnd: 'paddingRight',
  borderStart: 'borderLeft',
  borderEnd: 'borderRight',
  left: 'right',
  right: 'left',
  start: 'left',
  end: 'right',
} as const;

export const getRTLStyle = (style: Record<string, any>, isRTL: boolean): Record<string, any> => {
  if (!isRTL) return style;

  const rtlStyle: Record<string, any> = { ...style };

  // Swap horizontal values
  if (style.marginLeft !== undefined) rtlStyle.marginRight = style.marginLeft;
  if (style.marginRight !== undefined) rtlStyle.marginLeft = style.marginRight;
  if (style.paddingLeft !== undefined) rtlStyle.paddingRight = style.paddingLeft;
  if (style.paddingRight !== undefined) rtlStyle.paddingLeft = style.paddingRight;
  if (style.left !== undefined) rtlStyle.right = style.left;
  if (style.right !== undefined) rtlStyle.left = style.right;
  if (style.borderLeftWidth !== undefined) rtlStyle.borderRightWidth = style.borderLeftWidth;
  if (style.borderRightWidth !== undefined) rtlStyle.borderLeftWidth = style.borderRightWidth;

  return rtlStyle;
};

// ============================================
// EXPORT DEFAULT THEME
// ============================================

export default lightTheme;