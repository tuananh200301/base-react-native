import React from 'react';
import { StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { EvilIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const theme = useTheme();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const listAction = [
    {
      icon: <EvilIcons name='user' size={30} color={theme.text} />,
      text: 'My Account',
      route: '/my-account',
    },
    {
      icon: <EvilIcons name='location' size={30} color={theme.text} />,
      text: 'Delivery Address',
      route: '/delivery-address',
    },
    {
      icon: <EvilIcons name='gear' size={30} color={theme.text} />,
      text: 'Setting',
      route: '/settings',
    },
    {
      icon: <EvilIcons name='question' size={30} color={theme.text} />,
      text: 'Help Center',
      route: '/help-center',
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Profile</ThemedText>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarText}>
            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
          </ThemedText>
        </View>
        <ThemedText style={styles.name}>{user?.fullName || 'User'}</ThemedText>
        <ThemedText style={styles.email}>{user?.email || 'email@example.com'}</ThemedText>
      </View>

      {listAction.map((item, index) => (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.background }]}
          key={index}
          onPress={() => 'route' in item && item.route ? router.push(item.route as any) : undefined}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            {item.icon}
            <ThemedText style={styles.actionButtonText}>{item.text}</ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.text} />
        </TouchableOpacity>
      ))}
      <View style={styles.actionsSection}>
        <TouchableOpacity style={styles.actionButtonLogout} onPress={handleLogout}>
          <ThemedText style={styles.actionButtonText}>Logout</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#0a7ea4',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoSection: {
    alignItems: 'center',
    padding: 32,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#666',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  actionsSection: {
    padding: 24,
  },
  actionButton: {
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
    marginHorizontal: 24,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
  },
  actionButtonLogout: {
    backgroundColor: '#ffebee',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonTextLogout: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
