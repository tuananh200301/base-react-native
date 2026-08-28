import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface Order {
  id: string;
  date: string;
  total: number;
  status: OrderStatus;
  itemsCount: number;
}

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    date: '2023-10-25',
    total: 1250000,
    status: 'delivered',
    itemsCount: 3,
  },
  {
    id: 'ORD-002',
    date: '2023-10-28',
    total: 450000,
    status: 'shipped',
    itemsCount: 1,
  },
  {
    id: 'ORD-003',
    date: '2023-11-02',
    total: 850000,
    status: 'processing',
    itemsCount: 2,
  },
  {
    id: 'ORD-004',
    date: '2023-11-05',
    total: 320000,
    status: 'pending',
    itemsCount: 1,
  },
  {
    id: 'ORD-005',
    date: '2023-10-20',
    total: 150000,
    status: 'cancelled',
    itemsCount: 1,
  }
];

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case 'pending': return '#FF9800'; // Orange
    case 'processing': return '#2196F3'; // Blue
    case 'shipped': return '#9C27B0'; // Purple
    case 'delivered': return '#4CAF50'; // Green
    case 'cancelled': return '#F44336'; // Red
    default: return '#757575';
  }
};

const getStatusText = (status: OrderStatus) => {
  switch (status) {
    case 'pending': return 'Pending';
    case 'processing': return 'Processing';
    case 'shipped': return 'Đang giao';
    case 'delivered': return 'Delivered';
    case 'cancelled': return 'Cancelled';
    default: return status;
  }
};

export default function OrdersScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const textColor = isDark ? Colors.dark.text : Colors.light.text;
  const bgColor = isDark ? Colors.dark.background : Colors.light.background;
  const cardBg = isDark ? '#1E1E1E' : '#FFFFFF';
  const borderColor = isDark ? '#333333' : '#EEEEEE';
  const router = useRouter();

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity 
      style={[styles.orderCard, { backgroundColor: cardBg }]}
      onPress={() => router.push(`/order/${item.id}` as any)}
    >
      <View style={styles.orderHeader}>
        <Text style={[styles.orderId, { color: textColor }]}>{item.id}</Text>
        <Text style={[styles.orderDate, { color: isDark ? '#AAAAAA' : '#666666' }]}>{item.date}</Text>
      </View>
      <View style={styles.orderDetails}>
        <Text style={[styles.itemsCount, { color: isDark ? '#CCCCCC' : '#444444' }]}>
          {item.itemsCount} items
        </Text>
        <Text style={styles.orderTotal}>
          {item.total.toLocaleString('en-US')} VND
        </Text>
      </View>
      <View style={[styles.orderFooter, { borderTopColor: borderColor }]}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusText(item.status)}
          </Text>
        </View>
        <Text style={[styles.detailsText, { color: '#007AFF' }]}>View Details</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.header, { color: textColor }]}>My Orders</Text>
      <FlatList
        data={MOCK_ORDERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={renderOrderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginVertical: 16,
    marginTop: 60,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  orderCard: {
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderDate: {
    fontSize: 14,
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemsCount: {
    fontSize: 14,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E53935',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailsText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
