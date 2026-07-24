import React from 'react';
import { View, Text, TextInput, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { space, typography } from '@/theme';

export interface InputProps {
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  secureTextEntry?: boolean;
  onToggleSecure?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
  onBlur?: (event?: any) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'decimal-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?: 
    | 'off'
    | 'on'
    | 'name'
    | 'email'
    | 'username'
    | 'current-password'
    | 'new-password'
    | 'tel'
    | 'street-address'
    | 'postal-code'
    | 'cc-number'
    | 'cc-exp'
    | 'cc-csc'
    | string;
  textContentType?: 
    | 'none'
    | 'name'
    | 'nickname'
    | 'username'
    | 'password'
    | 'newPassword'
    | 'oneTimeCode'
    | 'email'
    | 'streetAddressLine1'
    | 'streetAddressLine2'
    | 'addressCity'
    | 'addressState'
    | 'postalCode'
    | 'countryName'
    | 'creditCardNumber'
    | 'creditCardExpiration'
    | 'creditCardSecurityCode'
    | string;
  disabled?: boolean;
  style?: any;
  testID?: string;
}

export const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      error,
      helperText,
      leftIcon,
      rightIcon,
      secureTextEntry = false,
      onToggleSecure,
      value,
      onChangeText,
      onBlur,
      keyboardType = 'default',
      autoCapitalize = 'sentences',
      autoComplete,
      textContentType,
      disabled = false,
      style,
      testID,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(!secureTextEntry);

    const isError = !!error;
    const isDisabled = disabled;

    const borderColor = isError
      ? theme.colors.error.main
      : isFocused
      ? theme.colors.primary[700]
      : theme.colors.border.light;

    const borderWidth = isFocused || isError ? 2 : StyleSheet.hairlineWidth;

    return (
      <View style={[styles.container, style]} testID={testID}>
        {label && (
          <Text
            style={[
              styles.label,
              { color: isError ? theme.colors.error.main : theme.colors.text.secondary },
            ]}
          >
            {label}
          </Text>
        )}

        <View style={[
          styles.inputWrapper,
          {
            borderColor,
            borderWidth,
            backgroundColor: isDisabled ? theme.colors.surface.disabled : theme.colors.surface.secondary,
          },
        ]}>
          {leftIcon && (
            <View style={styles.iconLeft}>
              {leftIcon}
            </View>
          )}

          <TextInput
            ref={ref}
            style={[
              styles.input,
              { color: theme.colors.text.primary, flex: 1 },
            ]}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.text.tertiary}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            secureTextEntry={secureTextEntry && !showPassword}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete as any}
            textContentType={textContentType as any}
            editable={!isDisabled}
            testID={testID}
            {...props}
          />

          {secureTextEntry && (
            <TouchableOpacity
              style={styles.iconRight}
              onPress={onToggleSecure}
              testID={`${testID}-toggle-password`}
            >
              <View>{showPassword ? '🙈' : '👁'}</View>
            </TouchableOpacity>
          )}

          {!secureTextEntry && rightIcon && (
            <View style={styles.iconRight}>{rightIcon}</View>
          )}
        </View>

        {(error || helperText) && (
          <Text
            style={[
              styles.helperText,
              { color: isError ? theme.colors.error.main : theme.colors.text.tertiary },
            ]}
            testID={`${testID}-helper`}
          >
            {error || helperText}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    gap: space.xs,
  },
  label: {
    ...typography.labelMedium,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    minHeight: 48,
  },
  iconLeft: {
    paddingHorizontal: space.md,
    paddingVertical: space.md,
  },
  input: {
    flex: 1,
    paddingVertical: space.md,
    paddingHorizontal: space.md,
    ...typography.bodyMedium,
  },
  iconRight: {
    paddingHorizontal: space.md,
    paddingVertical: space.md,
  },
  helperText: {
    ...typography.bodySmall,
    marginTop: space.xs,
  },
});

export default Input;