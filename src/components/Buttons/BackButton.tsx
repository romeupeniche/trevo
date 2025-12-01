import React from "react";
import { TouchableOpacity } from "react-native";
import { Fontisto } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function BackButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={navigation.goBack}>
      <Fontisto name="arrow-left-l" size={25} />
    </TouchableOpacity>
  );
}
