import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { theme } from "../utils/theme";
import TextField from "./TextField";
import { FontAwesome5 } from "@expo/vector-icons";
import { useI18n } from "../i18n/I18nProvider";
import useCycleState from "../hooks/useCycleState";
import PhotoConfirmationCard from "./PhotoConfirmationCard";

interface IDeliveryStatusOptions {
  value: "success" | "partial" | "failed";
  iconName: keyof typeof FontAwesome5.glyphMap;
  color: string;
}
interface ISignatureOptions {
  value: "signed" | "notSigned";
  iconName: keyof typeof FontAwesome5.glyphMap;
  color: string;
}
const DELIVERY_STATUS_OPTIONS: IDeliveryStatusOptions[] = [
  { value: "success", iconName: "check", color: "#0f0" },
  { value: "partial", iconName: "exclamation-triangle", color: "#ff0" },
  { value: "failed", iconName: "times", color: "#f00" },
];

const SIGNATURE_OPTIONS: ISignatureOptions[] = [
  { value: "signed", iconName: "check", color: "#0f0" },
  { value: "notSigned", iconName: "times", color: "#f00" },
];

interface IInvoiceCardProps {
  number?: number;
  photos: string[];
  status?: "success" | "partial" | "failed";
  pod?: boolean;
  onAddPhoto: () => void;
  onRemovePhoto: (invoiceNumber: number, uri: string) => void;
  onReplacePhoto: () => void;
}

const DELIVERY_FAILED_REASONS_ARR = [
  "missingLoad",
  "clientRefused",
  "locationNotFound",
  "locationClosed",
  "productDamaged",
  "incompleteDocs",
] as const;

const InvoiceCard = ({
  number,
  status,
  photos,
  pod = false,
  onAddPhoto,
  onRemovePhoto,
  onReplacePhoto,
}: IInvoiceCardProps) => {
  const { t } = useI18n();
  const initialStatusIndex = DELIVERY_STATUS_OPTIONS.findIndex(
    (option) => option.value === status
  );
  const [currentStatusOption, cycleStatus] =
    useCycleState<IDeliveryStatusOptions>(
      DELIVERY_STATUS_OPTIONS,
      initialStatusIndex
    );
  const [currentSignatureOption, cycleSignature] =
    useCycleState<ISignatureOptions>(SIGNATURE_OPTIONS);

  const [deliveryFailedReason, setDeliveryFailedReason] = useState<
    (typeof DELIVERY_FAILED_REASONS_ARR)[number] | null
  >(null);

  const finalPhotos = photos || [];
  const hasMultiplePhotos = finalPhotos.length > 1;
  const invoiceNumber = number ?? 0;

  const createFailedReasonAlert = () => {
    Alert.alert(
      t("pages.orderPhotosConfirmation.deliveryFailed.title"),
      t("pages.orderPhotosConfirmation.deliveryFailed.message"),
      [
        ...DELIVERY_FAILED_REASONS_ARR.map((id) => ({
          text: t(`pages.orderPhotosConfirmation.deliveryFailed.${id}`),
          onPress: () => setDeliveryFailedReason(id),
        })),
        {
          style: "destructive",
          text: "Cancel",
          onPress: () => {},
        },
      ]
    );
  };

  return (
    <View
      style={[
        styles.invoiceCardContainer,
        {
          borderColor: pod
            ? theme.palette.primary.main
            : theme.palette.background.glass,
          marginBottom: pod ? 16 : 8,
        },
      ]}
    >
      <View style={styles.invoiceCardHeader}>
        <TextField style={{ fontSize: 18, fontFamily: theme.fonts.semibold }}>
          {pod ? t("pages.photoCapture.proofOfDelivery") : number}
        </TextField>
        {!pod && (
          <TouchableOpacity
            style={[
              styles.statusCard,
              {
                backgroundColor: currentStatusOption.color,
              },
            ]}
            onPress={cycleStatus}
          >
            <TextField
              style={{ color: status == "failed" ? "white" : "black" }}
            >
              {t(`pages.orderPhotosConfirmation.${currentStatusOption.value}`)}
            </TextField>
            <FontAwesome5 name={currentStatusOption.iconName} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.invoiceCard}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.photosScrollViewContent}
        >
          {finalPhotos.map((uri, _, arr) => {
            console.log(arr.length);
            return (
              <PhotoConfirmationCard
                key={uri}
                uri={uri}
                isProofOfDelivery={pod}
                canRemove={!pod && hasMultiplePhotos}
                onReplace={onReplacePhoto}
                onRemove={() => onRemovePhoto(invoiceNumber, uri)}
              />
            );
          })}

          {/* {!pod && ( */}
          <TouchableOpacity style={styles.addPhotoCard} onPress={onAddPhoto}>
            <FontAwesome5
              name="plus"
              size={36}
              color={theme.palette.primary.main}
            />
          </TouchableOpacity>
          {/* )} */}

          {/* {t("common.replace")} */}
          {/* {pod && finalPhotos.length > 0 && (
            <TouchableOpacity
              style={[styles.addPhotoCard, { borderColor: "#666" }]}
              onPress={onReplacePhoto}
            >
              <FontAwesome5 name="camera" size={30} color="#666" />
              <TextField style={{ fontSize: 10, marginTop: 4 }}>
                TROCATROCA
              </TextField>
            </TouchableOpacity>
          )} */}
        </ScrollView>

        <View
          style={[
            {
              flex: 1,
              justifyContent: "space-between",
              gap: 8,
              paddingTop: 8,
            },
            pod && { justifyContent: "flex-end" },
          ]}
        >
          {!pod && (
            <TouchableOpacity
              style={[
                styles.signatureToggleBtn,
                {
                  borderColor:
                    currentStatusOption.value == "failed"
                      ? // ? theme.palette.common.lightGrey
                        theme.palette.common.destructive
                      : currentSignatureOption.color,
                },
              ]}
              onPress={
                currentStatusOption.value == "failed"
                  ? createFailedReasonAlert
                  : cycleSignature
              }
              // disabled={currentStatusOption.value == "failed"}
            >
              <TextField
                style={{
                  color:
                    currentStatusOption.value == "failed"
                      ? theme.palette.common.destructive
                      : "black",
                  fontSize:
                    !deliveryFailedReason &&
                    currentStatusOption.value == "failed"
                      ? 16
                      : 14,
                  fontFamily:
                    !deliveryFailedReason &&
                    currentStatusOption.value == "failed"
                      ? theme.fonts.bold
                      : theme.fonts.regular,
                }}
              >
                {currentStatusOption.value == "failed"
                  ? deliveryFailedReason
                    ? t(
                        `pages.orderPhotosConfirmation.deliveryFailed.${deliveryFailedReason}`
                      )
                    : "Select a reason *"
                  : t(
                      `pages.orderPhotosConfirmation.${currentSignatureOption.value}`
                    )}
              </TextField>
              {!(currentStatusOption.value == "failed") && (
                <FontAwesome5
                  name={currentSignatureOption.iconName}
                  color={currentSignatureOption.color}
                />
              )}
            </TouchableOpacity>
          )}
          <View
            style={[
              styles.notesContainer,
              {
                borderColor: pod
                  ? theme.palette.primary.main
                  : currentStatusOption.value == "success" &&
                    currentSignatureOption.value == "signed"
                  ? theme.palette.primary.main
                  : "#f00",
              },
            ]}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <TextField
                style={{
                  textAlign: "center",
                  color: pod
                    ? "black"
                    : currentStatusOption.value == "success" &&
                      currentSignatureOption.value == "signed"
                    ? "black"
                    : "#f00",
                  fontFamily: theme.fonts.semibold,
                }}
              >
                Notes:
              </TextField>
              {!pod &&
                (!(currentStatusOption.value == "success") ||
                  currentSignatureOption.value == "notSigned") && (
                  <TextField
                    style={{
                      textAlign: "center",
                      color: "#f00",
                      fontFamily: theme.fonts.bold,
                    }}
                  >
                    *
                  </TextField>
                )}
            </View>
            <TextInput style={styles.notesInput} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default InvoiceCard;

const styles = StyleSheet.create({
  invoiceCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 4,
    borderBottomWidth: 1,
    borderColor: theme.palette.background.glass,
  },
  invoiceCard: {
    width: "100%",
    flexDirection: "column",
    gap: 8,
  },
  invoiceCardContainer: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: theme.palette.primary.light,
    gap: 8,
  },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "tomato",
    width: 100,
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  addPhotoCard: {
    borderWidth: 2,
    borderColor: theme.palette.primary.main,
    borderStyle: "dashed",
    height: 100,
    aspectRatio: 3 / 4,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  notesContainer: {
    flex: 1,
    padding: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  notesInput: {
    width: "100%",
    minHeight: 30,
    flex: 1,
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 2,
  },
  signatureToggleBtn: {
    borderRadius: 8,
    borderWidth: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  photosScrollViewContent: {
    gap: 8,
    paddingVertical: 8,
  },
});
