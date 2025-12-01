import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import PrimaryButton from "../components/Buttons/PrimaryButton";
import { theme } from "../utils/theme";
import { useI18n } from "../i18n/I18nProvider";
import InputField from "../components/InputField";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import { useAuth } from "../providers/AuthProvider";
import TextField from "../components/TextField";
import { AuthStackParamList } from "../types";

type LoginRouteProp = RouteProp<AuthStackParamList, "Login">;

const Login = () => {
  const route = useRoute<LoginRouteProp>();
  const { lastUser } = route.params ?? {};
  const [username, setUsername] = useState<string>(lastUser?.username ?? "");
  const [password, setPassword] = useState<string>("");
  const { login } = useAuth();
  const { t } = useI18n();

  const handleLogin = async () => {
    Keyboard.dismiss();
    console.log("Login com: ", username, password);
    if (username === "teste" && password === "123") {
      await login({ username, name: "Romeu" });
    } else {
      alert("Credenciais invalidas.");
    }
  };

  return (
    <Layout variant="gradient" leftIcon="back_button" rightIcon="language">
      {/* <LangModal
        langModalVisible={langModalVisible}
        setLangModalVisible={setLangModalVisible}
      /> */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.header}>
            <TextField style={styles.title}>
              {lastUser
                ? t("pages.login.continueAsTitle", { name: lastUser.name })
                : t("pages.login.title")}
            </TextField>
            <TextField style={styles.subtitle}>
              {lastUser
                ? t("pages.login.continueAsSubtitle")
                : t("pages.login.subtitle")}
            </TextField>
          </View>

          <View style={styles.form}>
            <InputField
              type="username"
              state={username}
              setState={setUsername}
              disabled={!!lastUser}
            />
            <InputField
              type="password"
              state={password}
              setState={setPassword}
            />
            <PrimaryButton
              title={t("auth.login")}
              onPress={handleLogin}
              disabled={!(username && password)}
            />

            <TouchableOpacity style={styles.transparentButton}>
              <TextField style={styles.link}>
                {t("pages.login.forgotPass")}
              </TextField>
            </TouchableOpacity>
            {/* <TouchableOpacity
              style={styles.transparentButton}
              onPress={() => setLangModalVisible(true)}
            >
              <Ionicons
                style={{ textAlign: "center", marginTop: 8 }}
                name="language-outline"
                size={28}
                color={theme.palette.primary.main}
              />
            </TouchableOpacity> */}
          </View>
          <Footer />
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Layout>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "space-evenly",
    gap: 24,
  },
  header: {
    // marginBottom: 32,
    gap: 12,
    alignItems: "flex-start",
    width: "100%",
  },
  logo: { width: 80, height: 80 },
  title: {
    fontSize: 24,
    fontFamily: theme.fonts.bold,
  },
  subtitle: {
    fontSize: 20,
    fontFamily: theme.fonts.medium,
  },
  form: { gap: 16 },
  link: {
    color: theme.palette.primary.dark,
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
    fontFamily: theme.fonts.regular,
  },
  transparentButton: {
    alignSelf: "center",
    paddingHorizontal: 16,
  },
});
