import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, StyleSheet, TextInput } from "react-native";

export default function FetchAPI(){

    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const LIMIT = 10;

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setDebouncedSearch(search);
        },500);

        return()=>{
            clearTimeout(timer);
        }

    },[search])

    const handleFetch = async() => {

        try{
            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            const productData = await res.json();
            setData(productData);
            console.log("fetched successfully");
        }
        catch(error){
            console.log("Error message : ",error.message);
            return;
        }

    }

    const filterData = data.filter((item)=> (
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    ));


    return(
        <View style = {styles.container}>
            <Text style = {styles.headerTitle}>FetchAPI</Text>
            <Pressable onPress={handleFetch} style = {styles.button}>
                <Text style = {styles.buttonText}>FetchAPI</Text>
            </Pressable>
            <TextInput 
                placeholder="Search Product"
                value={search}
                onChangeText={(text)=>setSearch(text)}
                style={styles.searchInput}
            />
            <FlatList 
                data={filterData}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({item})=>(
                    
                    <View style = {styles.card}>
                        <Text style = {styles.itemTitle}>{item.title}</Text>
                    </View>
                )}
                contentContainerStyle = {styles.listContent}
            />
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        paddingTop: 60,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333333",
        marginBottom: 10,
    },
    button: {
        marginTop: 10,
        marginBottom: 20,
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
    listContent: {
        width: "100%",
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: "#ffffff",
        padding: 16,
        borderRadius: 10,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: "#e0e0e0",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    itemTitle: {
        fontSize: 15,
        color: "#2c3e50",
        fontWeight: "500",
    },
    searchInput: {
        width: "90%",
        height: 40,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 15,
        backgroundColor: "#fff",
    }
});