import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="photo"
        options={{
          title: "Preview",
          headerShown: true,
          headerTransparent: true,
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "600",
            fontSize: 18,
          },
        }}
      />
      <Stack.Screen
        name="video"
        options={{
          title: "Preview",
          headerShown: true,
          headerTransparent: true,
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "600",
            fontSize: 18,
          },
        }}
      />
    </Stack>
  );
}
