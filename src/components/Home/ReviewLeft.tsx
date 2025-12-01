import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { theme } from "../../utils/theme";
import { useI18n } from "../../i18n/I18nProvider";
import { us } from "../../i18n/locales/us";
import TextField from "../TextField";
import SeparatorText from "../SeparatorText";
import { calculateDeliveryMetrics } from "../../utils/calculateDeliveryMetrics";
import { deliveries } from "../../utils/deliveries";
import { brands_info } from "../../utils/brands_info";

// type ReviewLeftKeys = keyof typeof us.pages.home.reviewLeft;
type ReviewLeftKeys =
  | "totalStops"
  | "totalPackages"
  | "totalKegs"
  | "totalPickups"
  | "est_time"
  | "totalInvoices"
  | "totalWeight";

interface IItems {
  id: ReviewLeftKeys;
}

interface IItemsObj {
  top: IItems[];
  bottom: IItems[];
}

const items: IItemsObj = {
  top: [
    {
      id: "totalStops",
    },
    {
      id: "totalPackages",
    },
    {
      id: "totalKegs",
    },
    {
      id: "totalPickups",
    },
  ],
  bottom: [
    {
      id: "est_time",
    },
    {
      id: "totalInvoices",
    },
    {
      id: "totalWeight",
    },
  ],
};
const ReviewLeft = () => {
  const { t } = useI18n();
  const metrics = calculateDeliveryMetrics(deliveries, brands_info);
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        {items.top.map(({ id }, idx) => {
          const colors = ["#AEEFD6", "#DBC4E0", "#FFB4A2", "#FFD28C"];

          if (id === "est_time") return;

          return (
            <TouchableOpacity style={styles.topItemContainer} key={id}>
              <TextField style={styles.topItemLabel}>
                {t(`pages.home.reviewLeft.${id}`)}
              </TextField>
              <View style={[styles.item, { borderColor: colors[idx] }]}>
                <TextField style={styles.topItemText}>{metrics[id]}</TextField>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.bottomContainer}>
        {items.bottom.map(({ id }, index) => {
          const isLast = index === items.bottom.length - 1;
          let val;
          if (id === "est_time") {
            val = "2h 33min";
          } else if (id === "totalWeight") {
            val =
              metrics[id].toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }) + " kg";
          } else {
            val = metrics[id].toLocaleString("en-US", {
              maximumFractionDigits: 0,
            });
          }
          return (
            <View key={id} style={styles.bottomItemWrapper}>
              <TextField style={styles.bottomItemText}>
                {t(`pages.home.reviewLeft.${id}`, { val })}
              </TextField>
              {!isLast && <SeparatorText />}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default ReviewLeft;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.palette.background.main,
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    gap: 8,
  },
  topContainer: {
    borderRadius: 999,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  topItemContainer: {
    alignItems: "center",
  },
  topItemLabel: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
  },
  bottomContainer: {
    padding: 8,
    borderRadius: 999,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    justifyContent: "space-evenly",
  },
  item: {
    width: 55,
    height: 55,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  topItemText: {
    fontSize: 28,
    fontFamily: theme.fonts.bold,
  },
  bottomItemText: {
    fontSize: 12,
    fontFamily: theme.fonts.bold,
  },
  bottomItemWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
