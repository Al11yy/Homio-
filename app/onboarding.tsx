import { Button } from '@/components/ui/Button';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    eyebrow: 'WELCOME TO HOMIO',
    headline: 'Home Services,\nSimplified.',
    sub: 'Everything you need at home — cleaning, repairs, personal care — all in one tap.',
    dark: true,
    emoji: '🏠',
  },
  {
    id: '2',
    eyebrow: 'TRUSTED PROVIDERS',
    headline: 'Verified &\nReliable.',
    sub: 'Every provider is background-checked, rated by real customers, and held to high standards.',
    dark: false,
    emoji: '✓',
  },
  {
    id: '3',
    eyebrow: 'FAST BOOKING',
    headline: 'Book in\nSeconds.',
    sub: 'Pick a service, choose your slot, and relax. Transparent pricing, no hidden fees.',
    dark: true,
    emoji: '⚡',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [idx, setIdx] = useState(0);
  const listRef = useRef<FlatList>(null);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIdx(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  const handleNext = () => {
    if (idx < SLIDES.length - 1) listRef.current?.scrollToIndex({ index: idx + 1, animated: true });
    else router.replace('/login');
  };

  const renderSlide = ({ item }: { item: typeof SLIDES[0] }) => {
    const bg = item.dark ? '#111111' : '#FAFAF8';
    const tc = item.dark ? '#FFFFFF' : '#111111';
    const sc = item.dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)';
    const ec = item.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';

    return (
      <View style={{ width, height, backgroundColor: bg, paddingHorizontal: 32, justifyContent: 'center' }}>
        {/* Decorative circles */}
        <View style={{ position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: 120, backgroundColor: ec }} />
        <View style={{ position: 'absolute', bottom: 80, left: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: ec }} />

        <View style={{ marginBottom: 32 }}>
          <View style={{ width: 72, height: 72, borderRadius: 20, backgroundColor: item.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)', alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>
            <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
          </View>

          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: item.dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }}>
            {item.eyebrow}
          </Text>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: 42, color: tc, lineHeight: 50, marginBottom: 20 }}>
            {item.headline}
          </Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.md, color: sc, lineHeight: 26 }}>
            {item.sub}
          </Text>
        </View>
      </View>
    );
  };

  const slide = SLIDES[idx];
  const bg = slide.dark ? '#111111' : '#FAFAF8';
  const tc = slide.dark ? '#FFFFFF' : '#111111';
  const isLast = idx === SLIDES.length - 1;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={i => i.id}
        horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      <View style={{ backgroundColor: bg, paddingHorizontal: 32, paddingBottom: 52, paddingTop: 20 }}>
        {/* Dots */}
        <View style={{ flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 28 }}>
          {SLIDES.map((_, i) => (
            <View key={i} style={{
              height: 4, width: i === idx ? 28 : 8, borderRadius: 2,
              backgroundColor: i === idx ? tc : (slide.dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'),
            }} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {!isLast && (
            <TouchableOpacity onPress={() => router.replace('/login')} style={{ paddingHorizontal: 24, paddingVertical: 16 }}>
              <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.base, color: slide.dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }}>Skip</Text>
            </TouchableOpacity>
          )}
          <View style={{ flex: 1 }}>
            <Button
              title={isLast ? 'Get Started' : 'Next'}
              onPress={handleNext}
              fullWidth
              size="lg"
              style={{ backgroundColor: tc }}
              textStyle={{ color: slide.dark ? '#111111' : '#FFFFFF' }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
