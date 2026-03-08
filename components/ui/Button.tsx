import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { ActivityIndicator, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({ title, onPress, variant = 'filled', size = 'md', disabled = false, loading = false, fullWidth = false, icon, style, textStyle }: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const heights = { sm: 40, md: 50, lg: 56 };
  const fontSizes = { sm: FontSize.sm, md: FontSize.base, lg: FontSize.md };
  const pads = { sm: Spacing.base, md: Spacing.xl, lg: Spacing['2xl'] };

  const getContainer = (): ViewStyle => {
    const base: ViewStyle = {
      height: heights[size],
      paddingHorizontal: pads[size],
      borderRadius: BorderRadius.full,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: Spacing.sm,
    };
    if (fullWidth) base.width = '100%';
    if (variant === 'filled') return { ...base, backgroundColor: disabled ? '#DDDDD8' : colors.accent };
    if (variant === 'outlined') return { ...base, backgroundColor: 'transparent', borderWidth: 1.5, borderColor: disabled ? colors.border : colors.accent };
    return { ...base, backgroundColor: 'transparent' };
  };

  const getTextColor = () => {
    if (disabled) return colors.textTertiary;
    if (variant === 'filled') return colors.accentText;
    return colors.accent;
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.96, { damping: 20, stiffness: 400 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 20, stiffness: 400 }); }}
      disabled={disabled || loading}
      activeOpacity={1}
      style={[animatedStyle, getContainer(), style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'filled' ? colors.accentText : colors.accent} size="small" />
      ) : (
        <>
          {icon}
          <Text style={[{ fontFamily: Fonts.semibold, fontSize: fontSizes[size], color: getTextColor(), letterSpacing: 0.1 }, textStyle]}>{title}</Text>
        </>
      )}
    </AnimatedTouchable>
  );
}
