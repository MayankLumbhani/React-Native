import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    Image,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../../components/AppHeader';
import { useSurvey } from '../../context/SurveyContext';

export default function SurveyDetail() {
    const { id } = useLocalSearchParams();
    const { getSurveyById, draftSurvey, addSurvey, setDraftSurvey } = useSurvey();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // If id is 'draft', we are previewing the draft. Else, we are viewing a submitted survey.
    const isDraft = id === 'draft';
    const survey = isDraft
        ? draftSurvey
        : getSurveyById(id);

    if (!survey) {
        return (
            <View style={styles.container}>
                <AppHeader title="Survey Detail" showBack />
                <View style={styles.center}>
                    <Text style={styles.text}>Survey not found or draft is empty.</Text>
                    <Pressable style={styles.btn} onPress={() => router.push('/(drawer)/(tabs)/dashboard')}>
                        <Text style={styles.btnText}>Go to Dashboard</Text>
                    </Pressable>
                </View>
            </View>
        );
    }

    const handleSubmit = async () => {
        if (!survey.siteName || !survey.clientName || !survey.priority) {
            Alert.alert('Incomplete', 'Core survey data is missing. Please edit and complete first.');
            return;
        }

        try {
            setIsSubmitting(true);
            await addSurvey({
                siteName: survey.siteName,
                clientName: survey.clientName,
                description: survey.description || '',
                priority: survey.priority,
                date: survey.date || new Date().toISOString(),
                photoUri: survey.photoUri || null,
                photoCapturedAt: survey.photoCapturedAt || null,
                contactName: survey.contactName || null,
                contactNumber: survey.contactNumber || null,
                latitude: survey.latitude || null,
                longitude: survey.longitude || null,
                accuracy: survey.accuracy || null,
                notes: survey.notes || '',
                status: 'submitted'
            });

            Alert.alert('Success', 'Survey successfully submitted!');
            setDraftSurvey(null); // clear draft
            router.push('/(drawer)/(tabs)/history'); // go to history
        } catch (_e) {
            Alert.alert('Error', 'Failed to save survey.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const getPriorityColor = (priority) => {
        if (priority === 'High') return '#EF4444';
        if (priority === 'Medium') return '#F59E0B';
        if (priority === 'Low') return '#22C55E';
        return '#6B7280';
    };

    return (
        <View style={styles.container}>
            <AppHeader title={isDraft ? 'Review Survey' : 'Survey Details'} showBack />

            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>

                {/* Header section with Badge */}
                <View style={styles.headerSection}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.siteName}>{survey.siteName || 'No Site Name'}</Text>
                        <Text style={styles.clientName}>{survey.clientName || 'No Client Name'}</Text>
                    </View>
                    {survey.priority && (
                        <View style={[styles.badge, { backgroundColor: getPriorityColor(survey.priority) }]}>
                            <Text style={styles.badgeText}>{survey.priority}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.divider} />

                {/* Date and Description */}
                <View style={styles.section}>
                    <Text style={styles.label}>Date</Text>
                    <Text style={styles.value}>
                        {survey.date ? new Date(survey.date).toLocaleDateString() : 'N/A'}
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Description</Text>
                    <Text style={styles.value}>{survey.description || 'No description provided.'}</Text>
                </View>

                <View style={styles.divider} />

                {/* Media section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Photo</Text>
                    {survey.photoUri ? (
                        <View>
                            <Image source={{ uri: survey.photoUri }} style={styles.image} />
                            <Text style={styles.metaText}>
                                Captured: {survey.photoCapturedAt ? new Date(survey.photoCapturedAt).toLocaleString() : 'N/A'}
                            </Text>
                        </View>
                    ) : (
                        <Text style={styles.placeholderText}>No photo captured.</Text>
                    )}
                </View>

                <View style={styles.divider} />

                {/* Location Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Location</Text>
                    {survey.latitude && survey.longitude ? (
                        <View style={styles.locationBox}>
                            <Ionicons name="location" size={20} color="#059669" />
                            <View style={{ marginLeft: 8 }}>
                                <Text style={styles.value}>{survey.latitude}, {survey.longitude}</Text>
                                <Text style={styles.metaText}>
                                    Accuracy: {survey.accuracy ? `± ${survey.accuracy.toFixed(1)} meters` : 'N/A'}
                                </Text>
                            </View>
                        </View>
                    ) : (
                        <Text style={styles.placeholderText}>No location data.</Text>
                    )}
                </View>

                <View style={styles.divider} />

                {/* Contact Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Linked Contact</Text>
                    {survey.contactName ? (
                        <View style={styles.contactBox}>
                            <View style={styles.avatarPlaceholder}>
                                <Text style={styles.avatarText}>{survey.contactName.charAt(0).toUpperCase()}</Text>
                            </View>
                            <View style={{ marginLeft: 12 }}>
                                <Text style={styles.value}>{survey.contactName}</Text>
                                <Text style={styles.metaText}>{survey.contactNumber || 'No number'}</Text>
                            </View>
                        </View>
                    ) : (
                        <Text style={styles.placeholderText}>No contact linked.</Text>
                    )}
                </View>

                <View style={styles.divider} />

                {/* Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Notes</Text>
                    <View style={styles.notesBox}>
                        <Text style={styles.value}>{survey.notes || 'No notes added.'}</Text>
                    </View>
                </View>

            </ScrollView>

            {/* Action Buttons for Drafts */}
            {isDraft && (
                <View style={styles.bottomBar}>
                    <Pressable
                        style={styles.editBtn}
                        onPress={() => router.push('/(drawer)/(tabs)/new-survey')}
                        disabled={isSubmitting}
                    >
                        <Ionicons name="pencil" size={20} color="#374151" style={{ marginRight: 6 }} />
                        <Text style={styles.editBtnText}>Edit</Text>
                    </Pressable>

                    <Pressable
                        style={styles.submitBtn}
                        onPress={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.submitBtnText}>Submit Survey</Text>
                        )}
                    </Pressable>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    scroll: {
        flex: 1,
    },
    content: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        marginTop: 10,
        marginHorizontal: 16,
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 16,
        color: '#6B7280',
        marginBottom: 20,
    },
    btn: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    btnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    headerSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    siteName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    clientName: {
        fontSize: 16,
        color: '#4B5563',
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    badgeText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 16,
    },
    section: {
        marginBottom: 8,
    },
    label: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 4,
    },
    value: {
        fontSize: 15,
        color: '#111827',
        lineHeight: 22,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 10,
    },
    image: {
        width: '100%',
        height: 220,
        borderRadius: 12,
        marginBottom: 8,
        backgroundColor: '#E5E7EB',
    },
    placeholderText: {
        color: '#9CA3AF',
        fontStyle: 'italic',
    },
    metaText: {
        fontSize: 12,
        color: '#6B7280',
    },
    locationBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    contactBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#D97706',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
    notesBox: {
        backgroundColor: '#F9FAFB',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        minHeight: 80,
    },
    bottomBar: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        paddingBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F3F4F6',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    editBtnText: {
        color: '#374151',
        fontWeight: 'bold',
        fontSize: 16,
    },
    submitBtn: {
        flex: 1,
        marginLeft: 16,
        backgroundColor: '#2563EB',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    submitBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
