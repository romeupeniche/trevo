import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Layout from "../components/Layout";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { Asset, useAssets } from "expo-asset";
import { Image } from "expo-image";
import { brands_info } from "../utils/brands_info";
import { theme } from "../utils/theme";
import { useI18n } from "../i18n/I18nProvider";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import BottomSheet from "@gorhom/bottom-sheet";
import PersonalNoteSheet from "../components/DeliveryDetails/PersonalNoteSheet";
import TextField from "../components/TextField";
import { AppStackParamList, TDeliveryType } from "../types";
import ReportSheet from "../components/DeliveryDetails/ReportSheet";
import ProductDetailsSheet from "../components/DeliveryDetails/ProductDetailsSheet";
import { IBrandItem } from "../types/data";
import ProductIcon from "../components/ProductIcon";
import SeparatorText from "../components/SeparatorText";
import { LOGO_ASSET_LIST, LOGO_MAP } from "../utils/locationLogoMap";
import { KegEmpty } from "../components/Icons";
import Loading from "./Loading";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

interface IExtraInfoObj {
  brandName: string;
  brandId: string;
  qty: number;
  deliveryType: TDeliveryType;
  brandLogo: string;
}
type TReasonCode =
  | "address"
  | "closing_time"
  | "name"
  | "category"
  | "product"
  | null;
type DeliveryRouteProp = RouteProp<AppStackParamList, "DeliveryDetails">;
type DeliveryDetailsNavigationProp =
  NativeStackNavigationProp<AppStackParamList>;
type TOnSaveReport = (reportData: {
  id: string;
  reasonCode: TReasonCode;
  message: string;
}) => void;

// Renomeado para OrderDetails para consistência
const OrderDetails = () => {
  const route = useRoute<DeliveryRouteProp>();
  const { deliveryInfo } = route.params;
  const { t } = useI18n();
  const PersonalNoteSheetRef = useRef<BottomSheet>(null);
  const ReportSheetRef = useRef<BottomSheet>(null);
  const ProductDetailsSheetRef = useRef<BottomSheet>(null);
  const [selectedProductToExpand, setSelectedProductToExpand] = useState<
    (IBrandItem & IExtraInfoObj) | null
  >(null);
  const [logoSrc, setLogoSrc] = useState<number | Asset | undefined>(undefined);
  const [logoAspectRatio, setLogoAspectRatio] = useState<number | undefined>(
    undefined
  );
  const [assets, _] = useAssets([...LOGO_ASSET_LIST]);
  const navigation = useNavigation<DeliveryDetailsNavigationProp>();

  useEffect(() => {
    if (assets) {
      const imageName = deliveryInfo.image;
      if (imageName) {
        const requiredAssetId = LOGO_MAP[imageName];
        const asset = assets.find((a) => {
          return (
            a.hash === requiredAssetId.hash ||
            a.name === imageName.split(".png")[0]
          );
        });

        if (asset) {
          setLogoSrc(asset);

          if (asset.width && asset.height) {
            const ratio = asset.width / asset.height;
            setLogoAspectRatio(ratio);
          } else {
            setLogoAspectRatio(undefined);
          }

          return;
        }
      }

      setLogoSrc(undefined);
    }
  }, [deliveryInfo.image, assets]);

  const totalWeightKg = useMemo(() => {
    const total = deliveryInfo.invoices.reduce((orderTotal, invoice) => {
      const brandObject = brands_info.find(
        (brand) => brand.id === invoice.brandId
      );

      if (!brandObject) return orderTotal;

      const invoiceWeight = invoice.items.reduce((acc, item) => {
        const productObj = brandObject.items.find(
          (product) => product.internal_ref_code === item.productInternalRefCode
        );

        if (productObj && productObj.gross_weight_kg) {
          return acc + productObj.gross_weight_kg * item.qty;
        }

        return acc;
      }, 0);

      return orderTotal + invoiceWeight;
    }, 0);

    return parseFloat(total.toFixed(2));
  }, [deliveryInfo.invoices]);

  const onSaveReport: TOnSaveReport = ({ id, message, reasonCode }) => {
    console.log(id, reasonCode, message);
  };

  const handleExpandProductDetails: (
    productObj: IBrandItem,
    extraInfoObj: IExtraInfoObj
  ) => void = (productObj, extraInfoObj) => {
    if (productObj) {
      setSelectedProductToExpand({ ...productObj, ...extraInfoObj });
      ProductDetailsSheetRef.current?.snapToIndex(0);
    }
  };

  const handleOpenCamera = () => {
    console.log("tentou abrir camera");
    navigation.navigate("PhotoCapture", {
      deliveryInfo,
      mode: "initial",
    });
  };

  if (!assets) {
    return <Loading />;
  }

  return (
    <Layout
      variant="gradient"
      leftIcon="back_button"
      title={
        logoSrc ? (
          <Image
            source={logoSrc}
            style={{
              height: 50,
              width: undefined,
              maxWidth: 280,
              aspectRatio: logoAspectRatio,
            }}
            contentFit="contain"
          />
        ) : (
          deliveryInfo.name
        )
      }
    >
      <View style={styles.container}>
        <TextField style={styles.deliveryTitle}>{deliveryInfo.name}</TextField>
        <View style={styles.subHeaderWrapper}>
          <KegEmpty
            size={25}
            fill={
              deliveryInfo.keg
                ? theme.palette.common.keg
                : theme.palette.common.lightGrey
            }
          />
          <View
            style={[
              styles.typeWrapper,
              {
                backgroundColor:
                  theme.constants.PROGRESS_COLORS[deliveryInfo.type],
              },
            ]}
          >
            <TextField style={styles.typeText}>
              {t(`pages.home.deliveryCategorySummary.${deliveryInfo.type}`)}
            </TextField>
          </View>
          <FontAwesome6
            name="arrow-up-from-bracket"
            size={20}
            color={
              deliveryInfo.pickup
                ? theme.palette.common.pickup
                : theme.palette.common.lightGrey
            }
          />
        </View>
        <View style={styles.summaryWrapper}>
          <TextField style={styles.summaryText}>{totalWeightKg} kg</TextField>
          <SeparatorText />
          <TextField style={styles.summaryText}>
            {deliveryInfo.itemsQty} {t("pages.home.reviewLeft.totalPackages")}
          </TextField>
          <SeparatorText />
          <TextField style={styles.summaryText}>
            {t("pages.home.reviewLeft.totalInvoices", {
              val: deliveryInfo.invoicesQty.toString(),
            })}
          </TextField>
        </View>
        <ScrollView>
          {deliveryInfo.invoices.map(
            ({ brandId, items, number }, invoiceIndex) => {
              const brandObject = brands_info.find(
                (brand) => brand.id === brandId
              );

              let containerExtraStyle: ViewStyle = {};

              const deliveryItemsDetails = deliveryInfo.invoices.reduce<
                {
                  invoiceNumber: number;
                  itemIndex: number;
                  type: TDeliveryType;
                }[]
              >((acc, invoice, curIdx) => {
                invoice.items.forEach((item) => {
                  if (item.type === "pickup" || item.type === "delivery_keg") {
                    acc.push({
                      invoiceNumber: invoice.number,
                      itemIndex: curIdx,
                      type: item.type,
                    });
                  }
                });
                return acc;
              }, []);

              const deliveryHaveKeg = deliveryItemsDetails.some(
                (item) =>
                  item.invoiceNumber === number && item.type === "delivery_keg"
              );

              const deliveryHavePickup = deliveryItemsDetails.some(
                (item) =>
                  item.invoiceNumber === number && item.type === "pickup"
              );

              if (deliveryHaveKeg) {
                containerExtraStyle = {
                  borderColor: theme.palette.common.destructive,
                };
              } else if (deliveryHavePickup) {
                containerExtraStyle = {
                  borderColor: theme.palette.common.pickup,
                };
              }

              if (!brandObject) {
                return (
                  <TextField key={brandId}>
                    Brand {brandId} was not found. Order {number}.
                  </TextField>
                );
              }

              // O cálculo de índice para exibir na tela é agora baseado no índice do array + 1
              const orderDisplayIndex = invoiceIndex + 1;

              return (
                <View
                  key={number}
                  style={[styles.brandContainer, containerExtraStyle]}
                >
                  <View style={styles.brandHeader}>
                    <View style={styles.brandSupTitle}>
                      <TextField style={styles.orderIndexText}>
                        {orderDisplayIndex}
                      </TextField>
                      <TextField style={{ fontFamily: theme.fonts.regular }}>
                        ({number})
                      </TextField>
                    </View>
                    <TextField style={styles.brandContainerLabel}>
                      {brandObject.brand_name}
                    </TextField>
                  </View>
                  <View style={styles.productsContainerWrapper}>
                    {items.map(({ productInternalRefCode, qty, type }) => {
                      const productObj = brandObject.items.find(
                        (product) =>
                          product.internal_ref_code === productInternalRefCode
                      );
                      if (!productObj) {
                        return (
                          <TextField key={productInternalRefCode}>
                            Product {productInternalRefCode} of{" "}
                            {brandObject.brand_name} not found. ({qty})
                          </TextField>
                        );
                      }

                      let ImageComponent;

                      if (productObj.image_arr.length == 0) {
                        ImageComponent = (
                          <ProductIcon
                            unitType={productObj.unit_type}
                            singleVolumeMl={productObj.single_volume_ml}
                            productCategory={productObj.category}
                            size={50}
                            style={styles.productImage}
                          />
                        );
                      } else {
                        ImageComponent = (
                          <Image
                            source={productObj.image_arr[0]}
                            contentFit="contain"
                            style={styles.productImage}
                          />
                        );
                      }

                      let productContainerExtraStyle: ViewStyle = {};
                      if (type == "delivery_keg") {
                        productContainerExtraStyle = {
                          borderColor: theme.palette.common.destructive,
                          borderWidth: 2,
                        };
                      } else if (type == "pickup") {
                        productContainerExtraStyle = {
                          borderColor: theme.palette.common.pickup,
                          borderWidth: 2,
                        };
                      }

                      return (
                        <TouchableOpacity
                          key={productInternalRefCode}
                          style={[
                            styles.productContainer,
                            productContainerExtraStyle,
                          ]}
                          onPress={() =>
                            handleExpandProductDetails(productObj, {
                              brandName: brandObject.brand_name,
                              brandId,
                              qty,
                              deliveryType: type,
                              brandLogo: brandObject.logoImage,
                            })
                          }
                        >
                          {ImageComponent}
                          <View style={styles.productInfoContainer}>
                            <View>
                              <TextField
                                style={styles.productContainerLabel}
                                numberOfLines={1}
                              >
                                {productObj.name}
                              </TextField>
                              {productObj.unit_type == "keg" ? (
                                <TextField style={styles.subtitle}>
                                  ({productObj.single_volume_ml / 1000}L)
                                </TextField>
                              ) : (
                                <TextField style={styles.subtitle}>
                                  ({productObj.pack_units}x
                                  {productObj.single_volume_ml}ml)
                                </TextField>
                              )}
                            </View>
                            <View style={styles.productQtyWrapper}>
                              <TextField style={styles.productQtyText}>
                                x{qty}
                              </TextField>
                            </View>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              );
            }
          )}
        </ScrollView>
        <View style={styles.buttonsWrapper}>
          <TouchableOpacity
            style={styles.roundButton}
            onPress={() => ReportSheetRef.current?.snapToIndex(0)}
          >
            <FontAwesome6
              name="exclamation"
              size={28}
              style={{
                color: theme.palette.primary.main,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleOpenCamera}
          >
            <TextField style={styles.submitButtonText}>
              {t("pages.home.deliveryDetails.photo")}
            </TextField>
            <Ionicons
              name="camera"
              size={28}
              style={{
                color: theme.palette.primary.light,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.roundButton}
            onPress={() => PersonalNoteSheetRef.current?.snapToIndex(0)}
          >
            <FontAwesome6
              name="pen-to-square"
              size={28}
              style={{
                color: theme.palette.primary.main,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <PersonalNoteSheet
        ref={PersonalNoteSheetRef}
        personalNotes="Nota pessoal diz que eu quero comer banana"
        orderNotes={null}
        onSaveNote={console.log}
      />
      <ReportSheet
        deliveryInfo={deliveryInfo}
        onSaveReport={onSaveReport}
        ref={ReportSheetRef}
      />
      <ProductDetailsSheet
        ref={ProductDetailsSheetRef}
        productInfo={selectedProductToExpand}
      />
    </Layout>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  deliveryTitle: {
    fontFamily: theme.fonts.semibold,
    fontSize: 18,
    textAlign: "center",
  },
  subHeaderWrapper: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    padding: 4,
  },
  brandContainer: {
    backgroundColor: theme.palette.primary.light,
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.palette.background.glass,
    marginBottom: 8,
  },
  brandContainerLabel: {
    fontFamily: theme.fonts.semibold,
    fontSize: 18,
  },
  brandHeader: {
    padding: 4,
  },
  brandSupTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: theme.palette.background.glass,
    paddingBottom: 2,
    marginBottom: 2,
  },
  productContainer: {
    backgroundColor: theme.palette.background.glass,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    borderRadius: 20,
    height: 80,
  },
  productContainerLabel: {
    fontFamily: theme.fonts.medium,
    maxWidth: 120,
  },
  productsContainerWrapper: {
    padding: 8,
    gap: 8,
  },
  productQtyWrapper: {
    width: 30,
    height: 30,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    alignItems: "center",
    justifyContent: "center",
  },
  productQtyText: {
    fontFamily: theme.fonts.semibold,
    fontSize: 16,
  },
  productImage: {
    height: 80,
    width: 60,
    marginRight: 8,
  },
  productInfoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  subtitle: {
    fontFamily: theme.fonts.regular,
    fontSize: 10,
  },
  orderIndexText: {
    fontFamily: theme.fonts.medium,
    fontSize: 16,
  },
  typeWrapper: {
    width: 120,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.palette.primary.dark,
  },
  typeText: {
    fontFamily: theme.fonts.regular,
    fontSize: 12,
  },
  summaryWrapper: {
    padding: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  summaryText: {
    fontFamily: theme.fonts.semibold,
  },
  submitButton: {
    backgroundColor: theme.palette.primary.main,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    width: 150,
    alignSelf: "center",
  },
  submitButtonText: {
    fontFamily: theme.fonts.bold,
    fontSize: 22,
    color: theme.palette.primary.light,
  },
  roundButton: {
    borderRadius: 999,
    width: 47,
    height: 47,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.background.glass,
  },
  buttonsWrapper: {
    borderWidth: 1,
    borderColor: theme.palette.background.glass,
    padding: 8,
    borderRadius: 999,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
