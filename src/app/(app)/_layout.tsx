import { useAuth } from "@clerk/clerk-expo";
import { Stack } from "expo-router";

export default function Layout() {
  const { isLoaded, isSignedIn, userId, sessionId, getToken } = useAuth();

  console.log({ isSignedIn });

  return (
    <Stack>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!isSignedIn}></Stack.Protected>
    </Stack>
  );
}
