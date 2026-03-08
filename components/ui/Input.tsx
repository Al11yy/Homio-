import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import { Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function Input({ label, error, leftIcon, rightIcon, containerStyle, style, ...props }: InputProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [focused, setFocused] = useState(false);

  return (
    <View style={containerStyle}>
      {label && (
        <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textSecondary, marginBottom: 8, letterSpacing: 0.3 }}>
          {label}
        </Text>
      )}
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: colors.searchBar,
        borderRadius: BorderRadius.lg,
        minHeight: 52,
        paddingHorizontal: Spacing.base,
        borderWidth: 1.5,
        borderColor: error ? colors.error : focused ? colors.text : 'transparent',
      }}>
        {leftIcon && <View style={{ marginRight: Spacing.sm }}>{leftIcon}</View>}
        <TextInput
          {...props}
          style={[{ flex: 1, fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.text, paddingVertical: 14 }, style]}
          placeholderTextColor={colors.textTertiary}
          onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        />
        {rightIcon && <View style={{ marginLeft: Spacing.sm }}>{rightIcon}</View>}
      </View>
      {error && <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.error, marginTop: 4 }}>{error}</Text>}
    </View>
  );
}
