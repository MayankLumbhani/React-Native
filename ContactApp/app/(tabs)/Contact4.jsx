import {
  View,
  Text,
  Button,
  FlatList,
  Image,
  Alert,
  StyleSheet,
} from "react-native";

import * as Contacts from "expo-contacts";
import { useState } from "react";

export default function ContactScreen() {
  const [contacts, setContacts] = useState([]);

  // Get Contacts
  const getContacts = async () => {
    const permission = await Contacts.requestPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Denied",
        "Contact permission is required."
      );

      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [
        Contacts.Fields.PhoneNumbers,
        Contacts.Fields.Image,
      ],
    });

    setContacts(data);
  };

  // Delete Contact
  const handleDeleteContact = (contact) => {
    Alert.alert(
      "Delete Contact",
      `Are you sure you want to delete ${contact.name}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Delete",
          style: "destructive",

          onPress: async () => {
            try {
              await Contacts.removeContactAsync(contact.id);

              // Remove deleted contact from FlatList
              setContacts((previousContacts) =>
                previousContacts.filter(
                  (item) => item.id !== contact.id
                )
              );

              Alert.alert(
                "Success",
                "Contact deleted successfully"
              );
            } catch (error) {
              console.log("DELETE ERROR:", error);

              Alert.alert(
                "Error",
                "Unable to delete contact"
              );
            }
          },
        },
      ]
    );
  };

  // Render Contact
  const renderContact = ({ item }) => {
    const phone =
      item.phoneNumbers?.[0]?.number ||
      "No Phone Number";

    const firstLetter =
      item.name?.charAt(0)?.toUpperCase() || "?";

    return (
      <View style={styles.contactCard}>

        {/* Avatar */}

        {item.imageAvailable && item.image?.uri ? (
          <Image
            source={{ uri: item.image.uri }}
            style={styles.avatar}
          />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarText}>
              {firstLetter}
            </Text>
          </View>
        )}

        {/* Contact Information */}

        <View style={styles.contactInfo}>

          <Text
            style={styles.contactName}
            numberOfLines={1}
          >
            {item.name || "Unknown Name"}
          </Text>

          <Text style={styles.phoneNumber}>
            {phone}
          </Text>

        </View>

        {/* Delete Button */}

        <Button
          title="Delete"
          color="#DC2626"
          onPress={() => handleDeleteContact(item)}
        />

      </View>
    );
  };

  return (
    <View style={styles.container}>

      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Contacts
          </Text>

          <Text style={styles.subtitle}>
            Manage your contacts
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {contacts.length}
          </Text>
        </View>
      </View>

      {/* Get Contacts Button */}

      <View style={styles.buttonWrapper}>
        <Button
          title="Get Contacts"
          onPress={getContacts}
          color="#4F46E5"
        />
      </View>

      {/* Contact List */}

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContact}
        contentContainerStyle={
          contacts.length === 0
            ? styles.emptyContainer
            : styles.listContainer
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>

            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>
                👤
              </Text>
            </View>

            <Text style={styles.emptyTitle}>
              No Contacts
            </Text>

            <Text style={styles.emptySubtitle}>
              Tap "Get Contacts" to load your phone contacts.
            </Text>

          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({

  /* Main Container */

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  /* Header */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.5,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },

  /* Contact Count */

  countBadge: {
    minWidth: 42,
    height: 42,
    paddingHorizontal: 10,
    borderRadius: 21,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  countText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4F46E5",
  },

  /* Get Contacts Button */

  buttonWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
  },

  /* List */

  listContainer: {
    paddingBottom: 30,
  },

  /* Contact Card */

  contactCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFFFFF",

    padding: 14,
    marginBottom: 12,

    borderRadius: 16,

    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,

    elevation: 2,
  },

  /* Avatar */

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },

  avatarFallback: {
    width: 58,
    height: 58,
    borderRadius: 29,

    backgroundColor: "#4F46E5",

    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 23,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  /* Contact Info */

  contactInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },

  contactName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#111827",
  },

  phoneNumber: {
    marginTop: 5,
    fontSize: 14,
    color: "#6B7280",
  },

  /* Empty State */

  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 30,
  },

  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,

    backgroundColor: "#EEF2FF",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 18,
  },

  emptyIconText: {
    fontSize: 34,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  emptySubtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    color: "#6B7280",
  },

});