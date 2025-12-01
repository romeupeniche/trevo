import { IDeliveries } from "../types";
// #18 e #48 "Jim Thomson" e "Frank Chalmers" nao existe na rota ou app
// os invoices tem que permanescer em ordem, pq dai ele vai calcular o stopNumber usando o index do local e o index do obj no array de invoices
export const deliveries: IDeliveries = {
  truckNumber: "LONDON 4",
  issueDate: "9/29/2025",
  kegDeliveryLocationsIds: [47],
  pickupLocationsIds: [30],
  orders: [
    {
      id: "LCBO_STRATHROY_216_N7G4G2",
      index: 1,
      name: "LCBO - Strathroy (216)",
      address: "70 Carroll Street East",
      postalCode: "N7G 4G2",
      city: "Strathroy, ON",
      type: "lcbo_beer",
      itemsQty: 5,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 350555,
          brandId: "TOWNBR",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "SQWCAN",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 350516,
          brandId: "FLYMNK",
          status: "pending",
          notes: [
            "DELIVERY DRIVER: KNOCK ON BACK DOOR AND RING DOORBELL",
            "PREFERRED HOURS OF DELIVERY 11-4",
          ],
          items: [
            {
              productInternalRefCode: "31448",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "CIRCLE_K_N0M2S0",
      index: 3,
      name: "Circle K",
      address: "5302 Nauvoo Road",
      postalCode: "N0M 2S0",
      city: "Watford, ON",
      type: "convenience",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: "circlek.png",
      invoices: [
        {
          number: 350713,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-10-24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_WATFORD_328_N0M2S0",
      index: 4,
      name: "LCBO - Watford (328)",
      address: "538 Huron Street",
      postalCode: "N0M 2S0",
      city: "Watford, ON",
      type: "lcbo_beer",
      itemsQty: 5,
      invoicesQty: 3,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 350567,
          brandId: "CMROBR",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "GAME-473-24",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 350511,
          brandId: "FLYMNK",
          status: "pending",
          notes: [
            "DELIVERY DRIVER: KNOCK ON BACK DOOR AND RING DOORBELL",
            "PREFERRED HOURS OF DELIVERY 11-4",
          ],
          items: [
            {
              productInternalRefCode: "12169",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 350587,
          brandId: "CMROBR",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "CHOK-473-24",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_PETROLIA_133_N0N1R0",
      index: 7,
      name: "LCBO - Petrolia (133)",
      address: "4353 Petrolia Line",
      postalCode: "N0N 1R0",
      city: "Petrolia, ON",
      type: "lcbo_beer",
      itemsQty: 2,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 350572,
          brandId: "GRTLKS",
          status: "pending",
          notes: [
            "**Store has requested that deliveries are made through the front door**",
          ],
          items: [
            {
              productInternalRefCode: "458-273",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "HEIDI_S_YOUR_INDEPENDING_GROCER_6352_N0N1R0",
      index: 8,
      name: "Heidi's Your Independing Grocer - 6352",
      address: "4136 Petrolia Line",
      postalCode: "N0N 1R0",
      city: "Petrolia, ON",
      type: "big_retail",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: "independent.png",
      invoices: [
        {
          number: 351430,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "45388",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_DRESDEN_161_N0P1M0",
      index: 9,
      name: "LCBO - Dresden (161)",
      address: "188 Lindsley Street West",
      postalCode: "N0P 1M0",
      city: "Dresden, ON",
      type: "lcbo_beer",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 344311,
          brandId: "CALABO",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BOGIE005",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_CHATHAM_427_N7L0E9",
      index: 10,
      name: "LCBO - Chatham (427)",
      address: "807 St Clair Street",
      postalCode: "N7L 0E9",
      city: "Chatham, ON",
      type: "lcbo_beer",
      itemsQty: 11,
      invoicesQty: 3,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 349075,
          brandId: "CMROBR",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "CHOK-473-24",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 337196,
          brandId: "SPMILL",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "TSW750",
              type: "delivery",
              qty: 2,
            },
            {
              productInternalRefCode: "SMW750",
              type: "delivery",
              qty: 2,
            },
            {
              productInternalRefCode: "HASKAP375",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 348968,
          brandId: "BELLWO",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "WW-473C24",
              type: "delivery",
              qty: 2,
            },
            {
              productInternalRefCode: "GT-473C24",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "CAYLE_S_NO_FRILLS_6424_N0P2L0",
      index: 13,
      name: "Cayle's No Frills - 6424",
      address: "59 Mill Street East",
      postalCode: "N0P 2L0",
      city: "Tilbury, ON",
      type: "big_retail",
      itemsQty: 2,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "nofrills.png",
      invoices: [
        {
          number: 351928,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350406,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "HS24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "CIRCLE_K_N0P2L0",
      index: 15,
      name: "Circle K",
      address: "90 Queen Street North",
      postalCode: "N0P 2L0",
      city: "Tilbury, ON",
      type: "convenience",
      itemsQty: 6,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "circlek.png",
      invoices: [
        {
          number: 351859,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "22930",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 352025,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 3,
            },
          ],
        },
      ],
    },
    {
      id: "TILBURY_GOLF_CLUB_N0P1J0",
      index: 17,
      name: "Tilbury Golf Club",
      address: "20425 Middle Side Road",
      postalCode: "N0P 1J0",
      city: "Tilbury, ON",
      type: "horeca",
      itemsQty: 8,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 352075,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "TB-REG-473ML",
              type: "delivery",
              qty: 4,
            },
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 2,
            },
            {
              productInternalRefCode: "FUSION-CRAN-355ML",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "DAIRYMART_N8H4V4",
      index: 19,
      name: "Dairymart",
      address: "256 Oak Street East",
      postalCode: "N8H 4V4",
      city: "Leamington, ON",
      type: "convenience",
      itemsQty: 2,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 351220,
          brandId: "EQBREW",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "3000-C24355",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "41339",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "BELLEVIEW_GOLF_CLUB_N0R1V0",
      index: 20,
      name: "Belleview Golf Club",
      address: "436 Belle River Road South",
      postalCode: "N0R 1V0",
      city: "Woodslee, ON",
      type: "horeca",
      itemsQty: 2,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 352071,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "ZEHRS_5084_N9H1S4",
      index: 21,
      name: "Zehrs - 5084",
      address: "5890 Malden Road",
      postalCode: "N9H 1S4",
      city: "Windsor, ON",
      type: "big_retail",
      itemsQty: 4,
      invoicesQty: 4,
      keg: false,
      pickup: false,
      image: "zehrs.png",
      invoices: [
        {
          number: 352010,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "WA24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 352093,
          brandId: "REFOOL",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "38006",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350615,
          brandId: "REFOOL",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "34282",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 351279,
          brandId: "COLART",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "10001-CA-C4X473",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "SOBEYS_5095_N9V1Z5",
      index: 25,
      name: "Sobeys - 5095",
      address: "83 Sandwich Street South",
      postalCode: "N9V 1Z5",
      city: "Amherstburg, ON",
      type: "big_retail",
      itemsQty: 16,
      invoicesQty: 5,
      keg: false,
      pickup: false,
      image: "sobeys.png",
      invoices: [
        {
          number: 350742,
          brandId: "WHIWAT",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "WHITE011",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 351734,
          brandId: "EQBREW",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "3006-C12355PP",
              type: "delivery",
              qty: 6,
            },
          ],
        },
        {
          number: 350885,
          brandId: "COLART",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "10001-CA-C1X473",
              type: "delivery",
              qty: 3,
            },
          ],
        },
        {
          number: 350884,
          brandId: "COLART",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "33004-CA-CS8X355",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 350405,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "HS24C",
              type: "delivery",
              qty: 3,
            },
          ],
        },
      ],
    },
    {
      id: "ROB_AND_TINAS_NO_FRILLS_6434_N9V1Z9",
      index: 30,
      name: "Rob and Tinas No Frills - 6434",
      address: "181 Sandwich Street South",
      postalCode: "N9V 1Z9",
      city: "Amherstburg, ON",
      type: "big_retail",
      itemsQty: 8,
      invoicesQty: 7,
      keg: false,
      pickup: true,
      image: "nofrills.png",
      invoices: [
        {
          number: 352058,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-CRAN-355ML",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350991,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "3SD-20-24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 351024,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "PD24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 351059,
          brandId: "BENCHB",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BB0018",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 352057,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350581,
          brandId: "REFOOL",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "34282",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 351407,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "45388",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 367075, // numero inventado, nao tem disponivel o numero real
          brandId: "GRTLKS",
          status: "pending",
          notes: ["Pickup 5 cases of Pumpkin Ale"],
          items: [
            {
              productInternalRefCode: "16-870",
              type: "pickup",
              qty: 5,
            },
          ],
        },
      ],
    },
    {
      id: "SUPER_GREEN_CONVENIENCE_N9V2A9",
      index: 38,
      name: "Super Green Convenience",
      address: "321 Sandwich Street South",
      postalCode: "N9V 2A9",
      city: "Amherstburg, ON",
      type: "convenience",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 350716,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-10-06C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "THE_BEER_STORE_3263_N9V1N5",
      index: 39,
      name: "The Beer Store (3263)",
      address: "80 Park Street",
      postalCode: "N9V 1N5",
      city: "Amherstburg, ON",
      type: "lcbo_beer",
      itemsQty: 4,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: "beerstore.png",
      invoices: [
        {
          number: 351877,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 4,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_AMHERSTBURG_109_N9V3G5", // closing time mon-thurs 10am-8pm
      index: 40,
      name: "LCBO - Amherstburg (109)",
      address: "400 Sandwich Street South",
      postalCode: "N9V 3G5",
      city: "Amherstburg, ON",
      type: "lcbo_beer",
      itemsQty: 22,
      invoicesQty: 7,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 350586,
          brandId: "CMROBR",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "CHOK-473-24",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 342948,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "688507",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "22930",
              type: "delivery",
              qty: 3,
            },
          ],
        },
        {
          number: 351371,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "22930",
              type: "delivery",
              qty: 3,
            },
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 2,
            },
            {
              productInternalRefCode: "12169",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 352079,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "RJS24C",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "UNGO24C",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 344080,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "HS24C",
              type: "delivery",
              qty: 1,
            },
            {
              productInternalRefCode: "WA24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 352138,
          brandId: "SAWDCT",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "80818662000704",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350601,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-20-24C",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "GILLIGAN_S_AMHERSTBURG_N9V3L4",
      index: 47,
      name: "Gilligan's Amherstburg",
      address: "400 Sandwich Street South",
      postalCode: "N9V 3L4",
      city: "Amherstburg, ON",
      type: "horeca",
      itemsQty: 2,
      invoicesQty: 1,
      keg: true,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 345022,
          brandId: "GRTLKS",
          status: "pending",
          notes: [
            "Delivery driver: Please deliver through the front door if it's before 12 noon. Back door if it's after. For any delivery issues, please call: Main contact - Dave (519-792-3937) GLB contact - Lee (519-993-1833)",
          ],
          items: [
            {
              productInternalRefCode: "GLBLAGER0058",
              type: "delivery_keg",
              qty: 1,
            },
            {
              productInternalRefCode: "242-545",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "SEVEN_LAKES_CHAMPIONSHIP_GOLF_N9H0E5",
      index: 49,
      name: "Seven Lakes Championship Golf",
      address: "7200 Disputed Road",
      postalCode: "N9H 0E5",
      city: "LaSalle, ON",
      type: "horeca",
      itemsQty: 12,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 352076,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "TB-REG-473ML",
              type: "delivery",
              qty: 4,
            },
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 4,
            },
            {
              productInternalRefCode: "AZALEAPINEAPPLE-355ML",
              type: "delivery",
              qty: 4,
            },
          ],
        },
      ],
    },
    {
      id: "NICK_KRAYACICH_N9J3C5",
      index: 50,
      name: "Nick Krayacich",
      address: "942 Kenwood Blvd",
      postalCode: "N9J 3C5",
      city: "LaSalle, ON",
      type: "d2c",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 352076,
          brandId: "WINEAL",
          status: "pending",
          notes: ["Exp: Sept 2025"],
          items: [
            {
              productInternalRefCode: "DR",
              type: "delivery",
              qty: 4,
            },
          ],
        },
      ],
    },
    {
      id: "THE_BEER_STORE_3259_N9J2B5",
      index: 51,
      name: "The Beer Store (3259)",
      address: "1539 Front Road",
      postalCode: "N9J 2B5",
      city: "LaSalle, ON",
      type: "lcbo_beer",
      itemsQty: 14,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "beerstore.png",
      invoices: [
        {
          number: 351873,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 4,
            },
          ],
        },
        {
          number: 350785,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "HS24C",
              type: "delivery",
              qty: 10,
            },
          ],
        },
      ],
    },
    {
      id: "CIRCLE_K_751_N9J2A3",
      index: 53,
      name: "Circle K (751)",
      address: "751 Front Road",
      postalCode: "N9J 2A3",
      city: "LaSalle, ON",
      type: "convenience",
      itemsQty: 2,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "circlek.png",
      invoices: [
        {
          number: 350714,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-10-24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350769,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "508572",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "LCBO_LASALLE_370",
      index: 55,
      name: "LCBO - LaSalle (370)",
      address: "1825 Wyoming Avenue",
      postalCode: "N9H 0C7",
      city: "LaSalle, ON",
      type: "lcbo_beer",
      itemsQty: 21,
      invoicesQty: 8,
      keg: false,
      pickup: false,
      image: "lcbo.png",
      invoices: [
        {
          number: 350664,
          brandId: "GRTLKS",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "16-870",
              type: "delivery",
              qty: 3,
            },
          ],
        },
        {
          number: 351942,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "RJS24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 351944,
          brandId: "MASCOT",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "47454",
              type: "delivery",
              qty: 2,
            },
          ],
        },
        {
          number: 350488,
          brandId: "REFOOL",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "47452",
              type: "delivery",
              qty: 4,
            },
          ],
        },
        {
          number: 350561,
          brandId: "SIDELA",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "47328",
              type: "delivery",
              qty: 4,
            },
            {
              productInternalRefCode: "46841",
              type: "delivery",
              qty: 4,
            },
          ],
        },
        {
          number: 350629,
          brandId: "MASCOT",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "37000",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350604,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-20-24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350690,
          brandId: "FLYMNK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "688507",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "DR_ANAT_RAVID_MEDICAL_CORPORATION_N9E4N2",
      index: 63,
      name: "Dr Anat Ravid Medical Corporation",
      address: "2250 Mario Road",
      postalCode: "N9E 4N2",
      city: "Windsor, ON",
      type: "d2c",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 351563,
          brandId: "WINEAL",
          status: "pending",
          notes: [
            "I would like it to be left near the door in case I am  not at home.",
            "Exp: Sept 2025",
          ],
          items: [
            {
              productInternalRefCode: "DM",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "CIRCLE_K_N9H2E1",
      index: 64,
      name: "Circle K",
      address: "2055 Sandwich West Parkway",
      postalCode: "N9H 2E1",
      city: "LaSalle, ON",
      type: "convenience",
      itemsQty: 3,
      invoicesQty: 2,
      keg: false,
      pickup: false,
      image: "circlek.png",
      invoices: [
        {
          number: 350376,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "FUSION-GRAPE-355ML",
              type: "delivery",
              qty: 1,
            },
          ],
        },
        {
          number: 350466,
          brandId: "AMSTER",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "BON-10-24C",
              type: "delivery",
              qty: 2,
            },
          ],
        },
      ],
    },
    {
      id: "URE_S_COUNTRY_KITCHEN_&_VARIETY_INC_N0R1G0",
      index: 66,
      name: "Ure's Country Kitchen & Variety Inc",
      address: "6000 Essex County Rd 20",
      postalCode: "N0R 1G0",
      city: "Amherstburg, ON",
      type: "horeca",
      itemsQty: 1,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 350625,
          brandId: "NICBRK",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "HS24C",
              type: "delivery",
              qty: 1,
            },
          ],
        },
      ],
    },
    {
      id: "ROSELAND_GOLF_CLUB_N9G1S8",
      index: 67,
      name: "Roseland Golf Club",
      address: "455 Kennedy Drive West",
      postalCode: "N9G 1S8",
      city: "Windsor, ON",
      type: "horeca",
      itemsQty: 5,
      invoicesQty: 1,
      keg: false,
      pickup: false,
      image: null,
      invoices: [
        {
          number: 351124,
          brandId: "TBOGEY",
          status: "pending",
          notes: [],
          items: [
            {
              productInternalRefCode: "TB-REG-473ML",
              type: "delivery",
              qty: 5,
            },
          ],
        },
      ],
    },
  ],
};
// {
//       id: "",
//       index: ,
//       name: "",
//       address: "",
//       postalCode: "",
//       city: ", ON",
//       type: "",
//       itemsQty: ,
//       invoicesQty: ,
//       keg: false,
//       pickup: false,
//       image: ".png",
//       invoices: [
//         {
//   number: ,
//           brandId: "",
// status: "pending",
// notes: [],
//           items: [
//             {
//  productInternalRefCode: "",
//type:"delivery",
//               qty: ,
//             },
//           ],
//         },
//       ],
// },
