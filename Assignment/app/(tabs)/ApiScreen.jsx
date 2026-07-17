import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";


export default function AiScreen() {

    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((detail) => setData(detail))
    },[])


    return (
        <View style = {styles.bg}>

            <FlatList

                data={data}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({ item }) => (
                    <View style = {styles.block}>
                    <Text style = {styles.heading}>Name : {item.name}</Text>
                    <Text style={styles.text}>Email : {item.email}</Text>
                    <Text style={styles.text}>Phone No. : {item.phone}</Text>
                    </View>
                        
                )}

            />

        </View>
    )

}

const styles = StyleSheet.create({

    bg:{
        flex:1,
        backgroundColor:"#F3F4F6",
        padding:15
    },

    block:{
        backgroundColor:"#fff",
        padding:18,
        marginBottom:15,
        borderRadius:12,
        borderWidth:1,
        borderColor:"#E5E7EB",
        elevation:4,
        shadowColor:"#000",
        shadowOpacity:0.1,
        shadowRadius:5
    },

    heading:{
        fontSize:18,
        fontWeight:"bold",
        color:"#2563EB",
        marginBottom:8
    },

    text:{
        fontSize:15,
        color:"#444",
        marginBottom:5
    }

})