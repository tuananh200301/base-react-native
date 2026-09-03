import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Stack } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

export default function TermsOfServiceScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Terms of Service', headerBackTitle: 'Back' }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText style={styles.title}>Terms of Service</ThemedText>
        <ThemedText style={styles.date}>Last updated: {new Date().toLocaleDateString()}</ThemedText>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>1. Acceptance of Terms</ThemedText>
          <ThemedText style={styles.paragraph}>
            By accessing and using this application, you accept and agree to be bound by the terms and provision of this agreement.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>2. Use License</ThemedText>
          <ThemedText style={styles.paragraph}>
            Permission is granted to temporarily download one copy of the materials (information or software) on our application for personal, non-commercial transitory viewing only.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>3. Disclaimer</ThemedText>
          <ThemedText style={styles.paragraph}>
            The materials on our application are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>4. Limitations</ThemedText>
          <ThemedText style={styles.paragraph}>
            In no event shall we or our suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our application.
          </ThemedText>
        </View>
        
        <View style={styles.section}>
          <ThemedText style={styles.heading}>5. Revisions and Errata</ThemedText>
          <ThemedText style={styles.paragraph}>
            The materials appearing on our application could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its application are accurate, complete or current.
          </ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 24,
  },
});
