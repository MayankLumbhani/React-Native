import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { router } from "expo-router"

export default function Student() {

    const students = [
        { id: 1, name: "Mayank" },
        { id: 2, name: "Mohit" },
        { id: 3, name: "Bhavik" }
    ]

    return (

        <View style={styles.container}>

            <FlatList

                data={students}
                renderItem={({ item }) => (
                    <Text style={styles.name} >{item.name}</Text>
                )}
                keyExtractor={(item) => item.id.toString()}

            />

            <View style={styles.btn}>
                <Button
                    title="Click here to go back"
                    onPress={() => router.push("/HomeScreen")}
                />
            </View>

        </View>

    )

}

const styles = StyleSheet.create({

    container:{
        flex:1,
        backgroundColor:"#F5F7FA",
        padding:20
    },

    name:{
        color:"#222",
        fontSize:18,
        backgroundColor:"#fff",
        padding:15,
        marginBottom:15,
        borderRadius:10,
        elevation:3,
        borderWidth:1,
        borderColor:"#E5E7EB"
    },

    btn:{
        marginTop:20
    }

})