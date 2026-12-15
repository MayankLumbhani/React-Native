import { useState } from "react";
import { View, Text, Button, Share, TextInput } from "react-native";

export default function shareScreen3(){

    const [txt, setTxt] = useState("");

    const handleShare = async () => {

        const res = await Share.share({
            message : `${txt}`
        })

    } 

    return(
        <View style = {{flex : 1, justifyContent : "center", alignItems : "center"}}>
            <TextInput value={txt} onChangeText={setTxt} />
            <Button title="share" onPress={handleShare} />
        </View>
    )

}