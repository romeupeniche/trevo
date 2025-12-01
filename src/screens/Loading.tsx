import { ActivityIndicator, View } from "react-native";
import React from "react";
import TextField from "../components/TextField";
import Layout from "../components/Layout";
import { theme } from "../utils/theme";
import { useI18n } from "../i18n/I18nProvider";

const Loading = () => {
  const { t } = useI18n();
  return (
    <Layout variant="gradient" leftIcon="back_button">
      <View
        style={{
          flex: 1,
          padding: 24,
          gap: 48,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator
          size="large"
          style={{ transform: [{ scale: 2 }] }}
          color={theme.palette.primary.main}
        />
        <TextField style={{ fontSize: 20, textAlign: "center" }}>
          {t("pages.home.deliveryDetails.loading")}
        </TextField>
      </View>
    </Layout>
  );
};

export default Loading;
