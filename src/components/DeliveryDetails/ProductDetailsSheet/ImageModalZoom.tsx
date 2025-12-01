import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect } from "react";
import ImageViewer from "react-native-image-zoom-viewer";
import { Ionicons } from "@expo/vector-icons";
import TextField from "../../TextField";
import { theme } from "../../../utils/theme";
import { SafeAreaView } from "react-native-safe-area-context";

interface ImageModalZoomProps {
  isModalVisible: boolean;
  setIsModalVisible: (val: boolean) => void;
  imagesArray: string[];
  selectedImageIndex: number;
}

const formatImagesForViewer = (imagesArray: string[]): { url: string }[] => {
  return imagesArray.map((imagePath) => ({
    url: "",
    props: {
      source: imagePath,
    },
  }));
};

const titlesArr = ["Box Image", "Unit Image", "Brand Logo"];

const ImageModalZoom = ({
  isModalVisible,
  setIsModalVisible,
  imagesArray,
  selectedImageIndex,
}: ImageModalZoomProps) => {
  const viewerImages = formatImagesForViewer(imagesArray);

  useEffect(() => {
    console.log(selectedImageIndex);
  }, [imagesArray, selectedImageIndex]);

  return (
    <Modal
      visible={isModalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setIsModalVisible(false)}
      style={styles.modal}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ImageViewer
          imageUrls={viewerImages}
          index={selectedImageIndex}
          enableSwipeDown
          onSwipeDown={() => setIsModalVisible(false)}
          loadingRender={() => (
            <ActivityIndicator
              size="large"
              style={{ transform: [{ scale: 2 }] }}
              color={theme.palette.primary.main}
            />
          )}
          saveToLocalByLongPress={false}
          backgroundColor={theme.palette.background.strongGlass}
          renderHeader={(curIdx) => (
            <View style={styles.headerWrapper}>
              <TextField style={styles.description}>
                {curIdx != undefined && titlesArr[curIdx]}
              </TextField>
              <TextField style={styles.indicatorText}>
                {curIdx! + 1}/{viewerImages.length}
              </TextField>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <Ionicons
                  name="close-circle"
                  style={styles.closeIcon}
                  size={48}
                  color={theme.palette.primary.light}
                />
              </TouchableOpacity>
            </View>
          )}
          renderIndicator={() => <View />}
        />
      </SafeAreaView>
    </Modal>
  );
};

export default ImageModalZoom;

const styles = StyleSheet.create({
  modal: {
    flex: 1,
  },
  headerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 24,
    alignItems: "center",
    width: "100%",
    position: "absolute",
    top: 0,
    zIndex: 10,
    backgroundColor: theme.palette.primary.dark,
  },
  description: {
    color: theme.palette.primary.light,
    width: 100,
    textAlign: "left",
  },
  closeIcon: {
    width: 100,
    textAlign: "right",
  },
  indicatorText: {
    color: theme.palette.primary.light,
    fontSize: 14,
    textAlign: "center",
    flex: 1,
  },
});
