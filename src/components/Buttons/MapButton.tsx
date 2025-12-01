import React from "react";
import { TouchableOpacity } from "react-native";
import { Fontisto } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";

export default function MapButton() {
  // const navigation = useNavigation();

  return (
    <TouchableOpacity
      // onPress={navigation.navigate("map")}
      onPress={() => console.log("MAPA")}
      style={{ padding: 4 }}
    >
      <Fontisto name="map" size={25} />
    </TouchableOpacity>
  );
}
