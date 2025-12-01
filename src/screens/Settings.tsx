import { Alert, StyleSheet, View, ScrollView } from "react-native";
import React, { useState } from "react";
import IconButton, { IconButtonProps } from "../components/Buttons/IconButton";
import LangModal from "../components/LangModal";
import { theme } from "../utils/theme";
import Layout from "../components/Layout";
import { useI18n } from "../i18n/I18nProvider";
import { TranslationKeys } from "../types/I18n";
import { useAuth } from "../providers/AuthProvider";
import TextField from "../components/TextField";

interface IAreas {
  titleCode: TranslationKeys;
  buttons: IconButtonProps[];
  type: "default" | "destructive";
}
const Settings = () => {
  const [langModalVisible, setLangModalVisible] = useState<boolean>(false);
  const { t } = useI18n();
  const { logout } = useAuth();
  const handleLogout = () => {
    Alert.alert(
      t("pages.settings.buttons.logout"),
      t("pages.settings.buttons.confirmLogout"),
      [
        {
          text: t("common.cancel"),
          style: "cancel",
        },
        {
          text: t("common.yes"),
          style: "destructive",
          onPress: async () => {
            await logout();
          },
        },
      ],
      { cancelable: true }
    );
  };

  const areas: IAreas[] = [
    {
      titleCode: "pages.settings.areas.general",
      buttons: [
        {
          title: t("pages.settings.buttons.profile"),
          onPress: () => console.log("profile"),
          icon: "face-smile",
          font: "FontAwesome6",
          iconBgColor: "#F8D528",
          type: "default",
        },
        {
          title: t("pages.settings.buttons.language"),
          onPress: () => setLangModalVisible(true),
          icon: "language",
          font: "Ionicons",
          iconBgColor: "#B0FF25",
          type: "default",
        },
      ],
      type: "default",
    },
    {
      titleCode: "pages.settings.areas.support",
      buttons: [
        {
          title: t("pages.settings.buttons.helpSupport"),
          onPress: () => console.log("helpsupport"),
          icon: "help",
          font: "Ionicons",
          iconBgColor: "#F8D528",
          type: "default",
        },
        {
          title: t("pages.settings.buttons.reports"),
          onPress: () => console.log("reports"),
          icon: "exclamation",
          font: "FontAwesome6",
          iconBgColor: "#48C5F9",
          type: "default",
        },
      ],
      type: "default",
    },
    {
      titleCode: "pages.settings.areas.dangerZone",
      buttons: [
        {
          title: t("pages.settings.buttons.logout"),
          onPress: handleLogout,
          font: "Ionicons",
          icon: "log-out-outline",
          iconBgColor: undefined,
          type: "destructive",
        },
      ],
      type: "destructive",
    },
  ];
  return (
    <Layout
      variant="gradient"
      leftIcon="back_button"
      title={t("pages.settings.title")}
    >
      <View style={styles.container}>
        <ScrollView>
          {areas.map(({ buttons, titleCode, type: areaType }) => {
            return (
              <View style={styles.areaWrapper} key={titleCode}>
                <TextField
                  style={[
                    styles.areaText,
                    {
                      color:
                        areaType == "destructive"
                          ? theme.palette.common.destructive
                          : theme.palette.text.dark,
                    },
                  ]}
                >
                  {t(titleCode)}
                </TextField>
                <View style={styles.buttonList} key={titleCode}>
                  {buttons.map(
                    ({ title, onPress, icon, iconBgColor, type, font }) => (
                      <IconButton
                        title={title}
                        onPress={onPress}
                        icon={icon}
                        font={font}
                        iconBgColor={iconBgColor}
                        type={type}
                        key={title}
                      />
                    )
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
      <LangModal
        langModalVisible={langModalVisible}
        setLangModalVisible={setLangModalVisible}
      />
    </Layout>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "space-evenly",
    gap: 24,
  },
  buttonList: {
    gap: 16,
  },
  areaWrapper: {
    marginTop: 20,
    gap: 10,
  },
  areaText: {
    fontFamily: theme.fonts.semibold,
    fontSize: 24,
  },
  pageTitle: {
    fontFamily: theme.fonts.semibold,
    fontSize: 30,
  },
});
