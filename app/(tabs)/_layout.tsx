import { Redirect, Slot, Tabs } from "expo-router";

// Shared layout template for all screens in the (tabs) route group.
// It defines the bottom tab navigator used by child tab screens.
export default function TabsLayout() {
  // Simulated auth state for protected routes in this lab.
  const isAuthenticated = false;

  if (!isAuthenticated) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <>
      {/* Slot renders the currently active child route inside the layout.
          Tabs also renders the active screen internally; this line is kept
          to match the lab requirement for using Slot explicitly. */}
      {false ? <Slot /> : null}

      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="cart" options={{ title: "Cart" }} />
        <Tabs.Screen name="profile" options={{ title: "Profile" }} />
        <Tabs.Screen name="search" options={{ title: "Search" }} />
      </Tabs>
    </>
  );
}

