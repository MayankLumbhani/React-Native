import { StyleSheet, View, Text, Button, Image } from "react-native";
import { CameraView, useCameraPermissions, useMicrophonePermissions } from "expo-camera"
import { useState, useRef } from "react";
import Slider from "@react-native-community/slider"
import { useVideoPlayer, videoView } from "expo-video"
 
export default function CamScreen(){

    const [permission, requestPermission] = useCameraPermissions();
    const [audioPermission, requestAudioPermission] = useMicrophonePermissions();
    const [flip, setFlip] = useState("back");
    const [flash, setFlash] = useState("on");
    const [photo, setPhoto] = useState(null);
    const [tourch, setTourch] = useState(false);
    const [zoom, setZoom] = useState(0);
    const [video, setVideo] = useState(null);

    const cameraRef = useRef(null);
    const videoRef = useRef(null);

    const player = useVideoPlayer(video)

    if(!permission || !audioPermission){
        return(
            <View>
                <Text>Camera/audio Pemission is loading....</Text>
            </View>
        )
    }
    
    if(!permission.granted || !audioPermission.granted){
        return(
            <View>
                <Text>Resuesting Camera Permission</Text>
                <Button title="grant camera Permission" onPress={requestPermission} />
                <Text>Requesting Audio Permission</Text>
                <Button title="grant audio permission" onPress={requestAudioPermission} />
            </View>
        )
    }

    const handleCaptureImage =async()=>{
        const result = await cameraRef.current.takePictureAsync();
        setPhoto(result.uri);
    }

    return(
        <View style = { styles.container }>
            <CameraView  style = {styles.camera} ref={cameraRef} facing= {flip} flash={flash} enableTorch = {tourch} zoom={zoom} />
            { photo && <Image source = {{uri : photo}}  style={styles.img}  /> }
            <Slider minimumValue = {0} maximumValue = {1} value = {zoom} onValueChange = {setZoom} />
            <Button title="Flip camera" onPress={()=>{setFlip((prev)=>(prev == "front") ? "back" : "front")}} />
            <Button title="Flesh on/off" onPress={()=>{setFlash((prev)=>(prev == "on") ? "off" : "on")}} />
            <Button title="tourch" onPress={()=>setTourch(!tourch)} />
            <Button title="Capture image" onPress={handleCaptureImage} />
        </View>
    )

}

const styles = StyleSheet.create({
    container : {
        flex : 1,
    },
    camera : {
        flex : 1,
    },
    img : {
        flex : 1,
        height : 200,
        width: 300
    }
})  
