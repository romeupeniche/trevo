import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../../utils/theme";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../types";

type SettingsButtonNavigationProp =
  NativeStackNavigationProp<AuthStackParamList>;
export default function SettingsButton() {
  const navigation = useNavigation<SettingsButtonNavigationProp>();

  return (
    <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
      <Ionicons
        name="settings-outline"
        size={28}
        color={theme.palette.primary.main}
      />
    </TouchableOpacity>
  );
}
