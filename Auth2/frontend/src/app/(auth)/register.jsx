import { Link, router } from "expo-router"
import { useState } from "react"
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native"
import { registerUser } from "../../api/auth.api.js";

export default function Register() {

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        const data = await registerUser({
            userName,
            email,
            password
        });
        console.log(data);
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
                Register to get started
            </Text>

            <TextInput 
                style={styles.input}
                placeholder="Username"
                placeholderTextColor="#999"
                value={userName}
                onChangeText={setUserName}
            />

            <TextInput 
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput 
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                // secureTextEntry
            />

            <Pressable
                style={styles.registerButton}
                onPress={handleRegister}
            >
                <Text style={styles.registerButtonText}>Register</Text>
            </Pressable>

            <Pressable
                style={styles.loginButton}
                onPress={() => router.back()}
            >
                <Text style={styles.loginText}>
                    Already have an account? <Text style={styles.loginTextBold}>Login</Text>
                </Text>
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        backgroundColor: "#fff",
    },

    title: {
        fontSize: 32,
        fontWeight: "700",
        color: "#111",
        marginBottom: 8,
    },

    subtitle: {
        fontSize: 16,
        color: "#777",
        marginBottom: 32,
    },

    input: {
        height: 52,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: "#111",
        marginBottom: 16,
        backgroundColor: "#fafafa",
    },

    registerButton: {
        height: 52,
        borderRadius: 12,
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },

    registerButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    loginButton: {
        alignItems: "center",
        marginTop: 24,
    },

    loginText: {
        fontSize: 14,
        color: "#777",
    },

    loginTextBold: {
        color: "#111",
        fontWeight: "600",
    },
});
