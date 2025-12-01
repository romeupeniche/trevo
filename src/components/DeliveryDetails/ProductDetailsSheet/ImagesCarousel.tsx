import { Text, TouchableOpacity, View } from "react-native";
import {
  Extrapolation,
  interpolate,
  useSharedValue,
} from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import { useEffect, useRef, useState } from "react";
import { Image } from "expo-image";
import { theme } from "../../../utils/theme";
import { FontAwesome5 } from "@expo/vector-icons";
import ImageModalZoom from "./ImageModalZoom";

const defaultIconsArray = ["archive", "search-plus"];

const ITEM_WIDTH = 400;
const IMAGE_HEIGHT = 150;

function Index({
  productImagesArr,
  brandLogo,
}: {
  productImagesArr: string[];
  brandLogo: string;
}) {
  const progress = useSharedValue<number>(0);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const baseOptions = {
    vertical: false,
    width: ITEM_WIDTH,
    height: IMAGE_HEIGHT,
  } as const;

  useEffect(() => {
    ref.current?.scrollTo({
      count: 0,
      animated: false,
    });
    setCurrentIndex(0);
  }, [productImagesArr]);

  const iconsArray = [
    ...defaultIconsArray.slice(productImagesArr.length === 1 ? 1 : 0),
    "building",
  ];

  const imagesArray = [...productImagesArr, brandLogo];

  const ref = useRef<ICarouselInstance>(null);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  const handleImagePress = (idx: number) => {
    setCurrentIndex(idx);
    setIsModalVisible(true);
  };

  return (
    <View style={{ marginBottom: 30 }}>
      <View
        style={{
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Carousel
          ref={ref}
          {...baseOptions}
          loop
          onProgressChange={progress}
          data={imagesArray}
          // enabled={productImagesArr.length > 1}
          onSnapToItem={(index) => setCurrentIndex(index)}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => handleImagePress(index)}>
              <Image
                source={item}
                style={{
                  width: "100%",
                  height: IMAGE_HEIGHT,
                  alignSelf: "center",
                  marginBottom: 8,
                }}
                contentFit="contain"
              />
            </TouchableOpacity>
          )}
        />
      </View>
      <Pagination.Custom
        progress={progress}
        data={iconsArray}
        size={10}
        dotStyle={{
          borderRadius: 16,
          backgroundColor: theme.palette.primary.main,
        }}
        activeDotStyle={{
          borderRadius: 8,
          width: 40,
          height: 30,
          overflow: "hidden",
          backgroundColor: theme.palette.primary.light,
        }}
        containerStyle={{
          gap: 5,
          alignItems: "center",
          height: 10,
        }}
        horizontal
        onPress={onPressPagination}
        renderItem={(iconName) => (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FontAwesome5
              name={iconName}
              size={20}
              color={theme.palette.primary.main}
            />
          </View>
        )}
      />
      <ImageModalZoom
        selectedImageIndex={currentIndex}
        imagesArray={imagesArray}
        isModalVisible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
      />
    </View>
  );
}

export default Index;
