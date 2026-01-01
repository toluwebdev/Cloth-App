import { router } from "expo-router";
import { Button, Text, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function App() {
  
  return (
    <SafeAreaView className="flex-1 flex-row items-center justify-between  bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Button title="HOME" onPress={()=> router.push("/screens")} />
    </SafeAreaView>
  );
}
