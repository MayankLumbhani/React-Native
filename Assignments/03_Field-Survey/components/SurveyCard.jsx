import React from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PRIORITY_COLORS = {
    Low: '#22C55E',
    Medium: '#F59E0B',
    High: '#EF4444',
};

export default function SurveyCard({
    survey,
    onPress,
    onDelete,
}) {
    const priorityColor = PRIORITY_COLORS[survey.priority] || '#6B7280';
    const formattedDate = survey.date
        ? new Date(survey.date).toLocaleDateString()
        : '—';

    return (
        <Pressable
            style={({ pressed }) => [
                styles.card,
                pressed && styles.pressed,
            ]}
            onPress={onPress}
        >
            <View style={styles.cardHeader}>
                <View style={[styles.badge, { backgroundColor: priorityColor }]}>
                    <Text style={styles.badgeText}>{survey.priority}</Text>
                </View>
                {onDelete && (
                    <Pressable
                        style={styles.deleteBtn}
                        onPress={(e) => {
                            e.stopPropagation();
                            onDelete();
                        }}
                    >
                        <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </Pressable>
                )}
            </View>

            <View style={styles.cardBody}>
                {survey.photoUri ? (
                    <Image source={{ uri: survey.photoUri }} style={styles.thumbnail} />
                ) : (
                    <View style={[styles.thumbnail, styles.placeholderThumb]}>
                        <Text style={styles.placeholderText}>📋</Text>
                    </View>
                )}

                <View style={styles.info}>
                    <Text style={styles.siteName} numberOfLines={1}>
                        {survey.siteName}
                    </Text>
                    <Text style={styles.clientName} numberOfLines={1}>
                        {survey.clientName}
                    </Text>
                    <Text style={styles.date}>{formattedDate}</Text>
                </View>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 14,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
    },
    pressed: {
        opacity: 0.8,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardBody: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    thumbnail: {
        width: 50,
        height: 50,
        borderRadius: 10,
        marginRight: 12,
    },
    placeholderThumb: {
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 22,
    },
    info: {
        flex: 1,
    },
    siteName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    clientName: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 2,
    },
    date: {
        fontSize: 12,
        color: '#9CA3AF',
        marginTop: 2,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '700',
    },
    deleteBtn: {
        padding: 6,
        backgroundColor: '#FEE2E2',
        borderRadius: 8,
    }
});
