import React, { useCallback, useEffect } from "react";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { useSSO } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { View, Platform, TouchableOpacity, Text } from "react-native";
import { Fontisto } from "@expo/vector-icons";

export const useWarmUpBrowser = () => {
  useEffect(() => {
    if (Platform.OS !== "android") return;
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
};

WebBrowser.maybeCompleteAuthSession();

export default function GoogleSignIn() {
  useWarmUpBrowser();
  const router = useRouter();

  const { startSSOFlow } = useSSO();

  const onPress = useCallback(async () => {
    try {
      const redirectUrl = AuthSession.makeRedirectUri({
        scheme: "fit-tracker",
      });

      const { createdSessionId, setActive, signIn, signUp } =
        await startSSOFlow({
          strategy: "oauth_google",
          redirectUrl,
        });

      console.log("Google OAuth result:", {
        createdSessionId,
        setActive,
        signIn,
        signUp,
      });

      if (createdSessionId) {
        await setActive!({ session: createdSessionId });
        console.log("Session set successfully, redirecting to home...");
        router.replace("/");
      } else {
        console.log("No session created from Google OAuth");
      }
    } catch (err) {
      console.error("Google OAuth error:", JSON.stringify(err, null, 2));
    }
  }, [router, startSSOFlow]);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white border-2 border-gray-200 rounded-xl py-4 shadow-sm"
      activeOpacity={0.8}
    >
      <View className="flex-row items-center justify-center">
        <Fontisto name="google" size={20} />
        <Text className="text-gray-900 font-semibold text-lg ml-3">
          Continue with Google
        </Text>
      </View>
    </TouchableOpacity>
  );
}
