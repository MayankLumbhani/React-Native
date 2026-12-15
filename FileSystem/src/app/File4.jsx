import { View, Text, Button } from "react-native";
import { Directory, File, Paths } from "expo-file-system";
import { useState } from "react";

export default function File4(){

    const [progress, setProgress] = useState(0);

    const handleDownload = async () => {

        try{
            const url = "https://share.google/pjtOuCM9OEtBEm7xb";
            const destination = new Directory(Paths.cache, "download4");

            destination.create({
                idempotent : true,
                intermediates : true
            });

            const res = await File.downloadFileAsync(url, destination,  {
                idempotent : true,
                onProgress:({bytesWritten, totalBytes})=>{
                    if(totalBytes > 0){
                        const calc = (bytesWritten/totalBytes)*100;
                        setProgress(calc);
                    }

                }
            });

            console.log(res.uri);

        }
        catch(err){
            console.log(err);
        }

    }

    return(
        <View style = {{flex : 1, justifyContent : "center", backgroundColor : "white", padding : 15}}>
            <Text>React Native Expo File System</Text>
            <Text>{Math.round(progress)}%</Text>
            <Button title = "Download File" onPress = {handleDownload}></Button>
        </View>
    )

}
