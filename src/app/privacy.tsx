import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Stack } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

export default function PrivacyPolicyScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Privacy Policy', headerBackTitle: 'Back' }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText style={styles.title}>Privacy Policy</ThemedText>
        <ThemedText style={styles.date}>Last updated: {new Date().toLocaleDateString()}</ThemedText>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>1. Information We Collect</ThemedText>
          <ThemedText style={styles.paragraph}>
            We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, and other information you choose to provide.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>2. How We Use Information</ThemedText>
          <ThemedText style={styles.paragraph}>
            We may use the information we collect about you to: Provide, maintain, and improve our Services; Provide and deliver the products and services you request, process transactions and send you related information; Send you technical notices, updates, security alerts and support and administrative messages.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>3. Sharing of Information</ThemedText>
          <ThemedText style={styles.paragraph}>
            We do not share your personal information with third parties without your consent, except in the following circumstances: with vendors, consultants and other service providers who need access to such information to carry out work on our behalf; in response to a request for information if we believe disclosure is in accordance with any applicable law, regulation, or legal process.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.heading}>4. Security</ThemedText>
          <ThemedText style={styles.paragraph}>
            We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
          </ThemedText>
        </View>
        
        <View style={styles.section}>
          <ThemedText style={styles.heading}>5. Contact Us</ThemedText>
          <ThemedText style={styles.paragraph}>
            If you have any questions about this Privacy Policy, please contact us at support@example.com.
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
