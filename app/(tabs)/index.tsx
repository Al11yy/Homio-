import { PromoCard } from '@/components/PromoCard';
import { ProviderCard } from '@/components/ProviderCard';
import { ServiceIcon } from '@/components/ServiceIcon';
import { SearchBar } from '@/components/ui/SearchBar';
import { CategorySkeleton, ProviderCardSkeleton } from '@/components/ui/SkeletonLoader';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getCategories, getCurrentUser, getNearbyProviders, getPromos } from '@/services/api';
import type { Promo, Provider, ServiceCategory, User } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [promos, setPromos] = useState<Promo[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const load = async () => {
    try {
      const [c, p, pr, u] = await Promise.all([getCategories(), getNearbyProviders(), getPromos(), getCurrentUser()]);
      setCategories(c); setProviders(p); setPromos(pr); setUser(u);
    } finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => { load(); }, []);

  const SectionHeader = ({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, marginBottom: Spacing.md }}>
      <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textSecondary }}>See all</Text>
          <Feather name="chevron-right" size={14} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor={colors.accent} />}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Header */}
        <View style={{ paddingTop: insets.top + 16, paddingHorizontal: Spacing.base, paddingBottom: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <View>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                <Feather name="map-pin" size={12} color={colors.textTertiary} />
                <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textSecondary }}>
                  {user?.location ?? 'Jakarta Selatan'}
                </Text>
                <Feather name="chevron-down" size={12} color={colors.textTertiary} />
              </TouchableOpacity>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text }}>
                Hi, {user?.name?.split(' ')[0] ?? 'there'} 👋
              </Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} style={{ borderWidth: 2, borderColor: colors.border, borderRadius: 22, padding: 2 }}>
              <Image source={{ uri: user?.photo ?? 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&h=80&fit=crop&crop=face' }} style={{ width: 38, height: 38, borderRadius: 19 }} contentFit="cover" />
            </TouchableOpacity>
          </View>
          <SearchBar value="" onChangeText={() => {}} editable={false} onPress={() => router.push('/(tabs)/search')} />
        </View>

        {/* Categories */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={{ marginBottom: 28 }}>
          <SectionHeader title="Services" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.base, gap: Spacing.base }}>
            {loading ? [1,2,3,4,5].map(i => <CategorySkeleton key={i} />) : categories.map(cat => (
              <ServiceIcon key={cat.id} category={cat} onPress={() => router.push({ pathname: '/(tabs)/search', params: { category: cat.id } })} />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Promos */}
        <Animated.View entering={FadeInDown.delay(180).duration(400)} style={{ marginBottom: 28 }}>
          <SectionHeader title="Promos & Vouchers" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.base }}>
            {promos.map(p => <PromoCard key={p.id} promo={p} />)}
          </ScrollView>
        </Animated.View>

        {/* Top Providers horizontal */}
        <Animated.View entering={FadeInDown.delay(240).duration(400)} style={{ marginBottom: 28 }}>
          <SectionHeader title="Top Providers" onSeeAll={() => router.push('/(tabs)/search')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.base }}>
            {loading ? [1,2,3].map(i => <ProviderCardSkeleton key={i} variant="vertical" />) : providers.map(p => (
              <ProviderCard key={p.id} provider={p} variant="vertical" onPress={() => router.push(`/provider/${p.id}`)} />
            ))}
          </ScrollView>
        </Animated.View>

        {/* All Providers */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <SectionHeader title="Recommended" />
          <View style={{ paddingHorizontal: Spacing.base }}>
            {providers.map(p => (
              <ProviderCard key={p.id} provider={p} variant="horizontal" onPress={() => router.push(`/provider/${p.id}`)} />
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}
