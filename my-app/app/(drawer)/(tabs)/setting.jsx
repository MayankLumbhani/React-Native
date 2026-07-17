import React, { useState } from 'react'
import {View, Text,Button,Alert, TextInput, StyleSheet } from "react-native"

const users = [
  { id : '1', name : 'Mayank' },
  { id : '2', name : 'Mohit' },
  { id : '3', name : 'Jigar' },
  { id : '4', name : 'Bhavik' },
]

const setting = () => {

  const [name, setName] = useState("")

  const handlePress=()=>{
    console.log("pressed")
    Alert.alert("Success","Button Pressed")
  }
  return (
    <View style = {styles.container}>
      <Text>Write Something</Text>
      <TextInput placeholder='Enter your name' value = {name} onChange={setName} />
      <Text>Name  : {name}</Text>
    </View>
  )
}

export default setting

const styles = StyleSheet.create({
  container : {
    flex : 1,
    justifyContent : "center",
    backgroundColor : "#fff"
  }
})