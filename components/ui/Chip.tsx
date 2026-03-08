import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Text, TouchableOpacity, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Chip({ label, active = false, onPress, style }: ChipProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.94); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      activeOpacity={1}
      style={[animStyle, {
        paddingHorizontal: Spacing.base,
        paddingVertical: 8,
        borderRadius: BorderRadius.full,
        backgroundColor: active ? colors.chipActiveBg : colors.chipBg,
        borderWidth: active ? 0 : 1,
        borderColor: colors.border,
      }, style]}
    >
      <Text style={{ fontFamily: active ? Fonts.semibold : Fonts.medium, fontSize: FontSize.sm, color: active ? colors.chipActiveText : colors.textSecondary }}>
        {label}
      </Text>
    </AnimatedTouchable>
  );
}
