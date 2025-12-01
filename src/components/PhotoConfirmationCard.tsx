import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { FontAwesome5 } from "@expo/vector-icons";
import { theme } from "../utils/theme";

interface PhotoConfirmationCardProps {
  uri: string;
  isProofOfDelivery: boolean;
  canRemove: boolean;
  onReplace: () => void;
  onRemove: () => void;
}

const PhotoConfirmationCard = ({
  uri,
  isProofOfDelivery,
  canRemove,
  onReplace,
  onRemove,
}: PhotoConfirmationCardProps) => {
  const handlePress = () => {
    if (canRemove) {
      onRemove();
    } else {
      onReplace();
    }
  };

  const iconName = canRemove ? "trash-alt" : "sync";
  const iconColor = canRemove ? "#f00" : "white";

  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={styles.image} contentFit="cover" />
      <TouchableOpacity style={styles.actionButton} onPress={handlePress}>
        <FontAwesome5 name={iconName} size={18} color={iconColor} />
      </TouchableOpacity>
      {isProofOfDelivery && (
        <View style={styles.podTag}>
          <FontAwesome5
            name="boxes"
            size={12}
            color={theme.palette.primary.light}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // width: 100,
    height: 100,
    aspectRatio: 3 / 4,
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 12,
    marginBottom: 12,
    position: "relative",
  },
  image: {
    // width: "100%",
    height: "100%",
    aspectRatio: 3 / 4,
  },
  actionButton: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 999,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  podTag: {
    position: "absolute",
    bottom: 4,
    left: 4,
    backgroundColor: theme.palette.primary.dark,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
});

export default PhotoConfirmationCard;
