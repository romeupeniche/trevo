export type TDeliveryType = "delivery" | "pickup" | "delivery_keg";
export type TOrderType =
  | "lcbo_beer"
  | "big_retail"
  | "horeca"
  | "convenience"
  | "d2c"
  | "others";

export interface IItem {
  productInternalRefCode: string;
  type: TDeliveryType;
  qty: number;
}

export interface IInvoice {
  number: number;
  brandId: string;
  status: "pending" | "success" | "failed" | "partial";
  notes: string[];
  items: IItem[];
}

export interface IInvoiceEntry {
  number: number;
  status: "success" | "partial" | "failed";
  photos: string[];
}

export interface IOrder {
  id: string;
  index: number;
  name: string;
  address: string;
  postalCode: string;
  city: string;
  type: TOrderType;
  itemsQty: number;
  invoicesQty: number;
  keg: boolean;
  pickup: boolean;
  image:
    | "beerstore.png"
    | "circlek.png"
    | "independent.png"
    | "lcbo.png"
    | "nofrills.png"
    | "sobeys.png"
    | "zehrs.png"
    | null;
  invoices: IInvoice[];
}

export interface IDeliveries {
  truckNumber: string;
  issueDate: string;
  kegDeliveryLocationsIds: number[];
  pickupLocationsIds: number[];
  orders: IOrder[];
}

export type AuthStackParamList = {
  Login: { lastUser?: { username: string; name: string } } | undefined;
  Settings: undefined;
  Welcome: undefined;
};

export type AppStackParamList = {
  Tabs: undefined;
  DeliveryDetails: {
    deliveryInfo: IOrder;
    kegDeliveryLocationsIds: number[];
    pickupLocationsIds: number[];
  };
  PhotoCapture: {
    deliveryInfo: IOrder;
    mode: "initial" | "add" | "replace";
    invoiceEntryNumber?: number;
    onPhotoConfirmed?: (
      invoiceNumber: number,
      uri: string,
      mode: "add" | "replace"
    ) => void;
  };
  OrderPhotosConfirmation: {
    finalPhotos: IInvoiceEntry[];
    deliveryInfo: IOrder;
    proofOfDelivery: string;
  };
};

export type BottomTabParamList = {
  Dashboard: undefined;
  SettingsScreen: undefined;
};

export interface IDeliveryMetrics {
  totalStops: number;
  totalPackages: number;
  totalKegs: number;
  totalPickups: number;
  totalInvoices: number;
  totalWeight: number;
}
export interface ICategoryProgress {
  type: TOrderType;
  totalStops: number;
  completedStops: number;
}
