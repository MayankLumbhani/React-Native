import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Alert,
} from "react-native";

import * as LocalAuth from "expo-local-authentication";
import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";

export default function Auth() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const handleAuth = async () => {
    const res = await LocalAuth.hasHardwareAsync();
    console.log("Biometric hardware:", res);

    const types =
      await LocalAuth
        .supportedAuthenticationTypesAsync();

    console.log(types);

  };

  const handleLogin = async () => {
    if (username === "admin" && password === "123") {
      await SecureStore.setItemAsync("token", "abc123");
      await SecureStore.setItemAsync("biometric", "true");

      console.log("login is working..")

      Alert.alert("Success", "Login Success");
    } else {
      Alert.alert("Failed", "Login Failed");
    }
  };

  const handleBioLogin = async () => {
    const token = await SecureStore.getItemAsync("token");
    const biometric = await SecureStore.getItemAsync("biometric");

    if (!token || biometric !== "true") {
      Alert.alert(
        "Login Required",
        "Please login first with username and password"
      );
      return;
    }

    const hasHardware = await LocalAuth.hasHardwareAsync();

    if (!hasHardware) {
      Alert.alert("Error", "Biometric hardware is not available");
      return;
    }

    const isEnrolled = await LocalAuth.isEnrolledAsync();

    if (!isEnrolled) {
      Alert.alert("Error", "No biometric is enrolled on this device");
      return;
    }

    const res = await LocalAuth.authenticateAsync({
      promptMessage: "Login with biometric",
    });

    if (res.success) {
      router.replace("/");
    } else {
      Alert.alert("Failed", "Authentication failed");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "teal",
      }}
    >
      <Text>Auth Class</Text>

      <TextInput
        placeholder="Enter username..."
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter password..."
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button title="Check Biometric" onPress={handleAuth} />

      <View style={{ height: 20 }} />

      <Button title="Login" onPress={handleLogin} />

      <View style={{ height: 20 }} />

      <Button title="Biometric Login" onPress={handleBioLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "white",
    width: 250,
    padding: 10,
    margin: 5,
  },
});

