import React, { useRef, useState } from 'react'
import { Text, StyleSheet, View, Button, Image } from 'react-native'
import { CameraView, useCameraPermissions } from "expo-camera"
import Slider from "@react-native-community/slider"

export default function CameraScreen() {

    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);
    const [facing, setFacing] = useState("back");
    const [zoom, setZoom] = useState(0);
    const [photo, setPhoto] = useState(null);
    const [flashSwitch, setFlashSwitch] = useState("off");

    if (!permission?.granted) {
        return (
            <View style={styles.per}>
                <Button title="Grant Permission" onPress={requestPermission} />
            </View>
        )
    }

    const handleClickPicture = async () => {
        const result = await cameraRef?.current?.takePictureAsync();
        console.log(result);
        if (result) {
            setPhoto(result.uri)
        }
    }

    return (

        <View style={styles.container} >

            <Text>Camera Demo class</Text>

            <CameraView style={styles.camera} ref={cameraRef} flash={flashSwitch} facing={facing} zoom={zoom} enableTorch={true} mirror={true} />

            <Slider minimumValue={0} maximumValue={1} value={zoom} onValueChange={setZoom} />

            <Button onPress={() => setFlashSwitch(flashSwitch === "on" ? "off" : "on")} title='flash on/off' />

            <Button title='Flip Camera' onPress={() => setFacing(facing === "back" ? "front" : "back")} />

            <Button title='click picture' onPress={handleClickPicture} />
            {photo && <Image source={{ uri: photo }}
                style={{ height: 200, width: 200 }}
            />}

        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    per: {
        flex: 1,
        margin: 50
    },
    camera: {
        flex: 1
    }
})

