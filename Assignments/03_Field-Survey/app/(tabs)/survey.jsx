import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    View,
    Pressable,
    Text,
    Alert,
} from "react-native";
import AppHeader from "../../components/AppHeader";
import SurveyInput from "../../components/SurveyInput";

export default function Survey() {
    const [siteName, setSiteName] = useState("");
    const [clientName, setClientName] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("");
    const [date, setDate] = useState("");

    const handleSubmit = () => {
        if (
            !siteName ||
            !clientName ||
            !description ||
            !priority ||
            !date
        ) {
            Alert.alert("Validation", "Please fill all required fields.");
            return;
        }

        Alert.alert("Success", "Survey Created Successfully!");
        setSiteName("");
        setClientName("");
        setDescription("");
        setPriority("");
        setDate("");
    };

    return (
        <ScrollView style={styles.container}>
            <AppHeader title="Create Survey" />

            <View style={styles.content}>
                <SurveyInput
                    placeholder="Site Name"
                    value={siteName}
                    onChangeText={setSiteName}
                />

                <SurveyInput
                    placeholder="Client Name"
                    value={clientName}
                    onChangeText={setClientName}
                />

                <SurveyInput
                    placeholder="Description"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                <SurveyInput
                    placeholder="Priority (High / Medium / Low)"
                    value={priority}
                    onChangeText={setPriority}
                />

                <SurveyInput
                    placeholder="Date (DD/MM/YYYY)"
                    value={date}
                    onChangeText={setDate}
                />

                <Pressable style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Create Survey</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
    content: {
        padding: 20,
    },
    button: {
        backgroundColor: "#2563EB",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
});