import { ProviderCard } from '@/components/ProviderCard';
import { Chip } from '@/components/ui/Chip';
import { SearchBar } from '@/components/ui/SearchBar';
import { ProviderCardSkeleton } from '@/components/ui/SkeletonLoader';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SERVICE_CATEGORIES, getProviders, searchProviders } from '@/services/api';
import type { Provider } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SORTS = ['All', 'Rating', 'Nearest', 'Price'];

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('All');
  const [cat, setCat] = useState(params.category ?? '');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      let data = query.trim() ? await searchProviders(query) : await getProviders(cat || undefined);
      if (sort === 'Rating') data.sort((a, b) => b.rating - a.rating);
      else if (sort === 'Nearest') data.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
      else if (sort === 'Price') data.sort((a, b) => a.pricePerHour - b.pricePerHour);
      setProviders(data);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [sort, cat]);
  useEffect(() => { const t = setTimeout(load, 400); return () => clearTimeout(t); }, [query]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 12, paddingBottom: 12, backgroundColor: colors.background, paddingHorizontal: Spacing.base, gap: 10 }}>
        <SearchBar value={query} onChangeText={setQuery} editable />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          <Chip label="All" active={!cat} onPress={() => setCat('')} />
          {SERVICE_CATEGORIES.map(c => <Chip key={c.id} label={c.name} active={cat === c.id} onPress={() => setCat(c.id)} />)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {SORTS.map(s => <Chip key={s} label={s} active={sort === s} onPress={() => setSort(s)} />)}
        </ScrollView>
      </View>

      {/* Results count */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: 10 }}>
        <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>
          {cat ? SERVICE_CATEGORIES.find(c => c.id === cat)?.name : 'All Services'}
        </Text>
        <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{providers.length} providers</Text>
      </View>

      {loading ? (
        <ScrollView contentContainerStyle={{ paddingHorizontal: Spacing.base, paddingBottom: 120 }}>
          {[1,2,3,4].map(i => <ProviderCardSkeleton key={i} />)}
        </ScrollView>
      ) : providers.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 80 }}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
            <Feather name="search" size={28} color={colors.textTertiary} />
          </View>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.lg, color: colors.text }}>Nothing found</Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary }}>Try different keywords or filters</Text>
        </View>
      ) : (
        <FlatList
          data={providers}
          keyExtractor={i => i.id}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInDown.delay(index * 60).duration(350)}>
              <ProviderCard provider={item} variant="horizontal" onPress={() => router.push(`/provider/${item.id}`)} />
            </Animated.View>
          )}
          contentContainerStyle={{ paddingHorizontal: Spacing.base, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
