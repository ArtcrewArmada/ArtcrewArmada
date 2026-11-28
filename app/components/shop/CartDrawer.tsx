import { useState } from "react";
import {
  type ShopProduct,
  LINE_OA_HANDLE,
  buildLineOaOrderUrl,
  formatTHB,
} from "~/data/shop-products";

export interface CartItem {
  product: ShopProduct;
  swatch: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  lang: string;
  onClose: () => void;
  onUpdateQty: (productId: number, swatch: string, delta: number) => void;
  onRemoveItem: (productId: number, swatch: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  lang,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerNote, setCustomerNote] = useState("");
  const [showLinePanel, setShowLinePanel] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceTHB * item.quantity,
    0
  );

  const orderLines = items.map(
    (item, i) =>
      `${i + 1}. ${item.product.title} (${item.swatch}) × ${item.quantity} = ${formatTHB(
        item.product.priceTHB * item.quantity
      )}`
  );

  const lineOrderMessage = [
    lang === "th"
      ? "สวัสดีครับ/ค่ะ ต้องการสั่งซื้อสินค้าจาก ArtCrew ARMADA:"
      : "Hello ArtCrew ARMADA, I would like to place an order:",
    ...orderLines,
    `${lang === "th" ? "ยอดรวมทั้งหมด" : "Subtotal"}: ${formatTHB(subtotal)}`,
    customerNote.trim()
      ? `${lang === "th" ? "หมายเหตุ" : "Note"}: ${customerNote.trim()}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(lineOrderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/80 backdrop-blur-sm"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#131313] border-l border-[#F5F2EA]/15 flex flex-col h-full shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-[#F5F2EA]/10 flex items-center justify-between">
          <div>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#B08A3E] block">
              ArtCrew ARMADA
            </span>
            <h2 className="font-serif-display text-2xl text-[#F5F2EA]">
              {lang === "th" ? "ถุงช้อปปิ้ง" : lang === "fr" ? "Panier" : "Shopping Bag"} (
              {items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#AFAFA9] hover:text-[#F5F2EA] text-xs font-sans font-bold tracking-widest uppercase cursor-pointer p-2"
          >
            ✕ {lang === "th" ? "ปิด" : "Close"}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="font-serif-display text-xl text-[#F5F2EA]">
                {lang === "th"
                  ? "ยังไม่มีสินค้าในถุงช้อปปิ้ง"
                  : lang === "fr"
                  ? "Votre panier est vide"
                  : "Your bag is currently empty"}
              </p>
              <p className="font-sans text-xs text-[#AFAFA9]">
                {lang === "th"
                  ? "เลือกชมงานหัตถศิลป์อัปไซเคิลแล้วเพิ่มลงถุงได้เลยครับ"
                  : "Explore our handcrafted upcycled pieces and add them to your bag."}
              </p>
            </div>
          ) : showLinePanel ? (
            /* LINE OA Checkout Handoff View */
            <div className="space-y-5">
              <button
                type="button"
                onClick={() => setShowLinePanel(false)}
                className="font-sans text-[11px] font-bold tracking-widest uppercase text-[#B08A3E] hover:text-[#F5F2EA] cursor-pointer"
              >
                ← {lang === "th" ? "กลับไปแก้ไขรายการ" : "Back to Bag"}
              </button>

              <div className="border border-[#06C755]/40 bg-[#111111] p-5 space-y-4 text-center">
                <span className="inline-block px-3 py-1 bg-[#06C755]/15 text-[#06C755] font-sans text-[10px] font-bold tracking-[0.2em] uppercase">
                  LINE Official Account • {LINE_OA_HANDLE}
                </span>
                <h3 className="font-serif-display text-xl text-[#F5F2EA]">
                  {lang === "th"
                    ? "ส่งคำสั่งซื้อผ่าน LINE OA"
                    : "Complete Order via LINE OA"}
                </h3>
                <img
                  src="/images/contact/line-qr.png"
                  alt="LINE Official Account QR Code"
                  className="w-40 h-40 mx-auto border border-[#F5F2EA]/15 bg-white p-1.5 object-contain"
                />
                <p className="font-sans text-xs text-[#AFAFA9] leading-relaxed">
                  {lang === "th"
                    ? "กดปุ่มเปิดแชท LINE ด้านล่าง หรือสแกน QR Code แล้วกดคัดลอกสรุปรายการสั่งซื้อส่งให้แอดมินได้เลยครับ"
                    : "Tap below to open LINE OA with your pre-filled order, or scan the QR code and paste your order summary."}
                </p>
              </div>

              <div className="bg-[#111111] border border-[#F5F2EA]/10 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[10px] font-bold tracking-widest uppercase text-[#AFAFA9]">
                    {lang === "th" ? "สรุปรายการสั่งซื้อ" : "Order Summary"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="font-sans text-[10px] font-bold tracking-widest uppercase text-[#B08A3E] hover:text-[#F5F2EA] cursor-pointer"
                  >
                    {copied
                      ? lang === "th"
                        ? "คัดลอกแล้ว ✓"
                        : "Copied ✓"
                      : lang === "th"
                      ? "คัดลอกข้อความ"
                      : "Copy Text"}
                  </button>
                </div>
                <pre className="font-sans text-xs text-[#F5F2EA]/90 whitespace-pre-wrap leading-relaxed">
                  {lineOrderMessage}
                </pre>
              </div>

              <a
                href={buildLineOaOrderUrl(lineOrderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] bg-[#06C755] text-[#111111] hover:bg-[#05b34c] flex items-center justify-center font-sans text-xs font-bold tracking-[0.2em] uppercase transition-colors"
              >
                {lang === "th"
                  ? "เปิดแชท LINE OA เพื่อสั่งซื้อ →"
                  : "Open LINE OA Chat →"}
              </a>
            </div>
          ) : (
            /* Bag Items List */
            <>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.swatch}`}
                  className="flex gap-4 pb-5 border-b border-[#F5F2EA]/10"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-20 h-24 object-cover border border-[#F5F2EA]/10 shrink-0 bg-[#111111]"
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-display text-base text-[#F5F2EA] truncate">
                        {item.product.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.swatch)}
                        className="text-[#AFAFA9]/60 hover:text-red-400 text-xs cursor-pointer"
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="font-sans text-[11px] text-[#AFAFA9]">{item.swatch}</p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#F5F2EA]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.swatch, -1)}
                          className="w-7 h-7 text-xs text-[#F5F2EA] hover:text-[#B08A3E] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-sans text-xs text-[#F5F2EA]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.swatch, 1)}
                          className="w-7 h-7 text-xs text-[#F5F2EA] hover:text-[#B08A3E] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-sans text-xs font-semibold text-[#F5F2EA]">
                        {formatTHB(item.product.priceTHB * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Custom Request Note */}
              <div className="space-y-2 pt-2">
                <label className="block font-sans text-[10px] font-bold tracking-widest uppercase text-[#AFAFA9]">
                  {lang === "th"
                    ? "หมายเหตุเพิ่มเติม / สั่งปรับแต่งพิเศษ"
                    : "Custom Requests / Order Note"}
                </label>
                <textarea
                  rows={2}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder={
                    lang === "th"
                      ? "เช่น ขอความยาวสายสะพายเพิ่ม หรือห่อของขวัญ..."
                      : "Optional strap adjustment, gift note..."
                  }
                  className="w-full bg-[#111111] border border-[#F5F2EA]/20 p-3 text-xs text-[#F5F2EA] placeholder:text-[#AFAFA9]/40 focus:outline-none focus:border-[#B08A3E]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !showLinePanel && (
          <div className="p-6 border-t border-[#F5F2EA]/10 bg-[#111111] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs tracking-widest uppercase text-[#AFAFA9]">
                {lang === "th" ? "ยอดรวม (Subtotal)" : "Subtotal"}
              </span>
              <span className="font-serif-display text-2xl text-[#B08A3E]">
                {formatTHB(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowLinePanel(true)}
              className="w-full min-h-[48px] bg-[#B08A3E] text-[#111111] hover:bg-[#C69F4E] font-sans text-xs font-bold tracking-[0.22em] uppercase transition-colors cursor-pointer"
            >
              {lang === "th"
                ? "สั่งซื้อผ่าน LINE OA →"
                : lang === "fr"
                ? "Commander via LINE OA →"
                : "Checkout via LINE OA →"}
            </button>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full text-center font-sans text-[10px] tracking-widest uppercase text-[#AFAFA9]/60 hover:text-[#F5F2EA] cursor-pointer"
            >
              {lang === "th" ? "ล้างถุงช้อปปิ้ง" : "Clear Bag"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
