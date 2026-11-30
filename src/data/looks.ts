export interface LookPieceRef {
  /** Index number shown on the model hotspot pin (1..4) */
  pinNumber: number;
  /** Short category/layer label displayed in the sidebar & modal */
  layerLabel: string;
  /** Product ID matching src/data/catalog.ts */
  productId: string;
  /** Hotspot horizontal position (%) from left of the model frame */
  x: number;
  /** Hotspot vertical position (%) from top of the model frame */
  y: number;
}

export interface LookbookEntry {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  genderLabel: "مردانه" | "زنانه";
  imageSrc: string;
  pieces: LookPieceRef[];
}

export const BUNDLE_DISCOUNT_PERCENT = 10;

export const LOOKS: LookbookEntry[] = [
  {
    id: "look-01",
    number: "۰۱",
    title: "سپیده نخست",
    subtitle: "پاییز و زمستان ۱۴۰۵",
    genderLabel: "مردانه",
    imageSrc: "/images/looks/first-frost.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "روپوش",
        productId: "p-trench",
        x: 37,
        y: 35,
      },
      {
        pinNumber: 2,
        layerLabel: "بافت",
        productId: "p-sweater",
        x: 50,
        y: 30,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-jeans",
        x: 56,
        y: 63,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-boots",
        x: 42,
        y: 90,
      },
    ],
  },
  {
    id: "look-02",
    number: "۰۲",
    title: "بارانی کلاسیک",
    subtitle: "کالکشن پاییزه بانوان",
    genderLabel: "زنانه",
    imageSrc: "/images/looks/women-trench.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "پالتو",
        productId: "p-women-trench",
        x: 39,
        y: 37,
      },
      {
        pinNumber: 2,
        layerLabel: "بافت",
        productId: "p-women-knit",
        x: 51,
        y: 28,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-women-trousers",
        x: 55,
        y: 62,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-black-boots",
        x: 45,
        y: 90,
      },
    ],
  },
  {
    id: "look-03",
    number: "۰۳",
    title: "ساعت اسپرسو",
    subtitle: "استایل چرم و لینن",
    genderLabel: "مردانه",
    imageSrc: "/images/looks/espresso-hour.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "کت چرم",
        productId: "p-leather",
        x: 38,
        y: 33,
      },
      {
        pinNumber: 2,
        layerLabel: "پیراهن",
        productId: "p-linen",
        x: 51,
        y: 31,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-trousers",
        x: 56,
        y: 64,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-black-boots",
        x: 42,
        y: 90,
      },
    ],
  },
  {
    id: "look-04",
    number: "۰۴",
    title: "چرم و ابریشم",
    subtitle: "استایل شهری بانوان",
    genderLabel: "زنانه",
    imageSrc: "/images/looks/women-leather.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "کت چرم",
        productId: "p-leather",
        x: 39,
        y: 32,
      },
      {
        pinNumber: 2,
        layerLabel: "شومیز",
        productId: "p-linen",
        x: 50,
        y: 31,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-jeans",
        x: 55,
        y: 63,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-boots",
        x: 45,
        y: 90,
      },
    ],
  },
  {
    id: "look-05",
    number: "۰۵",
    title: "قدم‌زدن پاییزی",
    subtitle: "لایه‌پوشی مدرن",
    genderLabel: "مردانه",
    imageSrc: "/images/looks/autumn-walk.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "اورکت",
        productId: "p-editorial-set",
        x: 36,
        y: 37,
      },
      {
        pinNumber: 2,
        layerLabel: "هودی",
        productId: "p-hoodie",
        x: 50,
        y: 31,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-jeans",
        x: 56,
        y: 64,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-boots",
        x: 42,
        y: 90,
      },
    ],
  },
  {
    id: "look-06",
    number: "۰۶",
    title: "مینیمال پاییزی",
    subtitle: "کلاسیک و گرم",
    genderLabel: "زنانه",
    imageSrc: "/images/looks/women-minimal.png",
    pieces: [
      {
        pinNumber: 1,
        layerLabel: "اورکت",
        productId: "p-editorial-set",
        x: 39,
        y: 37,
      },
      {
        pinNumber: 2,
        layerLabel: "بافت",
        productId: "p-sweater",
        x: 50,
        y: 28,
      },
      {
        pinNumber: 3,
        layerLabel: "شلوار",
        productId: "p-jeans",
        x: 55,
        y: 63,
      },
      {
        pinNumber: 4,
        layerLabel: "کفش",
        productId: "p-black-boots",
        x: 44,
        y: 90,
      },
    ],
  },
];
