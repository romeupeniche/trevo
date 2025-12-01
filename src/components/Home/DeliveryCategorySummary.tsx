import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { theme } from "../../utils/theme";
import { useI18n } from "../../i18n/I18nProvider";
import TextField from "../TextField";
import { calculateCategoryProgress } from "../../utils/calculateCategoryProgress";
import { deliveries } from "../../utils/deliveries";

const DeliveryCategorySummary = () => {
  const { t } = useI18n();
  const progressData = calculateCategoryProgress(deliveries.orders);
  return (
    <View style={styles.container}>
      {progressData.map(({ type, totalStops, completedStops }) => {
        return (
          <TouchableOpacity
            key={type}
            style={[
              styles.item,
              { backgroundColor: theme.constants.PROGRESS_COLORS[type] },
            ]}
          >
            <TextField style={styles.itemLabel}>
              {t(`pages.home.deliveryCategorySummary.${type}`)}
            </TextField>
            <View style={styles.itemQtyWrapper}>
              <TextField style={styles.itemQty}>
                {totalStops - completedStops}
              </TextField>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default DeliveryCategorySummary;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.palette.background.main,
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    gap: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
  },
  item: {
    padding: 8,
    borderRadius: 999,
    width: 134,
    height: 40,
    paddingHorizontal: 8,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    borderColor: theme.palette.primary.dark,
    borderWidth: 1,
  },
  itemQty: {
    fontFamily: theme.fonts.medium,
    fontSize: 16,
  },
  itemQtyWrapper: {
    width: 25,
    height: 25,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.palette.background.glass,
  },
  itemLabel: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
  },
});
