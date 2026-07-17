import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";

const ClipboardScreen = () => {
  const [textToCopy, setTextToCopy] = useState("");
  const [pastedText, setPastedText] = useState("");

  const copyToClipboard = async () => {
    if (!textToCopy.trim()) {
      Alert.alert("Type Something", "Write something to copy.");
      return;
    }

    await Clipboard.setStringAsync(textToCopy);
    Alert.alert("Copied", "Text has been copied to the clipboard.");
  };

  const pasteFromClipboard = async () => {
    const copiedText = await Clipboard.getStringAsync();

    if (copiedText) {
      setPastedText(copiedText);
    } else {
      Alert.alert("Clipboard Empty", "There is no text in the clipboard.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clipboard Demo</Text>

      <TextInput
        style={styles.input}
        placeholder="Type something to copy"
        value={textToCopy}
        onChangeText={setTextToCopy}
      />

      <Pressable style={styles.button} onPress={copyToClipboard}>
        <Text style={styles.buttonText}>Copy Text</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.pasteButton]}
        onPress={pasteFromClipboard}
      >
        <Text style={styles.buttonText}>Paste Text</Text>
      </Pressable>

      {pastedText ? (
        <View style={styles.outputContainer}>
          <Text style={styles.outputTitle}>Pasted Text</Text>
          <Text style={styles.outputText}>{pastedText}</Text>
        </View>
      ) : null}
    </View>
  );
};

export default ClipboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },

  pasteButton: {
    backgroundColor: "#34C759",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },

  outputContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  outputTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },

  outputText: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },
});