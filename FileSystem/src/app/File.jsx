// import { Paths, Files, Directory } from "expo-file-system";
// import { Pressable, View, Text, StyleSheet } from "react-native";

// export default function FileSystem(){

//     const handleFileSystem = () => {

//         console.log("Path : ", Paths.document);

//         const imageFolder = new Directory(Paths.document, "images");
//         console.log("ImageFolder : ", imageFolder);

//         imageFolder.create();
//         console.log("Image Folder again : ",imageFolder);

//         // const profileImage = new File(imageFolder, "profile.jpg");
//         // console.log(profileImage);

//     }

//     return(
//         <View style={styles.container}>
//             <Text style={styles.title}>React Native Class</Text>
//             <Pressable onPress={handleFileSystem} style={styles.button}>
//                 <Text style={styles.buttonText}>Get file path</Text>
//             </Pressable>
//         </View>
//     )

// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#FFFFFF",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     title: {
//         fontSize: 22,
//         fontWeight: "bold",
//         color: "#000000",
//         marginBottom: 20,
//     },
//     button: {
//         backgroundColor: "#007AFF",
//         paddingVertical: 12,
//         paddingHorizontal: 24,
//         borderRadius: 8,
//     },
//     buttonText: {
//         color: "#FFFFFF",
//         fontSize: 16,
//         fontWeight: "600",
//     },
// });




// import { View, Text, Pressable, StyleSheet } from "react-native";
// import { File, Paths, Directory } from "expo-file-system";

// export default function FileSystem() {

//     const handleFileSystem = () => {

//         console.log("Path DOcument : ",Paths.document);;

//         const imageDir = new Directory(Paths.document, "images");
        
//         imageDir.create();
//         console.log("Image Folder",imageDir);

//         const thumbnailFile = new File(imageDir, "thumbnail.jpg");
//         console.log("Thumbnail uri : ",thumbnailFile.uri);
// 1
//     }

//     return(

//         <View style = {styles.container}>

//             <Text style = {styles.title}>Expo File System</Text>

//             <Pressable onPress={handleFileSystem} style = {styles.button}>
//                 <Text style = {styles.buttonText}>Get File Path</Text>
//             </Pressable>

//         </View>

//     )

// }


// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#FFFFFF",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     title: {
//         fontSize: 22,
//         fontWeight: "bold",
//         color: "#000000",
//         marginBottom: 20,
//     },
//     button: {
//         backgroundColor: "#007AFF",
//         paddingVertical: 12,
//         paddingHorizontal: 24,
//         borderRadius: 8,
//     },
//     buttonText: {
//         color: "#FFFFFF",
//         fontSize: 16,
//         fontWeight: "600",
//     },
// });







import { View, Text, Pressable } from "react-native";
import { File, Paths,  Directory } from "expo-file-system";

export default function FileSystem() {

    const handleFileSystem = async () => {

        const fileData = new File(Paths.document, "notes.txt");

        if(!fileData.exists) {
            fileData.create();
        }

        const student = {
            name : "Mayank",
            age : 18,
            course : "react-native"
        }

        const jsonData = JSON.stringify(student);
        console.log("data type of jsondata : ",typeof jsonData);
        console.log("jsonData : ", jsonData);

        console.log(" ");

        fileData.write(jsonData);

        const res = await fileData.text();
        const data = JSON.parse(res);

        console.log("data type : ", typeof data);

        console.log("FileData : ",data)

    }

    return(
        <View style={{flex : 1, justifyContent : "center", alignItems : "center", backgroundColor : "white"}}>
            <Text>File System</Text>
            <Pressable onPress={handleFileSystem}>
                <Text>Click here</Text>
            </Pressable>
        </View>
    )
    
}

