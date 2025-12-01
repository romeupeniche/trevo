import React from "react";
import { StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Layout from "../components/Layout";
import { theme } from "../utils/theme";
import { useI18n } from "../i18n/I18nProvider";
import { useAuth } from "../providers/AuthProvider";
import ReviewLeft from "../components/Home/ReviewLeft";
import MapButton from "../components/Buttons/MapButton";
import NextDelivery from "../components/Home/NextDelivery";
import DeliveryCategorySummary from "../components/Home/DeliveryCategorySummary";
import TextField from "../components/TextField";
import { BottomTabParamList } from "../types";
import StartButton from "../components/Buttons/StartButton";
import SeparatorText from "../components/SeparatorText";

type DashboardProps = NativeStackScreenProps<BottomTabParamList, "Dashboard">;

export default function Dashboard({ navigation }: DashboardProps) {
  const { t } = useI18n();
  const { user } = useAuth();

  return (
    <Layout variant="gradient" leftIcon="logo" title={t("pages.home.title")}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TextField style={styles.welcomeText}>
            {t("pages.home.welcomeText", { name: user?.name! })}
          </TextField>
          <View style={styles.headerButtons}>
            <StartButton />
            <SeparatorText />
            <MapButton />
          </View>
        </View>
        <ReviewLeft />
        <NextDelivery />
        <DeliveryCategorySummary />
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  welcomeText: {
    fontFamily: theme.fonts.semibold,
    fontSize: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  // container: {
  //   position: "absolute",
  //   top: 0,
  //   left: 0,
  //   right: 0,
  //   height: 250,
  //   borderBottomLeftRadius: 30,
  //   borderBottomRightRadius: 30,
  //   overflow: "hidden",
  //   backgroundColor: "transparent",
  //   paddingTop: 20,
  //   boxShadow: "rgba(17, 12, 46, 0.15) 0px 0px 100px 0px",
  // },
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  content: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
});
