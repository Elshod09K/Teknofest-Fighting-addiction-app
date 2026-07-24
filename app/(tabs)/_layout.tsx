import React from 'react';
import { StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { space, colors } from '@/theme';

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary[700],
        tabBarInactiveTintColor: theme.colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface.primary,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.border.light,
          paddingBottom: space.md,
          paddingTop: space.sm,
          height: 80,
          ...theme.shadows.lg,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: space.xs,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="risk"
        options={{
          title: 'Risk Değerlendirmesi',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons name={(focused ? 'chart-bar' : 'chart-bar-outline') as any} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="interventions"
        options={{
          title: 'Müdahaleler',
          tabBarIcon: ({ focused, color }) => (
            <FontAwesome5 name={focused ? 'heartbeat' : 'heartbeat'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="circles"
        options={{
          title: 'Destek Grupları',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="yedam"
        options={{
          title: 'YEDAM Bul',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons name={focused ? 'map-marker' : 'map-marker-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}