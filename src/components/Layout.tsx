import { LinearGradient } from "expo-linear-gradient";
import React, { ReactNode, useState, useEffect } from "react";
import {
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
  Alert,
} from "react-native";
import BackButton from "./Buttons/BackButton";
import { theme } from "../utils/theme";
import { Ionicons } from "@expo/vector-icons";
import LangModal from "./LangModal";
import { Image } from "expo-image";
import { useAssets } from "expo-asset";
import SettingsButton from "./Buttons/SettingsButton";
import TextField from "./TextField";
import { useNavigation } from "@react-navigation/native";
import { useI18n } from "../i18n/I18nProvider";

type LayoutProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: "default" | "blank" | "gradient";
  leftIcon?: "back_button" | "logo";
  rightIcon?: "language" | "settings";
  title?: string | ReactNode;
  // Nova prop opcional
  shouldConfirmExit?: boolean;
};

export default function Layout({
  children,
  style,
  variant = "default",
  leftIcon,
  rightIcon,
  title,
  shouldConfirmExit = false, // Valor padrão é false
}: LayoutProps) {
  const [langModalVisible, setLangModalVisible] = useState<boolean>(false);
  const [assets, _] = useAssets([require("../../assets/logo/filled.png")]);
  const navigation = useNavigation();
  const { t } = useI18n();

  useEffect(() => {
    if (shouldConfirmExit) {
      const unsubscribe = navigation.addListener("beforeRemove", (e) => {
        if (e.data.action.type === "GO_BACK" || e.data.action.type === "POP") {
          e.preventDefault();

          Alert.alert(
            t("common.unsavedChangesTitle"),
            t("common.unsavedChangesMessage"),
            [
              {
                text: t("common.exitConfirmationCancelText"),
                style: "cancel",
                onPress: () => {},
              },
              {
                text: t("common.exitConfirmationConfirmText"),
                style: "destructive",
                onPress: () => {
                  navigation.dispatch(e.data.action);
                },
              },
            ]
          );
        }
      });

      return unsubscribe;
    }
  }, [navigation, shouldConfirmExit]);

  const baseStyle: ViewStyle =
    variant === "default"
      ? { padding: 20, gap: 16 }
      : variant === "gradient"
      ? { borderRadius: 30, height: 700 }
      : {};
  const baseReturn = <View style={[baseStyle, style]}>{children}</View>;
  const finalReturn =
    variant == "gradient" ? (
      <LinearGradient
        style={{
          padding: 24,
          paddingTop: 40,
          height: "100%",
          justifyContent: "space-evenly",
        }}
        colors={theme.gradients.main}
      >
        <LangModal
          langModalVisible={langModalVisible}
          setLangModalVisible={setLangModalVisible}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            height: 30,
          }}
        >
          {leftIcon == "back_button" ? (
            <BackButton />
          ) : (
            leftIcon == "logo" &&
            assets && (
              <Image
                source={assets[0]}
                style={{
                  height: 32,
                  width: 32,
                }}
                contentFit="contain"
              />
            )
          )}
          {typeof title == "string" ? (
            <TextField
              style={{
                fontFamily: theme.fonts.semibold,
                fontSize: 22,
                maxWidth: 300,
              }}
              numberOfLines={1}
            >
              {title}
            </TextField>
          ) : (
            title
          )}
          {rightIcon == "language" ? (
            <TouchableOpacity onPress={() => setLangModalVisible(true)}>
              <Ionicons name="language-outline" size={28} color="#000" />
            </TouchableOpacity>
          ) : (
            rightIcon == "settings" && <SettingsButton />
          )}
        </View>
        <View
          style={{
            borderRadius: 30,
            height: 650,
            backgroundColor: "#fffa",
            overflow: "hidden",
          }}
        >
          {children}
        </View>
      </LinearGradient>
    ) : (
      baseReturn
    );
  return finalReturn;
}
