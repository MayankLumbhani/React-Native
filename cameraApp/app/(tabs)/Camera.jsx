import { Button, StyleSheet, Text, View, Image } from "react-native";
import React, { useState, useRef } from "react";

import { CameraView, useCameraPermissions } from "expo-camera";

const Camera = () => {

    const CameraRef = useRef(null);
    const [facing, setFacing] = useState("back");
    const [permission, setPermission] = useCameraPermissions();

    if(!permission.granted){
        <View>
            <Button title="Grant Permission" onPress={setPermission} />
        </View>
    }

    const takePhoto = async()=> {

        const result =await CameraRef.current?.takePictureAsync()

        if(result){
            setPhoto(result.uri)
        }

    }

            return (
            <View style={styles.container}>

                <CameraView ref = {CameraRef} style = {styles.camera} facing = {facing} />

                <Button title="Flip Camera" onPress={()=>setFacing(facing==="back"?"front":"back")} />

                    <Button title="Click Picture" onPress={takePhoto} />

                    {
                        photo && (
                            <Image source = {{uri:photo}} style={{
                                width : 120,
                                height : 120,
                                marginTop : 20
                            }}
                             />
                        )
                    }

            </View>
        )


}

export default Camera