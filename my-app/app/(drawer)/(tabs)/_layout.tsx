import { Tabs } from 'expo-router';
import { Drawer } from "expo-router/drawer"

export default function DrawerLayout() {

  return (
    <Drawer>
      <Drawer.Screen name="explore" options={{
        title: "Home",
        drawerLabel: "Home"
      }} />

      <Drawer.Screen name="explore" options={{
        title: "Explore",
        drawerLabel: "Explore"
      }} />

    </Drawer>
  )

}
