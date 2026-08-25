import { useState } from "react";
import { View, Text, Button, FlatList, StyleSheet, TextInput, Linking  } from "react-native";
import * as Contacts from "expo-contacts";
import * as Clipboard from "expo-clipboard";

export default function Contact6(){

    const [contactData, setContactData] = useState([]);
    const [search, setSearch] = useState("");

    
    const getContacts = async () => {

        const contact = await Contacts.getContactsAsync({
            sort : 
                Contacts.SortTypes.FirstName,
        });

        setContactData(contact.data);

    }

    const searchContact = contactData.filter((item)=>
        String(item.name || "").toLowerCase().includes(search.toLowerCase()) ||
        String(item.phoneNumbers?.[0]?.number || "").toLowerCase().includes(search.toLowerCase()) 

    );

    const handleCall = (item) => {
        Clipboard.setStringAsync(item.phoneNumbers?.[0]?.number)
        Linking.openURL(`tel:${item.phoneNumbers?.[0]?.number}`)
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Contact Screen</Text>

            <View style={styles.buttonContainer}>
                <Button 
                    title="get contact" 
                    onPress={getContacts} 
                />
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Search contact...."
                placeholderTextColor="#777E8B"
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={searchContact}
                keyExtractor={(item)=>item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                renderItem={({item})=>(
                    <View style={styles.contactCard}>
                        <Text style={styles.contactName}>{item.name}</Text>
                        <Text style={styles.contactNumber}>{item.phoneNumbers?.[0]?.number || "NO phoone number"}</Text>
                        <Button title="📞" onPress={handleCall} />
                    </View>
                )}
             />

        </View>
    )

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0F1115",
        paddingHorizontal: 20,
        paddingTop: 60,
    },

    title: {
        color: "#FFFFFF",
        fontSize: 30,
        fontWeight: "700",
        marginBottom: 24,
        textAlign: "center",
        letterSpacing: 0.3,
    },

    buttonContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        overflow: "hidden",
        marginBottom: 18,
    },

    searchInput: {
        height: 52,
        backgroundColor: "#181B21",
        borderWidth: 1,
        borderColor: "#292E37",
        borderRadius: 13,
        paddingHorizontal: 16,
        color: "#FFFFFF",
        fontSize: 16,
        marginBottom: 18,
    },

    listContainer: {
        paddingBottom: 25,
    },

    contactCard: {
        backgroundColor: "#181B21",
        paddingVertical: 17,
        paddingHorizontal: 18,
        marginBottom: 11,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#272B33",
    },

    contactName: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "600",
        marginBottom: 6,
    },

    contactNumber: {
        color: "#9299A6",
        fontSize: 14,
        fontWeight: "400",
    },

});