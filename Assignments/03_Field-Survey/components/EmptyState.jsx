import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EmptyState({
    icon = 'file-tray-outline',
    message,
    ctaLabel,
    onCtaPress,
}) {
    return (
        <View style={styles.container}>
            <Ionicons name={icon} size={56} color="#D1D5DB" />
            <Text style={styles.message}>{message}</Text>
            {ctaLabel && onCtaPress && (
                <Pressable style={styles.button} onPress={onCtaPress}>
                    <Text style={styles.buttonText}>{ctaLabel}</Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    message: {
        fontSize: 16,
        color: '#9CA3AF',
        marginTop: 12,
        textAlign: 'center',
    },
    button: {
        marginTop: 16,
        backgroundColor: '#2563EB',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    },
});
