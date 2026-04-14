import "../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

// Ensure the splash doesn't auto-hide before we decide.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    Quicksand: require("../assets/fonts/Quicksand-Regular.ttf"),
  });

  // Fallback so the app doesn't get stuck on a blank screen forever
  // if a font load hangs for some reason on a specific device.
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 8000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded || timedOut) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, timedOut, error]);

  if (!fontsLoaded && !timedOut) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
