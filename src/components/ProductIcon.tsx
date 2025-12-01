import React from "react";
import { SvgProps } from "react-native-svg";
import * as Icons from "./Icons";
import { TCategory, TUnitType } from "../types/data";
import { StyleProp, ViewStyle } from "react-native";

interface IconProps extends SvgProps {
  size: number;
}

const IconMap: { [key: string]: React.ComponentType<IconProps> | undefined } = {
  "can-355": Icons.Can355,
  "can-473": Icons.Can473,
  "can-568": Icons.Can568,
  "wine-750": Icons.Wine750,
  "keg-58000": Icons.Keg58,
  "keg-50000": Icons.Keg50,
  "keg-30000": Icons.Keg30,
  "keg-20000": Icons.Keg20,
  "keg-empty": Icons.KegEmpty,
};

interface ProductIconProps {
  unitType: TUnitType;
  singleVolumeMl: number;
  productCategory: TCategory;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

const ProductIcon = ({
  unitType,
  singleVolumeMl,
  size,
  productCategory,
  color = "#000",
  style = {},
}: ProductIconProps) => {
  let key;
  if (productCategory == "beer" || productCategory == "rtd_vodka") {
    key = `${unitType}-${singleVolumeMl}`;
  } else {
    key = `${productCategory}-${singleVolumeMl}`;
  }
  size = size ?? (unitType == "can" ? 25 : 20);
  const IconComponent = IconMap[key];
  if (IconComponent) {
    return <IconComponent size={size} fill={color} style={style} />;
  }

  return null;
};

export default ProductIcon;
