import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { forwardRef } from "react";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import {
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Image } from "expo-image";
import DescriptionIcon from "./DescriptionIcon";
import { IBrandItem } from "../../../types/data";
import { useI18n } from "../../../i18n/I18nProvider";
import { theme } from "../../../utils/theme";
import TextField from "../../TextField";
import ProductIcon from "../../ProductIcon";
import SeparatorText from "../../SeparatorText";
import { TDeliveryType } from "../../../types";
import { KegEmpty } from "../../Icons";
import ImagesCarousel from "./ImagesCarousel";

interface ProductDetailsSheetProps {
  productInfo:
    | (IBrandItem & {
        brandName: string;
        brandId: string;
        qty: number;
        deliveryType: TDeliveryType;
        brandLogo: string;
      })
    | null;
}

const productCategories = {
  // FontAwesome5
  beer: {
    translationKey: "beer...",
    icon: "beer",
  },
  wine: {
    translationKey: "wine...",
    icon: "wine-bottle",
  },
  whiskey: {
    translationKey: "wine...",
    icon: "glass-whiskey",
  },
  rtd_vodka: {
    translationKey: "rtd_vodka...",
    icon: "cocktail",
  },
  liqueur: {
    translationKey: "liqueur...",
    icon: "glass-martini-alt",
  },
};

const productPackageTypes = {
  // FontAwesome5
  pack: {
    translationKey: "pack...",
    icon: "inbox",
  },
  box: {
    translationKey: "box...",
    icon: "box",
  },
  keg: {
    translationKey: "keg",
    icon: "people-carry",
  },
};

const productUnitTypes = {
  can: {
    translationKey: "can...",
    icon: "refer-to-component",
  },
  keg: {
    translationKey: "keg...",
    icon: "refer-to-component",
  },
  bottle: {
    translationKey: "bottle...",
    icon: (
      <MaterialCommunityIcons
        name="bottle-wine"
        size={20}
        color={theme.palette.primary.main}
      />
    ),
  },
};

const ProductDetailsSheet = forwardRef<BottomSheet, ProductDetailsSheetProps>(
  ({ productInfo }, ref) => {
    const sheetRef = ref as React.RefObject<BottomSheet>;
    const { t } = useI18n();

    if (!productInfo) {
      return null;
    }

    const badges = productInfo
      ? [
          {
            ...productCategories[productInfo.category],
            type: "category",
          },
          {
            ...productPackageTypes[productInfo.package_type],
            type: "package",
          },
          {
            ...productUnitTypes[productInfo.unit_type],
            type: "unit_type",
          },
        ]
      : [];
    let ImageComponent;
    if (productInfo.image_arr.length === 0) {
      console.log(productInfo.image_arr.length);
      ImageComponent = (
        <ProductIcon
          unitType={productInfo.unit_type}
          singleVolumeMl={productInfo.single_volume_ml}
          productCategory={productInfo.category}
          size={150}
          style={styles.image}
        />
      );
    } else {
      ImageComponent = (
        // <Image
        //   source={productInfo.image_arr[0]}
        //   style={styles.image}
        //   contentFit="contain"
        // />
        <ImagesCarousel
          // imagesArray={[
          //   require("../../../../assets/productsImages/COLART/33004-CA-CS8X355/pack.png"),
          //   require("../../../../assets/productsImages/COLART/33004-CA-CS8X355/unit.png"),
          // ]}
          productImagesArr={productInfo.image_arr}
          brandLogo={productInfo.brandLogo}
        />
      );
    }
    return (
      <BottomSheet ref={sheetRef} index={0} enablePanDownToClose>
        <BottomSheetView style={styles.container}>
          {productInfo ? (
            <>
              <View style={styles.header}>
                <TextField style={styles.h1}>
                  {t("pages.home.deliveryDetails.productDetailsTitle")}
                </TextField>
                <TouchableOpacity onPress={() => sheetRef.current.close()}>
                  <Ionicons
                    name="close"
                    size={28}
                    color={theme.palette.common.destructive}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.contentContainer}>
                <View style={styles.leftSideContainer}>
                  {ImageComponent}

                  <TextField style={styles.suptitle}>
                    {productInfo.brandName}
                  </TextField>

                  <TextField style={styles.title} fontWeight="medium">
                    {productInfo.name}
                  </TextField>
                  <View style={styles.volumeAndWeightContainer}>
                    {productInfo.unit_type == "keg" ? (
                      <TextField
                        fontWeight="semibold"
                        style={{ color: theme.palette.primary.main }}
                      >
                        {productInfo.single_volume_ml / 1000}L
                      </TextField>
                    ) : (
                      <TextField
                        fontWeight="semibold"
                        style={{ color: theme.palette.primary.main }}
                      >
                        {productInfo.pack_units}x{productInfo.single_volume_ml}
                        ml
                      </TextField>
                    )}
                    <SeparatorText />
                    <TextField
                      fontWeight="semibold"
                      style={{ color: theme.palette.primary.main }}
                    >
                      {productInfo.gross_weight_kg.toFixed(1)}kg
                    </TextField>
                  </View>
                  {!(productInfo.unit_type == "keg") && (
                    <>
                      <TextField style={styles.idCodeText}>
                        SKU Code: {productInfo.sku_code ?? "None"}
                      </TextField>
                    </>
                  )}
                  <TextField style={styles.idCodeText}>
                    Ref. Code: {productInfo.internal_ref_code}
                  </TextField>
                </View>
                <View style={styles.rightSideContainer}>
                  <View style={styles.productQtyWrapper}>
                    <TextField style={styles.productQtyText}>
                      x{productInfo.qty}
                    </TextField>
                  </View>
                  <SeparatorText />
                  {badges.map(({ icon, translationKey, type }) => {
                    return (
                      <DescriptionIcon
                        key={translationKey}
                        givenIcon={icon}
                        singleVolumeMl={productInfo.single_volume_ml}
                        translationKey={translationKey}
                        unitType={productInfo.unit_type}
                        productCategory={productInfo.category}
                      />
                    );
                  })}
                  <SeparatorText />
                  <View
                    style={[
                      styles.roundIcon,
                      {
                        borderColor:
                          productInfo.deliveryType === "pickup"
                            ? theme.palette.common.pickup
                            : productInfo.deliveryType === "delivery"
                            ? theme.palette.primary.main
                            : theme.palette.common.keg,
                      },
                    ]}
                  >
                    {productInfo.deliveryType === "pickup" ? (
                      <FontAwesome6
                        name="arrow-up-from-bracket"
                        color={theme.palette.common.pickup}
                        size={20}
                      />
                    ) : productInfo.deliveryType === "delivery" ? (
                      <MaterialCommunityIcons
                        name="truck-delivery"
                        color={theme.palette.primary.main}
                        size={25}
                      />
                    ) : (
                      <KegEmpty size={25} fill={theme.palette.common.keg} />
                    )}
                  </View>
                </View>
              </View>
            </>
          ) : (
            <TextField style={styles.h1}>Product not found!</TextField>
          )}
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default ProductDetailsSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    height: 500,
    gap: 24,
  },
  contentContainer: {
    flexDirection: "row",
    // backgroundColor: "tomato",
    width: "100%",
  },
  volumeAndWeightContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  leftSideContainer: {
    flex: 1,
  },
  rightSideContainer: {
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.palette.background.glass,
  },
  header: {
    borderBottomWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    padding: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  h1: {
    fontFamily: theme.fonts.semibold,
    fontSize: 24,
  },
  suptitle: {
    fontSize: 12,
  },
  title: {
    fontSize: 18,
  },
  roundIcon: {
    borderRadius: 999,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    width: 40,
  },
  image: {
    width: "100%",
    height: 180,
    alignSelf: "center",
    marginBottom: 8,
  },
  idCodeText: {
    fontSize: 12,
    color: theme.palette.text.grey,
  },
  productQtyWrapper: {
    width: 50,
    height: 50,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  productQtyText: {
    fontFamily: theme.fonts.semibold,
    fontSize: 24,
  },
});
