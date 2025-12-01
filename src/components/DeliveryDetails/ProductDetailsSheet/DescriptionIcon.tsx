import { FontAwesome5 } from "@expo/vector-icons";
import ProductIcon from "../../ProductIcon";
import { theme } from "../../../utils/theme";
import { ReactNode } from "react";
import { TCategory, TUnitType } from "../../../types/data";
import { StyleSheet, View } from "react-native";

interface DescriptionIconProps {
  givenIcon: ReactNode | "refer-to-component" | string;
  productCategory: TCategory;
  unitType: TUnitType;
  singleVolumeMl: number;
  translationKey: string; // por enquanto
}

const DescriptionIcon = ({
  givenIcon,
  singleVolumeMl,
  unitType,
  translationKey,
  productCategory,
}: DescriptionIconProps) => {
  if (!givenIcon) {
    return null;
  }
  const renderIcon = () => {
    if (typeof givenIcon !== "string") {
      return givenIcon;
    } else if (givenIcon === "refer-to-component") {
      return (
        <ProductIcon
          singleVolumeMl={singleVolumeMl}
          unitType={unitType}
          color={theme.palette.primary.main}
          productCategory={productCategory}
        />
      );
    }
    return (
      <FontAwesome5
        name={givenIcon}
        size={20}
        color={theme.palette.primary.main}
      />
    );
  };

  return (
    <View key={translationKey} style={styles.roundIcon}>
      {renderIcon()}
    </View>
  );
};

export default DescriptionIcon;
const styles = StyleSheet.create({
  roundIcon: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    width: 40,
  },
});
