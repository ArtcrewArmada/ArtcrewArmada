import { useState } from "react";
import { useParams } from "react-router";
import { getTranslation } from "~/locales/dictionary";
import { PageHero } from "~/components/ui/page-hero";

const R2_OUR_STORY = "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Our%20Story";
const storyImg = (n: number) => `${R2_OUR_STORY}/Our%20Story${n}.jpg`;
const FOUNDER_PORTRAIT = `${R2_OUR_STORY}/Wipawadee%20Lopez/Wipawadee%20Lopez-workbench.jpg`;

const ARCHIVE_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

export default function About() {
  const params = useParams();
  const lang = params.lang || "th";
  const t = getTranslation(lang);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  
  // fallback if t.about is undefined
  const about = (t as any).about || {};
  const journey = about.journey || {};
  const s = (t.home as any).sections?.about || {};

  return (
    <div className="bg-[#111111] min-h-screen text-[#F5F2EA]">
      {/* 1. Hero & Philosophy */}
      <div className="pb-16">
        <PageHero
          badge={about.philosophyTitle || "About Us"}
          title={s.title || "20+ Years of Craft & Creation"}
          desc={s.desc || "เราผสานงานฝีมือ การออกแบบร่วมสมัย และการทำงานกับชุมชน เพื่อสร้างผลงานที่มีคุณค่าและความหมาย"}
        />
        
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="border-y border-[#F5F2EA]/10 py-12 max-w-4xl mx-auto text-center">
            <p className="font-serif-display font-light text-xl md:text-3xl italic text-[#F5F2EA] leading-relaxed px-4">
              {about.philosophyQuote}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Story (Art, Craft & Conscious Creation) */}
      {about.story && (
        <div className="bg-[#151515] border-b border-[#F5F2EA]/5">
          <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 space-y-20">
            <div className="space-y-8">
              <span className="font-sans text-[10px] font-bold tracking-[0.45em] uppercase text-[#B08A3E] block text-center">
                Our Story
              </span>
              <h2 className="font-serif-display font-light text-3xl md:text-5xl text-[#F5F2EA] text-center">
                {about.story.title}
              </h2>
              <p className="font-sans text-sm text-[#F5F2EA]/80 text-center leading-relaxed">{about.story.intro}</p>
              <div className="w-12 h-[1px] bg-[#B08A3E] mx-auto" />
              <div className="space-y-5 text-[#AFAFA9] font-sans text-xs md:text-sm leading-relaxed md:text-justify text-left">
                <p>{about.story.p1}</p>
                <p>{about.story.p2}</p>
                <p className="italic text-center py-4 text-[#F5F2EA]/70 text-base">{about.story.p3}</p>
                <p>{about.story.p4}</p>
              </div>

              {/* Editorial Story Diptych */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[1, 2].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setLightboxSrc(storyImg(n))}
                    className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/10 bg-[#111111] cursor-pointer"
                  >
                    <img
                      src={storyImg(n)}
                      alt={`ArtCrew ARMADA Our Story ${n}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8 border-t border-[#F5F2EA]/10 pt-16">
              <h3 className="font-serif-display font-light text-2xl md:text-4xl text-[#B08A3E] text-center italic">
                {about.story.subtitle}
              </h3>
              <div className="space-y-5 text-[#AFAFA9] font-sans text-xs md:text-sm leading-relaxed md:text-justify text-left">
                <p>{about.story.p5}</p>
                <p>{about.story.p6}</p>
                <p>{about.story.p7}</p>
              </div>
              <div className="pt-8 border border-[#B08A3E]/20 p-8 bg-[#1A1A1A]">
                <p className="font-serif-display text-lg md:text-2xl text-[#F5F2EA] text-center italic tracking-wide">
                  &ldquo;{about.story.tagline}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Founder Profile & Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 border-b border-[#F5F2EA]/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Column 1: Profile Emblem Box */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <div className="border border-[#F5F2EA]/10 p-6 sm:p-10 md:p-12 bg-[#1A1A1A] aspect-auto sm:aspect-[4/5] flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 border-b border-l border-[#F5F2EA]/5 flex items-center justify-center font-serif-display text-xs text-[#F5F2EA]/25 tracking-wider">
                EST. 2000
              </div>
              <div className="pt-4 md:pt-8">
                <span className="font-sans text-xs font-bold tracking-widest text-[#B08A3E] uppercase block mb-2">
                  {about.founderTitle || "Founder"}
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-light text-[#F5F2EA]">
                  {about.founderName}
                </h2>
                <p className="font-sans text-xs text-[#AFAFA9] tracking-wider mt-1">
                  {about.founderRole}
                </p>
              </div>
              
              <div className="flex justify-center py-6">
                <button
                  type="button"
                  onClick={() => setLightboxSrc(FOUNDER_PORTRAIT)}
                  className="cursor-pointer group/img"
                >
                  <img
                    src={FOUNDER_PORTRAIT}
                    alt={about.founderName || "Wipawadee Lopez"}
                    className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover border-2 border-[#B08A3E]/40 opacity-95 transition-transform duration-500 group-hover/img:scale-105"
                  />
                </button>
              </div>

              <div className="border-t border-[#F5F2EA]/10 pt-4 space-y-2 text-xs font-sans text-[#F5F2EA]/85">
                <p className="flex justify-between">
                  <span className="font-bold uppercase tracking-wider text-[#B08A3E]">{about.experience}:</span>
                  <span>{about.experienceVal}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-bold uppercase tracking-wider text-[#B08A3E]">{about.location}:</span>
                  <span>{about.locationVal}</span>
                </p>
              </div>
            </div>
            
            {/* Quick Contact Box */}
            <div className="border border-[#F5F2EA]/10 p-5 sm:p-6 bg-[#1A1A1A]/70 text-xs font-sans text-[#F5F2EA]/80 space-y-2">
              <span className="font-bold uppercase tracking-widest text-[#B08A3E] block mb-1">Contact Details</span>
              <p>วิภาวดี โลเปซ (Wipawadee Lopez)</p>
              <p>Email: armada.th2025@gmail.com</p>
              <p>Tel: +66 84 878 6297</p>
              <p>Facebook: ArtcrewArmada</p>
              <p>Instagram: armada.th</p>
            </div>
          </div>

          {/* Column 2: Founder Narrative & Expertise */}
          <div className="lg:col-span-7 space-y-8 md:space-y-12 lg:pl-6">
            <div className="space-y-4 md:space-y-6">
              <h3 className="font-serif-display text-2xl md:text-3xl font-light italic text-[#F5F2EA]">
                "From Handcraft to Sustainable Value Creation"
              </h3>
              <p className="font-sans text-sm md:text-base text-[#F5F2EA]/90 leading-relaxed md:leading-loose text-left">
                {about.founderStory}
              </p>
            </div>

            <div className="space-y-3 md:space-y-4 pt-6 border-t border-[#F5F2EA]/10">
              <h4 className="font-sans text-xs font-bold tracking-widest uppercase text-[#B08A3E]">
                {about.expertise}
              </h4>
              <p className="font-serif text-sm md:text-base text-[#F5F2EA]/85 leading-relaxed italic">
                {about.expertiseVal}
              </p>
            </div>

            {/* Founder in Action Photos */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setLightboxSrc(storyImg(n))}
                  className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/10 bg-[#111111] cursor-pointer"
                >
                  <img
                    src={storyImg(n)}
                    alt={`Wipawadee Lopez atelier ${n}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 3. My Journey (Timeline) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 border-b border-[#F5F2EA]/5 bg-[#1A1A1A]/40">
        <div className="space-y-3 mb-12 md:mb-16 text-center lg:text-left max-w-3xl">
          <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-[#B08A3E] block">
            Timeline
          </span>
          <h2 className="font-serif-display font-light text-3xl md:text-4xl text-[#F5F2EA]">
            {about.journeyTitle}
          </h2>
          <p className="font-serif text-sm text-[#AFAFA9] italic">
            {about.journeySubtitle}
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 relative">
          {/* Timeline connecting line */}
          <div className="hidden md:block absolute top-[40px] left-4 right-4 h-[1px] bg-[#1A1A1A] z-0"></div>

          {/* 2543 */}
          <div className="space-y-3 md:space-y-4 relative z-10 border-l-2 md:border-l-0 border-[#B08A3E]/40 pl-4 md:pl-0">
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
              <div className="font-serif-display text-3xl md:text-5xl text-[#B08A3E] font-light leading-none">2543</div>
              <div className="hidden md:block md:mt-4 w-2.5 h-2.5 rounded-full bg-[#B08A3E] border border-white"></div>
            </div>
            <div className="pt-1 md:pt-4 space-y-1.5">
              <h4 className="font-sans text-xs sm:text-sm font-bold text-[#F5F2EA] tracking-wider uppercase">
                {journey.y2543?.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">
                {journey.y2543?.desc}
              </p>
            </div>
          </div>

          {/* 2547 */}
          <div className="space-y-3 md:space-y-4 relative z-10 border-l-2 md:border-l-0 border-[#B08A3E]/40 pl-4 md:pl-0">
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
              <div className="font-serif-display text-3xl md:text-5xl text-[#B08A3E] font-light leading-none">2547</div>
              <div className="hidden md:block md:mt-4 w-2.5 h-2.5 rounded-full bg-[#B08A3E] border border-white"></div>
            </div>
            <div className="pt-1 md:pt-4 space-y-1.5">
              <h4 className="font-sans text-xs sm:text-sm font-bold text-[#F5F2EA] tracking-wider uppercase">
                {journey.y2547?.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">
                {journey.y2547?.desc}
              </p>
            </div>
          </div>

          {/* 2550 */}
          <div className="space-y-3 md:space-y-4 relative z-10 border-l-2 md:border-l-0 border-[#B08A3E]/40 pl-4 md:pl-0">
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
              <div className="font-serif-display text-3xl md:text-5xl text-[#B08A3E] font-light leading-none">2550</div>
              <div className="hidden md:block md:mt-4 w-2.5 h-2.5 rounded-full bg-[#B08A3E] border border-white"></div>
            </div>
            <div className="pt-1 md:pt-4 space-y-1.5">
              <h4 className="font-sans text-xs sm:text-sm font-bold text-[#F5F2EA] tracking-wider uppercase">
                {journey.y2550?.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">
                {journey.y2550?.desc}
              </p>
            </div>
          </div>

          {/* Present */}
          <div className="space-y-3 md:space-y-4 relative z-10 border-l-2 md:border-l-0 border-[#B08A3E]/40 pl-4 md:pl-0">
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
              <div className="font-serif-display text-3xl md:text-5xl text-[#B08A3E] font-light leading-none">
                {lang === "th" ? "ปัจจุบัน" : lang === "fr" ? "Présent" : "Present"}
              </div>
              <div className="hidden md:block md:mt-4 w-2.5 h-2.5 rounded-full bg-[#B08A3E] border border-white"></div>
            </div>
            <div className="pt-1 md:pt-4 space-y-1.5">
              <h4 className="font-sans text-xs sm:text-sm font-bold text-[#F5F2EA] tracking-wider uppercase">
                {journey.yPresent?.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">
                {journey.yPresent?.desc}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Craft Expertise & Techniques */}
      <div className="max-w-7xl mx-auto px-6 py-20 border-b border-[#F5F2EA]/5">
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <span className="font-sans text-[10px] font-bold tracking-[0.45em] uppercase text-[#B08A3E] block">
            Expertise & Techniques
          </span>
          <h2 className="font-serif-display font-light text-4xl text-[#F5F2EA]">
            {about.techniquesTitle}
          </h2>
          <p className="font-serif text-xs text-[#AFAFA9] italic">
            {about.techniquesSubtitle}
          </p>
        </div>

        {/* Techniques Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Tech 1 */}
          <div className="border border-[#F5F2EA]/10 p-6 sm:p-8 bg-[#1A1A1A] hover:border-[#B08A3E] transition-colors duration-300 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block">01 / METALWORK</span>
              <h3 className="font-serif-display text-lg sm:text-xl font-light text-[#F5F2EA] leading-snug">
                {about.techMetalTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed text-left">
                {about.techMetalDesc}
              </p>
            </div>
          </div>

          {/* Tech 2 */}
          <div className="border border-[#F5F2EA]/10 p-6 sm:p-8 bg-[#1A1A1A] hover:border-[#B08A3E] transition-colors duration-300 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block">02 / BEAD WEAVING</span>
              <h3 className="font-serif-display text-lg sm:text-xl font-light text-[#F5F2EA] leading-snug">
                {about.techBeadTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed text-left">
                {about.techBeadDesc}
              </p>
            </div>
          </div>

          {/* Tech 3 */}
          <div className="border border-[#F5F2EA]/10 p-6 sm:p-8 bg-[#1A1A1A] hover:border-[#B08A3E] transition-colors duration-300 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block">03 / WIREWORK</span>
              <h3 className="font-serif-display text-lg sm:text-xl font-light text-[#F5F2EA] leading-snug">
                {about.techWireTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed text-left">
                {about.techWireDesc}
              </p>
            </div>
          </div>

          {/* Tech 4 */}
          <div className="border border-[#F5F2EA]/10 p-6 sm:p-8 bg-[#1A1A1A] hover:border-[#B08A3E] transition-colors duration-300 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block">04 / FIBER ART</span>
              <h3 className="font-serif-display text-lg sm:text-xl font-light text-[#F5F2EA] leading-snug">
                {about.techThreadTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed text-left">
                {about.techThreadDesc}
              </p>
            </div>
          </div>

          {/* Tech 5 */}
          <div className="border border-[#F5F2EA]/10 p-6 sm:p-8 bg-[#1A1A1A] hover:border-[#B08A3E] transition-colors duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block">05 / KNOTTING</span>
              <h3 className="font-serif-display text-lg sm:text-xl font-light text-[#F5F2EA] leading-snug">
                {about.techMacrameTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed text-left">
                {about.techMacrameDesc}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 5. Awards & Recognition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 border-b border-[#F5F2EA]/5 bg-[#1A1A1A]/20">
        <div className="space-y-3 mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-[#B08A3E] block">
            Recognition
          </span>
          <h2 className="font-serif-display font-light text-3xl md:text-4xl text-[#F5F2EA]">
            {about.awardsTitle}
          </h2>
          <p className="font-serif text-sm text-[#AFAFA9] italic">
            {about.awardsSubtitle}
          </p>
        </div>

        {/* Awards list with clean minimal layout */}
        <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
          
          {/* Award 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start pb-8 md:pb-10 border-b border-[#F5F2EA]/10">
            <div className="md:col-span-3">
              <span className="font-serif-display text-xl md:text-lg text-[#B08A3E] block font-semibold">2025</span>
              <span className="font-sans text-xs font-bold text-[#AFAFA9]/70 tracking-wider uppercase block">SACIT</span>
            </div>
            <div className="md:col-span-9 space-y-2">
              <h3 className="font-serif-display text-xl font-normal md:font-light text-[#F5F2EA]">{about.awardSacitTitle}</h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">{about.awardSacitDesc}</p>
            </div>
          </div>

          {/* Award 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start pb-8 md:pb-10 border-b border-[#F5F2EA]/10">
            <div className="md:col-span-3">
              <span className="font-serif-display text-xl md:text-lg text-[#B08A3E] block font-semibold">2024</span>
              <span className="font-sans text-xs font-bold text-[#AFAFA9]/70 tracking-wider uppercase block">DIPROM</span>
            </div>
            <div className="md:col-span-9 space-y-2">
              <h3 className="font-serif-display text-xl font-normal md:font-light text-[#F5F2EA]">{about.awardDipromTitle}</h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">{about.awardDipromDesc}</p>
            </div>
          </div>

          {/* Award 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
            <div className="md:col-span-3">
              <span className="font-serif-display text-xl md:text-lg text-[#B08A3E] block font-semibold">Present</span>
              <span className="font-sans text-xs font-bold text-[#AFAFA9]/70 tracking-wider uppercase block">World Stage</span>
            </div>
            <div className="md:col-span-9 space-y-2">
              <h3 className="font-serif-display text-xl font-normal md:font-light text-[#F5F2EA]">{about.awardWccTitle}</h3>
              <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">{about.awardWccDesc}</p>
            </div>
          </div>

        </div>
      </div>

      {/* 6. Community Impact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 border-b border-[#F5F2EA]/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 md:space-y-6">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-[#B08A3E] block">
              Social Impact
            </span>
            <h2 className="font-serif-display font-light text-3xl md:text-4xl text-[#F5F2EA]">
              {about.communityTitle}
            </h2>
            <p className="font-sans text-sm md:text-base text-[#F5F2EA]/85 leading-relaxed text-left">
              {about.communityDesc}
            </p>
          </div>
          
          <div className="lg:col-span-6 overflow-hidden border border-[#F5F2EA]/10 bg-[#1A1A1A] aspect-[16/10] relative group">
            <img
              src={storyImg(17)}
              alt="ArtCrew ARMADA Community Impact"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 space-y-1">
              <span className="font-sans text-[10px] font-bold text-[#B08A3E] uppercase tracking-[0.25em] block">
                ARTcrew ARMADA
              </span>
              <h3 className="font-serif-display text-xl sm:text-2xl font-light text-[#F5F2EA] italic">
                &ldquo;Craft. Community. Sustainability.&rdquo;
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Our Story Visual Archive (All 18 R2 Photos) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 border-b border-[#F5F2EA]/5">
        <div className="space-y-3 mb-10 text-center max-w-2xl mx-auto">
          <span className="font-sans text-xs font-bold tracking-[0.35em] uppercase text-[#B08A3E] block">
            Visual Chronicle
          </span>
          <h2 className="font-serif-display font-light text-3xl md:text-4xl text-[#F5F2EA]">
            {lang === "th"
              ? "บันทึกภาพแห่งการเดินทางของ ArtCrew ARMADA"
              : lang === "fr"
              ? "Chronique Visuelle de l'Atelier"
              : "Our Story in Frames"}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {ARCHIVE_NUMS.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setLightboxSrc(storyImg(num))}
              className="group aspect-square overflow-hidden border border-[#F5F2EA]/10 hover:border-[#B08A3E]/60 bg-[#1A1A1A] transition-colors cursor-pointer"
            >
              <img
                src={storyImg(num)}
                alt={`ArtCrew ARMADA Story ${num}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* 8. Vision: Craft & Art Awareness Center */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="space-y-3 mb-10 text-center">
          <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-[#B08A3E] block">
            Vision
          </span>
          <h2 className="font-serif-display font-light text-3xl md:text-4xl text-[#F5F2EA]">
            {about.visionTitle}
          </h2>
          <p className="font-serif text-sm md:text-base text-[#AFAFA9] leading-relaxed max-w-2xl mx-auto italic">
            {about.visionDesc}
          </p>
        </div>

        <div className="relative overflow-hidden border border-[#B08A3E]/30 group">
          <img
            src="https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/craft-awareness-center.jpg"
            alt="Craft & Art Awareness Center — ArtcrewArmada Vision"
            className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
            <span className="font-sans text-xs font-bold text-[#B08A3E] uppercase tracking-widest block mb-1">
              ArtcrewArmada — Creation & Craft House
            </span>
            <p className="font-serif-display text-base sm:text-lg md:text-2xl text-[#F5F2EA] italic">
              "Craft. Community. Sustainability."
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/95 flex items-center justify-center p-6"
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161616] border border-[#B08A3E]/30 p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#111111]/85 text-[#F5F2EA] hover:text-[#B08A3E] font-sans text-[10px] font-bold uppercase tracking-widest cursor-pointer"
            >
              ✕ {lang === "th" ? "ปิด" : lang === "fr" ? "Fermer" : "Close"}
            </button>
            <img
              src={lightboxSrc}
              alt="ArtCrew ARMADA Story"
              className="w-full max-h-[82vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
