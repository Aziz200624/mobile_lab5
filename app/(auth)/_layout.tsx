import { Stack } from "expo-router";

// Route groups in parentheses are hidden from URL paths.
// This layout wraps all auth pages under the (auth) group.
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
    </Stack>
  );
}

