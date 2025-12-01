import { StyleSheet } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNavigator from "./BottomTabNavigator";
import { AppStackParamList } from "../types";
import DeliveryDetails from "../screens/DeliveryDetails";
import PhotoCapture from "../screens/PhotoCapture";
import OrderPhotosConfirmation from "../screens/OrderPhotosConfirmation";
const Stack = createNativeStackNavigator<AppStackParamList>();
const AppStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        options={{ headerShown: false }}
        component={BottomTabNavigator}
      />
      <Stack.Screen
        name="DeliveryDetails"
        options={{ headerShown: false }}
        component={DeliveryDetails}
      />
      <Stack.Screen
        name="PhotoCapture"
        options={{ headerShown: false }}
        component={PhotoCapture}
      />
      <Stack.Screen
        name="OrderPhotosConfirmation"
        options={{ headerShown: false, gestureEnabled: false }}
        component={OrderPhotosConfirmation}
      />
    </Stack.Navigator>
  );
};

export default AppStack;

const styles = StyleSheet.create({});
