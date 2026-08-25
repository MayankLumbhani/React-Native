import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native'
import React, { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncStorageScreen = () => {
    const [name, setName] = useState("");
    const [savedData, setSavedData] = useState("");

    const handleSaveData = async () => {
        const checkName = name.trim()

        if (checkName == "") {
            Alert.alert("Warning", "Please provide the username");
            return;
        }

        try {
            await AsyncStorage.setItem("username", checkName);
            setSavedData(checkName);
        }
        catch (err) {
            console.log(err);
        }
    }

    const handleGetData = async () => {
        try {
            const value = await AsyncStorage.getItem("username");

            if (value !== null) {
                setSavedData(value.trim());
            }
        } catch (err) {
            console.log(err);
        }
    }

    const handleRemoveData = async () => {
        await AsyncStorage.removeItem("username");
        setSavedData("");
        setName("");
    }

    useEffect(() => {
        handleGetData();
    }, []);

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <Text style={styles.title}>Async Storage</Text>
                <Text style={styles.subtitle}>
                    Store and retrieve data locally
                </Text>

                <TextInput
                    placeholder="Enter your name"
                    placeholderTextColor="#94A3B8"
                    value={name}
                    onChangeText={setName}
                    style={styles.input}
                />

                <View style={styles.dataBox}>
                    <Text style={styles.dataTitle}>Saved Data</Text>
                    <Text style={styles.savedData}>
                        {savedData || "No data found"}
                    </Text>
                </View>

                <Pressable
                    onPress={handleSaveData}
                    style={({ pressed }) => [
                        styles.button,
                        styles.saveBtn,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.btnText}>Save Data</Text>
                </Pressable>

                <Pressable
                    onPress={handleGetData}
                    style={({ pressed }) => [
                        styles.button,
                        styles.getBtn,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.btnText}>Get Data</Text>
                </Pressable>

                <Pressable
                    onPress={handleRemoveData}
                    style={({ pressed }) => [
                        styles.button,
                        styles.removeBtn,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.btnText}>Remove Data</Text>
                </Pressable>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0F172A",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },

    card: {
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: 28,
        padding: 25,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.18,
        shadowRadius: 20,
        elevation: 15,
    },

    title: {
        fontSize: 30,
        fontWeight: "800",
        color: "#0F172A",
        textAlign: "center",
        letterSpacing: 0.5,
    },

    subtitle: {
        textAlign: "center",
        color: "#64748B",
        fontSize: 15,
        marginTop: 6,
        marginBottom: 30,
    },

    input: {
        height: 58,
        backgroundColor: "#F8FAFC",
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        paddingHorizontal: 18,
        fontSize: 16,
        color: "#0F172A",
        marginBottom: 22,
    },

    dataBox: {
        backgroundColor: "#EEF4FF",
        borderRadius: 18,
        padding: 18,
        marginBottom: 26,
        borderLeftWidth: 5,
        borderLeftColor: "#2563EB",
    },

    dataTitle: {
        fontSize: 13,
        color: "#64748B",
        marginBottom: 6,
        textTransform: "uppercase",
        fontWeight: "700",
    },

    savedData: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1E3A8A",
    },

    button: {
        height: 56,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 14,
        elevation: 6,
    },

    saveBtn: {
        backgroundColor: "#10B981",
    },

    getBtn: {
        backgroundColor: "#2563EB",
    },

    removeBtn: {
        backgroundColor: "#EF4444",
    },

    btnText: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "700",
        letterSpacing: 0.5,
    },

    pressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },

});

export default AsyncStorageScreen;