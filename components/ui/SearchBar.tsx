import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onPress?: () => void;
  editable?: boolean;
}

export function SearchBar({ value, onChangeText, placeholder = 'Cari layanan atau penyedia...', onPress, editable = true }: SearchBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const inner = (
    <View style={{
      flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
      backgroundColor: colorScheme === 'dark' ? colors.searchBar : '#FFFFFF',
      borderRadius: BorderRadius.full,
      height: 52,
      paddingHorizontal: Spacing.base,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
    }}>
      <Feather name="search" size={17} color={colors.textTertiary} />
      {editable ? (
        <TextInput
          value={value} onChangeText={onChangeText} placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          style={{ flex: 1, fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.text }}
        />
      ) : (
        <Text style={{ flex: 1, fontFamily: Fonts.regular, fontSize: FontSize.base, color: colors.textTertiary }}>{placeholder}</Text>
      )}
      <View style={{ width: 1, height: 20, backgroundColor: colors.border }} />
      <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
        <Feather name="sliders" size={14} color={colors.accentText} />
      </View>
    </View>
  );

  if (onPress && !editable) return <TouchableOpacity onPress={onPress} activeOpacity={0.8}>{inner}</TouchableOpacity>;
  return inner;
}
