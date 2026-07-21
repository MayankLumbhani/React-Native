import { View, Text, ScrollView, StyleSheet } from 'react-native';
import AppHeader from '../../../components/AppHeader';
import QuickActionCard from '../../../components/QuickActionCard';
import SurveyCard from '../../../components/SurveyCard';
import EmptyState from '../../../components/EmptyState';
import { useSurvey } from '../../../context/SurveyContext';
import { APP_CONFIG } from '../../../constants/appConfig';
import { router } from 'expo-router';

export default function Dashboard() {
    const { surveys } = useSurvey();

    const today = new Date().toISOString().split('T')[0];
    const todayCount = surveys.filter(
        (s) => s.date && s.date.startsWith(today),
    ).length;

    const recentSurveys = surveys.slice(0, 3);

    return (
        <View style={styles.container}>
            <AppHeader title="Smart Field Survey" showDrawer />

            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <Text style={styles.welcome}>Welcome 👋</Text>
                <Text style={styles.subtitle}>{APP_CONFIG.studentName}</Text>

                {/* Today's Survey Count */}
                <View style={styles.countCard}>
                    <Text style={styles.countLabel}>Today{"'"}s Surveys</Text>
                    <Text style={styles.countNumber}>{todayCount}</Text>
                </View>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.actionGrid}>
                    <QuickActionCard
                        title="New Survey"
                        icon="add-circle"
                        color="#2563EB"
                        onPress={() => router.push('/(drawer)/(tabs)/new-survey')}
                    />
                    <QuickActionCard
                        title="Camera"
                        icon="camera"
                        color="#7C3AED"
                        onPress={() => router.push('/(drawer)/camera')}
                    />
                    <QuickActionCard
                        title="Location"
                        icon="location"
                        color="#059669"
                        onPress={() => router.push('/(drawer)/location')}
                    />
                    <QuickActionCard
                        title="Contacts"
                        icon="people"
                        color="#D97706"
                        onPress={() => router.push('/(drawer)/contacts')}
                    />
                </View>

                {/* Recent Surveys */}
                <Text style={styles.sectionTitle}>Recent Surveys</Text>
                {recentSurveys.length > 0 ? (
                    recentSurveys.map((survey) => (
                        <SurveyCard
                            key={survey.id}
                            survey={survey}
                            onPress={() => router.push(`/survey/${survey.id}`)}
                        />
                    ))
                ) : (
                    <EmptyState
                        icon="document-text-outline"
                        message="No surveys yet"
                        ctaLabel="Create Survey"
                        onCtaPress={() => router.push('/(drawer)/(tabs)/new-survey')}
                    />
                )}
            </ScrollView>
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
        paddingBottom: 30,
    },
    welcome: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#111827',
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        marginBottom: 20,
    },
    countCard: {
        backgroundColor: '#2563EB',
        padding: 20,
        borderRadius: 16,
        marginBottom: 24,
        alignItems: 'center',
    },
    countLabel: {
        color: '#DBEAFE',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    countNumber: {
        color: '#FFFFFF',
        fontSize: 40,
        fontWeight: 'bold',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    actionGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
});
