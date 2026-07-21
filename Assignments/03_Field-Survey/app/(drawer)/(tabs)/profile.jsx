import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../../../components/AppHeader';
import { APP_CONFIG } from '../../../constants/appConfig';
import { useSurvey } from '../../../context/SurveyContext';
import ContactAvatar from '../../../components/ContactAvatar';

export default function Profile() {
    const { surveys } = useSurvey();

    return (
        <View style={styles.container}>
            <AppHeader title="Student Profile" showDrawer />

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.profileHeader}>
                    <ContactAvatar name={APP_CONFIG.studentName} size={80} />
                    <Text style={styles.name}>{APP_CONFIG.studentName}</Text>
                    <Text style={styles.role}>Survey Assessor</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Academic Details</Text>

                    <View style={styles.row}>
                        <Ionicons name="id-card-outline" size={20} color="#6B7280" />
                        <View style={styles.info}>
                            <Text style={styles.label}>Enrollment / Roll No</Text>
                            <Text style={styles.value}>{APP_CONFIG.rollNumber}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Ionicons name="school-outline" size={20} color="#6B7280" />
                        <View style={styles.info}>
                            <Text style={styles.label}>Course</Text>
                            <Text style={styles.value}>{APP_CONFIG.course}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>App Statistics</Text>

                    <View style={styles.row}>
                        <Ionicons name="document-text-outline" size={20} color="#2563EB" />
                        <View style={styles.info}>
                            <Text style={styles.label}>Total Surveys Submitted</Text>
                            <Text style={[styles.value, { color: '#2563EB', fontSize: 20 }]}>
                                {surveys.length}
                            </Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 10,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginTop: 12,
    },
    role: {
        fontSize: 15,
        color: '#6B7280',
        marginTop: 4,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    info: {
        marginLeft: 16,
    },
    label: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 4,
    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 16,
        marginLeft: 36,
    },
});
