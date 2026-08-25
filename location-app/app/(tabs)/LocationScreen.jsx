import { View, Button, StyleSheet, Alert } from "react-native"
import * as Location from "expo-location";

export default function LocationScreen(){

    const handleLocationPermission = async () => {
        const result = await Location.requestForegroundPermissionsAsync();
        console.log(result);
    }

    const handleGetCurrentLocation = async () => {

        const result = await Location.requestForegroundPermissionsAsync();

        if(!result.granted){
        Alert.alert("Success", "Permission Denied");
     }

     console.log(result)

     const res = await Location.getCurrentPositionAsync({
        accuracy : Location.Accuracy.Low,
     });
     console.log("res =", res);

    }

    

    return(

        <View style = {styles.container} >

            <Button title="Get Current Location" onPress={handleGetCurrentLocation} />

            <Button title="Request Permission" onPress={handleLocationPermission} />

        </View>

    )

}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : "center",
        alignItems : "center",
        backgroundColor : "teal",
    },
})