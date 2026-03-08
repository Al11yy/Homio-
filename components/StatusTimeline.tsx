import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { OrderStatus } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

const STEPS = [
  { key: 'confirmed' as OrderStatus, label: 'Booking Confirmed', icon: 'check-circle' as const },
  { key: 'provider_on_way' as OrderStatus, label: 'Provider On The Way', icon: 'navigation' as const },
  { key: 'provider_arrived' as OrderStatus, label: 'Provider Arrived', icon: 'map-pin' as const },
  { key: 'in_progress' as OrderStatus, label: 'Service In Progress', icon: 'tool' as const },
  { key: 'completed' as OrderStatus, label: 'Completed', icon: 'check-circle' as const },
];

export function StatusTimeline({ currentStatus }: { currentStatus: OrderStatus }) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const currentIdx = STEPS.findIndex(s => s.key === currentStatus);

  return (
    <View style={{ paddingVertical: 4 }}>
      {STEPS.map((step, i) => {
        const done = i <= currentIdx;
        const active = i === currentIdx;
        const last = i === STEPS.length - 1;
        return (
          <View key={step.key} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ alignItems: 'center', width: 36 }}>
              <View style={{
                width: 34, height: 34, borderRadius: 17,
                backgroundColor: done ? colors.accent : colors.chipBg,
                alignItems: 'center', justifyContent: 'center',
                borderWidth: active ? 3 : 0,
                borderColor: active ? (colorScheme === 'dark' ? '#FFFFFF' : '#111111') : 'transparent',
              }}>
                <Feather name={step.icon} size={14} color={done ? colors.accentText : colors.textTertiary} />
              </View>
              {!last && <View style={{ width: 2, height: 28, backgroundColor: done && i < currentIdx ? colors.accent : colors.border, marginTop: 2 }} />}
            </View>
            <View style={{ flex: 1, paddingLeft: Spacing.md, paddingBottom: Spacing.lg }}>
              <Text style={{ fontFamily: active ? Fonts.bold : Fonts.medium, fontSize: FontSize.base, color: done ? colors.text : colors.textTertiary }}>{step.label}</Text>
              {active && <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, marginTop: 2 }}>Sedang berlangsung...</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}
