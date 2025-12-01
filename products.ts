interface IProduct {
  id: string;
  name: string;
  image: string | null; //file
  imageFont: string | null;
  senderId: string;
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

const products: IProduct[] = [
  {
    id: "1",
    image: "./assets/productsImages/1.jpg",
    imageFont: "The Beer Man Website",
    brand: "Flying Monkeys",
    category: "beer",
    name: "Juicy Ass",
    packageType: "24 pack",
    volume: "473ml",
    unitType: "can",
    weight: "...",
    senderId: "1",
  },
  {
    id: "2",
    image: "./assets/productsImages/2.jpg",
    imageFont: "LCBO Website",
    brand: "Flying Monkeys",
    category: "beer",
    name: "Juicy Ass",
    packageType: "24 pack",
    volume: "473ml",
    unitType: "can",
    weight: "...",
    senderId: "1",
  },
];
