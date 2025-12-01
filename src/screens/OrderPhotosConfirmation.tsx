import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackParamList, IInvoiceEntry } from "../types";
import TextField from "../components/TextField";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { theme } from "../utils/theme";
import InvoiceCard from "../components/InvoiceCard";
import { ScrollView } from "react-native-gesture-handler";
import { FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { useI18n } from "../i18n/I18nProvider";
import { KegEmpty } from "../components/Icons";
import SeparatorText from "../components/SeparatorText";

type OrderPhotosConfirmationRouteProp = RouteProp<
  AppStackParamList,
  "OrderPhotosConfirmation"
>;
type OrderPhotosConfirmationNavigationProp =
  NativeStackNavigationProp<AppStackParamList>;

const OrderPhotosConfirmation = () => {
  const navigation = useNavigation<OrderPhotosConfirmationNavigationProp>();
  const route = useRoute<OrderPhotosConfirmationRouteProp>();
  const { deliveryInfo, finalPhotos, proofOfDelivery } = route.params;

  const [photosByInvoice, setPhotosByInvoice] =
    useState<IInvoiceEntry[]>(finalPhotos);
  const [podUri, setPodUri] = useState<string>(proofOfDelivery);

  const { t } = useI18n();

  const handlePhotoConfirmed = (
    invoiceNumber: number,
    newUri: string,
    mode: "add" | "replace" // Adicionar 'mode'
  ) => {
    setPhotosByInvoice((prevPhotos) =>
      prevPhotos.map((invoice) => {
        if (invoice.number === invoiceNumber) {
          // Correção da lógica: Usar o 'mode' para decidir se adiciona ou substitui
          return {
            ...invoice,
            photos: mode === "replace" ? [newUri] : [...invoice.photos, newUri],
          };
        }
        return invoice;
      })
    );
  };

  const handleRemovePhoto = (invoiceNumber: number, uri: string) => {
    setPhotosByInvoice((prevPhotos) =>
      prevPhotos.map((invoice) => {
        if (invoice.number === invoiceNumber) {
          return {
            ...invoice,
            photos: invoice.photos.filter((photoUri) => photoUri !== uri),
          };
        }
        return invoice;
      })
    );
  };

  const navigateToPhotoCapture = (
    invoiceNumber: number | undefined,
    mode: "add" | "replace"
  ) => {
    if (invoiceNumber === undefined) return;
    navigation.navigate("PhotoCapture", {
      deliveryInfo,
      mode,
      invoiceEntryNumber: invoiceNumber,
      onPhotoConfirmed: handlePhotoConfirmed,
    });
  };

  const navigateToPodCapture = () => {
    navigation.navigate("PhotoCapture", {
      deliveryInfo,
      mode: "replace",
      invoiceEntryNumber: 0, // 0 para POD
      onPhotoConfirmed: (invNum, uri) => setPodUri(uri),
    });
  };

  return (
    <Layout
      variant="gradient"
      title="Confirmation"
      leftIcon="back_button"
      shouldConfirmExit
    >
      <View style={{ padding: 24, height: "100%" }}>
        <View style={{ gap: 8, marginBottom: 8 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              borderWidth: 1,
              borderRadius: 999,
              borderColor: theme.palette.primary.main,
              padding: 4,
            }}
          >
            <View
              style={{
                backgroundColor: theme.palette.primary.main,
                width: 30,
                height: 30,
                marginHorizontal: 10,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: theme.palette.background.strongGlass,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <TextField
                style={{
                  fontFamily: theme.fonts.bold,
                  fontSize: 14,
                  color: theme.palette.primary.light,
                }}
              >
                {deliveryInfo.index}
              </TextField>
            </View>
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
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-evenly",
                alignItems: "center",
                width: 50,
              }}
            >
              <KegEmpty
                size={20}
                fill={
                  deliveryInfo.keg
                    ? theme.palette.common.keg
                    : theme.palette.common.lightGrey
                }
              />
              <FontAwesome6
                name="arrow-up-from-bracket"
                size={18}
                color={
                  deliveryInfo.pickup
                    ? theme.palette.common.pickup
                    : theme.palette.common.lightGrey
                }
              />
            </View>
          </View>
          <View>
            <View
              style={{
                borderWidth: 1,
                borderRadius: 999,
                borderColor: theme.palette.primary.main,
                padding: 4,
                alignItems: "center",
                justifyContent: "center",
                borderBottomColor: "transparent",
              }}
            >
              <TextField
                numberOfLines={1}
                style={{
                  fontFamily: theme.fonts.semibold,
                  fontSize: 18,
                  maxWidth: "100%",
                  textAlign: "center",
                }}
              >
                {deliveryInfo.name}
              </TextField>
            </View>
            <View
              style={{
                width: "100%",
                height: 1,
                backgroundColor: theme.palette.common.lightGrey,
              }}
            />
            <View
              style={{
                borderWidth: 1,
                borderRadius: 999,
                borderColor: theme.palette.primary.main,
                padding: 4,
                alignItems: "center",
                justifyContent: "center",
                borderTopColor: "transparent",
                flexDirection: "row",
                gap: 8,
              }}
            >
              <TextField
                style={{
                  fontFamily: theme.fonts.medium,
                  fontSize: 10,
                }}
              >
                {deliveryInfo.address}
              </TextField>
              <SeparatorText />
              <TextField
                numberOfLines={1}
                style={{
                  fontFamily: theme.fonts.medium,
                  fontSize: 10,
                }}
              >
                {deliveryInfo.city} - {deliveryInfo.postalCode}
              </TextField>
            </View>
          </View>
        </View>
        <ScrollView style={styles.cardsContainer}>
          <InvoiceCard
            pod
            photos={[podUri]}
            onAddPhoto={navigateToPodCapture}
            onReplacePhoto={navigateToPodCapture}
            onRemovePhoto={() => {}}
          />
          <View
            style={{
              width: "100%",
              backgroundColor: theme.palette.primary.main,
              height: 1,
              marginBottom: 16,
            }}
          />
          {photosByInvoice.map((invoiceProps) => (
            <InvoiceCard
              {...invoiceProps}
              key={invoiceProps.number}
              onAddPhoto={() =>
                navigateToPhotoCapture(invoiceProps.number, "add")
              }
              onRemovePhoto={handleRemovePhoto}
              onReplacePhoto={() =>
                navigateToPhotoCapture(invoiceProps.number, "replace")
              }
            />
          ))}
        </ScrollView>
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.submitButton}
            onPress={() =>
              console.log("Finalizando com fotos:", photosByInvoice)
            }
          >
            <TextField style={styles.submitButtonText}>
              {t("pages.orderPhotosConfirmation.finalizeOrder")}
            </TextField>
            <FontAwesome5
              name="paper-plane"
              size={28}
              style={{
                color: theme.palette.primary.light,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Layout>
  );
};

export default OrderPhotosConfirmation;

const styles = StyleSheet.create({
  cardsContainer: {},
  actionsContainer: {
    paddingTop: 8,
  },
  submitButton: {
    backgroundColor: theme.palette.primary.main,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    width: 250,
    alignSelf: "center",
  },
  submitButtonText: {
    fontFamily: theme.fonts.bold,
    fontSize: 22,
    color: theme.palette.primary.light,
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
});
