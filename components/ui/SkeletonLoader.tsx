import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useEffect } from 'react';
import { View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export function Shimmer({ style }: { style?: ViewStyle }) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(0.7, { duration: 800 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[
      { backgroundColor: colors.border, borderRadius: BorderRadius.md },
      style,
      animatedStyle,
    ]} />
  );
}

export function CategorySkeleton() {
  return (
    <View style={{ alignItems: 'center', width: 72, gap: 6 }}>
      <Shimmer style={{ width: 56, height: 56, borderRadius: BorderRadius.lg }} />
      <Shimmer style={{ width: 44, height: 12, borderRadius: 6 }} />
    </View>
  );
}

export function ProviderCardSkeleton({ variant = 'horizontal' }: { variant?: 'horizontal' | 'vertical' }) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  if (variant === 'vertical') {
    return (
      <View style={{
        width: 200, marginRight: Spacing.base, borderRadius: BorderRadius.xl, 
        backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' 
      }}>
        <Shimmer style={{ width: '100%', height: 130, borderRadius: 0 }} />
        <View style={{ padding: Spacing.md, gap: 8 }}>
          <Shimmer style={{ width: '80%', height: 16 }} />
          <Shimmer style={{ width: '50%', height: 12 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            <Shimmer style={{ width: 60, height: 12 }} />
            <Shimmer style={{ width: 40, height: 12 }} />
          </View>
          <Shimmer style={{ width: '40%', height: 14, marginTop: 2 }} />
        </View>
      </View>
    );
  }

  return (
    <View style={{
        flexDirection: 'row', gap: Spacing.md,
        backgroundColor: colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.base,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
      }}>
      <Shimmer style={{ width: 80, height: 80, borderRadius: BorderRadius.lg }} />
      <View style={{ flex: 1, gap: 8, justifyContent: 'center' }}>
        <Shimmer style={{ width: '90%', height: 18 }} />
        <Shimmer style={{ width: '60%', height: 14 }} />
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 4 }}>
          <Shimmer style={{ width: 50, height: 12 }} />
          <Shimmer style={{ width: 60, height: 12 }} />
        </View>
      </View>
    </View>
  );
}
