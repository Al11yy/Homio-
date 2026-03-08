import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { View, ViewStyle } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'elevated' | 'flat' | 'outlined';
  padding?: number;
}

export function Card({ children, style, variant = 'outlined', padding = Spacing.base }: CardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const getStyle = (): ViewStyle => {
    const base: ViewStyle = { backgroundColor: colors.card, borderRadius: BorderRadius.xl, padding, overflow: 'hidden' };
    if (variant === 'elevated') return { ...base, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 };
    if (variant === 'outlined') return { ...base, borderWidth: 1, borderColor: colors.border };
    return base;
  };

  return <View style={[getStyle(), style]}>{children}</View>;
}
