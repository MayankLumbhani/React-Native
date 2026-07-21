import React, { useEffect, useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
    FlatList,
    TextInput,
    RefreshControl,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import AppHeader from '../../components/AppHeader';
import ContactAvatar from '../../components/ContactAvatar';
import EmptyState from '../../components/EmptyState';
import { useSurvey } from '../../context/SurveyContext';

export default function ContactsScreen() {
    const { draftSurvey, setDraftSurvey } = useSurvey();
    const [contacts, setContacts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [permissionGranted, setPermissionGranted] = useState(null);

    const fetchContacts = async () => {
        try {
            setLoading(true);

            const { status } = await Contacts.requestPermissionsAsync();

            if (status !== 'granted') {
                setPermissionGranted(false);
                Alert.alert('Permission Denied', 'Contacts permission is required.');
                return;
            }

            setPermissionGranted(true);

            const { data } = await Contacts.getContactsAsync({
                fields: [Contacts.Fields.PhoneNumbers],
            });

            // Filter out contacts with no names
            const validContacts = data.filter((c) => c.name);
            // Sort alphabetically
            validContacts.sort((a, b) => a.name.localeCompare(b.name));

            setContacts(validContacts);
        } catch (_error) {
            Alert.alert('Error', 'Unable to fetch contacts.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const filteredContacts = useMemo(() => {
        if (!searchQuery.trim()) return contacts;
        const lower = searchQuery.toLowerCase();
        return contacts.filter((c) => c.name.toLowerCase().includes(lower));
    }, [contacts, searchQuery]);

    const copyNumber = async (number) => {
        await Clipboard.setStringAsync(number);
        Alert.alert('Copied', 'Phone number copied to clipboard.');
    };

    const handleSelectContact = (contact) => {
        const defaultNumber = contact.phoneNumbers?.[0]?.number || '';

        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                contactName: contact.name,
                contactNumber: defaultNumber,
            });
        }
        router.push('/survey/draft');
    };

    const handleSkip = () => {
        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                contactName: null,
                contactNumber: null,
            });
        }
        router.push('/survey/draft');
    };

    const renderItem = ({ item }) => {
        const primaryNumber = item.phoneNumbers?.[0]?.number;

        return (
            <Pressable
                style={styles.contactItem}
                onPress={() => handleSelectContact(item)}
            >
                <ContactAvatar name={item.name} size={46} />

                <View style={styles.contactInfo}>
                    <Text style={styles.contactName} numberOfLines={1}>{item.name}</Text>
                    {primaryNumber ? (
                        <Text style={styles.contactNumber}>{primaryNumber}</Text>
                    ) : (
                        <Text style={styles.noNumber}>No Number</Text>
                    )}
                </View>

                {primaryNumber && (
                    <Pressable
                        style={styles.copyBtn}
                        onPress={() => copyNumber(primaryNumber)}
                    >
                        <Ionicons name="copy-outline" size={20} color="#2563EB" />
                    </Pressable>
                )}
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <AppHeader title="Client Contact" showDrawer />

            {permissionGranted === false ? (
                <View style={styles.center}>
                    <Text style={styles.permissionText}>Permission required to access contacts.</Text>
                    <Pressable style={styles.grantBtn} onPress={fetchContacts}>
                        <Text style={styles.grantBtnText}>Grant Permission</Text>
                    </Pressable>
                </View>
            ) : (
                <>
                    <View style={styles.searchContainer}>
                        <View style={styles.searchBar}>
                            <Ionicons name="search" size={20} color="#9CA3AF" />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search contacts..."
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                placeholderTextColor="#9CA3AF"
                            />
                            {searchQuery.length > 0 && (
                                <Pressable onPress={() => setSearchQuery('')}>
                                    <Ionicons name="close-circle" size={20} color="#9CA3AF" />
                                </Pressable>
                            )}
                        </View>
                        <Text style={styles.contactCount}>
                            {filteredContacts.length} contacts found
                        </Text>
                    </View>

                    <FlatList
                        data={filteredContacts}
                        keyExtractor={(item) => item.id || Math.random().toString()}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContent}
                        refreshControl={
                            <RefreshControl refreshing={loading} onRefresh={fetchContacts} colors={['#2563EB']} />
                        }
                        ListEmptyComponent={
                            !loading ? (
                                <EmptyState
                                    icon="people-circle-outline"
                                    message={searchQuery ? "No contacts match search" : "No contacts found"}
                                />
                            ) : null
                        }
                    />
                </>
            )}

            {/* Skip Button (Bottom bar) */}
            <View style={styles.bottomBar}>
                <Pressable style={styles.skipButtonFull} onPress={handleSkip}>
                    <Text style={styles.skipButtonText}>Skip & Review Survey</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    permissionText: {
        fontSize: 16,
        color: '#4B5563',
        marginBottom: 16,
    },
    grantBtn: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    grantBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    searchContainer: {
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 44,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
        color: '#111827',
    },
    contactCount: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 8,
        fontWeight: '500',
    },
    listContent: {
        paddingBottom: 40,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    contactInfo: {
        flex: 1,
        marginLeft: 16,
    },
    contactName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    contactNumber: {
        fontSize: 14,
        color: '#4B5563',
        marginTop: 2,
    },
    noNumber: {
        fontSize: 14,
        color: '#9CA3AF',
        fontStyle: 'italic',
        marginTop: 2,
    },
    copyBtn: {
        padding: 8,
        backgroundColor: '#EFF6FF',
        borderRadius: 8,
    },
    bottomBar: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        paddingBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    skipButtonFull: {
        backgroundColor: '#E5E7EB',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    skipButtonText: {
        color: '#374151',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
