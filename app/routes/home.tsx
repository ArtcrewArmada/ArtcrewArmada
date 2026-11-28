import { useState, type FormEvent } from "react";
import { useParams, Link } from "react-router";
import { getTranslation } from "~/locales/dictionary";

const R2_PRODUCTS = "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products";

const UI_COPY = {
  th: {
    announcement:
      "หัตถศิลป์ทำมือจากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล • 100% HANDCRAFTED IN THAILAND • จัดส่งทั่วโลก",
    heroEyebrow: "UPCYCLED WEARABLE ART • ARTCREW ARMADA",
    heroPrimaryCta: "เลือกชมคอลเลกชัน",
    heroSecondaryCta: "เรื่องราวของเรา",
    featuredEyebrow: "SIGNATURE PIECES",
    featuredTitle: "ผลงานเด่นจากสตูดิโอ",
    featuredCta: "ดูผลงานทั้งหมด",
    viewPiece: "ชมรายละเอียด",
    impactEyebrow: "GIVING WASTE ANOTHER LIFE",
    impactTitle: "เปลี่ยนวัสดุเหลือทิ้ง ให้กลายเป็นงานศิลป์ที่มีชีวิต",
    stats: [
      { value: "700+", label: "ฝาดึงกระป๋องอัปไซเคิลต่อชิ้นงาน" },
      { value: "12+ ชม.", label: "ชั่วโมงแห่งการถักทอและขึ้นรูปด้วยมือ" },
      { value: "1 of 1", label: "เอกลักษณ์เฉพาะตัว ไม่ซ้ำใครในโลก" },
    ],
    categoriesEyebrow: "EXPLORE THE ATELIER",
    categoriesTitle: "ศาสตร์แห่งงานคราฟต์และวัสดุร่วมสมัย",
    categories: [
      {
        title: "Upcycled Pull-Tab Objects",
        subtitle: "กระเป๋าและศิลปะวัตถุจากฝาดึงกระป๋อง",
        to: "upcycling",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        title: "Chainmaille & Wirework",
        subtitle: "เครื่องประดับห่วงถักและดัดลวดโลหะ",
        to: "craft",
        img: "/images/craft-expertise/wire-work/img_5.jpg",
      },
      {
        title: "Primitive Macramé",
        subtitle: "งานผูกปมเชือกและเส้นใยธรรมชาติ",
        to: "primitive",
        img: "/images/craft-expertise/macrame/img_3.jpg",
      },
    ],
    newsletterEyebrow: "ATELIER DISPATCH",
    newsletterTitle: "รับข่าวสารคอลเลกชันพิเศษก่อนใคร",
    newsletterDesc:
      "ลงทะเบียนเพื่อรับแจ้งเตือนผลงานลิมิเต็ด นิทรรศการ และเวิร์กช็อปจาก ArtCrew ARMADA",
    newsletterPlaceholder: "กรอกอีเมลของคุณ...",
    newsletterBtn: "เข้าร่วม",
    newsletterDone: "ขอบคุณครับ! เราได้บันทึกอีเมลของคุณเรียบร้อยแล้ว",
    featuredItems: [
      {
        id: 1,
        title: "ARMADA No.01",
        material: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
        img: `${R2_PRODUCTS}/armada1.jpg`,
      },
      {
        id: 4,
        title: "ARMADA No.04",
        material: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        id: 7,
        title: "ARMADA No.07",
        material: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
        img: `${R2_PRODUCTS}/armada7.jpg`,
      },
      {
        id: 10,
        title: "ARMADA No.10",
        material: "ฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล",
        img: `${R2_PRODUCTS}/armada10.jpg`,
      },
    ],
  },
  en: {
    announcement:
      "HANDCRAFTED FROM UPCYCLED ALUMINUM PULL-TABS • 100% HANDMADE IN THAILAND • WORLDWIDE SHIPPING",
    heroEyebrow: "UPCYCLED WEARABLE ART • ARTCREW ARMADA",
    heroPrimaryCta: "Shop Collection",
    heroSecondaryCta: "Our Story",
    featuredEyebrow: "SIGNATURE PIECES",
    featuredTitle: "Featured Atelier Works",
    featuredCta: "View All Works",
    viewPiece: "View Piece",
    impactEyebrow: "GIVING WASTE ANOTHER LIFE",
    impactTitle: "Bold by Nature. Crafted to Stand Out.",
    stats: [
      { value: "700+", label: "Hand-Collected Pull-Tabs Per Piece" },
      { value: "12+ HRS", label: "Intensive Handcrafting Labor" },
      { value: "1 of 1", label: "One-of-a-Kind Wearable Art" },
    ],
    categoriesEyebrow: "EXPLORE THE ATELIER",
    categoriesTitle: "Craft Disciplines & Materiality",
    categories: [
      {
        title: "Upcycled Pull-Tab Objects",
        subtitle: "Statement bags & sculptural forms",
        to: "upcycling",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        title: "Chainmaille & Wirework",
        subtitle: "Interlocking metal & wire artistry",
        to: "craft",
        img: "/images/craft-expertise/wire-work/img_5.jpg",
      },
      {
        title: "Primitive Macramé",
        subtitle: "Hand-knotted natural fibers",
        to: "primitive",
        img: "/images/craft-expertise/macrame/img_3.jpg",
      },
    ],
    newsletterEyebrow: "ATELIER DISPATCH",
    newsletterTitle: "Get Exclusive Drops & Studio Notes",
    newsletterDesc:
      "Join our list for early access to one-of-a-kind upcycled releases, exhibitions, and workshops.",
    newsletterPlaceholder: "Enter your email address...",
    newsletterBtn: "Subscribe",
    newsletterDone: "Thank you! You're on the ArtCrew ARMADA dispatch list.",
    featuredItems: [
      {
        id: 1,
        title: "ARMADA No.01",
        material: "Upcycled Aluminum Pull-tab",
        img: `${R2_PRODUCTS}/armada1.jpg`,
      },
      {
        id: 4,
        title: "ARMADA No.04",
        material: "Upcycled Aluminum Pull-tab",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        id: 7,
        title: "ARMADA No.07",
        material: "Upcycled Aluminum Pull-tab",
        img: `${R2_PRODUCTS}/armada7.jpg`,
      },
      {
        id: 10,
        title: "ARMADA No.10",
        material: "Upcycled Aluminum Pull-tab",
        img: `${R2_PRODUCTS}/armada10.jpg`,
      },
    ],
  },
  fr: {
    announcement:
      "FAIT MAIN EN LANGUETTES D'ALUMINIUM RECYCLÉES • 100% ARTISANAL • LIVRAISON MONDIALE",
    heroEyebrow: "ART PORTABLE RECYCLÉ • ARTCREW ARMADA",
    heroPrimaryCta: "Voir la Collection",
    heroSecondaryCta: "Notre Histoire",
    featuredEyebrow: "PIÈCES SIGNATURES",
    featuredTitle: "Créations Phares de l'Atelier",
    featuredCta: "Voir Tout le Catalogue",
    viewPiece: "Découvrir",
    impactEyebrow: "DONNER UNE SECONDE VIE AUX DÉCHETS",
    impactTitle: "Audacieux par Nature. Façonné à la Main.",
    stats: [
      { value: "700+", label: "Languettes Recyclées par Pièce" },
      { value: "12+ HRS", label: "Heures de Travail Artisanal" },
      { value: "1 sur 1", label: "Pièce Unique d'Art Portable" },
    ],
    categoriesEyebrow: "EXPLORER L'ATELIER",
    categoriesTitle: "Savoir-Faire & Matérialité",
    categories: [
      {
        title: "Objets en Languettes Recyclées",
        subtitle: "Sacs sculpturaux & pièces d'affirmation",
        to: "upcycling",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        title: "Cotte de Mailles & Fil",
        subtitle: "Orfèvrerie métallique & filigrane",
        to: "craft",
        img: "/images/craft-expertise/wire-work/img_5.jpg",
      },
      {
        title: "Macramé Primitif",
        subtitle: "Nouage artisanal & fibres naturelles",
        to: "primitive",
        img: "/images/craft-expertise/macrame/img_3.jpg",
      },
    ],
    newsletterEyebrow: "DÉPÊCHE DE L'ATELIER",
    newsletterTitle: "Accès Privé aux Nouvelles Créations",
    newsletterDesc:
      "Inscrivez-vous pour recevoir en avant-première nos éditions limitées et expositions.",
    newsletterPlaceholder: "Votre adresse e-mail...",
    newsletterBtn: "S'inscrire",
    newsletterDone: "Merci ! Vous êtes inscrit à la liste de l'Atelier.",
    featuredItems: [
      {
        id: 1,
        title: "ARMADA No.01",
        material: "Languettes d'Aluminium Recyclées",
        img: `${R2_PRODUCTS}/armada1.jpg`,
      },
      {
        id: 4,
        title: "ARMADA No.04",
        material: "Languettes d'Aluminium Recyclées",
        img: `${R2_PRODUCTS}/armada4.jpg`,
      },
      {
        id: 7,
        title: "ARMADA No.07",
        material: "Languettes d'Aluminium Recyclées",
        img: `${R2_PRODUCTS}/armada7.jpg`,
      },
      {
        id: 10,
        title: "ARMADA No.10",
        material: "Languettes d'Aluminium Recyclées",
        img: `${R2_PRODUCTS}/armada10.jpg`,
      },
    ],
  },
} as const;

export default function Home() {
  const params = useParams();
  const lang = params.lang || "th";
  const t = getTranslation(lang);
  const s = (t.home as any).sections?.home || {};
  const copy = UI_COPY[lang as keyof typeof UI_COPY] ?? UI_COPY.en;

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-[#131313] text-[#F5F2EA]">
      {/* 1. Full-Bleed Atmospheric Hero (Elijah-inspired transparent-header cover) */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-end overflow-hidden border-b border-[#F5F2EA]/10">
        {/* Full-bleed background photography */}
        <img
          src={`${R2_PRODUCTS}/armada-paris-hero.jpg`}
          alt="ArtCrew ARMADA handcrafted upcycled bag in Paris"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Editorial dark scrim for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/45 to-[#111111]/60" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-16 pt-36 lg:pb-24">
          <div className="max-w-2xl space-y-6 editorial-enter">
            <span className="inline-block font-sans text-[11px] font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {copy.heroEyebrow}
            </span>

            <h1 className="font-serif-display font-normal text-4xl sm:text-5xl lg:text-6xl text-[#F5F2EA] leading-[1.06] tracking-tight">
              {s.title || t.home.manifestoTitle}
            </h1>

            <p className="font-sans text-[15px] md:text-base text-[#F5F2EA]/85 max-w-xl leading-relaxed">
              {s.desc || t.home.manifestoDesc1}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={`/${lang}/shop`}
                className="editorial-btn min-h-[44px] inline-flex items-center justify-center px-8 py-3 bg-[#B08A3E] text-[#131313] font-sans text-xs font-bold tracking-[0.22em] uppercase hover:bg-[#C69F4E]"
              >
                {copy.heroPrimaryCta}
              </Link>
              <Link
                to={`/${lang}/about`}
                className="editorial-btn min-h-[44px] inline-flex items-center justify-center px-8 py-3 border border-[#F5F2EA]/40 bg-[#111111]/40 backdrop-blur-sm text-[#F5F2EA] font-sans text-xs font-bold tracking-[0.22em] uppercase hover:border-[#B08A3E] hover:text-[#B08A3E]"
              >
                {copy.heroSecondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Collection / Best Sellers (Elijah-style 4-card product grid) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-[#F5F2EA]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="inline-block font-sans text-[11px] font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {copy.featuredEyebrow}
            </span>
            <h2 className="font-serif-display text-3xl md:text-4xl text-[#F5F2EA]">
              {copy.featuredTitle}
            </h2>
          </div>
          <Link
            to={`/${lang}/shop`}
            className="editorial-link-underline font-sans text-xs font-bold tracking-[0.22em] uppercase text-[#B08A3E] hover:text-[#F5F2EA]"
          >
            {copy.featuredCta}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {copy.featuredItems.map((item) => (
            <Link
              key={item.id}
              to={`/${lang}/shop`}
              className="group block border border-[#F5F2EA]/10 bg-[#111111] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:border-[#B08A3E]/50"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#181818]">
                <img
                  src={item.img}
                  alt={`${item.title} — ${item.material}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 space-y-2 border-t border-[#F5F2EA]/10">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif-display text-xl text-[#F5F2EA] group-hover:text-[#B08A3E] transition-colors">
                    {item.title}
                  </h3>
                  <span className="font-sans text-[11px] tracking-[0.18em] uppercase text-[#B08A3E]">
                    {copy.viewPiece} →
                  </span>
                </div>
                <p className="font-sans text-xs text-[#AFAFA9] leading-relaxed">
                  {item.material}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Craft Impact & Philosophy ("Giving Waste Another Life") */}
      <section className="bg-[#111111] border-b border-[#F5F2EA]/10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="group aspect-[4/5] w-full overflow-hidden border border-[#F5F2EA]/10 bg-[#131313]">
                <img
                  src={`${R2_PRODUCTS}/armada-hero-bag.jpg`}
                  alt="Upcycled aluminum pull-tab handbag handcrafted by ArtCrew ARMADA"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="inline-block font-sans text-[11px] font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
                  {copy.impactEyebrow}
                </span>
                <h2 className="font-serif-display text-3xl md:text-5xl text-[#F5F2EA] leading-[1.12]">
                  {copy.impactTitle}
                </h2>
              </div>

              {/* 3 Craft Impact Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#F5F2EA]/10">
                {copy.stats.map((stat) => (
                  <div key={stat.value} className="space-y-1.5">
                    <p className="font-serif-display text-3xl md:text-4xl text-[#B08A3E]">
                      {stat.value}
                    </p>
                    <p className="font-sans text-xs text-[#AFAFA9] leading-relaxed">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="font-sans text-[15px] text-[#AFAFA9] leading-relaxed">
                  {t.home.manifestoDesc3}
                </p>
                <p className="font-sans text-[15px] text-[#F5F2EA] font-semibold leading-relaxed">
                  {t.home.manifestoDesc4}
                </p>
                <blockquote className="font-serif-display text-lg md:text-xl italic text-[#F5F2EA] border-l-2 border-[#B08A3E] pl-5 py-1">
                  {t.home.manifestoDesc8}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore by Craft Category (3-Column Lookbook) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 border-b border-[#F5F2EA]/10">
        <div className="space-y-3 mb-12">
          <span className="inline-block font-sans text-[11px] font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
            {copy.categoriesEyebrow}
          </span>
          <h2 className="font-serif-display text-3xl md:text-4xl text-[#F5F2EA]">
            {copy.categoriesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.categories.map((cat) => (
            <Link
              key={cat.title}
              to={`/${lang}/${cat.to}`}
              className="group block border border-[#F5F2EA]/10 bg-[#111111] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:border-[#B08A3E]/50"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#181818]">
                <img
                  src={cat.img}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 space-y-1.5 border-t border-[#F5F2EA]/10">
                <h3 className="font-serif-display text-2xl text-[#F5F2EA] group-hover:text-[#B08A3E] transition-colors">
                  {cat.title}
                </h3>
                <p className="font-sans text-xs text-[#AFAFA9]">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Newsletter / Atelier Dispatch */}
      <section className="bg-[#111111] py-24 px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <span className="inline-block font-sans text-[11px] font-bold tracking-[0.3em] uppercase text-[#B08A3E]">
            {copy.newsletterEyebrow}
          </span>
          <h2 className="font-serif-display text-3xl md:text-4xl text-[#F5F2EA]">
            {copy.newsletterTitle}
          </h2>
          <p className="font-sans text-sm text-[#AFAFA9] leading-relaxed">
            {copy.newsletterDesc}
          </p>

          {subscribed ? (
            <p className="font-sans text-sm font-semibold text-[#B08A3E] py-3">
              {copy.newsletterDone}
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 pt-2 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.newsletterPlaceholder}
                aria-label={copy.newsletterPlaceholder}
                className="flex-1 min-h-[44px] px-4 py-3 bg-[#131313] border border-[#F5F2EA]/20 text-sm text-[#F5F2EA] placeholder:text-[#AFAFA9]/60 focus:outline-none focus:border-[#B08A3E]"
              />
              <button
                type="submit"
                className="editorial-btn min-h-[44px] px-7 py-3 bg-[#B08A3E] text-[#131313] font-sans text-xs font-bold tracking-[0.22em] uppercase hover:bg-[#C69F4E] cursor-pointer"
              >
                {copy.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
