import {
    StyleSheet,
    Text,
    View,
    FlatList
} from "react-native";

import React, { useEffect, useState } from 'react';
import * as Contacts from 'expo-contacts';

export default function Cont() {

    const [contactPermission, setContactPermission] = useState(null);
    const [contactData, setContactData] = useState([]);

    const handlePermission = async () => {

        const per = await Contacts.requestPermissionsAsync();

        console.log(per);
        setContactPermission(per);

        if (per.status == 'granted') {
            getContacts();
        }

    }

    const getContacts = async () => {

        const { data } = await Contacts.getContactsAsync();
        console.log(data);
        setContactData(data)

    }

    useEffect(() => {
        handlePermission();
    }, []);

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                My Contacts
            </Text>

            <Text style={styles.totalContacts}>
                Total Contacts: {contactData.length}
            </Text>

            <FlatList
                data={contactData}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <View style={styles.contactCard}>

                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>
                                {item.name ? item.name.charAt(0).toUpperCase() : "?"}
                            </Text>
                        </View>

                        <View style={styles.contactInfo}>
                            <Text style={styles.name}>
                                {item.name}
                            </Text>
                        </View>

                    </View>
                )}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        paddingHorizontal: 16,
        paddingTop: 50,
    },

    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 6,
    },

    totalContacts: {
        fontSize: 16,
        color: "#6B7280",
        marginBottom: 20,
    },

    listContainer: {
        paddingBottom: 20,
    },

    contactCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 15,
        marginBottom: 12,
        borderRadius: 14,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,

        elevation: 3,
    },

    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#E5E7EB",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    avatarText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#374151",
    },

    contactInfo: {
        flex: 1,
    },

    name: {
        fontSize: 17,
        fontWeight: "600",
        color: "#111827",
    },

});