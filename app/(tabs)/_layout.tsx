import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';

const ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  index: 'home',
  search: 'search',
  orders: 'clipboard',
  chat: 'message-circle',
  profile: 'user',
};

function TabIcon({
  name,
  focused,
}: {
  name: keyof typeof Feather.glyphMap;
  focused: boolean;
}) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  // Pill width animates from 0 to full when active
  const pillWidth = useSharedValue(focused ? 48 : 0);
  const pillOpacity = useSharedValue(focused ? 1 : 0);
  const iconScale = useSharedValue(focused ? 1 : 1);
  const iconTranslateY = useSharedValue(focused ? -2 : 0);

  useEffect(() => {
    if (focused) {
      pillWidth.value = withSpring(48, { damping: 15, stiffness: 280 });
      pillOpacity.value = withTiming(1, { duration: 150 });
      iconScale.value = withSpring(1.05, { damping: 15, stiffness: 300 });
      iconTranslateY.value = withSpring(-3, { damping: 12, stiffness: 300 });
    } else {
      pillWidth.value = withSpring(0, { damping: 20, stiffness: 280 });
      pillOpacity.value = withTiming(0, { duration: 150 });
      iconScale.value = withSpring(1, { damping: 16, stiffness: 300 });
      iconTranslateY.value = withSpring(0, { damping: 12, stiffness: 300 });
    }
  }, [focused]);

  const pillStyle = useAnimatedStyle(() => ({
    width: pillWidth.value,
    opacity: pillOpacity.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: iconScale.value },
      { translateY: iconTranslateY.value },
    ],
  }));

  return (
    <View
      style={{
        width: 56,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.accent,
            overflow: 'hidden',
          },
          pillStyle,
        ]}
      />
      <Animated.View style={iconStyle}>
        <Feather
          name={name}
          size={20}
          color={focused ? colors.accentText : colors.tabIconDefault}
        />
      </Animated.View>
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 30 : 20,
          paddingTop: 10,
          left: 20,
          right: 20,
          height: 60,
          backgroundColor:
            colorScheme === 'dark'
              ? 'rgba(18,18,18,0.96)'
              : 'rgba(255,255,255,0.96)',
          borderRadius: 999,
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: colors.border,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: colorScheme === 'dark' ? 0.4 : 0.1,
          shadowRadius: 30,
          elevation: 12,
          paddingBottom: 0,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="search" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="clipboard" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="message-circle" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="user" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}