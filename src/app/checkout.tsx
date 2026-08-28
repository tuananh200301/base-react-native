import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/CartContext';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

export default function CheckoutScreen() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const textColor = isDark ? Colors.dark.text : Colors.light.text;
  const bgColor = isDark ? Colors.dark.background : Colors.light.background;
  const inputBg = isDark ? '#333' : '#F5F5F5';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleCheckout = () => {
    if (!name || !phone || !address) {
      Alert.alert('Error', 'Please enter complete shipping information!');
      return;
    }

    // Simulate API call
    Alert.alert('Success', 'Your order has been placed successfully!', [
      {
        text: 'Complete',
        onPress: () => {
          clearCart();
          router.replace('/');
        },
      },
    ]);
  };

  if (cartItems.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: bgColor }]}>
        <Text style={[styles.emptyText, { color: textColor }]}>No products to checkout</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.header, { color: textColor }]}>Shipping Information</Text>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: textColor }]}>Full Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
            placeholder="Enter full name..."
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: textColor }]}>Phone Number</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
            placeholder="Enter phone number..."
            placeholderTextColor="#888"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: textColor }]}>Shipping Address</Text>
          <TextInput
            style={[styles.input, styles.textArea, { backgroundColor: inputBg, color: textColor }]}
            placeholder="Enter specific address..."
            placeholderTextColor="#888"
            multiline
            numberOfLines={4}
            value={address}
            onChangeText={setAddress}
          />
        </View>

        <View style={[styles.summary, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }]}>
          <Text style={[styles.summaryTitle, { color: textColor }]}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={{ color: textColor }}>Number of items:</Text>
            <Text style={{ color: textColor, fontWeight: 'bold' }}>{cartItems.length}</Text>
          </View>
          <View style={[styles.summaryRow, { marginTop: 8 }]}>
            <Text style={{ color: textColor, fontSize: 16 }}>Total payment:</Text>
            <Text style={styles.totalPrice}>{totalPrice.toLocaleString('en-US')} VND</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }]}>
        <TouchableOpacity style={styles.submitButton} onPress={handleCheckout}>
          <Text style={styles.submitButtonText}>Confirm Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  summary: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E53935',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
