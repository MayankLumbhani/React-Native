import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import React, { useState } from 'react';

const LoginScreen = () => {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.username}
                placeholder='Enter your username'
                value={userName}
                onChangeText={setUserName}
            />
            <TextInput style={styles.password}
                placeholder='Enter your password'
                value={password}
                onChangeText={setPassword}
            />
            <View style={styles.login} >
                <Button
                    title='Login'
                    onPress={() => router.push('/HomeScreen')}
                />
            </View>
        </View>
    )

}

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 25,
        backgroundColor: '#F5F7FA',
    },

    username: {
        height: 55,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 12,
        paddingHorizontal: 18,
        fontSize: 16,
        color: '#111827',
        marginBottom: 18,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },

    password: {
        height: 55,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 12,
        paddingHorizontal: 18,
        fontSize: 16,
        color: '#111827',
        marginBottom: 30,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },

    login: {
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 5,

        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
    },
});