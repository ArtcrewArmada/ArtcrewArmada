import { lazy, Suspense, useEffect, useState } from "react";
import type { ArtifactFinish } from "./AtelierCanvas";

const AtelierCanvas = lazy(() => import("./AtelierCanvas"));

interface AtelierArtifactShowcaseProps {
  lang?: string;
}

const COPY = {
  th: {
    eyebrow: "3D Atelier Relic",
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
    hint: "ลากเพื่อหมุน • เลื่อนเมาส์เพื่อซูม",
    loading: "กำลังเตรียมสตูดิโอ 3D...",
  },
  en: {
    eyebrow: "3D Atelier Relic",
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
    hint: "Drag to orbit • Scroll to zoom",
    loading: "Initializing 3D Studio...",
  },
  fr: {
    eyebrow: "Relique Atelier 3D",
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
    <section className="max-w-6xl mx-auto px-6 py-20 border-b border-[#F5F2EA]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Copy & Controls */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.35em] uppercase text-[#B08A3E]">
              {t.eyebrow}
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl text-[#F5F2EA] leading-tight">
              {t.title}
            </h2>
            <p className="font-sans text-sm text-[#AFAFA9] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Material Finish Selector */}
          <div className="space-y-3">
            <p className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#AFAFA9]">
              {t.finishLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {(["bronze", "gold", "obsidian"] as const).map((key) => {
                const active = finish === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFinish(key)}
                    className={`px-4 py-2 text-xs font-sans tracking-wider uppercase border transition-all cursor-pointer ${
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
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`px-4 py-2 text-xs font-sans tracking-wider uppercase border transition-all cursor-pointer ${
                autoRotate
                  ? "border-[#B08A3E]/70 text-[#B08A3E]"
                  : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:text-[#F5F2EA]"
              }`}
            >
              {t.autoRotate}: {autoRotate ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={() => setWireframe((prev) => !prev)}
              className={`px-4 py-2 text-xs font-sans tracking-wider uppercase border transition-all cursor-pointer ${
                wireframe
                  ? "border-[#B08A3E]/70 text-[#B08A3E]"
                  : "border-[#F5F2EA]/15 text-[#AFAFA9] hover:text-[#F5F2EA]"
              }`}
            >
              {t.wireframe}: {wireframe ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        {/* Right: Interactive 3D Viewport */}
        <div className="lg:col-span-7">
          <div className="relative w-full h-[420px] md:h-[500px] bg-[#111111] border border-[#F5F2EA]/10 overflow-hidden">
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

            {/* Subtle Corner Label */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-sans tracking-[0.2em] uppercase text-[#AFAFA9]/80">
              <span>{t.hint}</span>
              <span className="text-[#B08A3E]">WebGL • R3F</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
