import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { space, shadows } from '@/theme';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  onPress?: () => void;
  style?: any;
  testID?: string;
}

export const Card = React.forwardRef<any, CardProps>(
  ({ children, variant = 'default', padding = 'md', onPress, style, testID, ...props }, ref) => {
    const { theme } = useTheme();

    const paddingMap = {
      none: 0,
      sm: space.sm,
      md: space.md,
      lg: space.lg,
      xl: space.xl,
    };

    const variantStyles = {
      default: {
        backgroundColor: theme.colors.surface.primary,
        borderWidth: 0,
        ...shadows.sm,
      },
      elevated: {
        backgroundColor: theme.colors.surface.primary,
        borderWidth: 0,
        ...shadows.md,
      },
      outlined: {
        backgroundColor: theme.colors.surface.primary,
        borderWidth: 1,
        borderColor: theme.colors.border.light,
      },
    };

    const paddingValue = paddingMap[padding];

    if (onPress) {
      return (
        <TouchableOpacity
          ref={ref}
          onPress={onPress}
          activeOpacity={0.9}
          style={[
            styles.container,
            {
              borderRadius: 16,
              padding: paddingValue,
              ...variantStyles[variant],
            },
            style,
          ]}
          testID={testID}
          {...props}
        >
          {children}
        </TouchableOpacity>
      );
    }

    return (
      <View
        ref={ref}
        style={[
          styles.container,
          {
            borderRadius: 16,
            padding: paddingValue,
            ...variantStyles[variant],
          },
          style,
        ]}
        testID={testID}
        {...props}
      >
        {children}
      </View>
    );
  }
);

Card.displayName = 'Card';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

export default Card;