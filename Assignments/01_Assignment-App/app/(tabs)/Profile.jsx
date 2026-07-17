import { useState } from "react";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { router } from "expo-router"

export default function Profile() {

    const [name, setName] = useState("Mayank");
    const [course, setCourse] = useState("CSE");
    const [college, setCollege] = useState("CodingGita");

    const [newName, setNewName] = useState("");
    const [newCourse, setNewCourse] = useState("");
    const [newCollege, setNewCollege] = useState("");

    function updateProfile() {

        setName(newName);
        setCourse(newCourse);
        setCollege(newCollege);

        setNewName("");
        setNewCourse("");
        setNewCollege("");

    }



    return (
        <View style={styles.bg}>

            <Text style={styles.profile}>Name : {name}</Text>
            <Text style={styles.profile}>Course : {course}</Text>
            <Text style={styles.profile}>College : {college}</Text>

            <Text style={styles.label}>New Name : </Text>
            <TextInput style={styles.input}
                placeholder="Enter your name"
                value={newName}
                onChangeText={setNewName}
            />

            <Text style={styles.label}>New Course : </Text>
            <TextInput style={styles.input}
                placeholder="Enter your course"
                value={newCourse}
                onChangeText={setNewCourse}
            />

            <Text style={styles.label}>New College : </Text>
            <TextInput style={styles.input}
                placeholder="Enter your name"
                value={newCollege}
                onChangeText={setNewCollege}
            />

            <View style={styles.btn}>
                <Button
                    title="Click here to update your profile"
                    onPress={() => updateProfile()}
                />
            </View>

        </View>
    )

}

const styles = StyleSheet.create({

    bg: {
        flex: 1,
        backgroundColor: "#F4F6F9",
        padding: 20
    },

    profile: {
        fontSize: 18,
        color: "#222",
        marginBottom: 8,
        fontWeight: "600"
    },

    label: {
        marginTop: 15,
        marginBottom: 5,
        fontSize: 15,
        fontWeight: "bold",
        color: "#374151"
    },

    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 8,
        fontSize: 16
    },

    btn: {
        marginTop: 25
    }

})