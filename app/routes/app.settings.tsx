import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";

interface AdminSettingsState {
  displayName: string;
  roleTitle: string;
  email: string;
  phone: string;
  location: string;
  lineOaHandle: string;
  r2PublicUrl: string;
  announcementTh: string;
  announcementEn: string;
  notifyLineOrders: boolean;
  notifyNewMembers: boolean;
}

const DEFAULT_SETTINGS: AdminSettingsState = {
  displayName: "Wipawadee Lopez",
  roleTitle: "Artisan Member (ช่างฝีมือและดีไซเนอร์ร่วม)",
  email: "armada.th2025@gmail.com",
  phone: "+66 84 878 6297",
  location: "Nonthaburi, Thailand",
  lineOaHandle: "@artcrewarmada",
  r2PublicUrl: "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev",
  announcementTh:
    "หัตถศิลป์ทำมือจากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล • 100% HANDCRAFTED • จัดส่งทั่วโลก",
  announcementEn:
    "HANDCRAFTED FROM UPCYCLED ALUMINUM PULL-TABS • 100% HANDMADE • WORLDWIDE SHIPPING",
  notifyLineOrders: true,
  notifyNewMembers: true,
};

const SETTINGS_STORAGE_KEY = "armada_admin_settings_v1";

export default function AppSettings() {
  const [form, setForm] = useState<AdminSettingsState>(DEFAULT_SETTINGS);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        setForm({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
      }
    } catch {
      // Ignore storage read error
    }
  }, []);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore storage write error
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = () => {
    setForm(DEFAULT_SETTINGS);
    try {
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch {
      // Ignore storage remove error
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-8 pb-20 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-armada-navy/10 pb-6">
        <div className="space-y-2">
          <span className="font-sans text-[10px] font-bold tracking-[0.35em] uppercase text-armada-sand block">
            Configurations & Admin
          </span>
          <h1 className="font-headline font-light text-3xl sm:text-4xl text-armada-navy">
            Account & Storefront Settings
          </h1>
          <p className="font-sans text-xs sm:text-sm text-armada-navy/70 max-w-xl">
            จัดการข้อมูลส่วนตัว บัญชีแอดมิน การเชื่อมต่อ LINE OA, R2 Media และข้อมูลส่วนต่างๆ ของระบบ ARTcrew ARMADA
          </p>
        </div>

        <Link
          to="/admin"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-[#131313] text-[#F5F2EA] hover:bg-[#B08A3E] hover:text-[#111111] font-sans text-[10px] font-bold tracking-[0.2em] uppercase transition-colors shrink-0"
        >
          เปิด Admin CMS (เพิ่ม/แก้ไขบทความ & สื่อ) →
        </Link>
      </div>

      {savedNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-xs font-sans font-semibold">
          ✓ บันทึกการตั้งค่าเรียบร้อยแล้ว (Saved to browser storage)
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. Profile Information */}
        <section className="bg-white border border-armada-navy/10 p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <Badge variant="sand">Profile Information</Badge>
            <h2 className="font-headline text-2xl text-armada-navy">
              ข้อมูลทั่วไปผู้ดูแล / ช่างฝีมือ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                ชื่อผู้ดูแล / ผู้ก่อตั้ง
              </span>
              <input
                type="text"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                ระดับสมาชิก / บทบาท
              </span>
              <input
                type="text"
                value={form.roleTitle}
                onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                อีเมลบัญชี
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                เบอร์โทรศัพท์ติดต่อ
              </span>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block md:col-span-2">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                ที่ตั้งสตูดิโอ
              </span>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>
          </div>
        </section>

        {/* 2. Storefront, LINE OA & R2 Configuration */}
        <section className="bg-white border border-armada-navy/10 p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <Badge variant="sand">Storefront & Integrations</Badge>
            <h2 className="font-headline text-2xl text-armada-navy">
              ตั้งค่าร้านค้า, LINE OA และคลังสื่อ R2
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                LINE Official Account ID
              </span>
              <input
                type="text"
                value={form.lineOaHandle}
                onChange={(e) => setForm({ ...form, lineOaHandle: e.target.value })}
                placeholder="@artcrewarmada"
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                Cloudflare R2 Public URL
              </span>
              <input
                type="url"
                value={form.r2PublicUrl}
                onChange={(e) => setForm({ ...form, r2PublicUrl: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block md:col-span-2">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                แถบประกาศหน้าเว็บ (ภาษาไทย)
              </span>
              <input
                type="text"
                value={form.announcementTh}
                onChange={(e) => setForm({ ...form, announcementTh: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>

            <label className="space-y-1.5 block md:col-span-2">
              <span className="font-sans text-[10px] font-bold text-armada-navy/70 uppercase tracking-wider block">
                Announcement Bar (English)
              </span>
              <input
                type="text"
                value={form.announcementEn}
                onChange={(e) => setForm({ ...form, announcementEn: e.target.value })}
                className="w-full font-sans text-xs sm:text-sm text-armada-navy bg-armada-ivory/40 border border-armada-navy/15 px-3.5 py-2.5 focus:outline-none focus:border-armada-sand"
              />
            </label>
          </div>
        </section>

        {/* 3. Notifications & Quick Admin Links */}
        <section className="bg-white border border-armada-navy/10 p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <Badge variant="sand">Notifications</Badge>
            <h2 className="font-headline text-2xl text-armada-navy">
              การแจ้งเตือนระบบ
            </h2>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between gap-4 p-3.5 border border-armada-navy/10 bg-armada-ivory/30 cursor-pointer">
              <span className="font-sans text-xs sm:text-sm text-armada-navy">
                แจ้งเตือนคำสั่งซื้อใหม่และข้อความสอบถามจาก LINE OA
              </span>
              <input
                type="checkbox"
                checked={form.notifyLineOrders}
                onChange={(e) =>
                  setForm({ ...form, notifyLineOrders: e.target.checked })
                }
                className="w-4 h-4 accent-[#B08A3E]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 p-3.5 border border-armada-navy/10 bg-armada-ivory/30 cursor-pointer">
              <span className="font-sans text-xs sm:text-sm text-armada-navy">
                แจ้งเตือนเมื่อมีสมาชิกใหม่สมัครเข้าร่วมเวิร์กช็อปหรือชุมชน
              </span>
              <input
                type="checkbox"
                checked={form.notifyNewMembers}
                onChange={(e) =>
                  setForm({ ...form, notifyNewMembers: e.target.checked })
                }
                className="w-4 h-4 accent-[#B08A3E]"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-armada-navy/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="font-sans text-[11px] font-bold tracking-widest uppercase text-armada-navy/60 hover:text-armada-navy cursor-pointer"
            >
              คืนค่าเริ่มต้น (Reset)
            </button>
            <Button type="submit" variant="primary" size="sm">
              Save Changes
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
