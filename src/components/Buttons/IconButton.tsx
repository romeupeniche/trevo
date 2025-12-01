import React from "react";
import {
  TouchableOpacity,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Ionicons, FontAwesome6 } from "@expo/vector-icons";
import { theme } from "../../utils/theme";
import TextField from "../TextField";

const iconFonts = {
  Ionicons,
  FontAwesome6,
} as const;

type IconFontName = keyof typeof iconFonts;

export type IconButtonProps<
  F extends IconFontName = "Ionicons" | "FontAwesome6"
> = {
  title: string;
  onPress: () => void;
  font?: F;
  icon?: keyof (typeof iconFonts)[F]["glyphMap"];
  image?: React.ReactNode;
  selected?: boolean;
  color?: string;
  type?: "default" | "destructive";
  iconBgColor?: string;
  borderColor?: string;
};

const IconButton = <F extends IconFontName = "Ionicons" | "FontAwesome6">({
  title,
  onPress,
  font = "Ionicons" as F,
  icon,
  image,
  selected = false,
  color = theme.palette.text.dark,
  type = "default",
  iconBgColor = "#fff",
  borderColor = theme.palette.primary.main,
}: IconButtonProps<F>) => {
  const IconComponent = iconFonts[font];

  const buttonStyle: ViewStyle[] = [styles.button, { borderColor }];
  const textStyle: TextStyle[] = [styles.text];
  const iconWrapperStyle: ViewStyle[] = [
    styles.iconWrapper,
    { backgroundColor: iconBgColor },
  ];

  if (type === "destructive") {
    buttonStyle.push(styles.buttonDestructive);
    textStyle.push(styles.textDestructive);
    iconWrapperStyle.push(styles.iconWrapperDestructive);
  }

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress}>
      {image && <View style={styles.imageWrapper}>{image}</View>}

      {icon && (
        <View style={iconWrapperStyle}>
          <IconComponent name={icon as any} size={25} color={color} />
        </View>
      )}

      <TextField style={textStyle}>{title}</TextField>

      {selected && (
        <Ionicons
          name="checkmark-sharp"
          size={22}
          color={theme.palette.primary.main}
          style={{ marginRight: 8 }}
        />
      )}
    </TouchableOpacity>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  button: {
    padding: 6,
    backgroundColor: "#fff",
    alignSelf: "stretch",
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    justifyContent: "space-between",
    borderWidth: 1,
  },
  text: {
    fontSize: 16,
    flex: 1,
    fontFamily: theme.fonts.semibold,
    color: theme.palette.text.dark,
  },
  imageWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDestructive: {
    borderColor: theme.palette.common.destructive,
    borderWidth: 1,
  },
  textDestructive: {
    color: theme.palette.common.destructive,
  },
  iconWrapperDestructive: {
    backgroundColor: theme.palette.common.destructive,
  },
});
