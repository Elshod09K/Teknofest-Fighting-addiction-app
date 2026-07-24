import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { space, typography, colors } from '@/theme';

export interface ButtonProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress?: () => void;
  style?: any;
  testID?: string;
  color?: string; // Custom color override for primary/danger variants
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      title,
      variant = 'primary',
      size = 'medium',
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      onPress,
      style,
      testID,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();

    const isDisabled = disabled || loading;

    const { color, ...restProps } = props;

    const variantStyles = {
      primary: {
        backgroundColor: theme.colors.primary[700],
        borderColor: theme.colors.primary[700],
        textColor: theme.colors.text.inverse,
      },
      secondary: {
        backgroundColor: theme.colors.surface.secondary,
        borderColor: theme.colors.border.main,
        textColor: theme.colors.text.primary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: theme.colors.primary[700],
        textColor: theme.colors.primary[700],
      },
      ghost: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        textColor: theme.colors.text.primary,
      },
      danger: {
        backgroundColor: theme.colors.error.main,
        borderColor: theme.colors.error.main,
        textColor: theme.colors.text.inverse,
      },
    };

    const sizeStyles = {
      small: {
        paddingVertical: space.xs,
        paddingHorizontal: space.md,
        fontSize: typography.labelSmall.fontSize,
        borderRadius: space.md,
        iconSize: 16,
      },
      medium: {
        paddingVertical: space.sm,
        paddingHorizontal: space.lg,
        fontSize: typography.labelMedium.fontSize,
        borderRadius: space.lg,
        iconSize: 20,
      },
      large: {
        paddingVertical: space.md,
        paddingHorizontal: space.xl,
        fontSize: typography.labelLarge.fontSize,
        borderRadius: space.lg,
        iconSize: 24,
      },
    };

    const { backgroundColor, borderColor, textColor } = variantStyles[variant];

    // Override with custom color if provided
    const finalBackgroundColor = color ? color : backgroundColor;
    const finalBorderColor = color ? color : borderColor;
    const finalTextColor = variant === 'outline' ? (color ? color : textColor) : textColor;

    const { paddingVertical, paddingHorizontal, fontSize, borderRadius, iconSize } = sizeStyles[size];

    const borderWidth = variant === 'outline' ? 2 : variant === 'ghost' ? 0 : StyleSheet.hairlineWidth;

    return (
      <TouchableOpacity
        ref={ref as any}
        onPress={isDisabled ? undefined : onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[
          styles.container,
          {
            backgroundColor: isDisabled
              ? theme.colors.neutral[300]
              : variant === 'outline'
              ? 'transparent'
              : finalBackgroundColor,
            borderColor: isDisabled ? theme.colors.neutral[300] : finalBorderColor,
            borderWidth,
            borderRadius,
            paddingVertical,
            paddingHorizontal,
            width: fullWidth ? '100%' : undefined,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: space.sm,
          },
          style,
        ]}
        testID={testID}
        {...restProps}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'primary' || variant === 'danger' ? theme.colors.text.inverse : theme.colors.primary[700]}
          />
        ) : (
          <>
            {leftIcon && <View style={{ width: iconSize, height: iconSize }}>{leftIcon}</View>}
            <Text
              style={[
                styles.text,
                {
                  color: isDisabled ? theme.colors.neutral[500] : finalTextColor,
                  fontSize,
                  fontWeight: '600',
                },
              ]}
            >
              {title}
            </Text>
            {rightIcon && <View style={{ width: iconSize, height: iconSize }}>{rightIcon}</View>}
          </>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow.light,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  text: {
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default Button;