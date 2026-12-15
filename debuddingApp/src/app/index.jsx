import { useState, useEffect } from "react";
import { View, Text, Button , FlatList, TextInput} from "react-native";

export default function Counter() {

  const [data, setData] = useState({});

  const handleSubmit = (data) => {

  console.log("data is here",data);

}

  return (

    <View style = {{ flex : 1, backgroundColor : "white", justifyContent : "center", alignItems : "center" }}>
      <Text>Enter id</Text>
      <TextInput value={data.id} placeholder="enter id" onChangeText={(text) => setData({...data, id : text})} style = {{ borderColor : "black", borderRadius : 5 }} />
      <Text>Enter Name</Text>
      <TextInput value={data.name} placeholder="enter name" onChangeText={(text) => setData({...data,name : text})} />
      <Text>Enter Email</Text>
      <TextInput value={data.email} placeholder="enter email" onChangeText={(text) => setData({...data,email : text})} />
      <Button title="Submit" onPress={() => handleSubmit(data)} />
    </View>

  )
}