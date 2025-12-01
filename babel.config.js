module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // [
      //   "expo-camera",
      //   {
      //     cameraPermission: "Allow Trevo to access your camera",
      //     microphonePermission: "Allow Trevo to access your microphone",
      //     recordAudioAndroid: true,
      //   },
      // ],
      ["react-native-reanimated/plugin", { strict: false }],
    ],
  };
};
