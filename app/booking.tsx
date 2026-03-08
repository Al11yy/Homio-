import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatCurrency } from '@/services/api';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STEPS = ['Service', 'Time', 'Address', 'Notes', 'Confirm'];
const SERVICES = [
  { id: 's1', name: 'Cuci AC', price: 80000, duration: '1-2 hrs' },
  { id: 's2', name: 'Isi Freon', price: 150000, duration: '30 min' },
  { id: 's3', name: 'Service Rutin', price: 120000, duration: '1-2 hrs' },
  { id: 's4', name: 'Pasang AC Baru', price: 350000, duration: '3-4 hrs' },
  { id: 's5', name: 'Perbaikan Kompresor', price: 250000, duration: '2-3 hrs' },
];
const DATES = [
  { label: 'Today', date: 'Mon, 9 Mar' },
  { label: 'Tomorrow', date: 'Tue, 10 Mar' },
  { label: 'Wed', date: 'Wed, 11 Mar' },
  { label: 'Thu', date: 'Thu, 12 Mar' },
  { label: 'Fri', date: 'Fri, 13 Mar' },
];
const TIMES = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

export default function BookingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('Jl. Wijaya 2 No. 15, Kebayoran Baru');
  const [notes, setNotes] = useState('');

  const svcData = SERVICES.find(s => s.id === svc);
  const canNext = () => { if (step === 0) return !!svc; if (step === 1) return !!date && !!time; if (step === 2) return address.length > 5; return true; };

  const renderStep = () => {
    switch (step) {
      case 0: return (
        <Animated.View entering={FadeInRight.duration(280)} key="s0" style={{ gap: Spacing.sm }}>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: Spacing.sm }}>Choose Service</Text>
          {SERVICES.map(s => (
            <TouchableOpacity key={s.id} onPress={() => setSvc(s.id)} activeOpacity={0.8}
              style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base, borderRadius: BorderRadius.xl, borderWidth: 2, borderColor: svc === s.id ? colors.accent : colors.border, backgroundColor: svc === s.id ? (colorScheme === 'dark' ? '#1A1A1A' : '#F8F8F6') : colors.card }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: svc === s.id ? colors.accent : colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
                <Feather name="tool" size={16} color={svc === s.id ? colors.accentText : colors.textSecondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>{s.name}</Text>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textSecondary }}>Est. {s.duration}</Text>
              </View>
              <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.base, color: colors.text }}>{formatCurrency(s.price)}</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      );
      case 1: return (
        <Animated.View entering={FadeInRight.duration(280)} key="s1" style={{ gap: Spacing.xl }}>
          <View>
            <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: Spacing.base }}>Pick a Date</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {DATES.map((d, i) => (
                <TouchableOpacity key={i} onPress={() => setDate(d.date)} activeOpacity={0.8}
                  style={{ width: 90, padding: 12, borderRadius: BorderRadius.xl, borderWidth: 2, borderColor: date === d.date ? colors.accent : colors.border, backgroundColor: date === d.date ? colors.accent : colors.card, alignItems: 'center', gap: 2 }}>
                  <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.xs, color: date === d.date ? colors.accentText : colors.textSecondary }}>{d.label}</Text>
                  <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: date === d.date ? colors.accentText : colors.text }}>{d.date}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text, marginBottom: Spacing.base }}>Select Time</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {TIMES.map(t => (
                <TouchableOpacity key={t} onPress={() => setTime(t)} activeOpacity={0.8}
                  style={{ width: '23%', paddingVertical: 12, borderRadius: BorderRadius.lg, borderWidth: 2, borderColor: time === t ? colors.accent : colors.border, backgroundColor: time === t ? colors.accent : colors.card, alignItems: 'center' }}>
                  <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: time === t ? colors.accentText : colors.text }}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Animated.View>
      );
      case 2: return (
        <Animated.View entering={FadeInRight.duration(280)} key="s2">
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: Spacing.base }}>Service Address</Text>
          <Input label="Full Address" value={address} onChangeText={setAddress} placeholder="Enter your address" multiline numberOfLines={3} />
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: Spacing.base, padding: Spacing.base, borderRadius: BorderRadius.xl, backgroundColor: colors.chipBg }}>
            <Feather name="crosshair" size={16} color={colors.text} />
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>Use Current Location</Text>
          </TouchableOpacity>
        </Animated.View>
      );
      case 3: return (
        <Animated.View entering={FadeInRight.duration(280)} key="s3">
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: 6 }}>Notes for Provider</Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary, marginBottom: Spacing.base }}>Optional — any specific requests?</Text>
          <Input value={notes} onChangeText={setNotes} placeholder="E.g. AC is on the 2nd floor, Daikin 1 PK..." multiline numberOfLines={5} />
        </Animated.View>
      );
      case 4: return (
        <Animated.View entering={FadeInRight.duration(280)} key="s4">
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text, marginBottom: Spacing.base }}>Confirm Booking</Text>
          <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }}>
            {[
              { label: 'Service', value: svcData?.name ?? '' },
              { label: 'Date & Time', value: `${date}, ${time}` },
              { label: 'Address', value: address },
              ...(notes ? [{ label: 'Notes', value: notes }] : []),
            ].map((row, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: colors.divider }}>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, width: 80 }}>{row.label}</Text>
                <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.sm, color: colors.text, flex: 1, textAlign: 'right' }}>{row.value}</Text>
              </View>
            ))}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: Spacing.base }}>
              <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>Total</Text>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize.xl, color: colors.text }}>{formatCurrency(svcData?.price ?? 0)}</Text>
            </View>
          </View>
        </Animated.View>
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: Spacing.base, paddingBottom: Spacing.base, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity onPress={() => step > 0 ? setStep(step - 1) : router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Feather name="arrow-left" size={20} color={colors.text} />
          <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.base, color: colors.text }}>{step > 0 ? 'Back' : 'Cancel'}</Text>
        </TouchableOpacity>
        <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.textSecondary }}>{step + 1} of {STEPS.length}</Text>
      </View>

      {/* Progress bar */}
      <View style={{ flexDirection: 'row', gap: 4, paddingHorizontal: Spacing.base, marginBottom: Spacing.lg }}>
        {STEPS.map((_, i) => (
          <View key={i} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i <= step ? colors.accent : colors.border }} />
        ))}
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: Spacing.base, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {renderStep()}
      </ScrollView>

      <View style={{ paddingHorizontal: Spacing.base, paddingBottom: insets.bottom + Spacing.base, paddingTop: Spacing.base, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background }}>
        <Button title={step === STEPS.length - 1 ? 'Proceed to Payment' : 'Continue'} onPress={() => step < STEPS.length - 1 ? setStep(step + 1) : router.push('/payment')} fullWidth size="lg" disabled={!canNext()} />
      </View>
    </View>
  );
}
