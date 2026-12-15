import { View, Text, Button } from "react-native";
import * as Notification from "expo-notifications";
import { useState } from "react";

Notification.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true
    })
})

export default function NotificationScreen() {

    const [notId, setNotId] = useState(null);

    const handleNotification = async () => {

        const permission = await Notification.requestPermissionsAsync();

        if (!permission.granted) return;

        const id = await Notification.scheduleNotificationAsync({
            content: {
                title: "Notification Scheduled",
                body: "this is demo notification from mayank"
            },
            trigger: {
                type: Notification.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds: 5,
                repeats :true,
            }
        })
        console.log(`id : ${id}`);
        setNotId(id);

    }

    const handleCancleNotification = async () => {
        await Notification.cancelAllScheduledNotificationsAsync(notId);
        console.log("cancleddddd")
    }

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "pink"
            }}
        >

            <Text>Notification</Text>

            <Button title="Schedule notification" onPress={handleNotification} />
            <Button title="Cancle notification" onPress={handleCancleNotification} />

        </View>
    )

}
