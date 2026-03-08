import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Rating } from '@/components/ui/Rating';
import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatCurrency, getProviderById } from '@/services/api';
import type { Provider } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const W = Dimensions.get('window').width;

export default function ProviderProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [provider, setProvider] = useState<Provider | null>(null);

  useEffect(() => { getProviderById(id).then(d => setProvider(d ?? null)); }, [id]);

  if (!provider) return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
        <Feather name="loader" size={20} color={colors.textTertiary} />
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Hero image */}
        <Animated.View entering={FadeIn.duration(500)}>
          <Image source={{ uri: provider.photo.replace('w=200&h=200', 'w=600&h=400') }} style={{ width: W, height: 300 }} contentFit="cover" />
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 100, backgroundColor: 'rgba(0,0,0,0.0)' }} />
          <TouchableOpacity style={{ position: 'absolute', top: insets.top + 12, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' }} onPress={() => router.back()}>
            <Feather name="arrow-left" size={18} color="#111111" />
          </TouchableOpacity>
          <TouchableOpacity style={{ position: 'absolute', top: insets.top + 12, right: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' }}>
            <Feather name="heart" size={17} color="#111111" />
          </TouchableOpacity>
        </Animated.View>

        <View style={{ paddingHorizontal: Spacing.base, paddingTop: Spacing.lg }}>
          {/* Name + badges */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, flex: 1, lineHeight: 30 }}>{provider.name}</Text>
              <View style={{ flexDirection: 'row', gap: 4, flexWrap: 'wrap', maxWidth: 120, justifyContent: 'flex-end' }}>
                {provider.isVerified && <Badge label="Verified" variant="verified" />}
                {provider.isTopProvider && <Badge label="Top" variant="top" />}
              </View>
            </View>
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary, marginBottom: Spacing.md }}>{provider.serviceType}</Text>

            {/* Stats row */}
            <View style={{ flexDirection: 'row', gap: 20, flexWrap: 'wrap', marginBottom: Spacing.lg }}>
              <Rating value={provider.rating} reviewCount={provider.reviewCount} size="md" />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Feather name="map-pin" size={13} color={colors.textTertiary} />
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{provider.location}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Feather name="check-circle" size={13} color={colors.textTertiary} />
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{provider.completedJobs} jobs</Text>
              </View>
            </View>
          </Animated.View>

          {/* Quick stats */}
          <Animated.View entering={FadeInDown.delay(160).duration(400)}>
            <View style={{ flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl }}>
              {[
                { label: 'Rating', value: provider.rating.toFixed(1) },
                { label: 'Reviews', value: String(provider.reviewCount) },
                { label: 'Jobs', value: String(provider.completedJobs) },
              ].map(stat => (
                <View key={stat.label} style={{ flex: 1, backgroundColor: colors.card, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: colors.border, padding: Spacing.md, alignItems: 'center', gap: 2 }}>
                  <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize.xl, color: colors.text }}>{stat.value}</Text>
                  <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Bio */}
          <Animated.View entering={FadeInDown.delay(200).duration(400)}>
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.text, lineHeight: 24, marginBottom: Spacing.xl }}>{provider.bio}</Text>
          </Animated.View>

          {/* Services */}
          <Animated.View entering={FadeInDown.delay(240).duration(400)}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.md }}>Services</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.xl }}>
              {provider.servicesOffered.map((s, i) => <Chip key={i} label={s} />)}
            </View>
          </Animated.View>

          {/* Price */}
          <Animated.View entering={FadeInDown.delay(280).duration(400)}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.md }}>Pricing</Text>
            <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl }}>
              <View>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, marginBottom: 2 }}>Starting from</Text>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textTertiary }}>{provider.priceRange}</Text>
              </View>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text }}>
                {formatCurrency(provider.pricePerHour)}<Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>/hr</Text>
              </Text>
            </View>
          </Animated.View>

          {/* Availability */}
          <Animated.View entering={FadeInDown.delay(320).duration(400)}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.md }}>Availability</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, marginBottom: Spacing.xl }}>
              {provider.availability.map((day, i) => (
                <View key={i} style={{ width: 70, borderRadius: BorderRadius.lg, padding: 10, alignItems: 'center', gap: 4, backgroundColor: day.slots.length > 0 ? colors.card : colors.chipBg, borderWidth: 1, borderColor: day.slots.length > 0 ? colors.border : 'transparent' }}>
                  <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: day.slots.length > 0 ? colors.text : colors.textTertiary }}>{day.day}</Text>
                  {day.slots.length === 0
                    ? <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>Off</Text>
                    : day.slots.slice(0,2).map((slot, j) => <Text key={j} style={{ fontFamily: Fonts.medium, fontSize: FontSize.xs, color: colors.textSecondary }}>{slot}</Text>)
                  }
                </View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Reviews */}
          <Animated.View entering={FadeInDown.delay(360).duration(400)}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.md }}>Reviews ({provider.reviewCount})</Text>
            {provider.reviews.map(r => (
              <View key={r.id} style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base, marginBottom: Spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Image source={{ uri: r.userPhoto }} style={{ width: 38, height: 38, borderRadius: 19 }} contentFit="cover" />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: colors.text }}>{r.userName}</Text>
                    <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>{r.date}</Text>
                  </View>
                  <Rating value={r.rating} size="sm" showValue={false} />
                </View>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.text, lineHeight: 20 }}>{r.comment}</Text>
              </View>
            ))}
          </Animated.View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: Spacing.base, paddingHorizontal: Spacing.base, paddingTop: Spacing.base, paddingBottom: insets.bottom + Spacing.base, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 10 }}>
        <View>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>Starting from</Text>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize.lg, color: colors.text }}>{formatCurrency(provider.pricePerHour)}</Text>
        </View>
        <Button title="Book Now" onPress={() => router.push('/booking')} size="lg" style={{ flex: 1 }} />
      </View>
    </View>
  );
}
