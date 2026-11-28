import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CATEGORY_OPTIONS,
  TECHNIQUE_OPTIONS,
  type CategoryCode,
  type ShopProduct,
  type TechniqueCode,
  exportCatalogToCsv,
  formatTHB,
  loadCatalogProducts,
  resetCatalogProducts,
  saveCatalogProducts,
} from "~/data/shop-products";

export function ProductCatalogManager() {
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Form fields (matching Google Sheet Columns A-G)
  const [title, setTitle] = useState("");
  const [categoryCode, setCategoryCode] = useState<CategoryCode>("BAG");
  const [modelNum, setModelNum] = useState("001");
  const [techniqueCode, setTechniqueCode] = useState<TechniqueCode>("MW");
  const [customMaterial, setCustomMaterial] = useState("กระเป๋า / Macramé (Cotton Wax)");
  const [priceInput, setPriceInput] = useState("");
  const [summaryTh, setSummaryTh] = useState("");
  const [imagesInput, setImagesInput] = useState("");
  const [badge, setBadge] = useState<ShopProduct["badge"] | "">("");
  const [inStock, setInStock] = useState(true);

  useEffect(() => {
    setProducts(loadCatalogProducts());
  }, []);

  const computedCode = `ARM-${categoryCode}-${modelNum.padStart(3, "0").slice(0, 3)}`;
  const computedSku = `${computedCode}-${techniqueCode}`;

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const openNewForm = () => {
    const nextNum = String(products.length + 1).padStart(3, "0");
    setEditingId(null);
    setTitle("");
    setCategoryCode("BAG");
    setModelNum(nextNum);
    setTechniqueCode("MW");
    setCustomMaterial("กระเป๋า / Macramé (Cotton Wax)");
    setPriceInput("");
    setSummaryTh("เชือก Cotton Wax ทนทาน โดนน้ำได้");
    setImagesInput("https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products/armada1.jpg");
    setBadge("");
    setInStock(true);
    setShowForm(true);
  };

  const openEditForm = (p: ShopProduct) => {
    const parts = p.productCode.split("-");
    const numPart = parts[2] || String(p.id).padStart(3, "0");
    setEditingId(p.id);
    setTitle(p.title);
    setCategoryCode(p.categoryCode || "BAG");
    setModelNum(numPart);
    setTechniqueCode(p.techniqueCode || "PT");
    setCustomMaterial(p.materialTh);
    setPriceInput(p.priceTHB && p.priceTHB > 0 ? String(p.priceTHB) : "");
    setSummaryTh(p.summaryTh);
    setImagesInput(p.images.join("\n"));
    setBadge(p.badge || "");
    setInStock(p.inStock);
    setShowForm(true);
  };

  const handleCategoryOrTechChange = (nextCat: CategoryCode, nextTech: TechniqueCode) => {
    setCategoryCode(nextCat);
    setTechniqueCode(nextTech);
    const catObj = CATEGORY_OPTIONS.find((c) => c.code === nextCat);
    const techObj = TECHNIQUE_OPTIONS.find((t) => t.code === nextTech);
    if (catObj && techObj) {
      const catShort = catObj.labelTh.split(" ")[0];
      setCustomMaterial(`${catShort} / ${techObj.name}`);
    }
  };

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = priceInput.trim() ? Number(priceInput.replace(/,/g, "")) : null;
    const imageList = imagesInput
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    const catOption = CATEGORY_OPTIONS.find((c) => c.code === categoryCode);
    const shopCategory = catOption?.shopCategory || "upcycling";

    let nextProducts: ShopProduct[];
    if (editingId !== null) {
      nextProducts = products.map((p) =>
        p.id === editingId
          ? {
              ...p,
              title: title.trim(),
              productCode: computedCode,
              sku: computedSku,
              categoryCode,
              techniqueCode,
              category: shopCategory,
              priceTHB: parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
              materialTh: customMaterial.trim(),
              materialEn: customMaterial.trim(),
              materialFr: customMaterial.trim(),
              summaryTh: summaryTh.trim(),
              summaryEn: summaryTh.trim(),
              summaryFr: summaryTh.trim(),
              images: imageList.length > 0 ? imageList : p.images,
              badge: badge || undefined,
              inStock,
            }
          : p
      );
      flashNotice(`อัปเดตสินค้า ${computedSku} เรียบร้อยแล้ว`);
    } else {
      const newId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      const newProduct: ShopProduct = {
        id: newId,
        title: title.trim() || `ARMADA ${computedCode}`,
        productCode: computedCode,
        sku: computedSku,
        categoryCode,
        techniqueCode,
        category: shopCategory,
        priceTHB: parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
        badge: badge || undefined,
        inStock,
        rating: 5.0,
        reviewCount: 1,
        materialTh: customMaterial.trim(),
        materialEn: customMaterial.trim(),
        materialFr: customMaterial.trim(),
        summaryTh: summaryTh.trim(),
        summaryEn: summaryTh.trim(),
        summaryFr: summaryTh.trim(),
        images:
          imageList.length > 0
            ? imageList
            : ["https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products/armada1.jpg"],
        specsTh: [customMaterial.trim(), summaryTh.trim()].filter(Boolean),
        specsEn: [customMaterial.trim(), summaryTh.trim()].filter(Boolean),
        specsFr: [customMaterial.trim(), summaryTh.trim()].filter(Boolean),
      };
      nextProducts = [newProduct, ...products];
      flashNotice(`เพิ่มสินค้าใหม่ ${computedSku} เรียบร้อยแล้ว`);
    }

    setProducts(nextProducts);
    saveCatalogProducts(nextProducts);
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    const next = products.filter((p) => p.id !== id);
    setProducts(next);
    saveCatalogProducts(next);
    flashNotice("ลบรายการสินค้าแล้ว");
  };

  const handleExportCsv = () => {
    const csv = exportCatalogToCsv(products);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "artcrew-armada-product-catalog.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    const defaults = resetCatalogProducts();
    setProducts(defaults);
    flashNotice("รีเซ็ตข้อมูลสินค้ากลับเป็นค่าเริ่มต้นแล้ว");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.productCode.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.materialTh.toLowerCase().includes(q)
    );
  }, [products, search]);

  const pricedCount = products.filter((p) => p.priceTHB && p.priceTHB > 0).length;

  return (
    <div className="space-y-6">
      {/* Quick Summary KPIs (Matching Google Sheet) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-armada-navy/10 p-5">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-navy/60 block">
            จำนวนรายการ SKU ทั้งหมด
          </span>
          <p className="font-headline text-3xl text-armada-navy mt-1">{products.length}</p>
        </div>
        <div className="bg-white border border-armada-navy/10 p-5">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-navy/60 block">
            จำนวนรุ่นสินค้า (Model Name)
          </span>
          <p className="font-headline text-3xl text-armada-navy mt-1">{products.length}</p>
        </div>
        <div className="bg-white border border-armada-navy/10 p-5">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-navy/60 block">
            รายการที่ระบุราคาแล้ว (THB)
          </span>
          <p className="font-headline text-3xl text-armada-sand mt-1">{pricedCount}</p>
        </div>
      </div>

      {notice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-xs font-sans font-semibold">
          ✓ {notice}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-armada-navy/10 p-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อรุ่น, รหัสสินค้า (ARM-...), SKU หรือเทคนิค..."
          className="flex-1 bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2 text-xs text-armada-navy placeholder:text-armada-navy/40 focus:outline-none focus:border-armada-sand"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={openNewForm}
            className="px-4 py-2 bg-[#131313] text-[#F5F2EA] hover:bg-[#B08A3E] hover:text-[#111111] font-sans text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors"
          >
            + เพิ่มสินค้าใหม่
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 border border-armada-navy/20 text-armada-navy hover:border-armada-sand font-sans text-[10px] font-bold uppercase tracking-widest cursor-pointer"
          >
            Export CSV (Google Sheet)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 text-armada-navy/60 hover:text-armada-navy font-sans text-[10px] font-bold uppercase tracking-widest cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Add / Edit Form Modal */}
      {showForm && (
        <form
          onSubmit={handleSaveProduct}
          className="bg-white border-2 border-armada-sand p-6 space-y-5 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-armada-navy/10 pb-3">
            <h3 className="font-headline text-2xl text-armada-navy">
              {editingId !== null ? `แก้ไขสินค้า (${computedSku})` : "เพิ่มรายละเอียดสินค้าใหม่"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-sans font-bold uppercase text-armada-navy/60 hover:text-armada-navy cursor-pointer"
            >
              ✕ ปิด
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="space-y-1 block md:col-span-2">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                A. ชื่อรุ่นสินค้า (Model Name) *
              </span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="เช่น Nocturne Wax Macramé Bag"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                E. ราคา (THB) — เว้นว่าง = สอบถามราคา
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="เช่น 1850.00"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            {/* Code & SKU Builders */}
            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                หมวดหมู่ (3 ตัวอักษร)
              </span>
              <select
                value={categoryCode}
                onChange={(e) =>
                  handleCategoryOrTechChange(e.target.value as CategoryCode, techniqueCode)
                }
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.labelTh}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                เลขรุ่น 3 หลัก (001-099 หลัก, 101-199 พิเศษ, 901-999 สั่งทำ)
              </span>
              <input
                type="text"
                maxLength={3}
                value={modelNum}
                onChange={(e) => setModelNum(e.target.value.replace(/\D/g, ""))}
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                รหัสเทคนิค 2 ตัว (SKU)
              </span>
              <select
                value={techniqueCode}
                onChange={(e) =>
                  handleCategoryOrTechChange(categoryCode, e.target.value as TechniqueCode)
                }
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              >
                {TECHNIQUE_OPTIONS.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} — {t.name} ({t.descTh})
                  </option>
                ))}
              </select>
            </label>

            <div className="bg-armada-ivory/60 border border-armada-navy/10 px-3 py-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-armada-navy/60">C. Code:</span>
              <span className="font-mono text-xs font-bold text-armada-navy">{computedCode}</span>
            </div>

            <div className="bg-armada-ivory/60 border border-armada-navy/10 px-3 py-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-armada-navy/60">D. SKU:</span>
              <span className="font-mono text-xs font-bold text-armada-sand">{computedSku}</span>
            </div>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                ป้ายกำกับ (Badge)
              </span>
              <select
                value={badge || ""}
                onChange={(e) => setBadge(e.target.value as any)}
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              >
                <option value="">ไม่มีป้ายกำกับ</option>
                <option value="BEST SELLER">BEST SELLER</option>
                <option value="1 OF 1">1 OF 1</option>
                <option value="LIMITED">LIMITED</option>
                <option value="SOLD OUT">SOLD OUT</option>
              </select>
            </label>

            <label className="space-y-1 block md:col-span-3">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                B. หมวดหมู่ / เทคนิค ([หมวดหมู่] / [เทคนิค])
              </span>
              <input
                type="text"
                value={customMaterial}
                onChange={(e) => setCustomMaterial(e.target.value)}
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block md:col-span-3">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                F. สถานะ / หมายเหตุจุดเด่นสินค้า
              </span>
              <textarea
                rows={2}
                value={summaryTh}
                onChange={(e) => setSummaryTh(e.target.value)}
                placeholder="เช่น เชือก Cotton Wax ทนทาน โดนน้ำได้"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block md:col-span-3">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                G. ลิงก์รูปภาพสินค้า (R2 URLs — ใส่หลายรูปคั่นด้วยบรรทัดใหม่)
              </span>
              <textarea
                rows={2}
                value={imagesInput}
                onChange={(e) => setImagesInput(e.target.value)}
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs font-mono text-armada-navy bg-armada-ivory/30"
              />
            </label>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-armada-navy/10">
            <label className="inline-flex items-center gap-2 text-xs text-armada-navy cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="w-4 h-4 accent-[#B08A3E]"
              />
              <span>พร้อมจำหน่าย / รับสั่งทำ (In Stock)</span>
            </label>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#B08A3E] text-[#111111] hover:bg-[#131313] hover:text-[#F5F2EA] font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
            >
              บันทึกข้อมูลสินค้า
            </button>
          </div>
        </form>
      )}

      {/* Product Catalog Table */}
      <div className="bg-white border border-armada-navy/10 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-armada-navy/10 bg-armada-ivory/50 font-sans text-[10px] font-bold uppercase tracking-wider text-armada-navy/70">
              <th className="p-3">รูปภาพ</th>
              <th className="p-3">ชื่อรุ่นสินค้า (Model Name)</th>
              <th className="p-3">หมวดหมู่ / เทคนิค</th>
              <th className="p-3">Code</th>
              <th className="p-3">SKU</th>
              <th className="p-3">ราคา (THB)</th>
              <th className="p-3 text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-armada-navy/10 text-xs font-sans text-armada-navy">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-armada-ivory/30">
                <td className="p-3">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-12 h-14 object-cover border border-armada-navy/10 bg-armada-ivory"
                  />
                </td>
                <td className="p-3 font-semibold max-w-[220px]">
                  <div className="truncate">{p.title}</div>
                  {p.badge && (
                    <span className="inline-block mt-1 px-1.5 py-0.5 text-[9px] font-bold bg-armada-sand/20 text-armada-navy">
                      {p.badge}
                    </span>
                  )}
                </td>
                <td className="p-3 text-armada-navy/80 max-w-[200px] truncate">{p.materialTh}</td>
                <td className="p-3 font-mono text-[11px]">{p.productCode}</td>
                <td className="p-3 font-mono text-[11px] text-armada-sand font-semibold">{p.sku}</td>
                <td className="p-3">
                  {p.priceTHB && p.priceTHB > 0 ? (
                    <span className="font-semibold">{formatTHB(p.priceTHB)}</span>
                  ) : (
                    <span className="text-armada-navy/50 italic">สอบถามราคา</span>
                  )}
                </td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEditForm(p)}
                    className="px-2.5 py-1 border border-armada-navy/20 hover:border-armada-sand text-[10px] font-bold uppercase cursor-pointer"
                  >
                    แก้ไข
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="px-2.5 py-1 border border-red-200 text-red-600 hover:bg-red-50 text-[10px] font-bold uppercase cursor-pointer"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
