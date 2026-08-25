import { View, Text, Button, StyleSheet, FlatList } from "react-native";
import * as Contacts from "expo-contacts";
import { useEffect, useState } from "react";


export default function Contact() {

    const [contactData, setContactData] =useState([]);

    useEffect(() => {

        const checkPermission = async () => {

            const permission = await Contacts.getPermissionsAsync();

            if (permission.granted) {
                console.log("Permission already granted");
                return;
            }

            const result = await Contacts.requestPermissionsAsync();

            if (result.granted) {
                console.log("Permission granted");
            } else {
                console.log("Permission denied");
            }
        };

        checkPermission();

    }, []);

    const getContacts = async () => {

        const contact = await Contacts.getContactsAsync();
        console.log(contact);

        setContactData(contact.data);

    }

    return (
        <View style={styles.container}>

            <Text style={styles.heading}>
                Contact Screen
            </Text>
 
            <View style={styles.buttonContainer}>
                <Button
                    title="Get contacts"
                    onPress={getContacts}
                />
            </View>

            <FlatList 
                data = {contactData}
                keyExtractor={(item)=>item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({item})=>(
                    <View style={styles.contactCard}>
                        <Text style={styles.contactName}>
                            {item.name}
                        </Text>
                    </View>
                )}
             />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0F172A",
        paddingTop: 60,
        paddingHorizontal: 20,
    },

    heading: {
        color: "#F8FAFC",
        fontSize: 28,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 25,
    },

    buttonContainer: {
        marginBottom: 20,
        borderRadius: 12,
        overflow: "hidden",
    },

    listContainer: {
        paddingBottom: 20,
    },

    contactCard: {
        backgroundColor: "#1E293B",
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginBottom: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#334155",
    },

    contactName: {
        color: "#F8FAFC",
        fontSize: 17,
        fontWeight: "500",
    },

});