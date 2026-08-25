import React, {useRef, useState} from 'react'
import { Text, StyleSheet, View, Button, Image } from 'react-native'
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera'

export default function video(){

    const cameraRef = useRef(null);

    const [permission, requestPermission] = useCameraPermissions();
    const [micPermission, reqMicPermission] = useMicrophonePermissions();

    const handleStartRecording = async () => {
        const result = cameraRef?.current?.recordAsync();
    };

    const handleStopRecording = async () => {};

    if(!permission || !micPermission){
        return <View />
    }

    if(!permission.granted || !micPermission.granted){
        return(
            <View>
                <Button title='grant camera permission' onPress={useCameraPermissions} />
                <View style={{height : 20}} />
                <Button title='grant microphone permission' onPress={reqMicPermission} />
            </View>
        )
    }

    return(
        <View>
            <CameraView ref={cameraRef} style = {{flex : 1}} />
            <Button title='start recording' onPress={handleStartRecording} />
            <Button title='stop recording' onPress={handleStopRecording} />
        </View>
    )

}