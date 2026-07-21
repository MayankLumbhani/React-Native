import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

const DRAWER_ITEMS = [
    { name: '(tabs)', label: 'Dashboard', icon: 'home' },
    { name: 'camera', label: 'Camera', icon: 'camera' },
    { name: 'contacts', label: 'Contacts', icon: 'people' },
    { name: 'location', label: 'Location', icon: 'location' },
    { name: 'clipboard', label: 'Clipboard', icon: 'clipboard' },
    { name: 'settings', label: 'Settings', icon: 'settings' },
];

export default function DrawerLayout() {
    return (
        <Drawer
            screenOptions={{
                headerShown: false,
                drawerActiveTintColor: '#2563EB',
                drawerInactiveTintColor: '#6B7280',
                drawerLabelStyle: {
                    fontSize: 16,
                    fontWeight: '600',
                },
                drawerStyle: {
                    backgroundColor: '#FFFFFF',
                    width: 280,
                },
            }}
        >
            {DRAWER_ITEMS.map((item) => (
                <Drawer.Screen
                    key={item.name}
                    name={item.name}
                    options={{
                        drawerLabel: item.label,
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name={item.icon} size={size} color={color} />
                        ),
                    }}
                />
            ))}
        </Drawer>
    );
}
