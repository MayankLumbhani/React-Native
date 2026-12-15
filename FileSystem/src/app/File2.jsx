import { View, Text, Pressable } from "react-native";
import { File, Paths,  Directory } from "expo-file-system";

export default function FileSystem() {

    const handleFileSystem = async () => {

        const fileData = new File(Paths.document, "notes.txt");

        if(!fileData.exists) {
            fileData.create();
        }

        fileData.write("Hello from native class"); 

        const res = await fileData.text();

        console.log("FileData : ",res)

    }

    return(
        <View style={{flex : 1, justifyContent : "center", backgroundColor : "white"}}>
            <Text>File System</Text>
            <Pressable onPress={handleFileSystem}>
                <Text>Click here</Text>
            </Pressable>
        </View>
    )
    
}

