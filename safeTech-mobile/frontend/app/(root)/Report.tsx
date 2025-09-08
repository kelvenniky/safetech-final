import {
  KeyboardAvoidingView,
  SafeAreaView,
  TouchableWithoutFeedback,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
  Modal,
} from "react-native";
import React, { useState } from "react";
import { router } from "expo-router";
import { Entypo, Ionicons, Octicons } from "@expo/vector-icons";
import { dismiss } from "expo-router/build/global-state/routing";

const Report = () => {
  const [visible, setVisible] = useState(false);

  const openBottomSheet = () => {
    setVisible(true);
  };

  const closeBottomSheet = () => {
    setVisible(false);
  };
  return (
    <SafeAreaView className="mx-6">
      <View className=" flex items-center flex-row mt-6 ">
        <TouchableOpacity onPress={() => router.replace("/(root)/(tabs)/Home")}>
          <Ionicons name="chevron-back-outline" size={30} color="black" />
        </TouchableOpacity>
        <Text className="ml-24 text-2xl font-semibold">News</Text>
      </View>
    <View className="flex items-center mt-20 justify-center">
        <TouchableOpacity className=" w-full   bg-red-500   rounded-lg py-4">
          <Text className="text-xl text-center font-semibold text-white animate-ping">
            Coming Soon.
          </Text>
        </TouchableOpacity>
          <Text className="text-xl mt-10 text-center font-semibold  ">
            Get daily News concerning the security on campus...
          </Text>
      </View>
      
    </SafeAreaView>
  );
};

export default Report;

const styles = StyleSheet.create({});
