import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { theme } from "../utils/theme";
import { Ionicons } from "@expo/vector-icons";
import { useI18n } from "../i18n/I18nProvider";
import TextField from "./TextField";

interface IInputFieldProps {
  type: "username" | "password";
  disabled?: boolean;
  state: string;
  setState: (_: string) => void;
}

const InputField = ({
  type,
  state,
  setState,
  disabled = false,
}: IInputFieldProps) => {
  const [securePassword, setSecurePassword] = useState<boolean>(true);
  const { t } = useI18n();
  const labels = {
    username: t("pages.login.username"),
    password: t("pages.login.password"),
  };
  return (
    <View style={styles.container}>
      <TextField style={styles.label}>{labels[type] ?? ""}</TextField>
      <View
        style={[
          styles.inputContainer,
          disabled && styles.inputContainerDisabled,
        ]}
      >
        {type == "username" ? (
          <>
            <Ionicons
              name="person-outline"
              size={22}
              color={theme.palette.primary.main}
              style={styles.iconLeft}
            />
            <TextInput
              style={[styles.input, disabled && styles.inputDisabled]}
              placeholder={t("pages.login.usernamePlaceholder")}
              placeholderTextColor={theme.palette.text.grey}
              value={state}
              onChangeText={setState}
              keyboardType="default"
              autoCapitalize="none"
              editable={!disabled}
            />
          </>
        ) : type == "password" ? (
          <>
            <Ionicons
              name="lock-closed-outline"
              size={22}
              color={theme.palette.primary.main}
              style={styles.iconLeft}
            />
            <TextInput
              style={[styles.input, disabled && styles.inputDisabled]}
              placeholder={
                securePassword
                  ? t("pages.login.passwordPlaceholderHidden")
                  : t("pages.login.passwordPlaceholderShown")
              }
              placeholderTextColor={theme.palette.text.grey}
              value={state}
              onChangeText={setState}
              secureTextEntry={securePassword}
              editable={!disabled}
            />
            <TouchableOpacity
              onPress={() => setSecurePassword(!securePassword)}
              style={styles.iconRight}
            >
              <Ionicons
                name={securePassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color={theme.palette.primary.main}
              />
            </TouchableOpacity>
          </>
        ) : (
          <TextField>Type not supported.</TextField>
        )}
      </View>
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    fontFamily: theme.fonts.medium,
    color: theme.palette.primary.dark,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 8,
    color: "#000",
    fontFamily: theme.fonts.regular,
  },
  inputContainerDisabled: {
    backgroundColor: theme.palette.primary.dark,
  },
  inputDisabled: {
    color: theme.palette.primary.main,
  },
  iconLeft: { marginRight: 4 },
  iconRight: { paddingHorizontal: 4 },
});
