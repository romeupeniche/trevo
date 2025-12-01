import React, { useEffect, useState } from "react";
import { View, StyleSheet, ColorValue } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { theme } from "../utils/theme";
import PrimaryButton from "../components/Buttons/PrimaryButton";
import { getLastUser, UserData } from "../storage/authStorage";
import { useI18n } from "../i18n/I18nProvider";
import { useAssets } from "expo-asset";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import TextField from "../components/TextField";
import { AuthStackParamList } from "../types";

type Props = NativeStackScreenProps<AuthStackParamList, "Welcome">;

export default function WelcomeScreen({ navigation }: Props) {
  const [lastUser, setLastUser] = useState<UserData | null>(null);
  const [assets, _] = useAssets([
    require("../../assets/logo/text_outlined.png"),
    require("../../assets/teste3.png"),
  ]);
  const { t } = useI18n();

  useEffect(() => {
    (async () => {
      const user = await getLastUser();
      setLastUser(user);
    })();
  }, []);
  return (
    <LinearGradient
      colors={theme.gradients.main.toReversed() as [ColorValue, ColorValue]}
      locations={[0, 0.4]}
      style={styles.container}
    >
      {assets && (
        <Image source={assets[1]} style={styles.image} contentFit="contain" />
      )}

      <View style={styles.actions}>
        <TextField style={styles.title}>{t("pages.welcome.title")}</TextField>
        {assets ? (
          <Image
            source={assets[0]}
            style={{ height: 44, width: "auto", marginBottom: 12 }}
            contentFit="contain"
          />
        ) : (
          <TextField>The image could not be loaded.</TextField>
        )}
        <TextField style={styles.subtitle}>
          {t("pages.welcome.subtitle")}
        </TextField>
        <View style={styles.buttons}>
          <PrimaryButton
            title={t("auth.login")}
            onPress={() => navigation.navigate("Login")}
          />
          {lastUser && (
            <PrimaryButton
              title={`${t("pages.welcome.continueAs")} ${lastUser.name}`}
              onPress={() => navigation.navigate("Login", { lastUser })}
              type="outlined"
            />
          )}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 24,
  },
  image: {
    height: 400,
    width: "70%",
  },
  buttons: {
    marginTop: 30,
    width: "100%",
    gap: 4,
  },
  title: {
    fontSize: 40,
    fontFamily: theme.fonts.semibold,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontFamily: theme.fonts.regular,
    textAlign: "center",
  },
  actions: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 }, // altura negativa = sombra no topo
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    flex: 1,
    width: "100%",
    padding: 24,
  },
  trevo: {
    fontSize: 36,
    fontWeight: "700",
    color: "#70C1E0", // azul médio
    textShadowColor: "rgba(255,255,255,0.8)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
