import { lazy, Suspense, useEffect, useState } from "react";
import type { ArtifactFinish } from "./AtelierCanvas";

const AtelierCanvas = lazy(() => import("./AtelierCanvas"));

interface AtelierArtifactShowcaseProps {
  lang?: string;
}

const COPY = {
  th: {
    eyebrow: "02 / 3D ATELIER RELIC",
    title: "ประติมากรรมจำลองโลหะแห่งกาลเวลา",
    subtitle:
      "สำรวจงานหัตถศิลป์ 3 มิติแบบ Interactive หมุนชมมุมมอง 360° และทดลองเปลี่ยนผิวสัมผัสโลหะรีไซเคิล",
    finishLabel: "ผิวสัมผัสโลหะ",
    finishes: {
      bronze: "บรอนซ์เดินทะเล",
      gold: "ทองคำอาเตอลิเยร์",
      obsidian: "เหล็กออบซิเดียน",
    },
    autoRotate: "หมุนอัตโนมัติ",
    wireframe: "โครงสร้าง Wireframe",
    hint: "ลากเพื่อหมุน 360° • เลื่อนเมาส์เพื่อซูม",
    loading: "กำลังเตรียมสตูดิโอ 3D...",
  },
  en: {
    eyebrow: "02 / 3D ATELIER RELIC",
    title: "Interactive Horological & Maritime Relic",
    subtitle:
      "Inspect the procedural 3D sculpture in 360°. Orbit freely and switch between upcycled metallic finishes.",
    finishLabel: "Metallic Finish",
    finishes: {
      bronze: "Maritime Bronze",
      gold: "Atelier Gold",
      obsidian: "Forged Obsidian",
    },
    autoRotate: "Auto Rotate",
    wireframe: "Wireframe",
    hint: "Drag to orbit 360° • Scroll to zoom",
    loading: "Initializing 3D Studio...",
  },
  fr: {
    eyebrow: "02 / RELIQUE ATELIER 3D",
    title: "Sculpture Horlogère & Maritime Interactive",
    subtitle:
      "Explorez la sculpture 3D à 360°. Faites pivoter librement et alternez entre les finitions métalliques recyclées.",
    finishLabel: "Finition Métallique",
    finishes: {
      bronze: "Bronze Maritime",
      gold: "Or d'Atelier",
      obsidian: "Obsidienne Forgée",
    },
    autoRotate: "Rotation Auto",
    wireframe: "Fil de Fer",
    hint: "Glisser pour pivoter • Molette pour zoomer",
    loading: "Initialisation du Studio 3D...",
  },
} as const;

export function AtelierArtifactShowcase({
  lang = "th",
}: AtelierArtifactShowcaseProps) {
  const [mounted, setMounted] = useState(false);
  const [finish, setFinish] = useState<ArtifactFinish>("bronze");
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const t = COPY[lang as keyof typeof COPY] ?? COPY.en;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#F5F2EA]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Copy & Controls */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-5">
            <span className="inline-block font-sans text-[11px] font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {t.eyebrow}
            </span>
            <h2 className="font-serif-display text-3xl md:text-5xl text-[#F5F2EA] leading-[1.08] tracking-tight">
              {t.title}
            </h2>
            <p className="font-sans text-[15px] text-[#AFAFA9] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Material Finish Selector */}
          <div className="space-y-3 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#AFAFA9]">
              {t.finishLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {(["bronze", "gold", "obsidian"] as const).map((key) => {
                const active = finish === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFinish(key)}
                    className={`editorial-btn min-h-[44px] px-4 py-2 text-xs font-sans tracking-wider uppercase border cursor-pointer ${
                      active
                        ? "border-[#B08A3E] bg-[#B08A3E]/15 text-[#F5F2EA]"
                        : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:border-[#F5F2EA]/40 hover:text-[#F5F2EA]"
                    }`}
                  >
                    {t.finishes[key]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scene Toggles */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`editorial-btn min-h-[44px] px-4 py-2 text-xs font-sans tracking-wider uppercase border cursor-pointer ${
                autoRotate
                  ? "border-[#B08A3E]/80 text-[#B08A3E]"
                  : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:text-[#F5F2EA]"
              }`}
            >
              {t.autoRotate}: {autoRotate ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={() => setWireframe((prev) => !prev)}
              className={`editorial-btn min-h-[44px] px-4 py-2 text-xs font-sans tracking-wider uppercase border cursor-pointer ${
                wireframe
                  ? "border-[#B08A3E]/80 text-[#B08A3E]"
                  : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:text-[#F5F2EA]"
              }`}
            >
              {t.wireframe}: {wireframe ? "ON" : "OFF"}
            </button>
          </div>

          <p className="font-sans text-xs tracking-[0.18em] uppercase text-[#AFAFA9]/70">
            {t.hint}
          </p>
        </div>

        {/* Right: Pure 3D Viewport (no caption overlay) */}
        <div className="lg:col-span-7">
          <div className="relative w-full h-[440px] md:h-[540px] bg-[#111111] border border-[#F5F2EA]/10 overflow-hidden">
            {mounted ? (
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-xs font-sans tracking-[0.25em] uppercase text-[#B08A3E]">
                    {t.loading}
                  </div>
                }
              >
                <AtelierCanvas
                  finish={finish}
                  autoRotate={autoRotate}
                  wireframe={wireframe}
                />
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-sans tracking-[0.25em] uppercase text-[#B08A3E]">
                {t.loading}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
