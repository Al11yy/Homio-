import { StatusTimeline } from '@/components/StatusTimeline';
import { Button } from '@/components/ui/Button';
import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatCurrency, getActiveBooking } from '@/services/api';
import type { Booking } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TrackingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => { getActiveBooking().then(d => setBooking(d ?? null)); }, []);

  if (!booking) return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
        <Feather name="clipboard" size={28} color={colors.textTertiary} />
      </View>
      <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.lg, color: colors.text }}>No active order</Text>
    </View>
  );

  const canCancel = ['confirmed', 'provider_on_way'].includes(booking.status);

  const DetailRow = ({ icon, label, value }: { icon: keyof typeof Feather.glyphMap; label: string; value: string }) => (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 8 }}>
      <Feather name={icon} size={14} color={colors.textTertiary} style={{ marginTop: 2 }} />
      <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, width: 70 }}>{label}</Text>
      <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.text, flex: 1, textAlign: 'right' }}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: Spacing.base, paddingBottom: Spacing.base, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Feather name="arrow-left" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>Track Order</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 160 }} showsVerticalScrollIndicator={false}>
        {/* Map placeholder */}
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={{ height: 220, backgroundColor: colorScheme === 'dark' ? '#1A1A1A' : '#F0F0EC', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: colorScheme === 'dark' ? '#252525' : '#E8E8E4', alignItems: 'center', justifyContent: 'center' }}>
              <Feather name="map" size={24} color={colors.textTertiary} />
            </View>
            <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textSecondary }}>Live map — provider is on the way</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={{ paddingHorizontal: Spacing.base, paddingTop: Spacing.lg }}>
          <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.base }}>Order Status</Text>
          <StatusTimeline currentStatus={booking.status} />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={{ paddingHorizontal: Spacing.base, marginTop: Spacing.base }}>
          <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.base }}>Order Details</Text>
          <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base }}>
            <DetailRow icon="tag" label="Service" value={booking.service} />
            <View style={{ height: 1, backgroundColor: colors.divider }} />
            <DetailRow icon="calendar" label="Date" value={booking.date} />
            <View style={{ height: 1, backgroundColor: colors.divider }} />
            <DetailRow icon="clock" label="Time" value={booking.time} />
            <View style={{ height: 1, backgroundColor: colors.divider }} />
            <DetailRow icon="map-pin" label="Address" value={booking.address} />
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.base, color: colors.text }}>Total</Text>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize.lg, color: colors.text }}>{formatCurrency(booking.totalPrice)}</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Provider bar */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, padding: Spacing.base, paddingBottom: insets.bottom + Spacing.base, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: canCancel ? 12 : 0 }}>
          <Image source={{ uri: booking.provider.photo }} style={{ width: 50, height: 50, borderRadius: 25 }} contentFit="cover" />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>{booking.provider.name}</Text>
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{booking.provider.serviceType}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
              <Feather name="phone" size={18} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
              <Feather name="message-circle" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
        {canCancel && (
          <Button title="Cancel Order" variant="outlined" size="sm" onPress={() => router.back()}
            style={{ borderColor: colors.error }} textStyle={{ color: colors.error }} />
        )}
      </View>
    </View>
  );
}
