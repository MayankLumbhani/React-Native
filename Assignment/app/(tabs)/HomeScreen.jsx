import { View, Text, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Welcome to Student Management App</Text>

            <View style={styles.btn}>
                <Button
                    title="Click here to enter student screen"
                    onPress={() => router.push("/Student")}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    txtClr : {
        flex: 1,
        backgroundColor: "#F5F7FA",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },

    title:{
        fontSize:28,
        fontWeight:"bold",
        color:"#1E3A8A",
        marginBottom:30,
        textAlign:"center"
    },

    btn:{
        width:"90%"
    }
})