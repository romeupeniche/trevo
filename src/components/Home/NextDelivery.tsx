import * as React from "react";
import {
  Dimensions,
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Platform,
  Linking,
} from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import { theme } from "../../utils/theme";
import { AppStackParamList, IOrder } from "../../types";
import TextField from "../TextField";
import { FontAwesome6 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useI18n } from "../../i18n/I18nProvider";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { deliveries } from "../../utils/deliveries";
import SeparatorText from "../SeparatorText";
import { KegEmpty } from "../Icons";

const SCREEN_WIDTH = Dimensions.get("window").width;
const HORIZONTAL_PADDING = 40;
const CAROUSEL_ITEM_WIDTH = SCREEN_WIDTH - HORIZONTAL_PADDING - 20;
const CARD_HEIGHT = 200;

type CarouselNavigationProp = NativeStackNavigationProp<AppStackParamList>;
function NextDelivery() {
  const carouselRef = React.useRef<ICarouselInstance>(null);
  const navigation = useNavigation<CarouselNavigationProp>();
  const { t } = useI18n();
  const openMapSelector = (nextDelivery: IOrder) => {
    const fullAddress = `${nextDelivery.address}, ${nextDelivery.city}, ${nextDelivery.postalCode}`;

    const encodedAddress = encodeURIComponent(fullAddress);

    const mapUrl = Platform.select({
      ios: `maps:0,0?q=${encodedAddress}`,
      android: `geo:0,0?q=${encodedAddress}`,
      default: `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
    });

    Linking.openURL(mapUrl).catch((err) =>
      console.error("Ocorreu um erro ao abrir o mapa:", err)
    );
  };

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Carousel
        ref={carouselRef}
        width={CAROUSEL_ITEM_WIDTH}
        height={CARD_HEIGHT}
        data={deliveries.orders}
        windowSize={5}
        // {...(containerWidth !== Dimensions.get("window").width && {
        //   mode: "horizontal-stack",
        // })}
        renderItem={({ item }) => (
          <View
            style={{
              flex: 1,
              width: "100%",
              height: "100%",
              borderWidth: 1,
              borderRadius: 20,
              borderColor: theme.palette.primary.main,
              backgroundColor: theme.palette.background.glass,
              justifyContent: "center",
            }}
          >
            <View style={styles.container}>
              <View style={styles.header}>
                <View
                  style={[
                    styles.indexWrapper,
                    {
                      backgroundColor:
                        theme.constants.PROGRESS_COLORS[item.type],
                    },
                  ]}
                >
                  <TextField style={styles.index}>{item.index}</TextField>
                </View>
                <TextField style={styles.title} numberOfLines={1}>
                  {item.name}
                </TextField>
              </View>
              <View style={styles.body}>
                <View style={styles.addressWrapper}>
                  <TextField style={styles.bodyHeaderText} numberOfLines={1}>
                    {item.address}
                  </TextField>
                  <TextField style={styles.bodySubheaderText} numberOfLines={1}>
                    {item.city} - {item.postalCode}
                  </TextField>
                </View>
                <View style={styles.infoWrapper}>
                  <TextField style={styles.itemsXInvoices}>
                    {item.itemsQty}x{item.invoicesQty}
                  </TextField>
                  <SeparatorText />
                  <KegEmpty
                    size={25}
                    fill={
                      item.keg
                        ? theme.palette.common.keg
                        : theme.palette.common.lightGrey
                    }
                  />
                  <FontAwesome6
                    name="arrow-up-from-bracket"
                    size={20}
                    color={
                      item.pickup
                        ? theme.palette.common.pickup
                        : theme.palette.common.lightGrey
                    }
                  />
                </View>
                <View style={styles.bodyButtons}>
                  <TouchableOpacity
                    style={styles.infoButton}
                    onPress={() =>
                      navigation.navigate("DeliveryDetails", {
                        deliveryInfo: item,
                        kegDeliveryLocationsIds:
                          deliveries.kegDeliveryLocationsIds,
                        pickupLocationsIds: deliveries.pickupLocationsIds,
                      })
                    }
                  >
                    <TextField style={styles.buttonText}>Info</TextField>
                    <FontAwesome6 name="circle-info" size={24} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.directionsButton}
                    onPress={() => openMapSelector(item)}
                  >
                    <TextField style={styles.buttonText}>
                      {t("pages.home.nextDelivery.go")}
                    </TextField>
                    <FontAwesome6 name="location-arrow" size={24} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

export default NextDelivery;
const baseButton: ViewStyle = {
  padding: 8,
  width: 100,
  alignItems: "center",
  justifyContent: "space-evenly",
  borderRadius: 999,
  flexDirection: "row",
};
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.palette.common.lightGrey,
    padding: 8,
    borderRadius: 20,
  },
  body: {
    padding: 8,
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  addressWrapper: {
    alignItems: "center",
  },
  bodyHeaderText: {
    fontFamily: theme.fonts.medium,
    fontSize: 18,
  },
  bodySubheaderText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
  },
  bodyButtons: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderRadius: 20,
    padding: 4,
    borderColor: theme.palette.primary.light,
  },
  infoWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    width: "100%",
  },
  container: {
    backgroundColor: theme.palette.background.main,
    borderRadius: 20,
    flex: 1,
  },
  brandLogo: { height: 20, width: 50, marginBottom: 4 },
  title: {
    fontFamily: theme.fonts.medium,
    fontSize: 16,
    maxWidth: 230,
  },
  index: {
    fontFamily: theme.fonts.medium,
    fontSize: 18,
  },
  indexWrapper: {
    justifyContent: "center",
    alignItems: "center",
    width: 35,
    height: 35,
    borderRadius: 999,
    borderColor: theme.palette.primary.dark,
    borderWidth: 1,
  },
  itemsXInvoices: {
    fontFamily: theme.fonts.bold,
    fontSize: 18,
    color: theme.palette.primary.main,
  },
  keg: {
    fontFamily: theme.fonts.bold,
    color: theme.palette.common.destructive,
    fontSize: 18,
  },
  infoButton: {
    ...baseButton,
    backgroundColor: theme.palette.primary.light,
  },
  directionsButton: {
    ...baseButton,
    backgroundColor: theme.palette.secondary.light,
  },
  buttonText: {
    fontFamily: theme.fonts.medium,
    fontSize: 14,
  },
});
