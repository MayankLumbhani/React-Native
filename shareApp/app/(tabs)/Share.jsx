import React from "react";
import { View, Button, Share, Text } from "react-native";

export default function ShareScreen() {

    const handleShare = async () => {
        const result = await Share.share({
            message: "Hello from my React Native application!",
        })
        if(result.action === Share.sharedAction){
            console.log("Content shared")
        }
    }

    return(
        <View style = {{flex : 1}}>
            <Text>Share Feature</Text>
            <Button title="share" onPress={handleShare} />
        </View>
    )

}