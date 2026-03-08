import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatCurrency } from '@/services/api';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const METHODS = [
  { id: 'gopay', name: 'GoPay', sub: 'Balance: Rp 150.000', icon: '💚' },
  { id: 'ovo', name: 'OVO', sub: 'Balance: Rp 200.000', icon: '💜' },
  { id: 'dana', name: 'DANA', sub: 'Balance: Rp 320.000', icon: '💙' },
  { id: 'qris', name: 'QRIS', sub: 'Scan QR Code', icon: '⬛' },
  { id: 'bank', name: 'Bank Transfer', sub: 'BCA, Mandiri, BNI', icon: '🏦' },
  { id: 'cod', name: 'Cash (COD)', sub: 'Pay after service', icon: '💵' },
];

export default function PaymentScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [method, setMethod] = useState('gopay');
  const [promo, setPromo] = useState('');
  const [promoOk, setPromoOk] = useState(false);
  const [paying, setPaying] = useState(false);

  const base = 250000, fee = 10000, discount = promoOk ? 75000 : 0;
  const total = base + fee - discount;

  const pay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      Alert.alert('Payment Successful! 🎉', `Rp ${total.toLocaleString('id-ID')} via ${METHODS.find(m => m.id === method)?.name}`, [
        { text: 'Track Order', onPress: () => router.replace('/tracking') }
      ]);
    }, 1500);
  };

  const PriceRow = ({ label, value, bold, green }: { label: string; value: string; bold?: boolean; green?: boolean }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
      <Text style={{ fontFamily: bold ? Fonts.semibold : Fonts.regular, fontSize: bold ? FontSize.base : FontSize.sm, color: bold ? colors.text : colors.textSecondary }}>{label}</Text>
      <Text style={{ fontFamily: bold ? Fonts.extrabold : Fonts.medium, fontSize: bold ? FontSize.lg : FontSize.sm, color: green ? colors.success : colors.text }}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: Spacing.base, paddingBottom: Spacing.base, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Feather name="x" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>Payment</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Summary */}
        <Animated.View entering={FadeInDown.duration(350)} style={{ padding: Spacing.base }}>
          <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.base, color: colors.textSecondary, marginBottom: Spacing.sm, letterSpacing: 0.5, textTransform: 'uppercase', fontSize: FontSize.xs }}>Order Summary</Text>
          <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base }}>
            {[
              { label: 'Service', value: 'Cuci AC + Isi Freon' },
              { label: 'Provider', value: 'Pak Agus Prasetyo' },
              { label: 'Date & Time', value: 'Mon, 9 Mar · 10:00' },
            ].map((r, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: i < 2 ? 1 : 0, borderBottomColor: colors.divider }}>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{r.label}</Text>
                <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.text }}>{r.value}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Price breakdown */}
        <Animated.View entering={FadeInDown.delay(80).duration(350)} style={{ paddingHorizontal: Spacing.base, marginBottom: Spacing.base }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: Spacing.sm }}>Price Details</Text>
          <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, padding: Spacing.base }}>
            <PriceRow label="Service fee" value={formatCurrency(base)} />
            <PriceRow label="Platform fee" value={formatCurrency(fee)} />
            {promoOk && <PriceRow label="Promo discount" value={`-${formatCurrency(discount)}`} green />}
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
            <PriceRow label="Total" value={formatCurrency(total)} bold />
          </View>
        </Animated.View>

        {/* Promo code */}
        <Animated.View entering={FadeInDown.delay(140).duration(350)} style={{ paddingHorizontal: Spacing.base, marginBottom: Spacing.base }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: Spacing.sm }}>Promo Code</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Input value={promo} onChangeText={setPromo} placeholder="Enter promo code" containerStyle={{ flex: 1 }} editable={!promoOk} />
            <Button title={promoOk ? 'Applied ✓' : 'Apply'} onPress={() => { if (['BERSIH30', 'GOPAY50K'].includes(promo.toUpperCase())) setPromoOk(true); else Alert.alert('Invalid code'); }} size="md" disabled={!promo || promoOk} variant={promoOk ? 'outlined' : 'filled'} />
          </View>
        </Animated.View>

        {/* Payment methods */}
        <Animated.View entering={FadeInDown.delay(200).duration(350)} style={{ paddingHorizontal: Spacing.base }}>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: Spacing.sm }}>Payment Method</Text>
          <View style={{ gap: 8 }}>
            {METHODS.map(m => (
              <TouchableOpacity key={m.id} onPress={() => setMethod(m.id)} activeOpacity={0.8}
                style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base, borderRadius: BorderRadius.xl, borderWidth: 2, borderColor: method === m.id ? colors.accent : colors.border, backgroundColor: colors.card }}>
                <Text style={{ fontSize: 24 }}>{m.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>{m.name}</Text>
                  <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>{m.sub}</Text>
                </View>
                <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: method === m.id ? colors.accent : colors.border, alignItems: 'center', justifyContent: 'center' }}>
                  {method === m.id && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent }} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      <View style={{ paddingHorizontal: Spacing.base, paddingBottom: insets.bottom + Spacing.base, paddingTop: Spacing.base, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: Spacing.base, backgroundColor: colors.background }}>
        <View>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>Total</Text>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize.xl, color: colors.text }}>{formatCurrency(total)}</Text>
        </View>
        <Button title="Pay Now" onPress={pay} size="lg" loading={paying} style={{ flex: 1 }} />
      </View>
    </View>
  );
}
