import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { space, typography, colors } from '@/theme';

export interface AvatarProps {
  source?: any;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  shape?: 'circle' | 'square';
  style?: any;
  testID?: string;
}

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
};

export const Avatar = ({
  source,
  name,
  size = 'md',
  shape = 'circle',
  style,
  testID,
}: AvatarProps) => {
  const { theme } = useTheme();

  const sizeValue = typeof size === 'number' ? size : sizeMap[size];
  const fontSize = sizeValue * 0.35;
  const borderRadius = shape === 'circle' ? sizeValue / 2 : 8;

  // Generate consistent color from name
  const getColorFromName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = hash % 360;
    return `hsl(${hue}, 60%, 45%)`;
  };

  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  if (source) {
    return (
      <Image
        source={source}
        style={[
          styles.image,
          { width: sizeValue, height: sizeValue, borderRadius },
          style,
        ]}
        testID={testID}
      />
    );
  }

  if (name) {
    const bgColor = getColorFromName(name);
    const initials = getInitials(name);
    return (
      <View
        style={[
          styles.container,
          {
            width: sizeValue,
            height: sizeValue,
            borderRadius,
            backgroundColor: bgColor,
          },
          style,
        ]}
        testID={testID}
      >
        <Text style={[styles.text, { fontSize, color: colors.text.inverse }]}>
          {initials}
        </Text>
      </View>
    );
  }

  // Default avatar
  return (
    <View
      style={[
        styles.container,
        {
          width: sizeValue,
          height: sizeValue,
          borderRadius,
          backgroundColor: theme.colors.neutral[300],
        },
        style,
      ]}
      testID={testID}
    >
      <Text style={[styles.text, { fontSize, color: theme.colors.neutral[500] }]}>
        ?
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    borderRadius: 9999,
  },
  text: {
    fontWeight: '600',
    fontFamily: 'System',
  },
});

export default Avatar;