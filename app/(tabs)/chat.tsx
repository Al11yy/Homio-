import { BorderRadius, Colors, FontSize, Fonts, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getChats } from '@/services/api';
import type { ChatConversation } from '@/services/types';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ChatScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();
  const [chats, setChats] = useState<ChatConversation[]>([]);

  useEffect(() => { getChats().then(setChats); }, []);

  const renderItem = ({ item, index }: { item: ChatConversation; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 60).duration(320)}>
      <TouchableOpacity activeOpacity={0.8} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 14, paddingHorizontal: Spacing.base }}>
        <View>
          <Image source={{ uri: item.providerPhoto }} style={{ width: 54, height: 54, borderRadius: 27 }} contentFit="cover" />
          {item.unreadCount > 0 && (
            <View style={{ position: 'absolute', top: -2, right: -2, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.background }}>
              <Text style={{ fontFamily: Fonts.bold, fontSize: 10, color: colors.accentText }}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 }}>
            <Text style={{ fontFamily: item.unreadCount > 0 ? Fonts.bold : Fonts.semibold, fontSize: FontSize.base, color: colors.text }}>{item.providerName}</Text>
            <Text style={{ fontFamily: Fonts.regular, fontSize: FontSize.xs, color: colors.textTertiary }}>{item.timestamp}</Text>
          </View>
          <Text style={{ fontFamily: item.unreadCount > 0 ? Fonts.medium : Fonts.regular, fontSize: FontSize.sm, color: item.unreadCount > 0 ? colors.text : colors.textSecondary }} numberOfLines={1}>{item.lastMessage}</Text>
        </View>
      </TouchableOpacity>
      <View style={{ height: 1, backgroundColor: colors.divider, marginLeft: Spacing.base + 54 + Spacing.md }} />
    </Animated.View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: insets.top + 16, paddingHorizontal: Spacing.base, paddingBottom: 16 }}>
        <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSize['2xl'], color: colors.text }}>Messages</Text>
      </View>
      <FlatList data={chats} keyExtractor={i => i.id} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false} />
    </View>
  );
}
