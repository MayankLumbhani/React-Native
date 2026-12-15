import { View, Text, Button } from "react-native";

import * as LocalAuth from "expo-local-authentication";

import { useState } from "react";

export default function Auth2(){

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    const handleAuth = async () => {
        const res = await LocalAuth.hasHardwareAsync();
        console.log(res);
    }
    
}
