import { View, Button, Text } from "react-native";
import { Directory, Paths, File } from "expo-file-system";

export default function download3() {

    async function handleDownload() {


        try {

            const url = "https://samplelib.com/mp4/sample-5s.mp4";

            const folder = new Directory(Paths.document, "download");
            folder.create({
                idempotent : true,
                intermediates : true,
            });



            const destination = new File(folder, "sample-image.jpg");

            const file = await File.downloadFileAsync(url, destination, { idempotent : true });

            console.log("Download successfully");
            console.log("File URI : ", file.uri);



        }
        catch (error) {
            console.log("Error Message : ", error.message);
        }

    }

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" }}>
            <Text>File System</Text>
            
            <Button title="download" onPress={handleDownload} />



        </View>
    )

}
