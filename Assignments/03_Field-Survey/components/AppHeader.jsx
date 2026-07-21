import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';

export default function AppHeader({
    title,
    showDrawer = false,
    showBack = false,
}) {
    const navigation = useNavigation();

    const handleDrawerToggle = () => {
        navigation.dispatch(DrawerActions.toggleDrawer());
    };

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                {showDrawer && (
                    <Pressable onPress={handleDrawerToggle} style={styles.iconBtn}>
                        <Ionicons name="menu" size={26} color="#FFFFFF" />
                    </Pressable>
                )}

                {showBack && (
                    <Pressable onPress={() => router.back()} style={styles.iconBtn}>
                        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                    </Pressable>
                )}

                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>

                <View style={styles.rightSpace} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#2563EB',
        paddingTop: Platform.OS === 'android' ? 40 : 50,
        paddingBottom: 16,
        paddingHorizontal: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBtn: {
        padding: 4,
        marginRight: 12,
    },
    title: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
    },
    rightSpace: {
        width: 34,
    },
});
