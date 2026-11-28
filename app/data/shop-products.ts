export const R2_PRODUCTS = "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products";
export const LINE_OA_HANDLE = "@artcrewarmada";

export interface ProductSwatch {
  name: string;
  hex: string;
}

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
  priceTHB: number;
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
  swatches: ProductSwatch[];
  specsTh: string[];
  specsEn: string[];
  specsFr: string[];
}

const DEFAULT_SWATCHES: Record<ShopProduct["category"], ProductSwatch[]> = {
  upcycling: [
    { name: "Obsidian Silver", hex: "#1F1F22" },
    { name: "Raw Aluminum", hex: "#B8B8B4" },
    { name: "Maritime Bronze", hex: "#B08A3E" },
    { name: "Charcoal Cord", hex: "#353534" },
  ],
  jewelry: [
    { name: "Aged Bronze", hex: "#B08A3E" },
    { name: "Sterling Silver", hex: "#C8C8C4" },
    { name: "Oxidized Steel", hex: "#2A2A2D" },
  ],
  fiber: [
    { name: "Midnight Black", hex: "#18181A" },
    { name: "Warm Parchment", hex: "#D6CFC2" },
    { name: "Earth Ochre", hex: "#9E7B3B" },
  ],
};

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 1,
    title: "ARMADA No.01 — Pull-Tab Statement Bag",
    priceTHB: 4750,
    category: "upcycling",
    badge: "BEST SELLER",
    inStock: true,
    rating: 5.0,
    reviewCount: 22,
    materialTh: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
    materialEn: "Upcycled Aluminum Pull-tab",
    materialFr: "Languettes d'Aluminium Recyclées",
    summaryTh:
      "กระเป๋าสะพายถักทอด้วยมือจากฝาดึงกระป๋องอะลูมิเนียมรีไซเคิลกว่า 700+ ชิ้น ขัดเงาไร้คมทุกจุด ผสานเชือกมาคราเม่และสายโซ่ถัก",
    summaryEn:
      "Hand-woven from 700+ post-consumer aluminum pull-tabs. Smooth, snag-free finish paired with artisanal macramé fringe and chain strap.",
    summaryFr:
      "Tissé à la main à partir de plus de 700 languettes d'aluminium recyclées, finition lisse et franges en macramé.",
    images: [
      `${R2_PRODUCTS}/armada1.jpg`,
      `${R2_PRODUCTS}/armada-hero-bag.jpg`,
      `${R2_PRODUCTS}/armada-paris-hero.jpg`,
      `${R2_PRODUCTS}/armada4.jpg`,
    ],
    swatches: DEFAULT_SWATCHES.upcycling,
    specsTh: [
      "วัสดุหลัก: ฝาดึงกระป๋องอะลูมิเนียมคัดเกรด 700+ ชิ้น",
      "ขนาดโดยประมาณ: กว้าง 26 ซม. × สูง 18 ซม. × ลึก 8 ซม.",
      "ระยะเวลาผลิต: งานทำมือ 12+ ชั่วโมงต่อใบ",
      "ซับในผ้าทอมือพร้อมกระเป๋าช่องย่อยด้านใน",
    ],
    specsEn: [
      "Material: 700+ hand-collected & polished aluminum pull-tabs",
      "Dimensions: 26 cm W × 18 cm H × 8 cm D",
      "Craft Time: 12+ hours of intensive hand-weaving",
      "Lined interior with secure pocket and clasp closure",
    ],
    specsFr: [
      "Matière : 700+ languettes d'aluminium polies à la main",
      "Dimensions : 26 cm L × 18 cm H × 8 cm P",
      "Temps de confection : 12+ heures de travail artisanal",
      "Doublure intérieure avec poche sécurisée",
    ],
  },
  {
    id: 2,
    title: "ARMADA No.02 — Chainmaille Relic",
    priceTHB: 4520,
    category: "jewelry",
    badge: "1 OF 1",
    inStock: true,
    rating: 5.0,
    reviewCount: 14,
    materialTh: "งานห่วงถักโลหะและศิลปะร่วมสมัย",
    materialEn: "Chainmaille & Metal Art",
    materialFr: "Cotte de Mailles & Art Métallique",
    summaryTh:
      "เครื่องประดับห่วงถักโลหะแรงบันดาลใจจากเกราะโบราณ ผสานเทคนิคการขึ้นรูปด้วยมือชิ้นต่อชิ้น",
    summaryEn:
      "Contemporary chainmaille wearable sculpture forged ring by ring using heritage metalwork techniques.",
    summaryFr:
      "Sculpture portable en cotte de mailles assemblée anneau par anneau selon un savoir-faire ancestral.",
    images: [`${R2_PRODUCTS}/armada2.jpg`, `${R2_PRODUCTS}/armada8.jpg`, `${R2_PRODUCTS}/armada11.jpg`],
    swatches: DEFAULT_SWATCHES.jewelry,
    specsTh: ["เทคนิค: ห่วงถัก Chainmaille ทำมือ", "วัสดุ: โลหะผสมเกรดอาเตอลิเยร์", "ผลิตในประเทศไทย (1 of 1)"],
    specsEn: ["Technique: Hand-linked Chainmaille", "Material: Atelier-grade alloy", "Handmade in Thailand (1 of 1)"],
    specsFr: ["Technique : Cotte de mailles à la main", "Matière : Alliage d'atelier", "Fait main en Thaïlande (1 sur 1)"],
  },
  {
    id: 3,
    title: "ARMADA No.03 — Macramé Fiber Piece",
    priceTHB: 3850,
    category: "fiber",
    inStock: true,
    rating: 4.9,
    reviewCount: 9,
    materialTh: "งานมาคราเม่และศิลปะเส้นใย",
    materialEn: "Macramé & Fiber Art",
    materialFr: "Macramé & Art Textile",
    summaryTh: "งานถักปมเชือกมาคราเม่ร่วมสมัย ออกแบบให้สวมใส่สบายและมีมิติทางโครงสร้าง",
    summaryEn: "Sculptural macramé fiber piece knotted by hand for bold texture and lightweight everyday wear.",
    summaryFr: "Pièce textile en macramé nouée à la main offrant une texture architecturale et légère.",
    images: [`${R2_PRODUCTS}/armada3.jpg`, `${R2_PRODUCTS}/armada6.jpg`, `${R2_PRODUCTS}/armada9.jpg`],
    swatches: DEFAULT_SWATCHES.fiber,
    specsTh: ["เทคนิค: Macramé Hand-knotting", "วัสดุ: เส้นใยธรรมชาติและเชือกถัก", "ปรับระดับสายได้"],
    specsEn: ["Technique: Hand-knotted Macramé", "Material: Natural cotton & waxed cord", "Adjustable strap"],
    specsFr: ["Technique : Macramé noué main", "Matière : Coton naturel et cordon ciré", "Bandoulière réglable"],
  },
  {
    id: 4,
    title: "ARMADA No.04 — Sculptural Pull-Tab Tote",
    priceTHB: 5400,
    category: "upcycling",
    badge: "LIMITED",
    inStock: true,
    rating: 5.0,
    reviewCount: 18,
    materialTh: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
    materialEn: "Upcycled Aluminum Pull-tab",
    materialFr: "Languettes d'Aluminium Recyclées",
    summaryTh: "กระเป๋าทรงโท้ตจากฝาดึงกระป๋องอะลูมิเนียม สะท้อนแสงโลหะอย่างมีเอกลักษณ์ในทุกมุมมอง",
    summaryEn: "Architectural upcycled pull-tab tote engineered for generous daily capacity and luminous metallic sheen.",
    summaryFr: "Cabas architectural en languettes recyclées offrant un volume généreux et un éclat métallique unique.",
    images: [`${R2_PRODUCTS}/armada4.jpg`, `${R2_PRODUCTS}/armada7.jpg`, `${R2_PRODUCTS}/armada1.jpg`],
    swatches: DEFAULT_SWATCHES.upcycling,
    specsTh: ["วัสดุ: ฝาดึงกระป๋อง 900+ ชิ้น", "ขนาด: 32 × 24 × 10 ซม.", "น้ำหนักเบา แข็งแรง ทนทาน"],
    specsEn: ["Material: 900+ upcycled pull-tabs", "Dimensions: 32 × 24 × 10 cm", "Lightweight & durable"],
    specsFr: ["Matière : 900+ languettes recyclées", "Dimensions : 32 × 24 × 10 cm", "Léger et résistant"],
  },
  {
    id: 5,
    title: "ARMADA No.05 — Bead & Wire Ornament",
    priceTHB: 3200,
    category: "jewelry",
    inStock: true,
    rating: 5.0,
    reviewCount: 11,
    materialTh: "งานร้อยลูกปัดและดัดลวด",
    materialEn: "Bead Weaving & Wire",
    materialFr: "Perlage & Travail du Fil",
    summaryTh: "งานดัดลวดโลหะผสานลูกปัดคัดสรร ถ่ายทอดแรงบันดาลใจจากศิลปะพื้นถิ่นร่วมสมัย",
    summaryEn: "Intricate bead weaving and hand-coiled wirework inspired by ancestral craft traditions.",
    summaryFr: "Tissage de perles et fil de métal travaillé à la main inspiré des arts premiers.",
    images: [`${R2_PRODUCTS}/armada5.jpg`, `${R2_PRODUCTS}/armada14.jpg`],
    swatches: DEFAULT_SWATCHES.jewelry,
    specsTh: ["เทคนิค: Wire Wrapping & Bead Weaving", "งานทำมือชิ้นเดียว", "เหมาะสำหรับสวมใส่หรือสะสม"],
    specsEn: ["Technique: Wire Wrapping & Bead Weaving", "One-of-a-kind handcrafted piece", "Wearable art"],
    specsFr: ["Technique : Filigrane & Perlage", "Pièce unique faite main", "Art portable"],
  },
  {
    id: 6,
    title: "ARMADA No.06 — Raw Fiber Silhouette",
    priceTHB: 3600,
    category: "fiber",
    badge: "SOLD OUT",
    inStock: false,
    rating: 5.0,
    reviewCount: 7,
    materialTh: "งานมาคราเม่และเส้นใยธรรมชาติ",
    materialEn: "Macramé & Natural Fiber",
    materialFr: "Macramé & Fibres Naturelles",
    summaryTh: "ชิ้นงานเส้นใยธรรมชาติทอมือ (สามารถสั่งทำพิเศษแบบ Bespoke ผ่าน LINE OA ได้)",
    summaryEn: "Hand-knotted natural fiber archive edition. Available for bespoke commission via LINE OA.",
    summaryFr: "Édition archive en fibres naturelles nouées à la main. Disponible sur commande via LINE OA.",
    images: [`${R2_PRODUCTS}/armada6.jpg`, `${R2_PRODUCTS}/armada3.jpg`],
    swatches: DEFAULT_SWATCHES.fiber,
    specsTh: ["สถานะ: Archive / สั่งทำพิเศษได้", "วัสดุ: เส้นใยธรรมชาติ 100%"],
    specsEn: ["Status: Archive / Custom order available", "Material: 100% natural fiber"],
    specsFr: ["Statut : Archive / Commande sur mesure", "Matière : 100% fibres naturelles"],
  },
  {
    id: 7,
    title: "ARMADA No.07 — Evening Pull-Tab Clutch",
    priceTHB: 4200,
    category: "upcycling",
    badge: "BEST SELLER",
    inStock: true,
    rating: 5.0,
    reviewCount: 16,
    materialTh: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
    materialEn: "Upcycled Aluminum Pull-tab",
    materialFr: "Languettes d'Aluminium Recyclées",
    summaryTh: "กระเป๋าถือออกงานดีไซน์เพรียวบาง ถักจากฝาดึงกระป๋องอะลูมิเนียมพร้อมตัวล็อกโลหะ",
    summaryEn: "Sleek evening silhouette crocheted from reclaimed aluminum tabs—fits phone, cards, and essentials.",
    summaryFr: "Pochette de soirée élancée crochetée à partir de languettes d'aluminium récupérées.",
    images: [`${R2_PRODUCTS}/armada7.jpg`, `${R2_PRODUCTS}/armada10.jpg`, `${R2_PRODUCTS}/armada1.jpg`],
    swatches: DEFAULT_SWATCHES.upcycling,
    specsTh: ["วัสดุ: ฝาดึงกระป๋องอัปไซเคิล", "ขนาด: 24 × 14 × 5 ซม.", "มาพร้อมสายสะพายถอดได้"],
    specsEn: ["Material: Upcycled aluminum pull-tabs", "Dimensions: 24 × 14 × 5 cm", "Detachable strap included"],
    specsFr: ["Matière : Languettes recyclées", "Dimensions : 24 × 14 × 5 cm", "Bandoulière amovible incluse"],
  },
  {
    id: 8,
    title: "ARMADA No.08 — Forged Wire Sculpture",
    priceTHB: 3950,
    category: "jewelry",
    inStock: true,
    rating: 4.9,
    reviewCount: 8,
    materialTh: "งานดัดลวดและขึ้นรูปโลหะ",
    materialEn: "Wirework & Metalwork",
    materialFr: "Filigrane & Métallurgie d'Art",
    summaryTh: "งานดัดลวดโลหะขึ้นรูปอิสระ ถ่ายทอดเส้นสายประติมากรรมบนเรือนร่าง",
    summaryEn: "Freeform forged wirework balancing raw industrial tension with refined sculptural poise.",
    summaryFr: "Filigrane forgé librement alliant tension industrielle et élégance sculpturale.",
    images: [`${R2_PRODUCTS}/armada8.jpg`, `${R2_PRODUCTS}/armada2.jpg`],
    swatches: DEFAULT_SWATCHES.jewelry,
    specsTh: ["เทคนิค: Hand-forged Wirework", "งานทำมือ 100%"],
    specsEn: ["Technique: Hand-forged Wirework", "100% Handmade"],
    specsFr: ["Technique : Filigrane forgé main", "100% Fait main"],
  },
  {
    id: 9,
    title: "ARMADA No.09 — Woven Knot Crossbody",
    priceTHB: 4100,
    category: "fiber",
    inStock: true,
    rating: 5.0,
    reviewCount: 6,
    materialTh: "งานผูกปมเชือกมาคราเม่",
    materialEn: "Macramé & Knotting",
    materialFr: "Macramé & Nouage Artisanal",
    summaryTh: "กระเป๋าสะพายข้างถักปมเชือกประณีต ออกแบบให้ยืดหยุ่นและรับน้ำหนักได้ดี",
    summaryEn: "Hand-knotted crossbody crafted with dense structural macramé patterns.",
    summaryFr: "Sac bandoulière noué à la main selon des motifs de macramé denses.",
    images: [`${R2_PRODUCTS}/armada9.jpg`, `${R2_PRODUCTS}/armada15.jpg`],
    swatches: DEFAULT_SWATCHES.fiber,
    specsTh: ["เทคนิค: Structural Macramé", "สายสะพายปรับความยาวได้"],
    specsEn: ["Technique: Structural Macramé", "Adjustable crossbody strap"],
    specsFr: ["Technique : Macramé structurel", "Bandoulière réglable"],
  },
  {
    id: 10,
    title: "ARMADA No.10 — Metallic Tab Shoulder Bag",
    priceTHB: 4950,
    category: "upcycling",
    badge: "LIMITED",
    inStock: true,
    rating: 5.0,
    reviewCount: 19,
    materialTh: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
    materialEn: "Upcycled Aluminum Pull-tab",
    materialFr: "Languettes d'Aluminium Recyclées",
    summaryTh: "กระเป๋าสะพายไหล่รุ่นซิกเนเจอร์ ถักสลับลายฝาดึงกระป๋องให้ผิวสัมผัสหรูหรา",
    summaryEn: "Signature shoulder bag with rhythmic metallic tab weave and reinforced crochet handle.",
    summaryFr: "Sac épaule signature au tissage rythmique de languettes métalliques.",
    images: [`${R2_PRODUCTS}/armada10.jpg`, `${R2_PRODUCTS}/armada13.jpg`, `${R2_PRODUCTS}/armada-hero-bag.jpg`],
    swatches: DEFAULT_SWATCHES.upcycling,
    specsTh: ["วัสดุ: ฝาดึงกระป๋อง 750+ ชิ้น", "ขนาด: 27 × 17 × 7 ซม.", "ซิปปิดมิดชิดด้านบน"],
    specsEn: ["Material: 750+ upcycled pull-tabs", "Dimensions: 27 × 17 × 7 cm", "Top zip closure"],
    specsFr: ["Matière : 750+ languettes recyclées", "Dimensions : 27 × 17 × 7 cm", "Fermeture zippée"],
  },
  ...([
    [11, "jewelry", "หัตถศิลป์ห่วงถัก Chainmaille", "Chainmaille Metalwork", "Maillage & Métal Contemporain", 4350],
    [12, "fiber", "สิ่งทอและเส้นใยธรรมชาติ", "Natural Fiber & Textile", "Textile & Fibres Végétales", 3750],
    [13, "upcycling", "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Upcycled Aluminum Pull-tab", "Languettes d'Aluminium Recyclées", 4850],
    [14, "jewelry", "งานทอลูกปัดและดัดลวด", "Bead & Wire Weaving", "Tissage de Perles & Fil", 3450],
    [15, "fiber", "ศิลปะเชือกถักมาคราเม่", "Macramé & Rope Art", "Art de la Corde & Macramé", 3900],
    [16, "upcycling", "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Upcycled Aluminum Pull-tab", "Languettes d'Aluminium Recyclées", 5100],
    [17, "jewelry", "เครื่องประดับห่วงถักร่วมสมัย", "Chainmaille & Ornament", "Ornements en Cotte de Mailles", 4400],
    [18, "fiber", "งานสิ่งทอเส้นใยธรรมชาติ", "Natural Fiber Textile", "Création Textile Naturelle", 3650],
    [19, "upcycling", "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล", "Upcycled Aluminum Pull-tab", "Languettes d'Aluminium Recyclées", 5250],
    [20, "jewelry", "งานดัดลวดและลูกปัดโบราณ", "Wirework & Bead Art", "Filigrane & Perles d'Art", 3800],
    [21, "fiber", "งานมาคราเม่เพื่อความยั่งยืน", "Macramé & Conscious Craft", "Macramé & Artisanat Conscient", 4150],
  ] as const).map(([id, category, materialTh, materialEn, materialFr, priceTHB]) => ({
    id,
    title: `ARMADA No.${id}`,
    priceTHB,
    category,
    badge: id === 13 || id === 19 ? ("1 OF 1" as const) : undefined,
    inStock: true,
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
    swatches: DEFAULT_SWATCHES[category],
    specsTh: ["งานทำมือ 100% ในประเทศไทย", "วัสดุอัปไซเคิลและงานฝีมือคัดสรร", "สามารถสั่งปรับแต่งพิเศษผ่าน LINE OA"],
    specsEn: ["100% Handmade in Thailand", "Curated upcycled & artisanal materials", "Bespoke modifications via LINE OA"],
    specsFr: ["100% Fait main en Thaïlande", "Matériaux recyclés et artisanaux", "Personnalisation via LINE OA"],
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

export function buildLineOaOrderUrl(message: string): string {
  return `https://line.me/R/oaMessage/${LINE_OA_HANDLE}/?${encodeURIComponent(message)}`;
}
