import { StyleSheet, View, Modal, Pressable } from "react-native";
import CountryFlag from "react-native-country-flag";
import React from "react";
import PrimaryButton from "./Buttons/PrimaryButton";
import { theme } from "../utils/theme";
import IconButton from "./Buttons/IconButton";
import { useI18n } from "../i18n/I18nProvider";
import TextField from "./TextField";
import { Language } from "../types/I18n";

interface ILangModalProps {
  langModalVisible: boolean;
  setLangModalVisible: (lang: boolean) => void;
}

const buttons: {
  code: Language;
  title: string;
}[] = [
  {
    title: "English",
    code: "us",
  },
  {
    title: "Português",
    code: "br",
  },
  {
    title: "Español",
    code: "es",
  },
];

const LangModal = ({
  langModalVisible,
  setLangModalVisible,
}: ILangModalProps) => {
  const { t, lang: currentLang, setLang } = useI18n();

  const handleChangeLang = (newLang: Language) => {
    setLang(newLang);
    setLangModalVisible(false);
  };

  return (
    <Modal
      visible={langModalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setLangModalVisible(false)}
    >
      <Pressable
        style={styles.modalOverlay}
        onPress={() => setLangModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <TextField style={styles.modalTitle}>
            {t("pages.settings.buttons.language")}
          </TextField>

          {buttons.map(({ code, title }) => {
            const selected = currentLang === code;
            return (
              <IconButton
                title={title}
                onPress={() => handleChangeLang(code)}
                selected={selected}
                key={code}
                image={
                  <CountryFlag isoCode={code} size={25} style={{ flex: 1 }} />
                }
              />
            );
          })}

          <PrimaryButton
            title="Cancel"
            type="destructive"
            onPress={() => setLangModalVisible(false)}
          />
        </View>
      </Pressable>
    </Modal>
  );
};

export default LangModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: theme.palette.primary.light,
    padding: 20,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
    gap: 16,
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 12,
    fontFamily: theme.fonts.bold,
    color: theme.palette.text.dark,
  },
});
