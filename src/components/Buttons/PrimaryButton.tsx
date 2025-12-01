import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { theme } from "../../utils/theme";
import TextField from "../TextField";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  type?: "default" | "outlined" | "destructive";
  size?: "full" | "content";
  color?: string;
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  disabled = false,
  type = "default",
  size = "full",
  color,
}) => {
  const buttonStyle: ViewStyle[] = [styles.button];
  const textStyle: TextStyle[] = [styles.buttonText];

  if (type === "outlined") {
    buttonStyle.push(styles.outlined);
    textStyle.push(styles.outlinedText);
  } else if (type === "destructive") {
    buttonStyle.push(styles.destructive);
  } else {
    buttonStyle.push({ backgroundColor: color || theme.palette.primary.main });
  }

  if (size === "content") buttonStyle.push(styles.sizeContent);
  else buttonStyle.push(styles.sizeFull);

  if (disabled) buttonStyle.push(styles.buttonDisabled);

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} disabled={disabled}>
      <TextField style={textStyle} numberOfLines={1} ellipsizeMode="tail">
        {title}
      </TextField>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: theme.palette.text.light,
    fontSize: 18,
    fontFamily: theme.fonts.semibold,
    maxWidth: "90%",
  },
  buttonDisabled: {
    backgroundColor: theme.palette.primary.light,
  },
  outlined: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: theme.palette.primary.main,
  },
  outlinedText: {
    color: theme.palette.primary.main,
  },
  destructive: {
    backgroundColor: theme.palette.common.destructive,
  },
  sizeFull: {
    alignSelf: "stretch",
  },
  sizeContent: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
  },
});
