import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { loginUser } from "../../api/auth.api.js"
import { saveToken } from "../../utils/token.js";

export default function login(){

    const [email, setEmail] = useState("");
    const [ password, setPassword ] = useState("");

    const handleLogin = async () => {

        console.log({email, password})
        const data = await loginUser({
            email,
            password
        })
        console.log(data);

        await saveToken(data.token);

        console.log("Token savedd");

        
    }

    return(
        <View style={styles.container}>

            <Text style={styles.title}>Welcome Back</Text>

            <Text style={styles.subtitle}>
                Login to your account
            </Text>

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
                style={styles.loginButton}
                onPress={handleLogin}
            >
                <Text style={styles.loginButtonText}>Login</Text>
            </Pressable>

            <Pressable
                style={styles.registerButton}
                onPress={() => router.push("/register")}
            >
                <Text style={styles.registerText}>
                    Don't have an account?{" "}
                    <Text style={styles.registerTextBold}>Register</Text>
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

    loginButton: {
        height: 52,
        borderRadius: 12,
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },

    loginButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    registerButton: {
        alignItems: "center",
        marginTop: 24,
    },

    registerText: {
        fontSize: 14,
        color: "#777",
    },

    registerTextBold: {
        color: "#111",
        fontWeight: "600",
    },

});
