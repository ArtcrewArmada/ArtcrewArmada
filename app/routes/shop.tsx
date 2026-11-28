import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router";
import { getTranslation } from "~/locales/dictionary";
import { PageHero } from "~/components/ui/page-hero";
import {
  SHOP_PRODUCTS,
  type ShopProduct,
  formatTHB,
} from "~/data/shop-products";
import { ProductDetailView } from "~/components/shop/ProductDetailView";
import { CartDrawer, type CartItem } from "~/components/shop/CartDrawer";

const BAG_STORAGE_KEY = "armada_shop_bag_v1";

export default function Shop() {
  const params = useParams();
  const lang = params.lang || "th";
  const t = getTranslation(lang);
  const s = (t.home as any).sections?.shop || {};

  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [selected, setSelected] = useState<ShopProduct | null>(null);
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  // Hydrate bag safely on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBagItems(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  const filters = [
    { key: "all", label: lang === "th" ? "ทุกผลงาน" : lang === "fr" ? "Toutes les Œuvres" : "All Works" },
    { key: "upcycling", label: "Upcycling" },
    { key: "jewelry", label: lang === "th" ? "เครื่องประดับ & โลหะ" : lang === "fr" ? "Bijoux & Métal" : "Jewelry & Metal" },
    { key: "fiber", label: lang === "th" ? "สิ่งทอ & มาคราเม่" : lang === "fr" ? "Fibres & Macramé" : "Fiber & Macramé" },
  ];

  const filtered = useMemo(() => {
    const base =
      filter === "all"
        ? SHOP_PRODUCTS
        : SHOP_PRODUCTS.filter((p) => p.category === filter);

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.priceTHB - b.priceTHB);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.priceTHB - a.priceTHB);
    }
    return base;
  }, [filter, sortBy]);

  const getMaterial = (p: ShopProduct) =>
    lang === "th" ? p.materialTh : lang === "fr" ? p.materialFr : p.materialEn;

  const handleSelectProduct = (product: ShopProduct) => {
    setSelected(product);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAddToBag = (product: ShopProduct, swatch: string, quantity: number) => {
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.swatch === swatch
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, swatch, quantity }];
    });
  };

  const handleUpdateQty = (productId: number, swatch: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.swatch === swatch
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: number, swatch: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.swatch === swatch))
    );
  };

  const totalBagCount = bagItems.reduce((sum, i) => sum + i.quantity, 0);

  const relatedProducts = useMemo(() => {
    if (!selected) return [];
    return SHOP_PRODUCTS.filter((p) => p.id !== selected.id).slice(0, 4);
  }, [selected]);

  return (
    <div className="pb-24">
      {/* Floating / Sticky Bag Trigger Bar */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsBagOpen(true)}
          className="editorial-btn flex items-center gap-3 px-5 py-3.5 bg-[#B08A3E] text-[#111111] font-sans text-xs font-bold tracking-[0.2em] uppercase shadow-2xl border border-[#F5F2EA]/20 cursor-pointer"
        >
          <span>{lang === "th" ? "ถุงช้อปปิ้ง" : lang === "fr" ? "Panier" : "BAG"}</span>
          <span className="px-2 py-0.5 bg-[#111111] text-[#F5F2EA] text-[10px]">
            {totalBagCount}
          </span>
        </button>
      </div>

      {selected ? (
        <div className="pt-[96px]">
          <ProductDetailView
            product={selected}
            relatedProducts={relatedProducts}
            lang={lang}
            onBack={() => setSelected(null)}
            onSelectProduct={handleSelectProduct}
            onAddToBag={(p, sw, qty) => {
              handleAddToBag(p, sw, qty);
              setIsBagOpen(true);
            }}
          />
        </div>
      ) : (
        <>
          <PageHero
            badge={lang === "th" ? "ร้านค้าอาเตอลิเยร์" : lang === "fr" ? "BOUTIQUE ATELIER" : "ATELIER SHOP"}
            title={s.title || "Objects with Meaning"}
            desc={
              s.desc ||
              (lang === "th"
                ? "เลือกชมและสั่งซื้อผลงานหัตถศิลป์อัปไซเคิลทำมือ พร้อมเชื่อมต่อสั่งซื้อและสั่งทำพิเศษผ่าน LINE OA"
                : lang === "fr"
                ? "Explorez et commandez nos créations artisanales recyclées, avec service sur mesure via LINE OA."
                : "Explore and acquire handcrafted upcycled wearable art, with direct bespoke ordering via LINE OA.")
            }
          />

          <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 space-y-10">
            {/* E-Commerce Filter & Sort Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#F5F2EA]/10 pb-6">
              <div className="flex flex-wrap gap-2.5 items-center">
                {filters.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    className={`min-h-[40px] font-sans text-[10px] font-bold tracking-[0.18em] uppercase px-4 py-2 border transition-all duration-200 cursor-pointer ${
                      filter === f.key
                        ? "border-[#B08A3E] text-[#111111] bg-[#B08A3E]"
                        : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:border-[#B08A3E]/60 hover:text-[#F5F2EA]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-5">
                <div className="flex items-center gap-2 text-xs font-sans text-[#AFAFA9]">
                  <span className="uppercase tracking-wider text-[10px]">
                    {lang === "th" ? "เรียงตาม:" : "Sort:"}
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#111111] border border-[#F5F2EA]/20 px-3 py-2 text-xs text-[#F5F2EA] focus:outline-none focus:border-[#B08A3E] cursor-pointer"
                  >
                    <option value="featured">
                      {lang === "th" ? "แนะนำ (Featured)" : "Featured"}
                    </option>
                    <option value="price-asc">
                      {lang === "th" ? "ราคา: ต่ำ → สูง" : "Price: Low to High"}
                    </option>
                    <option value="price-desc">
                      {lang === "th" ? "ราคา: สูง → ต่ำ" : "Price: High to Low"}
                    </option>
                  </select>
                </div>

                <span className="font-sans text-[11px] text-[#AFAFA9]/70 tracking-wider">
                  {filtered.length}{" "}
                  {lang === "th" ? "รายการ" : lang === "fr" ? "pièces" : "products"}
                </span>
              </div>
            </div>

            {/* 4-Column E-Commerce Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((product) => (
                <div
                  key={product.id}
                  className="group border border-[#F5F2EA]/10 bg-[#111111] overflow-hidden hover:border-[#B08A3E]/60 transition-all duration-300 flex flex-col"
                >
                  {/* Image + Status Badge */}
                  <button
                    type="button"
                    onClick={() => handleSelectProduct(product)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#181818] cursor-pointer text-left"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    {product.badge && (
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] uppercase ${
                          product.badge === "SOLD OUT"
                            ? "bg-[#111111]/90 text-[#F5F2EA] border border-[#F5F2EA]/20"
                            : "bg-[#B08A3E] text-[#111111]"
                        }`}
                      >
                        {product.badge}
                      </span>
                    )}
                  </button>

                  {/* Product Card Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3 border-t border-[#F5F2EA]/10">
                    <div
                      onClick={() => handleSelectProduct(product)}
                      className="space-y-1 cursor-pointer"
                    >
                      <span className="font-sans text-[10px] tracking-wider text-[#AFAFA9] block truncate">
                        {getMaterial(product)}
                      </span>
                      <h3 className="font-serif-display text-base text-[#F5F2EA] group-hover:text-[#B08A3E] transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-sans text-xs font-semibold text-[#F5F2EA]">
                        {formatTHB(product.priceTHB)}
                      </span>
                      {product.inStock ? (
                        <button
                          type="button"
                          onClick={() => {
                            handleAddToBag(
                              product,
                              product.swatches[0]?.name || "Default",
                              1
                            );
                            setIsBagOpen(true);
                          }}
                          className="font-sans text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 border border-[#B08A3E]/50 text-[#B08A3E] hover:bg-[#B08A3E] hover:text-[#111111] transition-colors cursor-pointer"
                        >
                          + {lang === "th" ? "ใส่ถุง" : "Add"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSelectProduct(product)}
                          className="font-sans text-[10px] font-bold tracking-widest uppercase text-[#AFAFA9] hover:text-[#F5F2EA] cursor-pointer"
                        >
                          {lang === "th" ? "สั่งทำพิเศษ" : "Custom"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bespoke & LINE OA Banner */}
            <div className="border border-[#B08A3E]/25 bg-[#111111] p-10 text-center space-y-4 mt-12">
              <span className="font-sans text-[10px] font-bold tracking-[0.35em] uppercase text-[#B08A3E] block">
                Bespoke & LINE OA Concierge
              </span>
              <h3 className="font-serif-display text-2xl md:text-3xl font-light text-[#F5F2EA]">
                {lang === "th"
                  ? "ต้องการสั่งทำสีพิเศษหรือสอบถามผ่าน LINE OA?"
                  : lang === "fr"
                  ? "Commandes sur mesure via LINE OA"
                  : "Looking for Bespoke Colors or Custom Dimensions?"}
              </h3>
              <p className="font-sans text-xs text-[#AFAFA9] leading-relaxed max-w-lg mx-auto">
                {lang === "th"
                  ? "พูดคุยกับทีมช่างฝีมือของเราโดยตรงผ่าน LINE Official Account หรือหน้าติดต่อเรา"
                  : "Chat directly with our atelier team on LINE Official Account or visit our contact page."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBagOpen(true)}
                  className="font-sans text-[10px] font-bold tracking-widest uppercase px-7 py-3 bg-[#B08A3E] text-[#111111] hover:bg-[#C69F4E] transition-colors cursor-pointer"
                >
                  {lang === "th" ? "เปิดถุงช้อปปิ้ง / LINE OA" : "Open Bag / LINE OA"}
                </button>
                <Link
                  to={`/${lang}/contact`}
                  className="font-sans text-[10px] font-bold tracking-widest uppercase px-7 py-3 border border-[#F5F2EA]/25 text-[#F5F2EA] hover:border-[#B08A3E] hover:text-[#B08A3E] transition-colors"
                >
                  {lang === "th" ? "หน้าติดต่อเรา →" : "Contact Page →"}
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Slide-over Shopping Bag & LINE OA Checkout Drawer */}
      <CartDrawer
        isOpen={isBagOpen}
        items={bagItems}
        lang={lang}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setBagItems([])}
      />
    </div>
  );
}
