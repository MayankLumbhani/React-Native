import { View, Text, Button, Pressable } from "react-native";
import { Directory, File, Paths } from "expo-file-system";
import { useState } from "react";

export default function FileSystem3 () {

    const [ data, setData ] = useState("");

    const fileDir = new Directory(Paths.document, "directory");

    const newFile = new File(fileDir, "file.txt");

    const handleReadData = () => {
        if(!fileDir.exists){
            fileDir.create({
                idempotent : true,
                intermediates : true,
            });
        }
        if(!newFile.exists){
            newFile.create();
        }
        newFile.write("Hey!")
    };

    const handleGetData = async () => {
        if(!newFile.exists){
            alert("File does not exist");
            return;
        }
        const res = await newFile.text();
        console.log(res);
        setData(res);
    }

    return(
        <View style={{ flex : 1, justifyContent : "center", alignItems : "center" }}>
            <Text>Expo File System</Text>

            <Pressable onPress={handleReadData} style = {{ height : 50, width : 50, paddingBottom : 50 }}>
                <Text>Read Data</Text>
            </Pressable>

            <Pressable onPress={handleGetData} style = {{ height : 50, width : 50 }}>
                <Text>Get Data</Text>
            </Pressable>

            <Text>{data}</Text>

        </View>
    )

}