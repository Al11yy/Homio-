import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Text, View, ViewStyle } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'verified' | 'top' | 'new' | 'default';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const configs = {
    verified: { bg: colorScheme === 'dark' ? '#1E2A1E' : '#F0FAF4', text: '#1A7F55', dot: '#1A7F55' },
    top: { bg: '#111111', text: '#FFFFFF', dot: '#FFFFFF' },
    new: { bg: colorScheme === 'dark' ? '#1E1E2A' : '#F0F0FA', text: '#5555AA', dot: '#5555AA' },
    default: { bg: colors.chipBg, text: colors.textSecondary, dot: colors.textTertiary },
  };

  const cfg = configs[variant];

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: BorderRadius.full, backgroundColor: cfg.bg, alignSelf: 'flex-start' }, style]}>
      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: cfg.dot }} />
      <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.xs, color: cfg.text, letterSpacing: 0.2 }}>{label}</Text>
    </View>
  );
}
