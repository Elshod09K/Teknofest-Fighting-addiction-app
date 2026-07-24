// ZİHİN KORUYUCU Theme Tokens
// Raw design tokens - source of truth for all theming

// ============================================
// COLOR TOKENS
// ============================================

export const colors = {
  // Primary - Yeşilay Green (Official Turkish Green Crescent color)
  primary: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',
    600: '#43A047',
    700: '#388E3C', // Main brand - Yeşilay Green
    800: '#2E7D32',
    900: '#1B5E20',
    950: '#0D3D11',
  },

  // Secondary - Teal (Calming, trust, healing)
  secondary: {
    50: '#E0F2F1',
    100: '#B2DFDB',
    200: '#80CBC4',
    300: '#4DB6AC',
    400: '#26A69A',
    500: '#009688',
    600: '#00897B',
    700: '#00796B',
    800: '#00695C',
    900: '#004D40',
  },

  // Accent - Warm Amber (Hope, warmth, sunlight)
  accent: {
    50: '#FFF8E1',
    100: '#FFECB3',
    200: '#FFE082',
    300: '#FFD54F',
    400: '#FFCA28',
    500: '#FFC107',
    600: '#FFB300',
    700: '#FFA000',
    800: '#FF8F00',
    900: '#FF6F00',
  },

  // Semantic - Success
  success: {
    light: '#4CAF50',
    main: '#388E3C',
    dark: '#1B5E20',
    bg: '#E8F5E9',
    text: '#1B5E20',
  },

  // Semantic - Warning
  warning: {
    light: '#FFB74D',
    main: '#FFA000',
    dark: '#E65100',
    bg: '#FFF8E1',
    text: '#E65100',
  },

  // Semantic - Error/Danger
  error: {
    light: '#EF9A9A',
    main: '#E53935',
    dark: '#B71C1C',
    bg: '#FDEDEC',
    text: '#B71C1C',
  },

  // Semantic - Info
  info: {
    light: '#64B5F6',
    main: '#1E88E5',
    dark: '#0D47A1',
    bg: '#E3F2FD',
    text: '#0D47A1',
  },

  // Risk Levels (for assessment display)
  risk: {
    low: '#388E3C',
    moderate: '#FFA000',
    high: '#F57C00',
    critical: '#C62828',
  },

  // Neutral Grays
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    950: '#121212',
  },

  // Surface Colors
  surface: {
    primary: '#FFFFFF',
    secondary: '#FAFAFA',
    tertiary: '#F5F5F5',
    elevated: '#FFFFFF',
    disabled: '#F5F5F5',
  },

  // Text Colors
  text: {
    primary: '#1A1A1A',
    secondary: '#424242',
    tertiary: '#757575',
    inverse: '#FFFFFF',
    disabled: '#9E9E9E',
    link: '#388E3C',
    linkPressed: '#1B5E20',
  },

  // Border Colors
  border: {
    light: '#E0E0E0',
    main: '#BDBDBD',
    dark: '#9E9E9E',
    focus: '#388E3C',
    error: '#E53935',
  },

  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.08)',
    medium: 'rgba(0, 0, 0, 0.12)',
    dark: 'rgba(0, 0, 0, 0.16)',
  },

  // Overlay Colors
  overlay: {
    light: 'rgba(0, 0, 0, 0.32)',
    medium: 'rgba(0, 0, 0, 0.48)',
    dark: 'rgba(0, 0, 0, 0.64)',
  },
} as const;

// ============================================
// DARK MODE COLOR TOKENS
// ============================================

export const darkColors = {
  ...colors,
  surface: {
    primary: '#1E1E1E',
    secondary: '#2C2C2C',
    tertiary: '#383838',
    elevated: '#2C2C2C',
    disabled: '#383838',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#E0E0E0',
    tertiary: '#BDBDBD',
    inverse: '#1A1A1A',
    disabled: '#757575',
    link: '#81C784',
    linkPressed: '#A5D6A7',
  },
  border: {
    light: '#424242',
    main: '#616161',
    dark: '#757575',
    focus: '#81C784',
    error: '#EF9A9A',
  },
  shadow: {
    light: 'rgba(0, 0, 0, 0.24)',
    medium: 'rgba(0, 0, 0, 0.32)',
    dark: 'rgba(0, 0, 0, 0.40)',
  },
} as const;

// ============================================
// SPACING TOKENS (8px base unit)
// ============================================

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
} as const;

// Semantic spacing aliases
export const space = {
  xs: spacing[1],    // 4
  sm: spacing[2],    // 8
  md: spacing[4],    // 16
  lg: spacing[6],    // 24
  xl: spacing[8],    // 32
  xxl: spacing[12],  // 48
  xxxl: spacing[16], // 64
  full: 9999,
} as const;

// ============================================
// TYPOGRAPHY TOKENS
// ============================================

export const fontFamilies = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
  // For production with custom fonts:
  // regular: 'Inter-Regular',
  // medium: 'Inter-Medium',
  // semiBold: 'Inter-SemiBold',
  // bold: 'Inter-Bold',
  // arabic: 'NotoSansArabic-Regular', // Turkish diacritics support
} as const;

export const fontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 30,
  display: 36,
  headline: 48,
} as const;

export const lineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const;

export const typography = {
  // Display styles
  displayLarge: {
    fontSize: fontSizes.display,
    lineHeight: fontSizes.display * lineHeights.tight,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontSize: fontSizes.headline,
    lineHeight: fontSizes.headline * lineHeights.tight,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.25,
  },
  displaySmall: {
    fontSize: fontSizes.xxxl,
    lineHeight: fontSizes.xxxl * lineHeights.tight,
    fontWeight: fontWeights.bold,
  },

  // Headline styles
  headlineLarge: {
    fontSize: fontSizes.xxxl,
    lineHeight: fontSizes.xxxl * lineHeights.normal,
    fontWeight: fontWeights.bold,
  },
  headlineMedium: {
    fontSize: fontSizes.xxl,
    lineHeight: fontSizes.xxl * lineHeights.normal,
    fontWeight: fontWeights.semiBold,
  },
  headlineSmall: {
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * lineHeights.normal,
    fontWeight: fontWeights.semiBold,
  },

  // Title styles
  titleLarge: {
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.normal,
    fontWeight: fontWeights.semiBold,
    letterSpacing: 0.1,
  },
  titleMedium: {
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.1,
  },
  titleSmall: {
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.1,
  },

  // Body styles
  bodyLarge: {
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.relaxed,
    fontWeight: fontWeights.regular,
  },
  bodyMedium: {
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.relaxed,
    fontWeight: fontWeights.regular,
  },
  bodySmall: {
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.relaxed,
    fontWeight: fontWeights.regular,
  },

  // Label styles
  labelLarge: {
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.5,
  },
} as const;

// ============================================
// BORDER RADIUS TOKENS
// ============================================

export const borderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  full: 9999,
} as const;

// ============================================
// SHADOW TOKENS (iOS style + Android elevation)
// ============================================

export const shadows = {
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
    shadowColor: colors.shadow.medium,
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
} as const;

// Dark mode shadows
export const darkShadows = {
  ...shadows,
  xs: { ...shadows.xs, shadowColor: darkColors.shadow.light },
  sm: { ...shadows.sm, shadowColor: darkColors.shadow.light },
  md: { ...shadows.md, shadowColor: darkColors.shadow.medium },
  lg: { ...shadows.lg, shadowColor: darkColors.shadow.medium },
  xl: { ...shadows.xl, shadowColor: darkColors.shadow.dark },
} as const;

// ============================================
// ANIMATION TOKENS
// ============================================

export const animation = {
  duration: {
    instant: 0,
    fast: 150,
    normal: 250,
    slow: 350,
    slower: 500,
  },
  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    spring: 'spring',
  },
  spring: {
    gentle: { damping: 20, stiffness: 150 },
    wobbly: { damping: 15, stiffness: 180 },
    stiff: { damping: 25, stiffness: 250 },
  },
} as const;

// ============================================
// Z-INDEX TOKENS
// ============================================

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modalBackdrop: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
  toast: 800,
  loading: 900,
} as const;

// ============================================
// BREAKPOINT TOKENS
// ============================================

export const breakpoints = {
  xs: 0,
  sm: 360,
  md: 480,
  lg: 768,
  xl: 1024,
  xxl: 1280,
} as const;

// ============================================
// ACCESSIBILITY TOKENS
// ============================================

export const accessibility = {
  minTouchTarget: 48,
  focusRing: {
    width: 2,
    color: colors.primary[700],
    offset: 2,
  },
  reducedMotion: {
    transitionDuration: 0,
  },
  highContrast: {
    light: {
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
// COMPONENT THEME OVERRIDES
// ============================================

export const componentThemes = {
  button: {
    primary: {
      backgroundColor: colors.primary[700],
      color: colors.text.inverse,
      borderRadius: borderRadius.lg,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    secondary: {
      backgroundColor: colors.surface.secondary,
      color: colors.text.primary,
      borderWidth: 1,
      borderColor: colors.border.main,
      borderRadius: borderRadius.lg,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    outline: {
      backgroundColor: 'transparent',
      color: colors.primary[700],
      borderWidth: 2,
      borderColor: colors.primary[700],
      borderRadius: borderRadius.lg,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.text.primary,
      borderWidth: 0,
      borderRadius: borderRadius.lg,
      paddingVertical: space.md,
      paddingHorizontal: space.lg,
    },
    danger: {
      backgroundColor: colors.error.main,
      color: colors.text.inverse,
      borderRadius: borderRadius.lg,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
    },
    disabled: {
      backgroundColor: colors.neutral[300],
      color: colors.neutral[500],
    },
  },
  card: {
    default: {
      backgroundColor: colors.surface.primary,
      borderRadius: borderRadius.xl,
      padding: space.lg,
      ...shadows.sm,
    },
    elevated: {
      backgroundColor: colors.surface.primary,
      borderRadius: borderRadius.xl,
      padding: space.lg,
      ...shadows.md,
    },
    outlined: {
      backgroundColor: colors.surface.primary,
      borderRadius: borderRadius.xl,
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
      borderRadius: borderRadius.lg,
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
      borderRadius: borderRadius.full,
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
// EXPORT ALL TOKENS
// ============================================

export const tokens = {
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
  accessibility,
  componentThemes,
} as const;

export default tokens;