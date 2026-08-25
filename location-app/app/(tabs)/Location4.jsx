import { View, Text, Button } from 'react-native'
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

export default function Location4(){

    const [permission, setPermission] = useState(null);

    const handlePermission = async() => {
        if(!permission){
            const response = await Location.requestForegroundPermissionsAsync();
            setPermission(response);
        }
        else{
            return;
        }
    }

    useEffect(()=>{
        handlePermission();
    },[]);

    const getCurrentLocation = async () => {
        const curLoc = await Location.getCurrentPositionAsync();
        console.log(curLoc);
    }

    return(
        <View style = {{flex : 1}} >
          <Text>Locationn Screen</Text> 
          <View style = {{ marginTop : 50 }}>
          <Button title='get location' onPress={getCurrentLocation} /> 
          </View>
        </View>
    )

}