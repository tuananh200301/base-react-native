import React from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Linking } from 'react-native';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

export default function HelpCenterScreen() {
  const theme = useTheme();

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@example.com?subject=App Support Request');
  };

  const faqs = [
    {
      question: "How do I reset my password?",
      answer: "To reset your password, log out and tap on 'Forgot Password' on the login screen. We will send you an email with reset instructions."
    },
    {
      question: "How can I track my order?",
      answer: "You can track your order status by navigating to the 'Orders' tab and tapping on the specific order you want to track."
    },
    {
      question: "Can I change my delivery address?",
      answer: "Yes, you can manage your delivery addresses in the 'Profile' section under 'Delivery Addresses'."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept Visa, Mastercard, American Express, and various digital wallets including Apple Pay and Google Pay."
    }
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Help Center', headerBackTitle: 'Back' }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.contactSection}>
          <ThemedText style={styles.sectionTitle}>Need Direct Help?</ThemedText>
          <TouchableOpacity 
            style={[styles.contactCard, { backgroundColor: theme.backgroundElement }]} 
            onPress={handleEmailSupport}
          >
            <Ionicons name="mail-outline" size={24} color="#0a7ea4" />
            <View style={styles.contactInfo}>
              <ThemedText style={styles.contactTitle}>Email Support</ThemedText>
              <ThemedText style={[styles.contactDesc, { color: theme.textSecondary }]}>support@example.com</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.faqSection}>
          <ThemedText style={styles.sectionTitle}>Frequently Asked Questions</ThemedText>
          {faqs.map((faq, index) => (
            <View key={index} style={[styles.faqCard, { backgroundColor: theme.backgroundElement }]}>
              <ThemedText style={styles.faqQuestion}>{faq.question}</ThemedText>
              <ThemedText style={[styles.faqAnswer, { color: theme.textSecondary }]}>{faq.answer}</ThemedText>
            </View>
          ))}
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
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    marginLeft: 4,
  },
  contactSection: {
    marginBottom: 32,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactDesc: {
    fontSize: 14,
  },
  faqSection: {
    marginBottom: 16,
  },
  faqCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 22,
  },
  faqAnswer: {
    fontSize: 14,
    lineHeight: 20,
  },
});
