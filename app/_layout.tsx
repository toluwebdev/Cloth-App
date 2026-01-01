import { Stack } from "expo-router";
import "./global.css";
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} initialRouteName="screens">
      <Stack.Screen name="screens" />
      
      <Stack.Screen name="index" />
    </Stack>
  );
}
