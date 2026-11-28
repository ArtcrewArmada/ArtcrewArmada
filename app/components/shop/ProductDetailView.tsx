import { useState } from "react";
import {
  type ShopProduct,
  SAMPLE_REVIEWS,
  formatTHB,
  buildLineOaOrderUrl,
} from "~/data/shop-products";

interface ProductDetailViewProps {
  product: ShopProduct;
  relatedProducts: ShopProduct[];
  lang: string;
  onBack: () => void;
  onSelectProduct: (product: ShopProduct) => void;
  onAddToBag: (product: ShopProduct, swatchName: string, quantity: number) => void;
}

export function ProductDetailView({
  product,
  relatedProducts,
  lang,
  onBack,
  onSelectProduct,
  onAddToBag,
}: ProductDetailViewProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSwatch, setSelectedSwatch] = useState(product.swatches[0]?.name || "Default");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<"specs" | "shipping" | "ask" | null>("specs");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const getMaterial = (p: ShopProduct) =>
    lang === "th" ? p.materialTh : lang === "fr" ? p.materialFr : p.materialEn;
  const getSummary = (p: ShopProduct) =>
    lang === "th" ? p.summaryTh : lang === "fr" ? p.summaryFr : p.summaryEn;
  const getSpecs = (p: ShopProduct) =>
    lang === "th" ? p.specsTh : lang === "fr" ? p.specsFr : p.specsEn;

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToBag(product, selectedSwatch, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const directLineMsg =
    lang === "th"
      ? `สวัสดีครับ/ค่ะ สนใจสั่งซื้อ/สอบถาม:\n• สินค้า: ${product.title}\n• สี/วัสดุ: ${selectedSwatch}\n• จำนวน: ${quantity} ชิ้น\n• ราคา: ${formatTHB(product.priceTHB * quantity)}`
      : `Hello ArtCrew ARMADA, I'd like to order/inquire:\n• Item: ${product.title}\n• Finish: ${selectedSwatch}\n• Qty: ${quantity}\n• Total: ${formatTHB(product.priceTHB * quantity)}`;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 space-y-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-3 text-xs font-sans tracking-wider text-[#AFAFA9]">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-[#B08A3E] transition-colors cursor-pointer uppercase tracking-widest font-bold"
        >
          ← {lang === "th" ? "กลับหน้าร้านค้า" : lang === "fr" ? "Retour Boutique" : "Back to Shop"}
        </button>
        <span className="text-[#F5F2EA]/20">/</span>
        <span className="text-[#F5F2EA] truncate">{product.title}</span>
      </div>

      {/* Main Product Split (Thumbnails + Hero Image | Details + Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Vertical Thumbnail Rail + Main Photo */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Vertical Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0">
            {product.images.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`w-16 h-20 sm:w-20 sm:h-24 overflow-hidden border transition-all cursor-pointer shrink-0 bg-[#111111] ${
                  activeImgIdx === idx
                    ? "border-[#B08A3E] opacity-100"
                    : "border-[#F5F2EA]/15 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.title} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 aspect-[4/5] bg-[#111111] border border-[#F5F2EA]/10 overflow-hidden">
            <img
              src={product.images[activeImgIdx] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Product Info, Swatches, Quantity, Add to Bag & LINE OA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3 border-b border-[#F5F2EA]/10 pb-6">
            <span className="inline-block font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#B08A3E]">
              {getMaterial(product)}
            </span>
            <h1 className="font-serif-display text-3xl md:text-4xl text-[#F5F2EA] leading-tight">
              {product.title}
            </h1>

            {/* Rating + Review count */}
            <div className="flex items-center gap-2 text-xs font-sans text-[#AFAFA9]">
              <span className="text-[#B08A3E] tracking-widest">★★★★★</span>
              <span>
                {product.rating.toFixed(1)} ({product.reviewCount}{" "}
                {lang === "th" ? "รีวิว" : "reviews"})
              </span>
            </div>

            <div className="pt-2 flex items-baseline gap-3">
              <span className="font-serif-display text-3xl text-[#F5F2EA]">
                {formatTHB(product.priceTHB)}
              </span>
              <span className="font-sans text-[11px] text-[#AFAFA9]/70">
                {lang === "th" ? "รวมภาษีแล้ว" : lang === "fr" ? "Taxes incluses" : "Tax included."}
              </span>
            </div>
          </div>

          {/* Swatches */}
          <div className="space-y-3">
            <p className="font-sans text-xs tracking-wider uppercase text-[#AFAFA9]">
              {lang === "th" ? "สี / ผิวสัมผัส" : lang === "fr" ? "FINITION" : "COLOR / FINISH"} —{" "}
              <span className="text-[#F5F2EA] font-semibold">{selectedSwatch}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.swatches.map((sw) => {
                const active = selectedSwatch === sw.name;
                return (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => setSelectedSwatch(sw.name)}
                    title={sw.name}
                    aria-label={sw.name}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      active
                        ? "border-[#B08A3E] scale-110 ring-2 ring-[#B08A3E]/30"
                        : "border-[#F5F2EA]/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Shipping & Stock Status */}
          <div className="space-y-1.5 text-xs font-sans text-[#AFAFA9]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B08A3E]" />
              <span>
                {lang === "th"
                  ? "จัดส่งทั่วประเทศไทยและทั่วโลก"
                  : lang === "fr"
                  ? "Livraison nationale et internationale"
                  : "Worldwide shipping available"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.inStock ? "bg-emerald-400" : "bg-red-400"
                }`}
              />
              <span>
                {product.inStock
                  ? lang === "th"
                    ? "มีสินค้าพร้อมส่งจากสตูดิโอ"
                    : lang === "fr"
                    ? "En stock, prêt à être expédié"
                    : "In stock, ready to ship"
                  : lang === "th"
                  ? "สินค้าหมดชั่วคราว (สั่งทำพิเศษผ่าน LINE OA ได้)"
                  : "Sold out (Available for bespoke order via LINE OA)"}
              </span>
            </div>
          </div>

          {/* Quantity + Add to Bag + LINE OA Button */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <div className="flex items-center border border-[#F5F2EA]/25 bg-[#111111]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 text-[#F5F2EA] hover:text-[#B08A3E] cursor-pointer text-base"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center font-sans text-sm text-[#F5F2EA]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-12 text-[#F5F2EA] hover:text-[#B08A3E] cursor-pointer text-base"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAdd}
                className={`flex-1 min-h-[48px] font-sans text-xs font-bold tracking-[0.22em] uppercase transition-all cursor-pointer ${
                  product.inStock
                    ? "bg-[#B08A3E] text-[#111111] hover:bg-[#C69F4E]"
                    : "bg-[#2A2A2A] text-[#AFAFA9]/50 cursor-not-allowed"
                }`}
              >
                {addedFeedback
                  ? lang === "th"
                    ? "เพิ่มลงถุงแล้ว ✓"
                    : "ADDED TO BAG ✓"
                  : product.inStock
                  ? lang === "th"
                    ? "เพิ่มลงถุงช้อปปิ้ง"
                    : lang === "fr"
                    ? "AJOUTER AU PANIER"
                    : "ADD TO BAG"
                  : lang === "th"
                  ? "สินค้าหมด"
                  : "SOLD OUT"}
              </button>
            </div>

            {/* Direct LINE OA Order / Custom Inquiry */}
            <a
              href={buildLineOaOrderUrl(directLineMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] border border-[#06C755]/60 bg-[#06C755]/10 text-[#F5F2EA] hover:bg-[#06C755] hover:text-[#111111] flex items-center justify-center gap-2.5 font-sans text-xs font-bold tracking-[0.2em] uppercase transition-colors"
            >
              <span>LINE OA</span>
              <span>•</span>
              <span>
                {lang === "th"
                  ? "สั่งซื้อ / สอบถามผ่าน LINE ทันที"
                  : lang === "fr"
                  ? "Commander via LINE OA"
                  : "Order / Inquire via LINE OA"}
              </span>
            </a>

            <p className="font-sans text-[11px] text-[#AFAFA9]/80 leading-relaxed">
              {lang === "th"
                ? "หากต้องการปรับขนาด สายสะพาย หรือสั่งทำสีเฉพาะตัว สามารถแจ้งผ่าน LINE OA ได้โดยตรง"
                : "For special custom requests or modifications, message our atelier directly on LINE OA."}
            </p>
          </div>

          {/* Description & Highlights */}
          <div className="pt-4 border-t border-[#F5F2EA]/10 space-y-4">
            <p className="font-sans text-sm text-[#F5F2EA]/90 leading-relaxed">
              {getSummary(product)}
            </p>
            <ul className="space-y-2 text-xs font-sans text-[#AFAFA9] list-disc pl-5">
              {getSpecs(product).map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>

          {/* Accordions */}
          <div className="divide-y divide-[#F5F2EA]/10 border-y border-[#F5F2EA]/10">
            {[
              {
                key: "specs" as const,
                title: lang === "th" ? "รายละเอียดชิ้นงาน (PRODUCT SPECS)" : "PRODUCT SPECS",
                body: getSpecs(product).join(" • "),
              },
              {
                key: "shipping" as const,
                title: lang === "th" ? "การจัดส่งและการดูแล (SHIPPING & CARE)" : "SHIPPING & RETURNS",
                body:
                  lang === "th"
                    ? "จัดส่งภายใน 2–3 วันทำการในประเทศไทย และ 7–14 วันสำหรับต่างประเทศ สามารถเช็ดทำความสะอาดด้วยผ้านุ่มแห้ง"
                    : "Dispatched within 2–3 business days in Thailand (7–14 days worldwide). Wipe gently with a soft dry cloth.",
              },
              {
                key: "ask" as const,
                title: lang === "th" ? "สอบถามเพิ่มเติม (ASK VIA LINE OA)" : "ASK A QUESTION",
                body:
                  lang === "th"
                    ? "แอด LINE Official Account (@artcrewarmada) เพื่อขอดูภาพมุมเพิ่มเติมหรือสั่งทำ Bespoke"
                    : "Connect with our studio on LINE Official Account (@artcrewarmada) for additional photos or custom commissions.",
              },
            ].map((acc) => {
              const isOpen = openAccordion === acc.key;
              return (
                <div key={acc.key}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : acc.key)}
                    className="w-full py-4 flex items-center justify-between text-left font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5F2EA] hover:text-[#B08A3E] cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <span className="text-base">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 font-sans text-xs text-[#AFAFA9] leading-relaxed">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-[#F5F2EA]/10 pt-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-[#F5F2EA] mb-3">
              {lang === "th" ? "รีวิวจากลูกค้า (CUSTOMER REVIEWS)" : "CUSTOMER REVIEWS"}
            </h2>
            <div className="flex items-baseline gap-4">
              <span className="font-serif-display text-5xl text-[#F5F2EA]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[#AFAFA9] text-sm">/ 5</span>
              <div>
                <p className="text-[#B08A3E] text-sm">★★★★★</p>
                <p className="text-xs text-[#AFAFA9]">
                  {product.reviewCount} {lang === "th" ? "รีวิวจากผู้ซื้อจริง" : "verified reviews"}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-80 space-y-1.5 text-xs font-sans">
            {[
              { stars: "5★", pct: "96%" },
              { stars: "4★", pct: "4%" },
              { stars: "3★", pct: "0%" },
            ].map((row) => (
              <div key={row.stars} className="flex items-center gap-3">
                <span className="w-6 text-[#AFAFA9]">{row.stars}</span>
                <div className="flex-1 h-1.5 bg-[#F5F2EA]/10 overflow-hidden">
                  <div className="h-full bg-[#B08A3E]" style={{ width: row.pct }} />
                </div>
                <span className="w-8 text-right text-[#AFAFA9]">{row.pct}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SAMPLE_REVIEWS.map((rev) => (
            <div
              key={rev.author}
              className="border border-[#F5F2EA]/10 bg-[#111111] p-6 space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#B08A3E]">★★★★★</span>
                <span className="text-[#AFAFA9]/60">{rev.date}</span>
              </div>
              <p className="font-sans text-xs font-bold text-[#F5F2EA]">
                {rev.author}{" "}
                <span className="text-[#B08A3E] font-normal ml-1">✓ Verified Buyer</span>
              </p>
              <p className="font-sans text-sm text-[#AFAFA9] leading-relaxed">
                {lang === "th" ? rev.commentTh : lang === "fr" ? rev.commentFr : rev.commentEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* You May Also Like */}
      <section className="border-t border-[#F5F2EA]/10 pt-14 space-y-8">
        <h2 className="font-sans text-xs font-bold tracking-[0.28em] uppercase text-center text-[#F5F2EA]">
          {lang === "th" ? "ผลงานที่คุณอาจสนใจ (YOU MAY ALSO LIKE)" : "YOU MAY ALSO LIKE"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {relatedProducts.map((rel) => (
            <button
              key={rel.id}
              type="button"
              onClick={() => {
                setActiveImgIdx(0);
                setQuantity(1);
                onSelectProduct(rel);
              }}
              className="group text-left border border-[#F5F2EA]/10 bg-[#111111] hover:border-[#B08A3E]/60 transition-all cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#181818]">
                <img
                  src={rel.images[0]}
                  alt={rel.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 space-y-1">
                <h3 className="font-serif-display text-sm text-[#F5F2EA] group-hover:text-[#B08A3E] truncate">
                  {rel.title}
                </h3>
                <p className="font-sans text-xs text-[#AFAFA9]">{formatTHB(rel.priceTHB)}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
