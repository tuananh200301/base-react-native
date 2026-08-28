import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { addressService, Address } from '@/services/address';

export default function DeliveryAddressScreen() {
    const themeColors = useTheme();
    const { user } = useAuth();
    const router = useRouter();

    const [addresses, setAddresses] = useState<Address[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Form state
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [addressText, setAddressText] = useState('');
    const [isDefault, setIsDefault] = useState(false);

    useEffect(() => {
        loadAddresses();
    }, []);

    const loadAddresses = async () => {
        try {
            setIsLoading(true);
            const data = await addressService.getAddresses();
            setAddresses(data);
        } catch (error) {
            console.error('Failed to load addresses', error);
            Alert.alert('Error', 'Failed to load addresses. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const openForm = (addr?: Address) => {
        if (addr) {
            setEditingId(addr.id);
            setName(addr.name);
            setPhone(addr.phone);
            setAddressText(addr.address);
            setIsDefault(addr.isDefault);
        } else {
            setEditingId(null);
            setName(user?.name || '');
            setPhone('');
            setAddressText('');
            setIsDefault(addresses.length === 0);
        }
        setIsFormVisible(true);
    };

    const handleSave = async () => {
        if (!name.trim() || !phone.trim() || !addressText.trim()) {
            Alert.alert('Error', 'Please fill in all information.');
            return;
        }

        try {
            setIsSaving(true);
            const data = { name, phone, address: addressText, isDefault };
            
            if (editingId) {
                await addressService.updateAddress(editingId, data);
                Alert.alert('Success', 'Address updated successfully!');
            } else {
                await addressService.createAddress(data);
                Alert.alert('Success', 'Address added successfully!');
            }
            
            await loadAddresses();
            setIsFormVisible(false);
        } catch (error) {
            console.error('Save address error', error);
            Alert.alert('Error', 'Failed to save address. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = (id: string) => {
        Alert.alert('Confirm Delete', 'Are you sure you want to delete this address?', [
            { text: 'Cancel', style: 'cancel' },
            { 
                text: 'Delete', 
                style: 'destructive',
                onPress: async () => {
                    try {
                        setIsLoading(true);
                        await addressService.deleteAddress(id);
                        await loadAddresses();
                    } catch (error) {
                        console.error('Delete error', error);
                        Alert.alert('Error', 'Failed to delete address.');
                        setIsLoading(false);
                    }
                }
            }
        ]);
    };

    return (
        <ThemedView style={[styles.container, { backgroundColor: themeColors.backgroundElement }]}>
            <Stack.Screen 
                options={{ 
                    title: isFormVisible ? (editingId ? 'Edit Address' : 'Add New Address') : 'Delivery Addresses', 
                    headerLeft: isFormVisible ? () => (
                        <TouchableOpacity onPress={() => setIsFormVisible(false)} style={styles.headerBackButton}>
                            <Ionicons name="arrow-back" size={24} color={themeColors.text} />
                        </TouchableOpacity>
                    ) : undefined
                }} 
            />
            
            {isFormVisible ? (
                // FORM VIEW
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.formGroup}>
                        <ThemedText style={styles.label}>Recipient Name</ThemedText>
                        <TextInput
                            style={[styles.input, { backgroundColor: themeColors.background, borderColor: themeColors.backgroundSelected, color: themeColors.text }]}
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter recipient name"
                            placeholderTextColor="#888"
                            editable={!isSaving}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <ThemedText style={styles.label}>Phone Number</ThemedText>
                        <TextInput
                            style={[styles.input, { backgroundColor: themeColors.background, borderColor: themeColors.backgroundSelected, color: themeColors.text }]}
                            value={phone}
                            onChangeText={setPhone}
                            placeholder="Enter phone number"
                            placeholderTextColor="#888"
                            keyboardType="phone-pad"
                            editable={!isSaving}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <ThemedText style={styles.label}>Detailed Address</ThemedText>
                        <TextInput
                            style={[styles.input, styles.textArea, { backgroundColor: themeColors.background, borderColor: themeColors.backgroundSelected, color: themeColors.text }]}
                            value={addressText}
                            onChangeText={setAddressText}
                            placeholder="Enter street name, building, house no."
                            placeholderTextColor="#888"
                            multiline
                            numberOfLines={4}
                            editable={!isSaving}
                        />
                    </View>

                    <TouchableOpacity 
                        style={[styles.checkboxContainer, { borderColor: themeColors.backgroundSelected, backgroundColor: themeColors.background }]}
                        onPress={() => !isSaving && setIsDefault(!isDefault)}
                    >
                        <Ionicons 
                            name={isDefault ? "checkbox" : "square-outline"} 
                            size={24} 
                            color={isDefault ? "#0a7ea4" : themeColors.textSecondary} 
                        />
                        <ThemedText style={styles.checkboxLabel}>Set as Default Address</ThemedText>
                    </TouchableOpacity>

                    <View style={styles.formActions}>
                        <TouchableOpacity 
                            style={[styles.cancelButton, { backgroundColor: themeColors.backgroundSelected }]} 
                            onPress={() => !isSaving && setIsFormVisible(false)}
                        >
                            <ThemedText style={{ color: themeColors.text, fontWeight: 'bold' }}>Cancel</ThemedText>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={isSaving}>
                            {isSaving ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <ThemedText style={styles.saveButtonText}>Save Address</ThemedText>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            ) : (
                // LIST VIEW
                <>
                    {isLoading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#0a7ea4" />
                        </View>
                    ) : (
                        <ScrollView contentContainerStyle={styles.listContent}>
                            {addresses.map((addr) => (
                                <View key={addr.id} style={[styles.addressCard, { backgroundColor: themeColors.background, borderColor: addr.isDefault ? '#0a7ea4' : themeColors.backgroundSelected, borderWidth: addr.isDefault ? 2 : 1 }]}>
                                    <View style={styles.addressHeader}>
                                        <View style={styles.nameRow}>
                                            <ThemedText style={styles.addressName}>{addr.name}</ThemedText>
                                            {addr.isDefault && (
                                                <View style={styles.defaultBadge}>
                                                    <ThemedText style={styles.defaultBadgeText}>Default</ThemedText>
                                                </View>
                                            )}
                                        </View>
                                        <TouchableOpacity onPress={() => openForm(addr)}>
                                            <ThemedText style={styles.editText}>Edit</ThemedText>
                                        </TouchableOpacity>
                                    </View>
                                    
                                    <ThemedText style={[styles.addressPhone, { color: themeColors.textSecondary }]}>{addr.phone}</ThemedText>
                                    <ThemedText style={[styles.addressText, { color: themeColors.textSecondary }]}>{addr.address}</ThemedText>
                                    
                                    {!addr.isDefault && (
                                        <TouchableOpacity 
                                            style={styles.deleteButton}
                                            onPress={() => handleDelete(addr.id)}
                                        >
                                            <Ionicons name="trash-outline" size={18} color="#E53935" />
                                            <ThemedText style={styles.deleteText}>Delete</ThemedText>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ))}

                            {addresses.length === 0 && (
                                <View style={styles.emptyState}>
                                    <Ionicons name="location-outline" size={64} color={themeColors.textSecondary} />
                                    <ThemedText style={[styles.emptyText, { color: themeColors.textSecondary }]}>You don't have any saved addresses.</ThemedText>
                                </View>
                            )}
                        </ScrollView>
                    )}

                    <View style={[styles.footer, { backgroundColor: themeColors.background, borderTopColor: themeColors.backgroundSelected }]}>
                        <TouchableOpacity style={styles.addButton} onPress={() => openForm()} disabled={isLoading}>
                            <Ionicons name="add" size={24} color="#fff" />
                            <ThemedText style={styles.addButtonText}>Add New Address</ThemedText>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerBackButton: {
        marginLeft: 8,
        padding: 4,
    },
    content: {
        padding: 24,
    },
    listContent: {
        padding: 16,
        paddingBottom: 40,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    // --- LIST STYLES ---
    addressCard: {
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    addressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    addressName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    defaultBadge: {
        backgroundColor: '#e1f5fe',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    defaultBadgeText: {
        color: '#0a7ea4',
        fontSize: 12,
        fontWeight: 'bold',
    },
    editText: {
        color: '#0a7ea4',
        fontWeight: '600',
        fontSize: 14,
    },
    addressPhone: {
        fontSize: 14,
        marginBottom: 4,
    },
    addressText: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 12,
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 4,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        width: '100%',
    },
    deleteText: {
        color: '#E53935',
        fontSize: 14,
        fontWeight: '500',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        marginTop: 16,
        textAlign: 'center',
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
    },
    addButton: {
        backgroundColor: '#0a7ea4',
        flexDirection: 'row',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },

    // --- FORM STYLES ---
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
    textArea: {
        height: 100,
        paddingTop: 16,
        textAlignVertical: 'top',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 32,
        gap: 12,
    },
    checkboxLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    formActions: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButton: {
        flex: 2,
        backgroundColor: '#0a7ea4',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#0a7ea4',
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
