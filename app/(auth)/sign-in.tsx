import { router } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  return (
    <SafeAreaView className="flex-1 bg-orange-200">
      <View className="flex-1 justify-center px-6">
        <Text className="text-3xl font-quicksand text-slate-900 mb-6">Sign In</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#64748b"
          className="bg-white rounded-xl px-4 py-3 mb-4 text-slate-900"
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#64748b"
          className="bg-white rounded-xl px-4 py-3 mb-5 text-slate-900"
          secureTextEntry
        />

        <Pressable className="bg-slate-900 rounded-xl py-3 mb-4">
          {({ pressed }) => (
            <Text
              style={{ opacity: pressed ? 0.6 : 1 }}
              className="text-white text-center text-lg font-quicksand"
            >
              Submit
            </Text>
          )}
        </Pressable>

        <Pressable onPress={() => router.push("/sign-up")}>
          <Text className="text-primary text-center font-quicksand">
            Go to Sign Up
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

