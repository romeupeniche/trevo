import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { forwardRef, useState } from "react";
import BottomSheet, {
  BottomSheetTextInput,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import TextField from "../TextField";
import { IOrder } from "../../types";
import { theme } from "../../utils/theme";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import { useI18n } from "../../i18n/I18nProvider";
import { TranslationKeys } from "../../types/I18n";
import PrimaryButton from "../Buttons/PrimaryButton";

type TReasonCode =
  | "address"
  | "closing_time"
  | "name"
  | "category"
  | "product"
  | null;

interface ReportSheetProps {
  deliveryInfo: IOrder;
  onSaveReport: (reportData: {
    id: string;
    reasonCode: TReasonCode;
    message: string;
  }) => void;
}

const REPORT_OPTIONS: {
  code: TReasonCode;
  translationKey: TranslationKeys;
  iconName: string | null;
}[] = [
  {
    code: "address",
    translationKey: "pages.home.deliveryDetails.addressError",
    iconName: "location-dot",
  },
  {
    code: "closing_time",
    translationKey: "pages.home.deliveryDetails.timeError",
    iconName: "clock",
  },
  {
    code: "name",
    translationKey: "pages.home.deliveryDetails.nameError",
    iconName: "store",
  },
  {
    code: "category",
    translationKey: "pages.home.deliveryDetails.categoryError",
    iconName: "tags",
  },
  {
    code: "product",
    translationKey: "pages.home.deliveryDetails.itemError",
    iconName: "cube",
  },
];

const ReportSheet = forwardRef<BottomSheet, ReportSheetProps>(
  ({ deliveryInfo, onSaveReport }, ref) => {
    const sheetRef = ref as React.RefObject<BottomSheet>;
    const [reasonCode, setReasonCode] = useState<TReasonCode>(null);
    const [message, setMessage] = useState<string>("");
    const { t } = useI18n();

    const selectedOption = React.useMemo(() => {
      if (!reasonCode) return null;

      return REPORT_OPTIONS.find((option) => option.code === reasonCode);
    }, [reasonCode]);
    const handleSubmit = () => {
      if (sheetRef && sheetRef.current) {
        if (message.length > 0 && reasonCode) {
          onSaveReport({
            id: deliveryInfo.id,
            reasonCode,
            message,
          }); // e isso daqui deve ser salvo no banco de dados/enviado para meu email
          sheetRef.current.close();
          setMessage("");
          setReasonCode(null);
        }
      }
    };

    const handleSelect = (code: TReasonCode) => {
      setReasonCode(code);
    };

    const handleClose = () => {
      if (sheetRef && sheetRef.current) {
        // onSaveNote(note);
        setReasonCode(null);
        setMessage("");
        sheetRef.current.close();
      }
    };
    return (
      <BottomSheet
        enablePanDownToClose
        index={-1}
        ref={sheetRef}
        onClose={handleClose}
        //   snapPoints={snapPoints}
      >
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.header}>
            <TextField style={styles.h1}>
              {t("pages.settings.buttons.reports")}
            </TextField>
            <TouchableOpacity onPress={() => sheetRef.current.close()}>
              <Ionicons
                name="close"
                size={28}
                color={theme.palette.common.destructive}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.selectsHeader}>
            <TextField>
              {t("pages.home.deliveryDetails.reportProblemTitle")}
            </TextField>
            {selectedOption && (
              <TextField style={styles.selectedTitle} fontWeight="medium">
                {" "}
                {t(selectedOption.translationKey)}
              </TextField>
            )}
          </View>
          <View style={styles.selectsWrapper}>
            {REPORT_OPTIONS.map(({ code, iconName }) => {
              return (
                <TouchableOpacity
                  key={code}
                  style={[
                    styles.selectableWrapper,
                    // styles.selectedWrapper,
                    code == reasonCode && styles.selectedWrapper,
                  ]}
                  onPress={() => handleSelect(code)}
                >
                  <FontAwesome6 name={iconName} size={25} />
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.inputContainer}>
            <FontAwesome6
              name="pen-to-square"
              size={20}
              color={theme.palette.primary.main}
              style={styles.inputIcon}
            />
            <BottomSheetTextInput
              value={message}
              onChangeText={setMessage}
              placeholder={t(
                "pages.home.deliveryDetails.reportMessagePlaceholder"
              )}
              multiline
              textAlignVertical="top"
              style={styles.textInput}
            />
          </View>
          <PrimaryButton
            title={t("pages.home.deliveryDetails.submitReportTitle")}
            onPress={handleSubmit}
            disabled={!(reasonCode && message)}
          />
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default ReportSheet;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 16,
    height: 500,
    gap: 24,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    borderRadius: 10,
    padding: 10,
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
  inputIcon: {
    marginRight: 10,
    marginTop: 5,
  },
  textInput: {
    flex: 1,
    minHeight: 80,
    fontFamily: theme.fonts.regular,
    fontSize: 14,
    padding: 0,
  },
  selectableWrapper: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    padding: 8,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  selectsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  selectsHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  selectedWrapper: {
    backgroundColor: theme.palette.primary.light,
  },
  selectedTitle: {
    color: theme.palette.primary.main,
  },
});
