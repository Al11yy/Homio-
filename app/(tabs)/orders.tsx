import { Badge } from '@/components/ui/Badge';
import { Chip } from '@/components/ui/Chip';
import { Colors, FontSize, Fonts, Spacing, BorderRadius } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatCurrency, getBookings } from '@/services/api';
import type { Booking } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TABS = ['Active', 'Scheduled', 'Completed'];

const STATUS_MAP: Record<string, { label: string; variant: 'verified' | 'top' | 'new' | 'default' }> = {
  confirmed: { label: 'Confirmed', variant: 'verified' },
  provider_on_way: { label: 'On The Way', variant: 'top' },
  provider_arrived: { label: 'Arrived', variant: 'verified' },
  in_progress: { label: 'In Progress', variant: 'top' },
  completed: { label: 'Completed', variant: 'verified' },
  cancelled: { label: 'Cancelled', variant: 'new' },
};

export default function OrdersScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState('Active');
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => { getBookings().then(setBookings); }, []);

  const filtered = bookings.filter(b => {
    if (tab === 'Active') return ['provider_on_way', 'provider_arrived', 'in_progress'].includes(b.status);
    if (tab === 'Scheduled') return b.status === 'confirmed';
    return ['completed', 'cancelled'].includes(b.status);
  });

  const renderItem = ({ item, index }: { item: Booking; index: number }) => {
    const s = STATUS_MAP[item.status] ?? STATUS_MAP.confirmed;
    return (
      <Animated.View entering={FadeInDown.delay(index * 80).duration(350)}>
        <TouchableOpacity
          onPress={() => item.status === 'completed' ? router.push('/review') : router.push('/tracking')}
          activeOpacity={0.85}
          style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base, marginBottom: Spacing.sm }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
            <Image source={{ uri: item.provider.photo }} style={{ width: 52, height: 52, borderRadius: BorderRadius.lg }} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>{item.provider.name}</Text>
              <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, marginTop: 2 }}>{item.service}</Text>
            </View>
            <Badge label={s.label} variant={s.variant} />
          </View>
          <View style={{ flexDirection: 'row', gap: Spacing.base, marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.divider, alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Feather name="calendar" size={12} color={colors.textTertiary} />
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>{item.date}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Feather name="clock" size={12} color={colors.textTertiary} />
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>{item.time}</Text>
              </View>
            </View>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.base, color: colors.text }}>{formatCurrency(item.totalPrice)}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 16, paddingHorizontal: Spacing.base, paddingBottom: 12 }}>
        <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: 16 }}>My Orders</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {TABS.map(t => <Chip key={t} label={t} active={tab === t} onPress={() => setTab(t)} />)}
        </View>
      </View>

      {filtered.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 80 }}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
            <Feather name="clipboard" size={28} color={colors.textTertiary} />
          </View>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.lg, color: colors.text }}>No orders yet</Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary }}>Book your first service!</Text>
        </View>
      ) : (
        <FlatList data={filtered} keyExtractor={i => i.id} renderItem={renderItem} contentContainerStyle={{ paddingHorizontal: Spacing.base, paddingBottom: 120 }} showsVerticalScrollIndicator={false} />
      )}
    </View>
  );
}
