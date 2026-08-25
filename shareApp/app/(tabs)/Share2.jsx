import React from "react";
import { View, Button, Share, Text } from "react-native";
import * as Sharing from "expo-sharing";
import * as ImagePicker from "expo-image-picker";

export default function ShareScreen() {

    const handleShare = async () => {
        const res = await ImagePicker.launchImageLibraryAsync({
            mediaTypes : ["videos","images", "livePhotos"],
            allowsEditing : false,
            quality : 1,
        });
        console.log(res);

        if(res.canceled){
            return;
        } 
        
        const imageuri  = await Sharing.shareAsync(res.assets[0].uri);
        console.log(imageuri);
    }

    return(
        <View style = {{flex : 1}}>
            <Text>Share Feature</Text>
            <Button title="share" onPress={handleShare} />
        </View>
    )

}