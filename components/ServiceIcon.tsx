import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ServiceCategory } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export function ServiceIcon({ category, onPress }: { category: ServiceCategory; onPress: () => void }) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.88, { damping: 12 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 12 }); }}
      activeOpacity={1}
      style={[animStyle, { alignItems: 'center', width: 72, gap: 6 }]}
    >
      <View style={{
        width: 56, height: 56, borderRadius: BorderRadius.lg,
        backgroundColor: colorScheme === 'dark' ? colors.surface2 : '#FFFFFF',
        borderWidth: 1, borderColor: colors.border,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
      }}>
        <Feather name={category.icon as any} size={22} color={colors.text} />
      </View>
      <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.xs, color: colors.textSecondary, textAlign: 'center' }} numberOfLines={1}>
        {category.name}
      </Text>
    </AnimatedTouchable>
  );
}
