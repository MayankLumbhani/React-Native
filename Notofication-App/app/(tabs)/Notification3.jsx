import { View, Text, Button } from "react-native";
import * as Notification from "expo-notification"

export default function NotificationScreen3(){

    return(
        <View style = {{ flex : 1, justifyContent : "center", alignItems : "center", backgroundColor : "yellow" }}>
            <Text>Notification</Text>
            <Button title="send notification" />
        </View>
    )

}