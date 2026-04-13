import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="resorts" />
      <Stack.Screen name="map" />
      <Stack.Screen name="destination" />
      <Stack.Screen name="route" />
    </Stack>
  );
}
