import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Deterministic color from name
function hashColor(str) {
    const COLORS = [
        '#EF4444', '#F59E0B', '#10B981', '#3B82F6',
        '#8B5CF6', '#EC4899', '#14B8A6', '#F97316',
        '#6366F1', '#06B6D4',
    ];
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return COLORS[Math.abs(hash) % COLORS.length];
}

export default function ContactAvatar({ name, size = 44 }) {
    const initial = (name || '?').charAt(0).toUpperCase();
    const bg = hashColor(name || 'default');

    return (
        <View
            style={[
                styles.circle,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: bg,
                },
            ]}
        >
            <Text style={[styles.initial, { fontSize: size * 0.42 }]}>
                {initial}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    circle: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    initial: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});
