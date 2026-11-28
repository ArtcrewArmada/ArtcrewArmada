export const R2_PRODUCTS = "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products";
export const R2_FRANCE_PRODUCTS =
  "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Journal/8.%E0%B8%9D%E0%B8%A3%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%A8%E0%B8%AA%20Armada_France";
export const LINE_OA_HANDLE = "@artcrewarmada";
export const LINE_DIRECT_URL = "https://lin.ee/BIQsjjy";
export const CATALOG_STORAGE_KEY = "armada_product_catalog_v6";

export type CategoryCode = "BAG" | "DEC" | "JWL" | "ACC";
export type TechniqueCode = "PT" | "MW" | "PM" | "MM" | "CW" | "BD" | "CT";

export const CATEGORY_OPTIONS: {
  code: CategoryCode;
  labelTh: string;
  labelEn: string;
  shopCategory: "upcycling" | "jewelry" | "fiber";
}[] = [
  { code: "BAG", labelTh: "กระเป๋า (BAG)", labelEn: "Bags (BAG)", shopCategory: "upcycling" },
  { code: "JWL", labelTh: "เครื่องประดับ (JWL)", labelEn: "Jewelry (JWL)", shopCategory: "jewelry" },
  { code: "DEC", labelTh: "ของตกแต่ง (DEC)", labelEn: "Decor (DEC)", shopCategory: "fiber" },
  { code: "ACC", labelTh: "แอคเซสซอรี่ (ACC)", labelEn: "Accessories (ACC)", shopCategory: "upcycling" },
];

export const TECHNIQUE_OPTIONS: {
  code: TechniqueCode;
  name: string;
  descTh: string;
}[] = [
  { code: "PT", name: "Pull-Tab Upcycling", descTh: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล" },
  { code: "MW", name: "Macramé (Cotton Wax)", descTh: "ถักมาคราเม่เชือก Cotton Wax" },
  { code: "PM", name: "Primitive Macramé", descTh: "มาคราเม่และเส้นใยธรรมชาติ" },
  { code: "MM", name: "Micro-Macramé", descTh: "ไมโครมาคราเม่ละเอียด" },
  { code: "CW", name: "Chainmaille & Wire", descTh: "ห่วงถักโลหะและดัดลวด" },
  { code: "BD", name: "Bead Weaving", descTh: "ทอลูกปัดและดัดลวด" },
  { code: "CT", name: "Chromatic Thread", descTh: "งานทอเส้นใยและสีสัน" },
];

export interface ProductReview {
  author: string;
  verified: boolean;
  rating: number;
  date: string;
  commentTh: string;
  commentEn: string;
  commentFr: string;
}

export interface ShopProduct {
  id: number;
  title: string;
  productCode: string;
  sku: string;
  categoryCode: CategoryCode;
  techniqueCode: TechniqueCode;
  priceTHB?: number | null;
  category: "upcycling" | "jewelry" | "fiber";
  badge?: "1 OF 1" | "BEST SELLER" | "LIMITED" | "SOLD OUT";
  inStock: boolean;
  rating: number;
  reviewCount: number;
  materialTh: string;
  materialEn: string;
  materialFr: string;
  summaryTh: string;
  summaryEn: string;
  summaryFr: string;
  images: string[];
  specsTh: string[];
  specsEn: string[];
  specsFr: string[];
}

function pad3(n: number): string {
  return String(n).padStart(3, "0");
}

function deriveCodes(
  id: number,
  category: ShopProduct["category"]
): {
  categoryCode: CategoryCode;
  techniqueCode: TechniqueCode;
  productCode: string;
  sku: string;
} {
  const categoryCode: CategoryCode =
    category === "upcycling" ? "BAG" : category === "jewelry" ? "JWL" : "DEC";
  const techniqueCode: TechniqueCode =
    category === "upcycling" ? "PT" : category === "jewelry" ? "CW" : "MW";
  const productCode = `ARM-${categoryCode}-${pad3(id)}`;
  const sku = `${productCode}-${techniqueCode}`;
  return { categoryCode, techniqueCode, productCode, sku };
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 105,
    title: "ARMADA Paris Noir Tote",
    ...deriveCodes(105, "upcycling"),
    priceTHB: null,
    category: "upcycling",
    badge: "1 OF 1",
    inStock: true,
    rating: 5.0,
    reviewCount: 8,
    materialTh: "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล × Cotton Wax",
    materialEn: "Bag / Upcycled Aluminum Pull-Tab × Cotton Wax",
    materialFr: "Sac / Languettes d'Aluminium Recyclées × Cotton Wax",
    summaryTh:
      "กระเป๋าทรงโท้ทสีดำคลาสสิก ถักทอมือจากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิลผสานเชือก Cotton Wax พร้อมสายสะพายถักคู่และเหรียญตรา ARMADA",
    summaryEn:
      "Classic black tote hand-woven from upcycled aluminum pull-tabs and water-resistant Cotton Wax cord with braided handles and signature ARMADA medallion.",
    summaryFr:
      "Cabas noir classique tissé à la main en languettes d'aluminium recyclées et cordon Cotton Wax résistant à l'eau.",
    images: ["/images/products/armada-paris-noir-tote.jpg"],
    specsTh: [
      "วัสดุหลัก: ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล + เชือก Cotton Wax สีดำ",
      "ทนทาน แข็งแรง สามารถโดนน้ำได้",
      "งานทำมือ 100% ในประเทศไทย (1 of 1)",
      "สอบถามรายละเอียดและสั่งซื้อผ่าน LINE",
    ],
    specsEn: [
      "Material: Upcycled aluminum pull-tabs + Black Cotton Wax cord",
      "Water-resistant and durable for everyday use",
      "100% Handmade in Thailand (1 of 1)",
      "Order or inquire via LINE",
    ],
    specsFr: [
      "Matière : Languettes d'aluminium recyclées + cordon Cotton Wax noir",
      "Résistant à l'eau et durable",
      "100% Fait main en Thaïlande (1 sur 1)",
      "Commande via LINE",
    ],
  },
  {
    id: 106,
    title: "ARMADA Gallery Noir Hobo",
    ...deriveCodes(106, "upcycling"),
    priceTHB: null,
    category: "upcycling",
    badge: "LIMITED",
    inStock: true,
    rating: 5.0,
    reviewCount: 10,
    materialTh: "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล × Cotton Wax",
    materialEn: "Bag / Upcycled Aluminum Pull-Tab × Cotton Wax",
    materialFr: "Sac / Languettes d'Aluminium Recyclées × Cotton Wax",
    summaryTh:
      "กระเป๋าทรงโฮโบโค้งรับสรีระ ถักทอมือจากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิลผสานเชือก Cotton Wax สีดำ พร้อมสายโซ่ถัก พู่ห้อย และเหรียญตรา ARMADA",
    summaryEn:
      "Sculptural black crescent hobo bag hand-woven from upcycled aluminum pull-tabs and Cotton Wax cord, accented with chain hardware and a hand-knotted tassel.",
    summaryFr:
      "Sac hobo sculptural noir façonné à la main en languettes recyclées et cordon Cotton Wax, avec chaîne et pompon noué.",
    images: ["/images/products/armada-gallery-noir-hobo.jpg"],
    specsTh: [
      "วัสดุหลัก: ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล + เชือก Cotton Wax สีดำ + อะไหล่โซ่โลหะ",
      "ทนทาน แข็งแรง สามารถโดนน้ำได้",
      "งานทำมือ 100% ในประเทศไทย",
      "สอบถามรายละเอียดและสั่งซื้อผ่าน LINE",
    ],
    specsEn: [
      "Material: Upcycled aluminum pull-tabs + Black Cotton Wax cord + chain hardware",
      "Water-resistant and durable for everyday use",
      "100% Handmade in Thailand",
      "Order or inquire via LINE",
    ],
    specsFr: [
      "Matière : Languettes recyclées + cordon Cotton Wax noir + chaîne",
      "Résistant à l'eau et durable",
      "100% Fait main en Thaïlande",
      "Commande via LINE",
    ],
  },
  ...([
    [104, "ARMADA Paris Edition No.04", "Armada_France_9.jpg", "1 OF 1"],
  ] as const).map(([id, title, imgFile, badge]) => ({
    id,
    title,
    productCode: `ARM-BAG-${id}`,
    sku: `ARM-BAG-${id}-PT`,
    categoryCode: "BAG" as const,
    techniqueCode: "PT" as const,
    priceTHB: null,
    category: "upcycling" as const,
    badge,
    inStock: true,
    rating: 5.0,
    reviewCount: 12,
    materialTh: "กระเป๋า / Paris Special Edition (Pull-Tab × Cotton Wax)",
    materialEn: "Bag / Paris Special Edition (Pull-Tab × Cotton Wax)",
    materialFr: "Sac / Édition Spéciale Paris (Languettes × Cotton Wax)",
    summaryTh:
      "รุ่นพิเศษที่นำไปเผยแพร่ ณ กรุงปารีส ประเทศฝรั่งเศส รังสรรค์จากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิลผสานเชือก Cotton Wax ทนทาน โดนน้ำได้",
    summaryEn:
      "Special Paris showcase edition handcrafted from upcycled aluminum pull-tabs and water-resistant Cotton Wax macramé.",
    summaryFr:
      "Édition spéciale présentée à Paris, façonnée en languettes d'aluminium recyclées et cordon Cotton Wax résistant à l'eau.",
    images: [
      `${R2_FRANCE_PRODUCTS}/${imgFile}`,
      `${R2_FRANCE_PRODUCTS}/Armada_France_1.jpg`,
      `${R2_FRANCE_PRODUCTS}/Armada_France_10.jpg`,
      `${R2_FRANCE_PRODUCTS}/Armada_France_12.jpg`,
      `${R2_FRANCE_PRODUCTS}/Armada_France_9.jpg`,
    ],
    specsTh: [
      "รุ่นพิเศษคอลเลกชันปารีส (101–199 Special Edition)",
      "วัสดุหลัก: ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล + เชือก Cotton Wax",
      "ทนทาน แข็งแรง สามารถโดนน้ำได้",
      "สอบถามรายละเอียดและสั่งซื้อผ่าน LINE",
    ],
    specsEn: [
      "Paris Showcase Special Edition (101–199 Series)",
      "Material: Upcycled aluminum pull-tabs + Cotton Wax cord",
      "Water-resistant and durable for everyday use",
      "Order or customize via LINE",
    ],
    specsFr: [
      "Édition Spéciale Paris (Série 101–199)",
      "Matière : Languettes recyclées + cordon Cotton Wax",
      "Résistant à l'eau et durable",
      "Commande via LINE",
    ],
  })),
  {
    id: 1,
    title: "ARMADA No.01 — Pull-Tab Statement Bag",
    ...deriveCodes(1, "upcycling"),
    priceTHB: null,
    category: "upcycling",
    badge: "BEST SELLER",
    inStock: true,
    rating: 5.0,
    reviewCount: 22,
    materialTh: "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
    materialEn: "Bag / Upcycled Aluminum Pull-tab",
    materialFr: "Sac / Languettes d'Aluminium Recyclées",
    summaryTh:
      "กระเป๋าสะพายถักทอด้วยมือจากฝาดึงกระป๋องอะลูมิเนียมรีไซเคิลกว่า 700+ ชิ้น ขัดเงาไร้คมทุกจุด ผสานเชือก Cotton Wax ทนทาน โดนน้ำได้",
    summaryEn:
      "Hand-woven from 700+ post-consumer aluminum pull-tabs. Smooth, snag-free finish paired with water-resistant Cotton Wax macramé.",
    summaryFr:
      "Tissé à la main à partir de plus de 700 languettes d'aluminium recyclées, finition lisse et macramé Cotton Wax.",
    images: [
      `${R2_PRODUCTS}/armada1.jpg`,
      `${R2_PRODUCTS}/armada-hero-bag.jpg`,
      `${R2_PRODUCTS}/armada-paris-hero.jpg`,
      `${R2_PRODUCTS}/armada4.jpg`,
    ],
    specsTh: [
      "วัสดุหลัก: ฝาดึงกระป๋องอะลูมิเนียมคัดเกรด 700+ ชิ้น + เชือก Cotton Wax",
      "ขนาดโดยประมาณ: กว้าง 26 ซม. × สูง 18 ซม. × ลึก 8 ซม.",
      "ระยะเวลาผลิต: งานทำมือ 12+ ชั่วโมงต่อใบ",
      "ทนทาน แข็งแรง สามารถโดนน้ำได้",
    ],
    specsEn: [
      "Material: 700+ hand-collected aluminum pull-tabs + Cotton Wax cord",
      "Dimensions: 26 cm W × 18 cm H × 8 cm D",
      "Craft Time: 12+ hours of intensive hand-weaving",
      "Water-resistant and durable for daily wear",
    ],
    specsFr: [
      "Matière : 700+ languettes d'aluminium + cordon Cotton Wax",
      "Dimensions : 26 cm L × 18 cm H × 8 cm P",
      "Temps de confection : 12+ heures de travail artisanal",
      "Résistant à l'eau et durable",
    ],
  },
  ...([
    [3, "fiber", "ของตกแต่ง / งานมาคราเม่และศิลปะเส้นใย", "Decor / Macramé & Fiber Art", "Décor / Macramé & Art Textile", undefined, true],
    [4, "upcycling", "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Bag / Upcycled Aluminum Pull-tab", "Sac / Languettes Recyclées", "LIMITED", true],
    [5, "jewelry", "เครื่องประดับ / งานร้อยลูกปัดและดัดลวด", "Jewelry / Bead Weaving & Wire", "Bijou / Perlage & Fil", undefined, true],
    [6, "fiber", "ของตกแต่ง / งานมาคราเม่และเส้นใยธรรมชาติ", "Decor / Macramé & Natural Fiber", "Décor / Macramé Naturel", "SOLD OUT", false],
    [7, "upcycling", "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Bag / Upcycled Aluminum Pull-tab", "Sac / Languettes Recyclées", "BEST SELLER", true],
    [8, "jewelry", "เครื่องประดับ / งานดัดลวดและขึ้นรูปโลหะ", "Jewelry / Wirework & Metalwork", "Bijou / Filigrane & Métal", undefined, true],
    [9, "fiber", "กระเป๋า / งานผูกปมเชือกมาคราเม่", "Bag / Macramé & Knotting", "Sac / Macramé & Nouage", undefined, true],
    [11, "jewelry", "เครื่องประดับ / หัตถศิลป์ห่วงถัก Chainmaille", "Jewelry / Chainmaille Metalwork", "Bijou / Maillage Contemporain", undefined, true],
    [12, "fiber", "ของตกแต่ง / สิ่งทอและเส้นใยธรรมชาติ", "Decor / Natural Fiber & Textile", "Décor / Textile & Fibres", undefined, true],
    [14, "jewelry", "เครื่องประดับ / งานทอลูกปัดและดัดลวด", "Jewelry / Bead & Wire Weaving", "Bijou / Tissage & Fil", undefined, true],
    [15, "fiber", "กระเป๋า / ศิลปะเชือกถักมาคราเม่", "Bag / Macramé & Rope Art", "Sac / Art de la Corde", undefined, true],
    [16, "upcycling", "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Bag / Upcycled Aluminum Pull-tab", "Sac / Languettes Recyclées", undefined, true],
    [17, "jewelry", "เครื่องประดับ / ห่วงถักร่วมสมัย", "Jewelry / Chainmaille & Ornament", "Bijou / Ornements Mailles", undefined, true],
    [18, "fiber", "ของตกแต่ง / งานสิ่งทอเส้นใยธรรมชาติ", "Decor / Natural Fiber Textile", "Décor / Création Textile", undefined, true],
    [19, "upcycling", "กระเป๋า / ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Bag / Upcycled Aluminum Pull-tab", "Sac / Languettes Recyclées", "1 OF 1", true],
    [20, "jewelry", "เครื่องประดับ / งานดัดลวดและลูกปัดโบราณ", "Jewelry / Wirework & Bead Art", "Bijou / Filigrane & Perles", undefined, true],
  ] as const).map(([id, category, materialTh, materialEn, materialFr, badge, inStock]) => ({
    id,
    title: `ARMADA No.${pad3(id)}`,
    ...deriveCodes(id, category),
    priceTHB: null,
    category,
    badge,
    inStock,
    rating: 5.0,
    reviewCount: 5 + (id % 9),
    materialTh,
    materialEn,
    materialFr,
    summaryTh:
      "ผลงานหัตถศิลป์ร่วมสมัยจากสตูดิโอ ArtCrew ARMADA รังสรรค์ด้วยมือทุกขั้นตอนเพื่อคุณค่าที่ยั่งยืน",
    summaryEn:
      "Contemporary handcrafted edition from ArtCrew ARMADA Atelier—sculpted with conscious materiality and soul.",
    summaryFr:
      "Édition artisanale contemporaine de l'Atelier ArtCrew ARMADA, façonnée à la main.",
    images: [`${R2_PRODUCTS}/armada${id}.jpg`, `${R2_PRODUCTS}/armada1.jpg`],
    specsTh: [
      "งานทำมือ 100% ในประเทศไทย",
      "วัสดุอัปไซเคิลและงานฝีมือคัดสรร",
      "สามารถสั่งปรับแต่งพิเศษผ่าน LINE",
    ],
    specsEn: [
      "100% Handmade in Thailand",
      "Curated upcycled & artisanal materials",
      "Bespoke modifications via LINE",
    ],
    specsFr: [
      "100% Fait main en Thaïlande",
      "Matériaux recyclés et artisanaux",
      "Personnalisation via LINE",
    ],
  })),
];

export const SAMPLE_REVIEWS: ProductReview[] = [
  {
    author: "Anastasia H.",
    verified: true,
    rating: 5,
    date: "2 months ago",
    commentTh:
      "กระเป๋าสวยและมีเอกลักษณ์มากค่ะ ชื่นชอบเรื่องราวการนำฝาดึงกระป๋องมาสร้างเป็นงานศิลปะระดับลักชัวรีมาก ใส่ไปงานทีไรมีแต่คนถาม",
    commentEn:
      "The bag is wonderful! I'm extremely happy to know the history and craft behind the brand. Will happily wear it everywhere.",
    commentFr:
      "Le sac est magnifique ! J'adore l'histoire et le savoir-faire derrière chaque pièce.",
  },
  {
    author: "Napat K.",
    verified: true,
    rating: 5,
    date: "1 month ago",
    commentTh:
      "งานละเอียดมาก ไม่มีคมเลย น้ำหนักเบากว่าที่คิด และสั่งซื้อผ่าน LINE OA ทีมงานดูแลให้คำแนะนำดีมากครับ",
    commentEn:
      "Impeccable craftsmanship—completely smooth edges, surprisingly lightweight, and seamless ordering via LINE OA.",
    commentFr:
      "Finitions impeccables, très léger et commande fluide via LINE OA.",
  },
];

export function formatTHB(amount: number): string {
  return `${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ฿`;
}

export function buildLineOaOrderUrl(_message?: string): string {
  return LINE_DIRECT_URL;
}

export function loadCatalogProducts(): ShopProduct[] {
  if (typeof window === "undefined") return SHOP_PRODUCTS;
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return SHOP_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to default catalog
  }
  return SHOP_PRODUCTS;
}

export function saveCatalogProducts(products: ShopProduct[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage errors
  }
}

export function resetCatalogProducts(): ShopProduct[] {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(CATALOG_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return SHOP_PRODUCTS;
}

/**
 * Export products to CSV matching the Google Sheet "Product Master Catalog" columns (A-G).
 */
export function exportCatalogToCsv(products: ShopProduct[]): string {
  const headers = [
    "ชื่อรุ่นสินค้า (Model Name)",
    "หมวดหมู่ / เทคนิค",
    "รหัสสินค้า (Code)",
    "SKU",
    "ราคา (THB)",
    "สถานะ / หมายเหตุ",
    "รูปภาพสินค้า",
  ];
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const rows = products.map((p) => [
    escape(p.title),
    escape(p.materialTh),
    escape(p.productCode),
    escape(p.sku),
    p.priceTHB && p.priceTHB > 0 ? p.priceTHB.toFixed(2) : "",
    escape(p.summaryTh),
    escape(p.images[0] || ""),
  ]);
  return "\uFEFF" + [headers.map(escape).join(","), ...rows.map((r) => r.join(","))].join("\n");
}
