import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useI18n } from "../i18n/I18nProvider";
import { BottomTabParamList } from "../types";
import { theme } from "../utils/theme";
import Dashboard from "../screens/Dashboard";
import Settings from "../screens/Settings";

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabNavigator() {
  const { t } = useI18n();
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        tabBarActiveTintColor: theme.palette.primary.main,
        tabBarInactiveTintColor: theme.palette.text.dark,
        tabBarStyle: {
          backgroundColor: theme.palette.background.main,
          paddingBottom: 5,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          title: t("pages.home.title"),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <Ionicons name="home" color={color} size={size} />
            ) : (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
        }}
      />

      <Tab.Screen
        name="SettingsScreen"
        component={Settings}
        options={{
          title: t("pages.settings.title"),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <Ionicons name="settings" color={color} size={size} />
            ) : (
              <Ionicons name="settings-outline" color={color} size={size} />
            ),
        }}
      />
    </Tab.Navigator>
  );
}
