import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const textColor = isDark ? Colors.dark.text : Colors.light.text;
  const bgColor = isDark ? Colors.dark.background : Colors.light.background;
  const cardBg = isDark ? '#1E1E1E' : '#FFFFFF';
  const borderColor = isDark ? '#333333' : '#EEEEEE';
  const mutedTextColor = isDark ? '#AAAAAA' : '#666666';

  // Mock order details based on ID
  const orderTotal =
    id === 'ORD-001'
      ? 1250000
      : id === 'ORD-002'
        ? 450000
        : 850000;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
    >
      {/* Order information */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: cardBg,
            borderColor,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={[styles.label, { color: mutedTextColor }]}>
            Order ID
          </Text>

          <Text
            style={[
              styles.value,
              {
                color: textColor,
                fontWeight: 'bold',
              },
            ]}
          >
            {id}
          </Text>
        </View>

        <View style={styles.headerRow}>
          <Text style={[styles.label, { color: mutedTextColor }]}>
            Order Date
          </Text>

          <Text style={[styles.value, { color: textColor }]}>
            2023-11-05 14:30
          </Text>
        </View>

        <View style={styles.headerRow}>
          <Text style={[styles.label, { color: mutedTextColor }]}>
            Status
          </Text>

          <Text
            style={[
              styles.value,
              {
                color: '#2196F3',
                fontWeight: '600',
              },
            ]}
          >
            Processing
          </Text>
        </View>
      </View>

      {/* Shipping Address */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: cardBg,
            borderColor,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Shipping Address
        </Text>

        <Text
          style={[
            styles.text,
            {
              color: textColor,
              fontWeight: '500',
            },
          ]}
        >
          John Doe
        </Text>

        <Text style={[styles.text, { color: mutedTextColor }]}>
          0901234567
        </Text>

        <Text style={[styles.text, { color: mutedTextColor }]}>
          123 ABC Street, Ward X, District Y, HCMC
        </Text>
      </View>

      {/* Products */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: cardBg,
            borderColor,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Products ({id === 'ORD-001' ? 3 : 1})
        </Text>

        {/* Product 1 */}
        <View
          style={[
            styles.itemRow,
            {
              borderBottomColor: borderColor,
            },
          ]}
        >
          <View style={styles.itemInfo}>
            <Text style={[styles.itemName, { color: textColor }]}>
              Basic T-shirt (Size L, Black)
            </Text>

            <Text style={[styles.itemQty, { color: mutedTextColor }]}>
              x1
            </Text>
          </View>

          <Text style={[styles.itemPrice, { color: textColor }]}>
            150.000 VND
          </Text>
        </View>

        {/* Product 2 */}
        {id === 'ORD-001' && (
          <View
            style={[
              styles.itemRow,
              {
                borderBottomColor: borderColor,
              },
            ]}
          >
            <View style={styles.itemInfo}>
              <Text style={[styles.itemName, { color: textColor }]}>
                Sports Sneakers (Size 42)
              </Text>

              <Text style={[styles.itemQty, { color: mutedTextColor }]}>
                x1
              </Text>
            </View>

            <Text style={[styles.itemPrice, { color: textColor }]}>
              1.100.000 VND
            </Text>
          </View>
        )}
      </View>

      {/* Summary */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: cardBg,
            borderColor,
            marginBottom: 40,
          },
        ]}
      >
        <View style={styles.summaryRow}>
          <Text style={[styles.label, { color: mutedTextColor }]}>
            Subtotal
          </Text>

          <Text style={[styles.value, { color: textColor }]}>
            {(orderTotal - 30000).toLocaleString('en-US')} VND
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.label, { color: mutedTextColor }]}>
            Shipping fee
          </Text>

          <Text style={[styles.value, { color: textColor }]}>
            30.000 VND
          </Text>
        </View>

        <View
          style={[
            styles.summaryRow,
            {
              borderTopWidth: 1,
              borderTopColor: borderColor,
              paddingTop: 12,
              marginTop: 4,
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              {
                color: textColor,
                fontWeight: 'bold',
                fontSize: 16,
              },
            ]}
          >
            Total
          </Text>

          <Text
            style={[
              styles.totalValue,
              {
                color: '#E53935',
              },
            ]}
          >
            {orderTotal.toLocaleString('en-US')} VND
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  section: {
    padding: 16,
    marginBottom: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
  },

  value: {
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  text: {
    fontSize: 14,
    marginBottom: 6,
    lineHeight: 20,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },

  itemInfo: {
    flex: 1,
    paddingRight: 12,
  },

  itemName: {
    fontSize: 14,
    marginBottom: 4,
    lineHeight: 20,
  },

  itemQty: {
    fontSize: 14,
  },

  itemPrice: {
    fontSize: 14,
    fontWeight: '500',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});