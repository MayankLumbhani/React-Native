import { View, Text, Button } from "react-native";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function NotificationScreen() {
  const handleNotification = async () => {
    const permission = await Notifications.requestPermissionsAsync();

    if (!permission.granted) {
      return;
    }

    await Notifications.scheduleNotificationAsync({
        content : {
            title : "Mayank",
            body : "Notification from Mayank"
        },
        trigger : {
            type : "timeInterval",
            seconds : 10,
            repeats :false
        }
    })
    
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "pink",
      }}
    >
      <Text>Notification Class</Text>

      <Button title="Get Notification" onPress={handleNotification} />
    </View>
  );
}