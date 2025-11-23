import { useSignIn } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import GoogleSignIn from "@/components/google-sign-in";

export default function SigninPage() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSignInPress = async () => {
    if (!isLoaded) return;
    if (!emailAddress || !password) {
      Alert.alert("Error", "Please fill in all the fields");
      return;
    }

    setIsLoading(true);

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.log(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      console.log(JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="px-6 flex-1">
          <View className="flex-1 justify-center">
            <View className="items-center mb-8">
              <View className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
                <Ionicons name="fitness" size={40} />
              </View>
              <Text className="text-3xl font-bold text-gray-900 mb-2">
                Fit Tracker
              </Text>
              <Text className="text-lg text-gray-600 text-center">
                One stop place to ultimate fitness journey
              </Text>
            </View>

            <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Welcome back
              </Text>

              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Email
                </Text>
                <View className="flex-row items-center bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <Ionicons name="mail-outline" size={20} />
                  <TextInput
                    autoCapitalize="none"
                    value={emailAddress}
                    placeholder="Enter your email"
                    className="flex-1 ml-3 text-gray-900"
                    onChangeText={(emailAddress) =>
                      setEmailAddress(emailAddress)
                    }
                    editable={!isLoading}
                  />
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Password
                </Text>
                <View className="flex-row items-center bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <Ionicons name="lock-closed-outline" size={20} />
                  <TextInput
                    value={password}
                    placeholder="Enter your password"
                    className="flex-1 ml-3 text-gray-900"
                    secureTextEntry
                    onChangeText={(password) => setPassword(password)}
                    editable={!isLoading}
                  />
                </View>
              </View>
            </View>

            <TouchableOpacity
              onPress={onSignInPress}
              disabled={isLoading}
              activeOpacity={0.8}
              className={`rounded-xl py-4 shadow-sm mb-4 ${
                isLoading ? "bg-gray-400" : "bg-blue-600"
              }`}
            >
              <View className="flex-row items-center justify-center">
                {isLoading ? (
                  <Ionicons name="refresh" size={20} color={"white"} />
                ) : (
                  <Ionicons name="log-in-outline" size={20} color={"white"} />
                )}
                <Text className="text-white font-semibold text-lg ml-2">
                  {!isLoading && "Continue"}
                </Text>
              </View>
            </TouchableOpacity>

            <View className="flex-row items-center my-4">
              <View className="flex-1 h-px bg-gray-200" />
              <Text className="px-4 text-gray-500 text-sm">or</Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            <GoogleSignIn />

            <View className="flex-row justify-center items-center mt-4">
              {/* Sign Up Link */}
              <Text className="text-gray-600">Don't have an account? </Text>
              <Link href="/sign-up" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-600 font-semibold">Sign Up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>

          <View className="pb-6">
            <TouchableOpacity
              onPress={async () => {
                await WebBrowser.openBrowserAsync(
                  "https://github.com/dpak1999"
                );
              }}
            >
              <Text className="text-center text-gray-500 text-sm">
                Made with <Ionicons name="heart" color={"red"} /> by{" "}
                <Text className="underline">@dpak1999</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
