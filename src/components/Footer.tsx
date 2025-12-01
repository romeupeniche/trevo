import { StyleSheet } from "react-native";
import React from "react";
import { theme } from "../utils/theme";
import { Image } from "expo-image";
import { useAssets } from "expo-asset";
import { SafeAreaView } from "react-native-safe-area-context";
import TextField from "./TextField";

const Footer = () => {
  const [assets, error] = useAssets([
    require("../../assets/logo/text_full.png"),
  ]);
  return (
    <SafeAreaView edges={[]} style={styles.footerContainer}>
      {assets && (
        <Image
          source={assets[0]}
          style={styles.footerLogo}
          contentFit="contain"
        />
      )}
      <TextField style={styles.footerText}>
        © {new Date().getFullYear()} Romeu Peniche
      </TextField>
    </SafeAreaView>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  footerLogo: {
    width: 120,
    height: 20,
    marginBottom: 4,
  },
  footerText: {
    fontFamily: theme.fonts.regular,
    fontSize: 8,
    color: theme.palette.text.grey,
  },
});
