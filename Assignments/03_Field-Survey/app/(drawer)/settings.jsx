import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import AppHeader from '../../components/AppHeader';
import { APP_CONFIG } from '../../constants/appConfig';

export default function SettingsScreen() {
    return (
        <View style={styles.container}>
            <AppHeader title="Settings & About" showDrawer />

            <ScrollView contentContainerStyle={styles.content}>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>About App</Text>
                    <Text style={styles.desc}>
                        This application is designed to capture smart field surveys and site inspections efficiently offline.
                    </Text>

                    <View style={styles.row}>
                        <Text style={styles.label}>Application Name</Text>
                        <Text style={styles.value}>{APP_CONFIG.projectName}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Version</Text>
                        <Text style={styles.value}>v{APP_CONFIG.appVersion}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Developer</Text>

                    <View style={styles.row}>
                        <Text style={styles.label}>Name</Text>
                        <Text style={styles.value}>{APP_CONFIG.studentName}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Roll No.</Text>
                        <Text style={styles.value}>{APP_CONFIG.rollNumber}</Text>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6'
    },
    content: {
        padding: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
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
    desc: {
        fontSize: 15,
        color: '#4B5563',
        lineHeight: 22,
        marginBottom: 24,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    label: {
        fontSize: 15,
        color: '#6B7280',
        flex: 1,
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
        flex: 2,
        textAlign: 'right',
    }
});
