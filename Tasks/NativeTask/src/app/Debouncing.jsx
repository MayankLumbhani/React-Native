import { useEffect, useState } from "react";
import { View, Text, TextInput } from "react-native";

export default function Debouncing() {

    const [search, setSearch] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            console.log("API call : ", search);
        }, 1000);
        return () => {
            clearTimeout(timer);
        };
    }, [search])



    return (

        <View>

            <Text>Debouncing</Text>
            
            <TextInput
                value={search}
                onChangeText={setSearch}
            />
            <Text>{search}</Text>
        </View>
    )
}