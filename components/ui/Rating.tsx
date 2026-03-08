import { Colors, FontSize, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface RatingProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  reviewCount?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export function Rating({ value, size = 'sm', showValue = true, reviewCount, interactive = false, onRate }: RatingProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const starSizes = { sm: 11, md: 15, lg: 28 };
  const sz = starSizes[size];

  const renderStar = (i: number) => {
    const filled = i < value;
    const star = <Text key={i} style={{ fontSize: sz, color: filled ? '#F59E0B' : colors.border, marginRight: 1 }}>★</Text>;
    if (interactive) return <TouchableOpacity key={i} onPress={() => onRate?.(i + 1)}>{star}</TouchableOpacity>;
    return star;
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
      <View style={{ flexDirection: 'row' }}>{[0,1,2,3,4].map(renderStar)}</View>
      {showValue && <Text style={{ fontFamily: Fonts.semibold, fontSize: size === 'sm' ? FontSize.xs : FontSize.sm, color: colors.text }}>{value.toFixed(1)}</Text>}
      {reviewCount !== undefined && <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>({reviewCount})</Text>}
    </View>
  );
}
