import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Platform,
} from "react-native";
import { CameraView, FlashMode, useCameraPermissions } from "expo-camera";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Layout from "../components/Layout";
import TextField from "../components/TextField";
import { theme } from "../utils/theme";
import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import useCycleState from "../hooks/useCycleState";
import { AppStackParamList, IInvoice } from "../types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { GestureDetector } from "react-native-gesture-handler";
import { usePinchZoom } from "../hooks/usePinchZoom";
import { useI18n } from "../i18n/I18nProvider";

type IStatus = "success" | "partial" | "failed";
interface IInvoiceEntry {
  number: number;
  status: "success" | "partial" | "failed";
  photos: string[];
}
interface IDeliveryStatusOptions {
  value: IStatus;
  iconName: keyof typeof FontAwesome5.glyphMap;
  iconColor: string;
}
const DELIVERY_STATUS_OPTIONS: IDeliveryStatusOptions[] = [
  { value: "success", iconName: "check", iconColor: "#0f0" },
  {
    value: "partial",
    iconName: "exclamation-triangle",
    iconColor: "#ff0",
  },
  { value: "failed", iconName: "times", iconColor: "#f00" },
];
const FLASH_MODES: {
  value: FlashMode;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
}[] = [
  { value: "auto", iconName: "flash-auto" },
  { value: "off", iconName: "flash-off" },
  { value: "on", iconName: "flash" },
];
const { width } = Dimensions.get("window");

type PhotoCaptureRouteProp = RouteProp<AppStackParamList, "PhotoCapture">;
type PhotoCaptureNavigationProp = NativeStackNavigationProp<AppStackParamList>;

const PhotoCapture = () => {
  const {
    params: {
      deliveryInfo,
      mode = "initial",
      invoiceEntryNumber,
      onPhotoConfirmed,
    },
  } = useRoute<PhotoCaptureRouteProp>();

  const [permission, requestPermission] = useCameraPermissions();
  const [invoiceIndex, setInvoiceIndex] = useState(mode === "initial" ? -1 : 0);
  const [availableLenses, setAvailableLenses] = useState<string[]>([]);
  const [isTakingPicture, setIsTakingPicture] = useState(false);
  const [tempCapturedUri, setTempCapturedUri] = useState<string | null>(null);
  const [proofOfDeliveryUri, setProofOfDeliveryUri] = useState<string | null>(
    null
  );
  const invoices = deliveryInfo.invoices;
  const lensesCycleState = useCycleState(
    availableLenses.length > 0 ? availableLenses : ["builtInWideAngleCamera"]
  );
  const selectedLens = lensesCycleState[0];
  const cycleLens = lensesCycleState[1];

  const [currentStatusOption, cycleStatus] =
    useCycleState<IDeliveryStatusOptions>(DELIVERY_STATUS_OPTIONS);
  const [currentFlashMode, cycleFlashMode] = useCycleState(FLASH_MODES);
  const [capturedImageUri, setCapturedImageUri] = useState<string | null>(null);
  const [photosByInvoice, setPhotosByInvoice] = useState<IInvoiceEntry[]>([]);

  const { zoom, gesture } = usePinchZoom({ max: 0.8, sensitivity: 0.3 });

  const { t } = useI18n();
  const cameraRef = useRef<CameraView>(null);
  const navigation = useNavigation<PhotoCaptureNavigationProp>();
  const isProofOfDeliveryMode = mode === "initial" && invoiceIndex === -1;

  const currentInvoiceNumber =
    mode !== "initial"
      ? invoiceEntryNumber!
      : isProofOfDeliveryMode
      ? t("pages.photoCapture.proofOfDelivery")
      : invoices[invoiceIndex].number;
  const isLastInvoice = invoiceIndex === invoices.length - 1;

  const handleCameraReady = async () => {
    if (Platform.OS !== "web" && cameraRef.current) {
      try {
        const lenses = await cameraRef.current.getAvailableLensesAsync();
        const formattedLenses = lenses.filter(
          (l) =>
            !l.toLowerCase().includes("dual") &&
            !l.toLowerCase().includes("triple")
        );
        if (formattedLenses && formattedLenses.length > 0) {
          setAvailableLenses(formattedLenses);
        }
      } catch (error) {
        setAvailableLenses([]);
      }
    }
  };

  useEffect(() => {
    if (!permission || !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  const getLensLabel = (lens: string) => {
    const normalizedLens = lens.toLowerCase();

    if (
      normalizedLens.includes("ultra wide") ||
      normalizedLens.includes("ultrawide") ||
      normalizedLens.includes("0.5x")
    ) {
      return "0.5x";
    }
    if (
      normalizedLens.includes("telephoto") ||
      normalizedLens.includes("tele") ||
      normalizedLens.includes("2x")
    ) {
      return "2x";
    }

    return "1x";
  };

  const renderStatusIcon = () => {
    return (
      <FontAwesome5
        name={currentStatusOption.iconName}
        size={25}
        color={currentStatusOption.value == "failed" ? "white" : "black"}
      />
    );
  };

  if (!permission) {
    return <ActivityIndicator style={styles.loading} size="large" />;
  }
  if (!permission.granted) {
    return (
      <Layout
        variant="gradient"
        leftIcon="back_button"
        title={t("pages.photoCapture.permissionTitle")}
      >
        <View style={styles.permissionContainer}>
          <Ionicons
            name="camera"
            size={100}
            color={theme.palette.primary.dark}
          />
          <TextField style={styles.permissionText}>
            {t("pages.photoCapture.permissionText")}
          </TextField>
        </View>
      </Layout>
    );
  }

  const handleTakePicture = async () => {
    if (!cameraRef.current || isTakingPicture) return;

    setIsTakingPicture(true);
    setTempCapturedUri("loading");

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
        exif: false,
        skipProcessing: true,
      });

      if (photo && photo.uri) {
        setCapturedImageUri(photo.uri);
      }
    } catch (error) {
      setCapturedImageUri(null);
    } finally {
      setIsTakingPicture(false);
      setTempCapturedUri(null);
    }
  };

  const handleConfirmPhoto = () => {
    if (!capturedImageUri) return;

    if (mode === "add" || mode === "replace") {
      if (onPhotoConfirmed) {
        // CORREÇÃO: Passar o 'mode' de volta
        onPhotoConfirmed(invoiceEntryNumber!, capturedImageUri, mode);
      }
      navigation.goBack();
      return;
    }

    if (isProofOfDeliveryMode) {
      setProofOfDeliveryUri(capturedImageUri);
      setCapturedImageUri(null);
      setInvoiceIndex(0);
      return;
    }

    const newPhotos: IInvoiceEntry = {
      number: currentInvoiceNumber as number,
      photos: [capturedImageUri],
      status: currentStatusOption.value,
    };
    if (isLastInvoice) {
      const finalPhotosArr = [...photosByInvoice, newPhotos];
      navigation.replace("OrderPhotosConfirmation", {
        finalPhotos: finalPhotosArr,
        deliveryInfo: { ...deliveryInfo },
        proofOfDelivery: proofOfDeliveryUri!,
      });
    } else {
      setPhotosByInvoice((prev) => [...prev, newPhotos]);
      setInvoiceIndex((prev) => prev + 1);
      setCapturedImageUri(null);
    }
  };

  const handleRetakePhoto = () => {
    setCapturedImageUri(null);
  };

  const ConfirmationControls = (
    <View style={styles.controls}>
      <TouchableOpacity
        style={[styles.roundBottomButton, { backgroundColor: "#f00" }]}
        onPress={handleRetakePhoto}
      >
        <FontAwesome5 name="times" color="white" size={25} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.roundBottomButton, { backgroundColor: "#0f0" }]}
        onPress={handleConfirmPhoto}
      >
        <FontAwesome5 name="check" color="black" size={25} />
      </TouchableOpacity>
    </View>
  );

  const CycleStatusBtn = (
    <TouchableOpacity
      style={styles.roundBottomButton}
      onPress={cycleStatus}
      disabled={isTakingPicture || isProofOfDeliveryMode}
    >
      <View
        style={[
          styles.innerBottomButton,
          { backgroundColor: currentStatusOption.iconColor },
        ]}
      >
        <TextField style={{ fontSize: 24, fontFamily: theme.fonts.semibold }}>
          {renderStatusIcon()}
        </TextField>
      </View>
    </TouchableOpacity>
  );

  const CameraControls = (
    <View style={styles.controls}>
      {!isProofOfDeliveryMode && mode === "initial" ? (
        CycleStatusBtn
      ) : (
        <View style={{ width: 60, height: 60 }} />
      )}
      <TouchableOpacity
        style={styles.captureButton}
        onPress={handleTakePicture}
        disabled={isTakingPicture}
      >
        <View style={styles.captureInnerCircle} />
      </TouchableOpacity>

      {availableLenses.length > 1 ? (
        <TouchableOpacity
          style={styles.roundBottomButton}
          onPress={cycleLens}
          disabled={isTakingPicture}
        >
          <TextField style={{ fontSize: 24, fontFamily: theme.fonts.semibold }}>
            {getLensLabel(selectedLens)}
          </TextField>
        </TouchableOpacity>
      ) : (
        <View style={{ width: 60, height: 60 }} />
      )}
    </View>
  );

  const CameraViewWithGesture = (
    <GestureDetector gesture={gesture}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
        ratio="4:3"
        flash={currentFlashMode.value}
        selectedLens={selectedLens}
        zoom={zoom}
        onCameraReady={handleCameraReady}
      />
    </GestureDetector>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.fullScreenOverlay}>
        <View style={styles.header}>
          {!capturedImageUri && (
            <TouchableOpacity
              style={styles.roundTopButton}
              onPress={() => navigation.goBack()}
            >
              <View style={styles.innerBottomButton}>
                <FontAwesome5 name="long-arrow-alt-left" size={25} />
              </View>
            </TouchableOpacity>
          )}
          <View
            style={[
              styles.headerTitleContainer,
              {
                flexDirection: capturedImageUri ? "row-reverse" : "row",
              },
            ]}
          >
            <TextField style={styles.invoiceNumberText}>
              {currentInvoiceNumber}
            </TextField>
            <TextField style={styles.titleText}>
              {isProofOfDeliveryMode
                ? capturedImageUri
                  ? t("pages.photoCapture.confirmPhoto")
                  : null
                : capturedImageUri
                ? t("pages.photoCapture.confirmPhoto")
                : ` (${invoiceIndex + 1}/${invoices.length})`}
            </TextField>
          </View>
          {!capturedImageUri ? (
            <TouchableOpacity
              style={styles.roundTopButton}
              onPress={cycleFlashMode}
              disabled={isTakingPicture}
            >
              <View
                style={[
                  styles.innerBottomButton,
                  {
                    borderColor:
                      currentFlashMode.value == "on" ? "white" : "black",
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name={currentFlashMode.iconName}
                  color={currentFlashMode.value == "on" ? "white" : "black"}
                  size={25}
                />
              </View>
            </TouchableOpacity>
          ) : (
            <View style={{ width: 50, height: 50 }} />
          )}
        </View>

        {capturedImageUri ? (
          <Image
            source={{ uri: capturedImageUri }}
            style={styles.camera}
            contentFit="cover"
          />
        ) : (
          CameraViewWithGesture
        )}

        {tempCapturedUri === "loading" && (
          <View style={styles.captureFlashOverlay}>
            <ActivityIndicator size="large" color="#FFF" />
          </View>
        )}
        {capturedImageUri ? ConfirmationControls : CameraControls}
      </View>
    </SafeAreaView>
  );
};

export default PhotoCapture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  fullScreenOverlay: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    gap: 24,
  },
  permissionText: {
    textAlign: "center",
    fontSize: 20,
    fontFamily: theme.fonts.bold,
  },
  camera: {
    flex: 1,
  },
  captureFlashOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 99,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    width: "100%",
    height: 80,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.6)",
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitleContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  titleText: {
    fontSize: 16,
    textAlign: "center",
    paddingVertical: 5,
    fontWeight: "bold",
    color: "white",
  },
  controls: {
    width: "100%",
    height: 120,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  roundBottomButton: {
    borderRadius: 999,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    backgroundColor: theme.palette.background.glass,
  },
  roundTopButton: {
    borderRadius: 999,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    backgroundColor: theme.palette.background.glass,
  },
  innerBottomButton: {
    borderRadius: 999,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },
  captureInnerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#000",
  },
  sideButton: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  invoiceNumberText: {
    fontFamily: theme.fonts.semibold,
    color: "white",
    fontSize: 24,
  },
  frozenImage: {
    flex: 1,
    width: "100%",
    backgroundColor: "#333",
  },
  confirmationOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.8)",
    padding: 20,
    alignItems: "center",
    zIndex: 10,
  },
  confirmationText: {
    fontSize: 18,
    marginBottom: 15,
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: width * 0.4,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
  retakeButton: {
    backgroundColor: "#e74c3c",
  },
  confirmButton: {
    backgroundColor: "#2ecc71",
  },
});
