import { useState } from "react";
import { View, Text, Pressable } from "react-native";

export default function Counter(){

    const [count, setCount] = useState(0);

    function incCount(){
        setCount((prev)=>prev+1);
    }

    function decCount(){
        if(count == 0) return;
        setCount((prev)=>prev-1);
    }

    function handleReset(){
        setCount(0);
    }

    return(
        <View style={{flex : 1, backgroundColor:"white", justifyContent:"center", alignItems:"center"}}>
            <Text>COUNTER</Text>
            <Text>{count}</Text>
            <Pressable onPress={incCount}><Text>Increase</Text></Pressable>
            <Pressable onPress={decCount}><Text>Decrease</Text></Pressable>
            <Pressable onPress={handleReset}><Text>Reset</Text></Pressable>
        </View>
    )

}