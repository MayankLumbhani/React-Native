import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: "Home",
        }}
      />
      <Drawer.Screen
        name="setting"
        options={{
          title: "Settings",
        }}
      />
    </Drawer>
  );
}