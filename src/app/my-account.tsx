import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { Stack } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { authService } from '@/services/auth';

export default function MyAccountScreen() {
  const { user, updateUser } = useAuth();
  const theme = useTheme();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const handleSave = async () => {
    console.log("Saving profile...");
    if (!name.trim()) {
      console.log("FEF")
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    try {
      console.log("888")
      const updatedProfile = await authService.updateProfile({ fullName: name, phone: phone });
      updateUser(updatedProfile); // <--- Update the global state here!
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      console.error('Update profile error:', error);
      Alert.alert('Error', 'Failed to update profile.');
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.backgroundElement }]}>
      <Stack.Screen options={{ title: 'My Account Detail', headerBackTitle: 'Profile' }} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>
              {name.charAt(0).toUpperCase() || 'U'}
            </ThemedText>
          </View>
        </View>

        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>Full Name</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isEditing ? theme.background : theme.backgroundElement,
                borderColor: theme.backgroundSelected,
                color: isEditing ? theme.text : theme.textSecondary
              }
            ]}
            value={name}
            onChangeText={setName}
            editable={isEditing}
            placeholder="Enter your name"
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>Email Address</ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected, color: theme.textSecondary }]}
            value={user?.email || ''}
            editable={false} // Email usually cannot be changed here easily
          />
        </View>

        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>Phone Number</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isEditing ? theme.background : theme.backgroundElement,
                borderColor: theme.backgroundSelected,
                color: isEditing ? theme.text : theme.textSecondary
              }
            ]}
            value={phone}
            onChangeText={setPhone}
            editable={isEditing}
            placeholder="Not set"
            placeholderTextColor="#888"
            keyboardType="phone-pad"
          />
        </View>

        {isEditing ? (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <ThemedText style={styles.saveButtonText}>Save Profile</ThemedText>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
            <ThemedText style={styles.editButtonText}>Edit Profile</ThemedText>
          </TouchableOpacity>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  editButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#0a7ea4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
