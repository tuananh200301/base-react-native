import React, { useState } from 'react';
import { StyleSheet, View, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';
import { useTheme } from '@/hooks/use-theme';

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { isDarkMode, setThemeMode } = useAppTheme();
  const themeColors = useTheme();

  return (
    <ThemedView style={[styles.container, { backgroundColor: themeColors.backgroundElement }]}>
      <Stack.Screen options={{ title: 'Settings', headerBackTitle: 'Profile' }} />
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>General</ThemedText>

          <View style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>Push Notifications</ThemedText>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: '#0a7ea4' }}
              thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
            />
          </View>

          <View style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]}>
            <View style={styles.settingInfo}>
              <Ionicons name="moon-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>Dark Mode</ThemedText>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')}
              trackColor={{ false: '#767577', true: '#0a7ea4' }}
              thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
            />
          </View>

          <TouchableOpacity style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]}>
            <View style={styles.settingInfo}>
              <Ionicons name="language-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>Language</ThemedText>
            </View>
            <View style={styles.settingAction}>
              <ThemedText style={styles.settingValue}>English</ThemedText>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>About</ThemedText>

          <TouchableOpacity style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]} onPress={() => router.push('/terms')}>
            <View style={styles.settingInfo}>
              <Ionicons name="document-text-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>Terms of Service</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={themeColors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]} onPress={() => router.push('/privacy')}>
            <View style={styles.settingInfo}>
              <Ionicons name="shield-checkmark-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>Privacy Policy</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={themeColors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingItem, { backgroundColor: themeColors.background, borderBottomColor: themeColors.backgroundSelected }]}>
            <View style={styles.settingInfo}>
              <Ionicons name="information-circle-outline" size={24} color={themeColors.text} />
              <ThemedText style={styles.settingText}>App Version</ThemedText>
            </View>
            <ThemedText style={styles.settingValue}>1.0.0</ThemedText>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 8,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderRadius: 8,
    marginBottom: 2,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    fontSize: 16,
  },
  settingAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingValue: {
    fontSize: 14,
  }
});
