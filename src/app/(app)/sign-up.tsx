import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";

export default function SignupPage() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;
    if (!emailAddress || !password) {
      Alert.alert("Error", "Please fill in all the fields");
      return;
    }
    setIsLoading(true);

    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err) {
      console.log(JSON.stringify(err, null, 2));
      Alert.alert("Error", err.errors[0]?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;
    if (!code) {
      Alert.alert("Error", "Please fill in the verification code");
      return;
    }

    setIsLoading(true);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.log(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      console.log(JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  if (pendingVerification) {
    return (
      <SafeAreaView className="flex-1 Ibg-gray-50">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="px-6 flex-1">
            <View className="flex-1 justify-center">
              <View className="flex-1 justify-center">
                <View className="items-center mb-8">
                  <Ionicons name="mail" size={40} />
                  <Text className="text-3xl font-bold text-gray-900 mb-2">
                    Check Your Email
                  </Text>
                  <Text className="text-lg text-gray-600 text-center">
                    We've sent a verification code to{"\n"}
                    {emailAddress}
                  </Text>
                </View>

                <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                  <Text className="text-2xl font-bold ☐ text-gray-900 mb-6 text-center">
                    Enter Verification Code
                  </Text>
                  <View className="mb-6">
                    <Text className="text-sm font-medium text-gray-700 mb-2">
                      Verification Code
                    </Text>

                    <View className="flex-row items-center lbg-gray-50 rounded-xl px-4 py-4 border Iborder-gray-200">
                      <Ionicons name="key-outline" size={20} color="#6B7280" />
                      <TextInput
                        value={code}
                        placeholder="Enter 6-digit code"
                        placeholderTextColor="#9CA3AF"
                        onChangeText={(code) => setCode(code)}
                        className="flex-1 ml-3 □ text-gray-900 text-center text-lg tracking-widest"
                        keyboardType="number-pad"
                        maxLength={6}
                        editable={!isLoading}
                      />
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={onVerifyPress}
                    disabled={isLoading}
                    className={`rounded-xl py-4 shadow-sm mb-4 ${
                      isLoading ? "bg-gray-400" : "bg-green-600"
                    }`}
                    activeOpacity={0.8}
                  >
                    <View className="flex-row items-center justify-center">
                      {isLoading ? (
                        <Ionicons name="refresh" size={20} color="white" />
                      ) : (
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={20}
                          color="white"
                        />
                      )}
                      <Text className="text-white font-semibold text-lg ml-2">
                        {!isLoading && "Verify Email"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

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
                Join Fit Tracker
              </Text>
              <Text className="text-lg text-gray-600 text-center">
                One stop place to ultimate fitness journey
              </Text>
            </View>

            <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Create your account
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
                <Text className="text-xs text-gray-500 mt-1">
                  Password must be atleast 8 characters
                </Text>
              </View>

              <TouchableOpacity
                onPress={onSignUpPress}
                disabled={isLoading}
                activeOpacity={0.8}
                className={`rounded-xl py-4 shadow-sm mb-4 ${
                  isLoading ? "bg-gray-400" : "bg-blue-600"
                }`}
              >
                <View className="flex-row items-center justify-center">
                  {isLoading && (
                    <Ionicons name="refresh" size={20} color={"white"} />
                  )}
                  <Text className="text-white font-semibold text-lg ml-2">
                    {!isLoading && "Create my account"}
                  </Text>
                </View>
              </TouchableOpacity>

              <View className="flex-row justify-center items-center mt-4">
                <Text className="text-gray-600">Already have an account? </Text>
                <Link replace href="/sign-in" asChild>
                  <TouchableOpacity>
                    <Text className="text-blue-600 font-semibold">Sign In</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          </View>
        </View>

        <View className="pb-6">
          <TouchableOpacity
            onPress={async () => {
              await WebBrowser.openBrowserAsync("https://github.com/dpak1999");
            }}
          >
            <Text className="text-center text-gray-500 text-sm">
              Made with <Ionicons name="heart" color={"red"} /> by{" "}
              <Text className="underline">@dpak1999</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
