import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProduct } from '@/hooks/useProducts';
import { useCart } from '@/context/CartContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();
  const scheme = useColorScheme();
  
  const { product, isLoading, error } = useProduct(id);
  const isDark = scheme === 'dark';
  const textColor = isDark ? Colors.dark.text : Colors.light.text;
  const bgColor = isDark ? Colors.dark.background : Colors.light.background;

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: bgColor }]}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={[styles.center, { backgroundColor: bgColor }]}>
        <Text style={{ color: textColor }}>{error || 'Product not found!'}</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Success', 'Added product to cart!', [
      { text: 'Continue shopping' },
      { text: 'Go to cart', onPress: () => router.push('/cart') }
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={styles.content}>
          <Text style={[styles.name, { color: textColor }]}>{product.name}</Text>
          <Text style={styles.price}>{product.price.toLocaleString('en-US')} VND</Text>
          <Text style={[styles.descriptionTitle, { color: textColor }]}>Detailed description</Text>
          <Text style={[styles.description, { color: isDark ? '#CCC' : '#666' }]}>
            {product.description}
          </Text>
        </View>
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }]}>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>Add to cart</Text>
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
  },
  image: {
    width: '100%',
    height: 350,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E53935',
    marginBottom: 16,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addToCartButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
