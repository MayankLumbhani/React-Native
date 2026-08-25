import { View, Button, Text, Image } from 'react-native';
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useRef } from 'react';

export default function cameraScreen() {

    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);
    const [photo, setPhoto] = useState(null);
    const [ flip, setFlip ] = useState('back');

    if (!permission) {
        return (
            <View />
        )
    }

    if (!permission.granted) {
        return (
            <View style={{ flex: 1, margin: 50 }} >
                <Button title='request permission' onPress={requestPermission} />
            </View>
        )
    }

    const handleCaptureImage = async() => {
         const result = await cameraRef.current.takePictureAsync();
         setPhoto(result.uri);
    }



    return (
        <View style = {{ flex : 1 }}>
        <CameraView style={{ flex: 1 }} ref={cameraRef} facing = {flip} />
        <Button title='Flip camera' onPress={()=>{setFlip(flip == 'back' ? 'front' : 'back')}} />
        <Button title='Capture Photo' onPress={handleCaptureImage} />
        {
            photo && <Image source = {{uri : photo}} style={{flex : 1, height : 200, width : 300}} />
        }
        </View>
    )

}