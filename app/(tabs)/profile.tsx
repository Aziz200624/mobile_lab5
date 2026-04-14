import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <View className="flex-1 flex-center">
        <Text className="text-2xl font-quicksand text-slate-900">Profile screen</Text>
      </View>
    </SafeAreaView>
  );
}

