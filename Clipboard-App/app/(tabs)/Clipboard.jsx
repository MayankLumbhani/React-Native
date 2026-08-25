import { View, Text, Button, TextInput, StyleSheet, Image } from "react-native"
import * as Clipboards from "expo-clipboard"
import { useState } from "react"

export default function Clipboard(){

    const [text, setText] = useState("");
    const [copiedText, setCopiedText] = useState("");
    let uri1 = "https://th.bing.com/th/id/OIP.WdUjooYsGw5I04qYSIKkswHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3";
    const [img, setImg] = useState(null);

    const handleCopy = async () => {
        await Clipboards.setStringAsync(text)
    }

    const handleCopyUri = async () => {
        await Clipboards.setStringAsync(uri)
    }

    const getText = async () => {

        const checkTxt = await Clipboards.hasStringAsync();

        if(checkTxt){
            console.log("Yup, copied txt is available")
            const txt = await Clipboards.getStringAsync();
            setCopiedText(txt);
        }
        else{
            return setCopiedText("No copied text");;
        }
        
    }

    const getUri = async () => {

        const checkTxt = await Clipboards.hasStringAsync();

        if(checkTxt){
            console.log("Yup, copied uri is available")
            uri1 = await Clipboards.getStringAsync();
            
        }
        else{
            return setCopiedText("No copied text");;
        }
        
    }

    const getImg = async () => {
        const res = await Clipboards.getImageAsync({
            format : "png"
        })
        console.log(res);
        setImg(res.data)
    }

    return(
        <View style={styles.container} >
            <Text style={styles.title}>Clipboard</Text>

            <TextInput 
                value={text} 
                onChangeText={setText} 
                placeholder="Enter text to copy"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
            />

            <View style={styles.buttonContainer}>
                <Button 
                    title="Copy Text" 
                    onPress={handleCopy} 
                    color="#2563EB"
                />

                <View style={styles.buttonSpacing} />

                <Button 
                    title="Get copied text" 
                    onPress={getText}
                    color="#111827"
                />

                <View style={styles.buttonContainer}>
                <Button 
                    title="Copy uri" 
                    onPress={handleCopyUri} 
                    color="#2563EB"
                />

                <View style={styles.buttonSpacing} />

                <Button 
                    title="Get copied Uri" 
                    onPress={getUri}
                    color="#111827"
                />

                </View>

                <Button title="get image" onPress={getImg} />



            </View>

            <Text style={styles.copiedLabel}>Copied Text</Text>
            <Text style={styles.copiedText}>{copiedText}</Text>
            <Text style={styles.copiedText}>{uri1}</Text>

            {
                img && (
                    <Image source = {{uri : img}} style = {{ height : 200, width : 200 }} />
                )
            }
            
        </View>
    )

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 25,
    },

    title: {
        fontSize: 32,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 30,
        letterSpacing: 0.5,
    },

    input: {
        width: "100%",
        height: 55,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 14,
        paddingHorizontal: 18,
        fontSize: 16,
        color: "#111827",
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
    },

    buttonContainer: {
        width: "100%",
    },

    buttonSpacing: {
        height: 12,
    },

    copiedLabel: {
        marginTop: 30,
        fontSize: 15,
        fontWeight: "700",
        color: "#6B7280",
        textTransform: "uppercase",
        letterSpacing: 1,
    },

    copiedText: {
        width: "100%",
        minHeight: 55,
        marginTop: 10,
        paddingHorizontal: 18,
        paddingVertical: 16,
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        fontSize: 16,
        color: "#111827",
        textAlign: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.06,
        shadowRadius: 5,
        elevation: 2,
    },

})