import React, { useState } from "react";
import * as ExpoContacts from "expo-contacts";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const Contacts = () => {

    const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    try {
      console.log("Button clicked");

      const { status } = await ExpoContacts.requestPermissionsAsync();
      console.log("Permission:", status);

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Please allow contact permission.");
        return;
      }

      const { data } = await ExpoContacts.getContactsAsync({
        fields: [
          ExpoContacts.Fields.PhoneNumbers,
          ExpoContacts.Fields.Emails,
          ExpoContacts.Fields.Addresses,
          ExpoContacts.Fields.Birthday,
          ExpoContacts.Fields.Image,
        ],
      });

      console.log("Contacts:", data);

      Alert.alert("Success", `Found ${data.length} contacts`);

      setContacts(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Unable to load contacts.");
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={getContacts}>
        <Text style={styles.buttonText}>Load Contacts</Text>
      </Pressable>

      <FlatList
        data={contacts}
        keyExtractor={(item, index) => item.id ?? index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name ?? "Unknown Contact"}
            </Text>

            <Text>
              📞 {item.phoneNumbers?.[0]?.number ?? "Not Available"}
            </Text>

            <Text>
              📧 {item.emails?.[0]?.email ?? "Not Available"}
            </Text>

            <Text>
              📍 {item.addresses?.[0]?.street ?? "Not Available"}
            </Text>

            <Text>
              🎂{" "}
              {item.birthday
                ? `${item.birthday.day}/${item.birthday.month}/${item.birthday.year ?? ""}`
                : "Not Available"}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Press "Load Contacts" to fetch contacts.
          </Text>
        }
      />
    </View>
  );
};

export default Contacts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },

  button: {
    backgroundColor: "#007AFF",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  card: {
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});