import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useState, forwardRef } from "react";
import BottomSheet, {
  BottomSheetTextInput,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { theme } from "../../utils/theme";
import { useI18n } from "../../i18n/I18nProvider";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import TextField from "../TextField";

interface PersonalNoteSheetProps {
  orderNotes: string | null;
  personalNotes: string | null;
  onSaveNote: (note: string) => void;
}

const PersonalNoteSheet = forwardRef<BottomSheet, PersonalNoteSheetProps>(
  ({ orderNotes, personalNotes, onSaveNote }, ref) => {
    const sheetRef = ref as React.RefObject<BottomSheet>;

    const [note, setNote] = useState(personalNotes || "");
    const { t } = useI18n();

    const snapPoints = React.useMemo(() => ["25%", "80%"], []);

    const handleClose = () => {
      if (sheetRef && sheetRef.current) {
        onSaveNote(note);
        sheetRef.current.close();
      }
    };

    return (
      <BottomSheet
        enablePanDownToClose
        onClose={handleClose}
        index={-1}
        ref={sheetRef}
        snapPoints={snapPoints}
      >
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.header}>
            <TextField style={styles.h1}>
              {t("pages.home.deliveryDetails.obsTitle")}
            </TextField>
            <TouchableOpacity onPress={() => sheetRef.current.close()}>
              <Ionicons
                name="close"
                size={28}
                color={theme.palette.common.destructive}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.orderInstructionsWrapper}>
            <TextField style={styles.h2}>
              {t("pages.home.deliveryDetails.orderInstructions")}
            </TextField>
            <TextField
              style={orderNotes ? styles.instructionsText : styles.noNotes}
            >
              {orderNotes || t("pages.home.deliveryDetails.noNotes")}
            </TextField>
          </View>
          <View style={styles.personalObsWrapper}>
            <View>
              <TextField style={styles.h2}>
                {t("pages.home.deliveryDetails.personalObs")}
              </TextField>
              <TextField style={styles.subtitle}>
                {t("pages.home.deliveryDetails.personalObsSub")}
              </TextField>
            </View>
            <View style={styles.inputContainer}>
              <FontAwesome6
                name="pen-to-square"
                size={20}
                color={theme.palette.primary.main}
                style={styles.inputIcon}
              />
              <BottomSheetTextInput
                value={note}
                onChangeText={setNote}
                placeholder={t(
                  "pages.home.deliveryDetails.personalObsPlaceholder"
                )}
                multiline
                textAlignVertical="top"
                style={styles.textInput}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default PersonalNoteSheet;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 16,
    height: 500,
    gap: 24,
  },
  orderInstructionsWrapper: {
    // flexDirection: "row",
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
  h2: {
    fontFamily: theme.fonts.medium,
    fontSize: 16,
  },
  subtitle: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    marginLeft: 10,
  },
  instructionsText: {
    fontFamily: theme.fonts.regular_italic,
    fontSize: 14,
    marginLeft: 10,
  },
  personalObsWrapper: {
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    padding: 8,
    borderRadius: 20,
    gap: 16,
  },
  noNotes: {
    color: theme.palette.text.grey,
    fontFamily: theme.fonts.regular,
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: theme.palette.primary.main,
    borderRadius: 10,
    padding: 10,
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
});
