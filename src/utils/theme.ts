const palette = {
  // primary: {
  //   main: "#A9D6E5",
  //   light: "#DFF6FF",
  // },
  primary: {
    main: "#70c1e0",
    light: "#DFF6FF",
    dark: "#3a8bb0",
  },
  secondary: {
    main: "#E3DFF3",
    light: "#CFFFE5",
  },
  text: {
    dark: "#1b1b1b",
    light: "#ffffff",
    grey: "#aaa",
  },
  common: {
    destructive: "#FD3E3D",
    lightGrey: "#ddd",
    pickup: "#FF8F00",
    keg: "#C62828",
    start: "#4CAF50",
    stop: "#F44336",
  },
  background: {
    main: "#FFFFFF",
    glass: "rgba(255,255,255,0.6)",
    strongGlass: "rgba(255,255,255,0.8)",
  },
};

export const theme = {
  palette,
  fonts: {
    regular: "Poppins_400Regular",
    semibold: "Poppins_600SemiBold",
    medium: "Poppins_500Medium",
    bold: "Poppins_700Bold",
    regular_italic: "Poppins_400Regular_Italic",
  },
  gradients: {
    main: [palette.primary.light, palette.primary.main] as const,
  },
  constants: {
    PROGRESS_COLORS: {
      lcbo_beer: "#B3E5FC",
      big_retail: "#C8E6C9",
      horeca: "#FFCCBC",
      convenience: "#FFECB3",
      d2c: "#E1BEE7",
      others: "#ddd",
    },
  },
};

// export const theme = {
//   colors: {
//     primary: { main: "#43a047", light: "#a5d6a7" },
//     text: {
//       dark: "#1b1b1b",
//       light: "#fff",
//       grey: "#6b6b6b",
//     },
//     common: {
//       destructive: "#FD3E3D",
//     },
//   },
//   fonts: {
//     regular: "Poppins_400Regular",
//     semibold: "Poppins_600SemiBold",
//     medium: "Poppins_500Medium",
//     bold: "Poppins_700Bold",
//   },
// };
