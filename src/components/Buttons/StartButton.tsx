import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { theme } from "../../utils/theme";
// import { useNavigation } from "@react-navigation/native";

export default function StartButton() {
  //   const navigation = useNavigation();
  const [started, setStarted] = useState<boolean>(false);
  const haveFinishedAllRoutes = false;

  return (
    <TouchableOpacity
      // onPress={navigation.navigate("map")}
      onPress={() => setStarted((prev) => !prev)}
      style={{ padding: 4 }}
      //   disabled={started && !haveFinishedAllRoutes}
    >
      {started ? (
        <FontAwesome5
          name="stop"
          size={25}
          color={
            haveFinishedAllRoutes
              ? theme.palette.common.stop
              : theme.palette.common.lightGrey
          }
        />
      ) : (
        <FontAwesome5
          name="play"
          size={25}
          color={theme.palette.common.start}
        />
      )}
    </TouchableOpacity>
  );
}
