import React, {useRef, useState} from 'react'
import { Text, StyleSheet, View, Button, Image } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'

export default function camera2(){

    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);
    const [photo,setPhoto] = useState(null);
    const [flip, setFlip] = useState('back');

    if(!permission?.granted) {
        return(
            <View>
                <Button title='Grant permission' onPress={requestPermission}/> 
            </View>
        )
    }

    const handleClickPicture  = async () => {
        const result = await cameraRef?.current?.takePictureAsync();
        console.log(result)
        if(result) {
            setPhoto(result.uri)
        }
    }

    return(
        <View style = { styles.container }>
            <Text>Camera App</Text>
            <CameraView style = {styles.cam} ref={cameraRef} facing={flip} />
            <Button title='capture image' onPress={handleClickPicture} />
            <Button title='flip camera' onPress={()=>setFlip( flip == 'front' ? 'back' : 'front' )} />
            
            {
                photo && <Image source={{uri : photo}} style = {styles.photo} />
            }
        </View>
    )

}

const styles = StyleSheet.create({
    cam : {
        flex : 1,
    },
    container : {
        flex : 1
    },
    photo : {
        height : 200,
        width : 200,
   }
}) 
