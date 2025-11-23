import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfilePage() {
  const { signOut } = useAuth();

  const handleSignOut = () => {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        style: "destructive",
        text: "Sign out",
        onPress: async () => await signOut(),
      },
    ]);
  };

  return (
    <SafeAreaView className="flex flex-1">
      <Text>Profile</Text>

      <View className="px-6 mb-8">
        <TouchableOpacity
          onPress={handleSignOut}
          activeOpacity={0.8}
          className="bg-red-600 rounded-2xl p-4 shadow-sm"
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={20} color={"white"} />
            <Text className="text-white font-semibold text-lg ml-2">
              Sign out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
