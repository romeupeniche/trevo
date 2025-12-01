import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { theme } from "../utils/theme";
import TextField from "./TextField";

const SeparatorText = () => {
  return <TextField style={styles.separatorText}>|</TextField>;
};

export default SeparatorText;

const styles = StyleSheet.create({
  separatorText: {
    fontSize: 18,
    color: theme.palette.common.lightGrey,
    fontFamily: theme.fonts.regular,
  },
});
