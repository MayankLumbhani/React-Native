import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function QuickActionCard({
    title,
    icon,
    color = '#2563EB',
    onPress,
}) {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.card,
                pressed && styles.pressed,
            ]}
            onPress={onPress}
        >
            <Ionicons name={icon} size={34} color={color} />
            <Text style={styles.title}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        width: '47%',
        paddingVertical: 22,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        marginBottom: 14,
    },
    pressed: {
        opacity: 0.7,
        transform: [{ scale: 0.97 }],
    },
    title: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
    },
});
