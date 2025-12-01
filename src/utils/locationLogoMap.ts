const LOGO_BASE_PATH = "../../assets/locationLogos/";

export const LOGO_MAP: Record<string, any> = {
  "beerstore.png": require(LOGO_BASE_PATH + "beerstore.png"),
  "circlek.png": require(LOGO_BASE_PATH + "circlek.png"),
  "independent.png": require(LOGO_BASE_PATH + "independent.png"),
  "lcbo.png": require(LOGO_BASE_PATH + "lcbo.png"),
  "nofrills.png": require(LOGO_BASE_PATH + "nofrills.png"),
  "sobeys.png": require(LOGO_BASE_PATH + "sobeys.png"),
  "zehrs.png": require(LOGO_BASE_PATH + "zehrs.png"),
};
export const LOGO_ASSET_LIST = Object.values(LOGO_MAP);
