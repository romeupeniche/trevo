interface IReceiver {
  id: string;
  name: string;
  image: string | null;
  imageFont: string | null;

  address: string;
  city: string;
  postalCode: string; // postal code A1B 2C3

  coordinates: {
    lat: number;
    lng: number;
  };

  phone: string;
  type:
    | "supermarket" // Walmart, Sobeys, etc.
    | "liquor_store" // LCBO, Beer Store
    | "bar"
    | "convenience";
}

interface IProduct {
  id: string;
  name: string;
  image: string | null; //file
  imageFont: string | null;
  sender: string;
  brand: string;
  category: "beer" | "wine" | "whiskey" | "vodka" | "cider";
  unitType: null | "bottle" | "can";
  packageType: "box" | "24 pack" | "12 pack" | "6 pack" | "keg";
  volume:
    | "20L"
    | "30L"
    | "50L"
    | "58L" /* apenas pra kegs */
    | "473ml"
    | "568ml";
  weight: string;
}

interface ISender {
  id: string;
  name: string;
  address: string;
}

interface IOrderItem {
  productId: string; // id do produto
  quantity: number; // quantas unidades
}

interface IOrder {
  id: string;
  receiver: IReceiver;
  sender: ISender;
  items: IOrderItem[]; // lista de produtos
  status: "pending" | "success" | "failed" | "partial";
  notes: null | string; // observações do pedido
}

const receiver_data = {
  address,
  coordinates,
  phoneNum,
  type,
};

const product_data = {
  name,
  image,
  brand,
};

const order_data = {};
