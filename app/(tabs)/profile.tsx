import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getCurrentUser } from '@/services/api';
import type { User } from '@/services/types';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function MenuItem({ icon, title, subtitle, onPress, danger }: { icon: keyof typeof Feather.glyphMap; title: string; subtitle?: string; onPress: () => void; danger?: boolean }) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: Spacing.md }}>
      <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: danger ? (colorScheme === 'dark' ? '#2A1010' : '#FFF0F0') : colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
        <Feather name={icon} size={16} color={danger ? colors.error : colors.text} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.base, color: danger ? colors.error : colors.text }}>{title}</Text>
        {subtitle && <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary, marginTop: 1 }}>{subtitle}</Text>}
      </View>
      <Feather name="chevron-right" size={15} color={colors.textTertiary} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => { getCurrentUser().then(setUser); }, []);

  const logout = () => Alert.alert('Log out', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Log Out', style: 'destructive', onPress: () => router.replace('/login') },
  ]);

  const Divider = () => <View style={{ height: 1, backgroundColor: colors.divider }} />;
  const Section = ({ title, children }: { title?: string; children: React.ReactNode }) => (
    <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: colors.border, paddingHorizontal: Spacing.base, marginBottom: Spacing.sm }}>
      {title && <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.xs, color: colors.textTertiary, letterSpacing: 1, textTransform: 'uppercase', paddingTop: 14, paddingBottom: 4 }}>{title}</Text>}
      {children}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: insets.top + 16, paddingHorizontal: Spacing.base, paddingBottom: 20 }}>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text }}>Profile</Text>
        </View>

        {/* Profile card */}
        <View style={{ paddingHorizontal: Spacing.base, marginBottom: Spacing.md }}>
          <View style={{ backgroundColor: colors.card, borderRadius: BorderRadius['2xl'], borderWidth: 1, borderColor: colors.border, padding: Spacing.lg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
              <View>
                <Image source={{ uri: user?.photo ?? 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&h=120&fit=crop&crop=face' }} style={{ width: 68, height: 68, borderRadius: 34 }} contentFit="cover" />
                <View style={{ position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: 11, backgroundColor: '#1A7F55', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.card }}>
                  <Feather name="check" size={11} color="#FFFFFF" />
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.bold, fontSize: FontSize.lg, color: colors.text }}>{user?.name ?? '—'}</Text>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary, marginTop: 2 }}>{user?.email}</Text>
                <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textSecondary }}>{user?.phone}</Text>
              </View>
              <TouchableOpacity style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
                <Feather name="edit-2" size={14} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: Spacing.base }}>
          <Section title="Activity">
            <MenuItem icon="clipboard" title="My Orders" subtitle="View order history" onPress={() => router.push('/(tabs)/orders')} />
            <Divider />
            <MenuItem icon="heart" title="Saved Providers" subtitle={`${user?.savedProviders?.length ?? 0} saved`} onPress={() => {}} />
            <Divider />
            <MenuItem icon="tag" title="My Vouchers" subtitle={`${user?.vouchers?.length ?? 0} available`} onPress={() => {}} />
          </Section>

          <Section title="Settings">
            <MenuItem icon="map-pin" title="Saved Addresses" onPress={() => {}} />
            <Divider />
            <MenuItem icon="credit-card" title="Payment Methods" onPress={() => {}} />
            <Divider />
            <MenuItem icon="bell" title="Notifications" onPress={() => {}} />
          </Section>

          <Section title="More">
            <MenuItem icon="briefcase" title="Become a Provider" subtitle="Join as a HOMIO partner" onPress={() => router.push('/mitra')} />
            <Divider />
            <MenuItem icon="help-circle" title="Help & FAQ" onPress={() => {}} />
            <Divider />
            <MenuItem icon="star" title="Rate the App" onPress={() => {}} />
          </Section>

          <Section>
            <MenuItem icon="log-out" title="Log Out" onPress={logout} danger />
          </Section>

          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary, textAlign: 'center', marginTop: Spacing.lg }}>HOMIO v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}
