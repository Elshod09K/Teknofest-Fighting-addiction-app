import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { space, typography } from '@/theme';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium' | 'large';
  style?: any;
  testID?: string;
}

export const Badge = ({ children, variant = 'default', size = 'medium', style, testID }: BadgeProps) => {
  const { theme } = useTheme();

  const variantStyles = {
    default: {
      backgroundColor: theme.colors.primary[100],
      color: theme.colors.primary[800],
    },
    success: {
      backgroundColor: theme.colors.success.bg,
      color: theme.colors.success.text,
    },
    warning: {
      backgroundColor: theme.colors.warning.bg,
      color: theme.colors.warning.text,
    },
    error: {
      backgroundColor: theme.colors.error.bg,
      color: theme.colors.error.text,
    },
    info: {
      backgroundColor: theme.colors.info.bg,
      color: theme.colors.info.text,
    },
  };

  const sizeStyles = {
    small: {
      paddingHorizontal: space.sm,
      paddingVertical: space.xs,
      borderRadius: space.xs,
      fontSize: typography.labelSmall.fontSize,
    },
    medium: {
      paddingHorizontal: space.md,
      paddingVertical: space.xs,
      borderRadius: space.sm,
      fontSize: typography.labelMedium.fontSize,
    },
    large: {
      paddingHorizontal: space.lg,
      paddingVertical: space.sm,
      borderRadius: space.md,
      fontSize: typography.labelLarge.fontSize,
    },
  };

  const { backgroundColor, color } = variantStyles[variant];
  const { paddingHorizontal, paddingVertical, borderRadius, fontSize } = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          paddingHorizontal,
          paddingVertical,
          borderRadius,
        },
        style,
      ]}
      testID={testID}
    >
      <Text style={[styles.text, { color, fontSize, fontWeight: '600' }]}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...typography.labelMedium,
    lineHeight: typography.labelMedium.lineHeight,
  },
});

export default Badge;