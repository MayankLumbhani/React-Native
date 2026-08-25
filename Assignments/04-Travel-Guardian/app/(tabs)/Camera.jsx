import { Text, View, Button, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function Camera(){

    const [permission, requestPermission] = useCameraPermissions();

    if(!permission?.granted){
        return(
            <View style = {styles.per}>
                <Button title="Permission Required" onPress={requestPermission} />
            </View>
        )
    }

    return(
        <View style = {styles.container}>
            <CameraView style = {styles.camera} />
            <Text>Camera Screen</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    container : {
        flex : 1
    },
    camera : {
        flex : 1,
        justifyContent : "center",
        alignItems : "center"
    },
    per : {
        flex : 1
    }
})

