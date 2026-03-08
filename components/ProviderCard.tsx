import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';
import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Provider } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ProviderCardProps {
  provider: Provider;
  onPress: () => void;
  variant?: 'horizontal' | 'vertical';
}

export function ProviderCard({ provider, onPress, variant = 'horizontal' }: ProviderCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  if (variant === 'vertical') {
    return (
      <AnimatedTouchable
        onPress={onPress}
        onPressIn={() => { scale.value = withSpring(0.97); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        activeOpacity={1}
        style={[animStyle, { width: 200, marginRight: Spacing.base, borderRadius: BorderRadius.xl, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }]}
      >
        <View>
          <Image source={{ uri: provider.photo }} style={{ width: '100%', height: 130 }} contentFit="cover" />
          {provider.isTopProvider && (
            <View style={{ position: 'absolute', top: 10, left: 10 }}>
              <Badge label="Top Provider" variant="top" />
            </View>
          )}
        </View>
        <View style={{ padding: Spacing.md, gap: 4 }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }} numberOfLines={1}>{provider.name}</Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }} numberOfLines={1}>{provider.serviceType}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
            <Rating value={provider.rating} size="sm" showValue />
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>📍 {provider.distance}</Text>
          </View>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: colors.text, marginTop: 2 }}>{provider.priceRange}</Text>
        </View>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.985); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      activeOpacity={1}
      style={[animStyle, {
        flexDirection: 'row', gap: Spacing.md,
        backgroundColor: colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.base,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
      }]}
    >
      <View>
        <Image source={{ uri: provider.photo }} style={{ width: 80, height: 80, borderRadius: BorderRadius.lg }} contentFit="cover" />
        {provider.isVerified && (
          <View style={{ position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderRadius: 10, backgroundColor: '#1A7F55', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.card }}>
            <Feather name="check" size={10} color="#FFFFFF" />
          </View>
        )}
      </View>
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text, flex: 1 }} numberOfLines={1}>{provider.name}</Text>
          {provider.isTopProvider && <Badge label="Top" variant="top" />}
          {provider.isNew && <Badge label="New" variant="new" />}
        </View>
        <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{provider.serviceType}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginTop: 2 }}>
          <Rating value={provider.rating} reviewCount={provider.reviewCount} size="sm" />
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>· {provider.distance}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: colors.text }}>{provider.priceRange}</Text>
          <View style={{ paddingHorizontal: 14, paddingVertical: 6, backgroundColor: colors.accent, borderRadius: BorderRadius.full }}>
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: colors.accentText }}>Book</Text>
          </View>
        </View>
      </View>
    </AnimatedTouchable>
  );
}
