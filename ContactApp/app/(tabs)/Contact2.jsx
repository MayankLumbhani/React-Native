import {
    StyleSheet,
    Text,
    View,
    FlatList,
    TextInput,
} from 'react-native';

import React, { useEffect, useState } from 'react';
import * as Contacts from 'expo-contacts';

export default function ContactsScreen() {

    const [contactPermission, setContactPermission] = useState(null);
    const [contactData, setContactData] = useState([]);
    const [search, setSearch] = useState("");

    const handlePermission = async () => {

        const per = await Contacts.requestPermissionsAsync();

        console.log(per);
        setContactPermission(per);

        if (per.status === 'granted') {
            getContacts();
        }
    };

    const getContacts = async () => {

        const { data } = await Contacts.getContactsAsync();

        console.log(data);
        setContactData(data);
    };

    const searchData = contactData.filter((ele)=>{
        const name = ele.name?.toLowerCase() || "";
        const phone = ele.phoneNumbers?.[0]?.number || "";

        return(
            name.includes(search.toLowerCase()) ||
            phone.includes(search.toLowerCase())
        );

    })

    useEffect(() => {
        handlePermission();
    }, []);

    return (
        <View style={styles.container}>
            <Text>total contacts : {contactData.length }</Text>
            <TextInput placeholder='search cntacts' value={search} onChangeText={setSearch} />
            <FlatList
                data={searchData}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.contactCard}>

                        <Text style={styles.name}>
                            {item.name}
                        </Text>
                        <Text style={styles.phone}>
                            {item.phoneNumbers?.[0]?.number || "No phone number"}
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
        padding: 20,
        backgroundColor: '#f5f5f5',
    },

    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },

    permission: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 15,
    },

    contactCard: {
        backgroundColor: 'white',
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
    },

    name: {
        fontSize: 18,
        fontWeight: '500',
    },

});