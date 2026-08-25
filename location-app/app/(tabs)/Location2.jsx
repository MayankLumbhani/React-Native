import { Button, View, StyleSheet } from "react-native";
import * as Location from "expo-location";

export default function App(){

    const requestPermission = async () => {
        const permission = await Location.requestForegroundPermissionsAsync();
        console.log(permission)
    }

    return(
        <View style = {styles.container} >
            <Button title="Request Permission" onPress={requestPermission} />
        </View>
    )

}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent: "center",
        alignItems: "center",

    },
    
})