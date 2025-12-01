import { StyleSheet, Text, TextProps } from "react-native";
import React from "react";
import { theme } from "../utils/theme";

type TextFieldProps = TextProps & {
  fontWeight?: keyof typeof theme.fonts;
};

const TextField: React.FC<TextFieldProps> = ({
  children,
  style,
  fontWeight = "regular",
  ...rest
}) => {
  return (
    <Text
      style={[styles.baseStyle, { fontFamily: theme.fonts[fontWeight] }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default TextField;

const styles = StyleSheet.create({
  baseStyle: {
    includeFontPadding: false,
  },
});
