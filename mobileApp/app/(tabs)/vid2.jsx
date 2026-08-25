import { CameraView, useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import { useRef, useState } from "react";
import { Button, View } from "react-native";
import { useVideoPlayer, VideoView } from 'expo-video';

export default function cameraScreen(){

    const videoRef = useRef(null);

    const [cameraPermission, requestPermission] = useCameraPermissions();

    const [audioPermission, requestAudioPermission] = useMicrophonePermissions();

    const [video, setVide] = useState(null);

    const player = useVideoPlayer(video);
    console.log(player);

    if(!cameraPermission || !audioPermission){
        return <View />
    }

    if(!cameraPermission.granted || !audioPermission.granted){
        return(
            <View style = {{ margin : 20 }}>
                <Button title="Grant Camera Permission" onPress={requestPermission} />
                <View style= {{height : 20}} />

                <Button title="Grant Microphone Permission" onPress={requestAudioPermission} />
            </View>
        )
    }

    const handleStartRecording = async () =>{

        const result = await videoRef.current.recordAsync();

        console.log(result);

        setVideo(result.uri)

    }

    const handleStopRecording = async () => {

        await videoRef.current.stopRecording();

    }

    return(
        <View style = {{flex : 1, padding : 50}} >

            <CameraView style = {{flex : 1}} ref={videoRef} mode="video" />

            <Button title="start recording" onPress={handleStartRecording} />

            <Button title="Stop recording"  onPress={handleStopRecording} />

            {video && <VideoView player={player} 
            style={{height : 200, width : '100%'}}
             />}

        </View>
    )
    
}