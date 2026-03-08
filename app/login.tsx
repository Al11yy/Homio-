import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';

type Step = 'login' | 'otp';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [step, setStep] = useState<Step>('login');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const send = () => { setLoading(true); setTimeout(() => { setLoading(false); setStep('otp'); }, 1200); };
  const verify = () => { setLoading(true); setTimeout(() => { setLoading(false); router.replace('/(tabs)'); }, 900); };
  const google = () => { setLoading(true); setTimeout(() => { setLoading(false); router.replace('/(tabs)'); }, 800); };

  if (step === 'otp') {
    return (
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 28, paddingTop: 64, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => setStep('login')} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 48 }}>
            <Feather name="arrow-left" size={18} color={colors.textSecondary} />
            <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.base, color: colors.textSecondary }}>Back</Text>
          </TouchableOpacity>

          <View style={{ marginBottom: 40 }}>
            <Text style={{ fontFamily: Fonts.extrabold, fontSize: 32, color: colors.text, marginBottom: 10, lineHeight: 38 }}>Enter the code</Text>
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary, lineHeight: 22 }}>
              Sent to <Text style={{ fontFamily: Fonts.semibold, color: colors.text }}>+62 {phone}</Text>
            </Text>
          </View>

          <Input
            placeholder="_ _ _ _ _ _"
            value={otp} onChangeText={setOtp}
            keyboardType="number-pad" maxLength={6}
            containerStyle={{ marginBottom: 28 }}
          />

          <Button title="Verify & Continue" onPress={verify} fullWidth loading={loading} disabled={otp.length < 6} size="lg" />

          <TouchableOpacity style={{ alignItems: 'center', marginTop: 24 }}>
            <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textSecondary }}>
              Didn't receive it?{' '}<Text style={{ color: colors.text, fontFamily: Fonts.semibold }}>Resend</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {/* Top branding strip */}
        <View style={{ paddingTop: 80, marginBottom: 56, alignItems: 'flex-start' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: colors.text, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 18 }}>🏠</Text>
            </View>
            <Text style={{ fontFamily: Fonts.extrabold, fontSize: 22, color: colors.text, letterSpacing: 2 }}>HOMIO</Text>
          </View>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.sm, color: colors.textTertiary, letterSpacing: 1.5, textTransform: 'uppercase' }}>Elevating Everyday Services</Text>
        </View>

        <View style={{ marginBottom: 32 }}>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: 30, color: colors.text, marginBottom: 8, lineHeight: 36 }}>Welcome back</Text>
          <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textSecondary }}>Enter your phone number to continue</Text>
        </View>

        {/* Phone input */}
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16, alignItems: 'flex-start' }}>
          <View style={{ height: 52, paddingHorizontal: 14, backgroundColor: colors.searchBar, borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>🇮🇩 +62</Text>
          </View>
          <Input placeholder="812 3456 7890" value={phone} onChangeText={setPhone} keyboardType="phone-pad" containerStyle={{ flex: 1 }} />
        </View>

        <Button title="Send OTP Code" onPress={send} fullWidth loading={loading} disabled={phone.length < 9} size="lg" style={{ marginBottom: 28 }} />

        {/* Divider */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
          <Text style={{ fontFamily: Fonts.medium, fontSize: FontSize.sm, color: colors.textTertiary }}>or</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        </View>

        {/* Google button */}
        <TouchableOpacity
          onPress={google}
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 52, borderRadius: 999, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.card, marginBottom: 32 }}
        >
          <Text style={{ fontSize: 20 }}>G</Text>
          <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary, textAlign: 'center', lineHeight: 18 }}>
          By continuing, you agree to our{' '}
          <Text style={{ color: colors.text, fontFamily: Fonts.medium }}>Terms</Text>
          {' '}and{' '}
          <Text style={{ color: colors.text, fontFamily: Fonts.medium }}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
