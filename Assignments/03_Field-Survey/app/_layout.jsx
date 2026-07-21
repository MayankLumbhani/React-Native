import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SurveyProvider } from '../context/SurveyContext';

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SurveyProvider>
                <StatusBar style="light" />
                <Stack
                    screenOptions={{
                        headerShown: false,
                        animation: 'slide_from_right',
                    }}
                >
                    <Stack.Screen name="(drawer)" />
                    <Stack.Screen name="survey/[id]" />
                </Stack>
            </SurveyProvider>
        </GestureHandlerRootView>
    );
}
