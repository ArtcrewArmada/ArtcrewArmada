import { useEffect, useState, type FormEvent } from "react";
import type { UserRole } from "~/services/rbac";

export interface ManagedAccount {
  email: string;
  name: string;
  role: "operator" | "member";
  passwordHash: string;
  createdAt: string;
}

export const RBAC_STORAGE_KEY = "armada_rbac_users_v1";

async function hashPasswordClient(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function loadManagedAccounts(): ManagedAccount[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RBAC_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveManagedAccounts(accounts: ManagedAccount[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RBAC_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage error
  }
}

interface RoleManagerProps {
  currentUserRole: UserRole;
}

export function RoleManager({ currentUserRole }: RoleManagerProps) {
  const [accounts, setAccounts] = useState<ManagedAccount[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"operator" | "member">("operator");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setAccounts(loadManagedAccounts());
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const handleAddAccount = async (e: FormEvent) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password.trim()) return;

    if (
      normalizedEmail === "timelessvalues01@gmail.com" ||
      normalizedEmail === "armada.th2025@gmail.com"
    ) {
      flash("ไม่สามารถเพิ่มอีเมลบัญชีหลักของระบบซ้ำได้");
      return;
    }

    const passwordHash = await hashPasswordClient(password);
    const next: ManagedAccount[] = [
      {
        email: normalizedEmail,
        name: name.trim() || normalizedEmail.split("@")[0],
        role,
        passwordHash,
        createdAt: new Date().toLocaleDateString("th-TH"),
      },
      ...accounts.filter((a) => a.email.toLowerCase() !== normalizedEmail),
    ];

    setAccounts(next);
    saveManagedAccounts(next);
    setName("");
    setEmail("");
    setPassword("");
    flash(`เพิ่มบัญชี ${normalizedEmail} (${role.toUpperCase()}) เรียบร้อยแล้ว`);
  };

  const handleToggleRole = (targetEmail: string) => {
    const next = accounts.map((acc) =>
      acc.email === targetEmail
        ? { ...acc, role: (acc.role === "operator" ? "member" : "operator") as "operator" | "member" }
        : acc
    );
    setAccounts(next);
    saveManagedAccounts(next);
    flash(`อัปเดตสิทธิ์ของ ${targetEmail} เรียบร้อยแล้ว`);
  };

  const handleDelete = (targetEmail: string) => {
    const next = accounts.filter((acc) => acc.email !== targetEmail);
    setAccounts(next);
    saveManagedAccounts(next);
    flash(`ลบบัญชี ${targetEmail} แล้ว`);
  };

  const canManage = currentUserRole === "super_admin" || currentUserRole === "admin";

  return (
    <div className="space-y-8">
      {/* Role Hierarchy Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-armada-navy/10 p-5 space-y-1">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-sand">
            Super Admin (Dev)
          </span>
          <p className="font-headline text-xl text-armada-navy">timelessvalues01@gmail.com</p>
          <p className="font-sans text-xs text-armada-navy/60">
            สิทธิ์สูงสุด: จัดการระบบ, โค้ด, สินค้า, เนื้อหา และสิทธิ์ทั้งหมด
          </p>
        </div>

        <div className="bg-white border border-armada-navy/10 p-5 space-y-1">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-sand">
            Admin
          </span>
          <p className="font-headline text-xl text-armada-navy">Wipawadee Lopez</p>
          <p className="font-sans text-xs text-armada-navy/60">
            armada.th2025@gmail.com • จัดการสินค้า เนื้อหา และกำหนดสิทธิ์ Operator
          </p>
        </div>

        <div className="bg-white border border-armada-navy/10 p-5 space-y-1">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-navy/60">
            Operator (ผู้ดูแลเว็บ)
          </span>
          <p className="font-headline text-xl text-armada-navy">
            {accounts.filter((a) => a.role === "operator").length} บัญชี
          </p>
          <p className="font-sans text-xs text-armada-navy/60">
            เพิ่ม/แก้ไขสินค้า บทความ และคลังรูปภาพ (ไม่เห็นการตั้งค่าระบบ/สิทธิ์)
          </p>
        </div>

        <div className="bg-white border border-armada-navy/10 p-5 space-y-1">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-armada-navy/60">
            Member & Guest
          </span>
          <p className="font-headline text-xl text-armada-navy">
            {accounts.filter((a) => a.role === "member").length} สมาชิก
          </p>
          <p className="font-sans text-xs text-armada-navy/60">
            เข้าใช้งานหน้าเว็บทั่วไป และ Portal สมาชิก (/app/*) เท่านั้น
          </p>
        </div>
      </div>

      {notice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-xs font-sans font-semibold">
          ✓ {notice}
        </div>
      )}

      {/* Add Operator / Member Form */}
      {canManage && (
        <form
          onSubmit={handleAddAccount}
          className="bg-white border border-armada-navy/10 p-6 space-y-4"
        >
          <div className="border-b border-armada-navy/10 pb-3">
            <h3 className="font-headline text-2xl text-armada-navy">
              กำหนดสิทธิ์ผู้ดูแลระบบเว็บ (Operator) หรือสมาชิก (Member)
            </h3>
            <p className="font-sans text-xs text-armada-navy/60 mt-1">
              Admin และ Super Admin สามารถเพิ่มบัญชี Operator เพื่อช่วยดูแลสินค้าและบทความบนเว็บไซต์ได้
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                ชื่อผู้ใช้งาน
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น Somchai Staff"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                อีเมลเข้าสู่ระบบ
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@artcrewarmada.com"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                รหัสผ่านเริ่มต้น
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ตั้งรหัสผ่าน"
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              />
            </label>

            <label className="space-y-1 block">
              <span className="font-sans text-[10px] font-bold uppercase text-armada-navy/70 block">
                ระดับสิทธิ์ (Role)
              </span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "operator" | "member")}
                className="w-full border border-armada-navy/20 px-3 py-2 text-xs text-armada-navy bg-armada-ivory/30"
              >
                <option value="operator">Operator (ผู้ดูแลระบบเว็บ)</option>
                <option value="member">Member (สมาชิกทั่วไป)</option>
              </select>
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#131313] text-[#F5F2EA] hover:bg-[#B08A3E] hover:text-[#111111] font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
            >
              + เพิ่มผู้ใช้งาน / กำหนดสิทธิ์
            </button>
          </div>
        </form>
      )}

      {/* Accounts Table */}
      <div className="bg-white border border-armada-navy/10 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-armada-navy/10 bg-armada-ivory/50 font-sans text-[10px] font-bold uppercase tracking-wider text-armada-navy/70">
              <th className="p-3.5">ชื่อผู้ใช้</th>
              <th className="p-3.5">อีเมล</th>
              <th className="p-3.5">สิทธิ์ (Role)</th>
              <th className="p-3.5">สถานะ</th>
              <th className="p-3.5 text-right">จัดการสิทธิ์</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-armada-navy/10 text-xs font-sans text-armada-navy">
            <tr className="bg-armada-ivory/20">
              <td className="p-3.5 font-semibold">System Dev</td>
              <td className="p-3.5 font-mono">timelessvalues01@gmail.com</td>
              <td className="p-3.5">
                <span className="px-2 py-0.5 bg-[#131313] text-[#B08A3E] text-[10px] font-bold uppercase">
                  SUPER ADMIN
                </span>
              </td>
              <td className="p-3.5 text-armada-navy/60">บัญชีหลักฝ่าย Dev (Locked)</td>
              <td className="p-3.5 text-right text-armada-navy/40">—</td>
            </tr>

            <tr className="bg-armada-ivory/20">
              <td className="p-3.5 font-semibold">Wipawadee Lopez</td>
              <td className="p-3.5 font-mono">armada.th2025@gmail.com</td>
              <td className="p-3.5">
                <span className="px-2 py-0.5 bg-[#B08A3E] text-[#111111] text-[10px] font-bold uppercase">
                  ADMIN
                </span>
              </td>
              <td className="p-3.5 text-armada-navy/60">บัญชีผู้ดูแลหลัก (Locked)</td>
              <td className="p-3.5 text-right text-armada-navy/40">—</td>
            </tr>

            {accounts.map((acc) => (
              <tr key={acc.email} className="hover:bg-armada-ivory/30">
                <td className="p-3.5 font-semibold">{acc.name}</td>
                <td className="p-3.5 font-mono">{acc.email}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                      acc.role === "operator"
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {acc.role}
                  </span>
                </td>
                <td className="p-3.5 text-armada-navy/60">เพิ่มเมื่อ {acc.createdAt}</td>
                <td className="p-3.5 text-right space-x-2 whitespace-nowrap">
                  {canManage && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleToggleRole(acc.email)}
                        className="px-2.5 py-1 border border-armada-navy/20 hover:border-armada-sand text-[10px] font-bold uppercase cursor-pointer"
                      >
                        สลับเป็น {acc.role === "operator" ? "Member" : "Operator"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(acc.email)}
                        className="px-2.5 py-1 border border-red-200 text-red-600 hover:bg-red-50 text-[10px] font-bold uppercase cursor-pointer"
                      >
                        ลบ
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
