import { BorderRadius, FontSize, Fonts, Spacing } from '@/constants/theme';
import type { Promo } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';

const { width: W } = Dimensions.get('window');

export function PromoCard({ promo }: { promo: Promo }) {
  return (
    <TouchableOpacity activeOpacity={0.88} style={{ marginRight: Spacing.md }}>
      <View style={{ width: W * 0.75, borderRadius: BorderRadius['2xl'], backgroundColor: promo.bgColor, padding: Spacing.lg, gap: Spacing.sm, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.04)' }} />
        <View style={{ position: 'absolute', right: 20, bottom: -30, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.04)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: BorderRadius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)' }}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.sm, color: '#FFFFFF', letterSpacing: 1 }}>{promo.discount}</Text>
          </View>
          <Feather name="arrow-right" size={16} color="rgba(255,255,255,0.4)" />
        </View>
        <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: '#FFFFFF', marginTop: 4 }} numberOfLines={1}>{promo.title}</Text>
        <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: 'rgba(255,255,255,0.65)', lineHeight: 18 }} numberOfLines={2}>{promo.description}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Feather name="tag" size={11} color="rgba(255,255,255,0.5)" />
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5 }}>{promo.code}</Text>
          </View>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: 'rgba(255,255,255,0.4)' }}>s.d. {promo.validUntil}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
