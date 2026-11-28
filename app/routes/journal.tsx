import { useState } from "react";
import { useParams, Link } from "react-router";
import { getTranslation } from "~/locales/dictionary";
import { PageHero } from "~/components/ui/page-hero";
import {
  journalArticles,
  type JournalArticle,
  type Locale,
} from "~/data/journalArticles";

const R2_JOURNAL = "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Journal";

const ROYAL_FEATURE = {
  th: {
    label: "ROYAL GRACE & INSPIRATION",
    headline: "พระมหากรุณาธิคุณและแรงบันดาลใจอันหาที่สุดมิได้",
    p1: "นับเป็นพระมหากรุณาธิคุณและความภาคภูมิใจสูงสุดของ ArtcrewArmada ที่ สมเด็จพระเจ้าลูกเธอ เจ้าฟ้าสิริวัณณวรี นารีรัตนราชกัญญา เสด็จทอดพระเนตรบูธแสดงผลงานของเรา และทรงให้ความสนพระทัยในงานหัตถศิลป์ร่วมสมัยจากวัสดุอัปไซเคิล (Upcycled Pull-Tab Art & Craft) รวมถึงแนวคิดการพัฒนาผลิตภัณฑ์ที่ผสานภูมิปัญญางานฝีมือเข้ากับการออกแบบอย่างยั่งยืน",
    p2: "พระอัจฉริยภาพและสายพระเนตรอันยาวไกลในการส่งเสริมงานหัตถศิลป์ไทยและแนวคิด Circular Economy เป็นดั่งพลังใจสำคัญที่ผลักดันให้เรามุ่งมั่นสร้างสรรค์ผลงานที่มีคุณค่า ควบคู่ไปกับการพัฒนาชุมชนและรักษ์สิ่งแวดล้อมสืบไป",
    caption:
      "สมเด็จพระเจ้าลูกเธอ เจ้าฟ้าสิริวัณณวรี นารีรัตนราชกัญญา ทรงให้ความสนพระทัยและทอดพระเนตรผลงานหัตถศิลป์อัปไซเคิล ณ บูธ ArtcrewArmada",
  },
  en: {
    label: "ROYAL GRACE & RECOGNITION",
    headline: "An Unforgettable Honor & Royal Inspiration",
    p1: "It is a profound honor and a milestone of immense pride for ArtcrewArmada to have welcomed Her Royal Highness Princess Sirivannavari Nariratana Rajakanya to our exhibition booth. Her Royal Highness graciously took a keen interest in our contemporary upcycled pull-tab craftsmanship and our sustainable design philosophy.",
    p2: "Her Royal Highness’s visionary dedication to elevating Thai craftsmanship and championing the Circular Economy serves as an enduring inspiration—empowering our atelier to continue transforming overlooked materials into meaningful wearable art while uplifting local communities.",
    caption:
      "Her Royal Highness Princess Sirivannavari Nariratana Rajakanya viewing the upcycled handcrafted collections at the ArtcrewArmada booth.",
  },
  fr: {
    label: "GRÂCE ROYALE & INSPIRATION",
    headline: "Un Honneur Inoubliable et une Source d'Inspiration Royale",
    p1: "C’est avec une profonde gratitude et une immense fierté que la maison ArtcrewArmada a eu l’honneur d’accueillir Son Altesse Royale la Princesse Sirivannavari Nariratana Rajakanya sur son stand d'exposition. Son Altesse Royale a porté un vif intérêt à nos créations artisanales contemporaines réalisées à partir de languettes d'aluminium recyclées (Upcycling) ainsi qu'à notre démarche de création durable.",
    p2: "La vision éclairée de Son Altesse Royale en faveur du savoir-faire artisanal thaïlandais et de l'économie circulaire demeure une source d'inspiration précieuse, guidant notre atelier dans sa mission de transformer la matière en sens tout en soutenant les communautés locales.",
    caption:
      "Son Altesse Royale la Princesse Sirivannavari Nariratana Rajakanya découvrant les créations artisanales surcyclées sur le stand ArtcrewArmada.",
  },
} as const;

const ROYAL_PHOTOS = [
  { src: `${R2_JOURNAL}/royal-grace-3.jpg`, alt: "HRH Princess Sirivannavari inspecting ArtcrewArmada gold pull-tab collection" },
  { src: `${R2_JOURNAL}/royal-grace-1.jpg`, alt: "HRH Princess Sirivannavari conversing with ArtcrewArmada at the booth" },
  { src: `${R2_JOURNAL}/royal-grace-2.jpg`, alt: "HRH Princess Sirivannavari viewing handcrafted upcycled bags" },
  { src: `${R2_JOURNAL}/royal-grace-4.jpg`, alt: "Royal visit at the ArtcrewArmada exhibition booth" },
  { src: `${R2_JOURNAL}/royal-grace-5.jpg`, alt: "ArtcrewArmada exhibition booth during the royal visit" },
];

const FRANCE_FEATURE = {
  th: {
    label: "GLOBAL JOURNEY & INSPIRATION",
    headline: "From Craft to Global Craft Excellence: ก้าวสำคัญของหัตถศิลป์อัปไซเคิลไทย ณ กรุงปารีส",
    p1: "ระหว่างวันที่ 12–19 กันยายน 2569 วิภาวดี โลเปซ ผู้ก่อตั้ง Artcrew Armada และแบรนด์ Armada ในฐานะตัวแทนกลุ่มผลิตภัณฑ์ Conscious Craft ที่ได้รับการรับรองภายใต้ SACIT Craft Collection ได้รับเกียรติเข้าร่วมคณะเดินทางของสถาบันส่งเสริมศิลปหัตถกรรมไทย (องค์การมหาชน) เพื่อเผยแพร่และศึกษาดูงานมาตรฐานศิลปหัตถกรรมระดับสากล ณ กรุงปารีส สาธารณรัฐฝรั่งเศส เนื่องในโอกาสครบรอบ 170 ปี ความสัมพันธ์ทางการทูตไทย–ฝรั่งเศส",
    p2: "ตลอดการเดินทาง คณะได้เข้าเยี่ยมชมและศึกษาองค์ความรู้เชิงลึก ณ Musée des Arts Décoratifs (MAD) พร้อมชมนิทรรศการ \"La Mode en Majesté: Royal Thai Dress from Tradition to Modernity\" และ Musée du Louvre เพื่อถอดบทเรียนด้านประวัติศาสตร์ศิลป์ การจัดวางพื้นที่ การเล่าเรื่อง และมาตรฐานการสื่อสารคุณค่างานฝีมือในตลาดระดับโลก ประสบการณ์อันล้ำค่าครั้งนี้จะเป็นพลังสำคัญในการยกระดับการพัฒนางานหัตถศิลป์ร่วมสมัยจากวัสดุหมุนเวียน และถ่ายทอดองค์ความรู้กลับสู่เครือข่ายช่างฝีมือในชุมชน เพื่อสร้างสรรค์คุณค่าทางเศรษฐกิจ สังคม และสิ่งแวดล้อมอย่างยั่งยืนสืบไป",
    caption: "วิภาวดี โลเปซ ผู้ก่อตั้ง Artcrew Armada ร่วมคณะ SACIT ณ Musée des Arts Décoratifs (MAD) และ Musée du Louvre กรุงปารีส",
  },
  en: {
    label: "GLOBAL JOURNEY & INSPIRATION",
    headline: "From Craft to Global Craft Excellence: Thai Upcycled Craftsmanship in Paris",
    p1: "From September 12–19, 2026, Wipawadee Lopez, founder of Artcrew Armada and the Armada brand, represented certified Conscious Craft makers under the SACIT Craft Collection as part of the Sustainable Arts and Crafts Institute of Thailand (SACIT) delegation to Paris, France—celebrating 170 years of Thai–French diplomatic relations.",
    p2: "The delegation conducted in-depth curatorial and craft studies at the Musée des Arts Décoratifs (MAD)—visiting the \"La Mode en Majesté: Royal Thai Dress from Tradition to Modernity\" exhibition—and the Musée du Louvre, examining art history, spatial curation, and global luxury storytelling to elevate Thai circular craft and empower local artisan communities.",
    caption: "Wipawadee Lopez with the SACIT delegation at Musée des Arts Décoratifs (MAD) and Musée du Louvre, Paris.",
  },
  fr: {
    label: "VOYAGE INTERNATIONAL & INSPIRATION",
    headline: "De l'Artisanat à l'Excellence Mondiale : Le Savoir-Faire Thaïlandais à Paris",
    p1: "Du 12 au 19 septembre 2026, Wipawadee Lopez, fondatrice d'Artcrew Armada, a représenté la collection Conscious Craft certifiée par le SACIT au sein de la délégation officielle en visite à Paris à l'occasion du 170e anniversaire des relations diplomatiques franco-thaïlandaises.",
    p2: "La délégation a étudié l'histoire de l'art, la scénographie et le rayonnement du savoir-faire au Musée des Arts Décoratifs (MAD), notamment autour de l'exposition « La Mode en Majesté : Royal Thai Dress from Tradition to Modernity », ainsi qu'au Musée du Louvre, afin de transmettre ces savoirs aux communautés d'artisans locaux.",
    caption: "Wipawadee Lopez et la délégation du SACIT au Musée des Arts Décoratifs (MAD) et au Musée du Louvre, Paris.",
  },
} as const;

const FRANCE_PHOTOS = [
  { src: `${R2_JOURNAL}/france-paris-4.jpg`, alt: "Artcrew Armada & SACIT delegation at the Louvre Pyramid, Paris" },
  { src: `${R2_JOURNAL}/france-paris-3.jpg`, alt: "SACIT delegation at La Mode en Majesté grand staircase, MAD Paris" },
  { src: `${R2_JOURNAL}/france-paris-1.jpg`, alt: "Musée des Arts Décoratifs (MAD) Paris featuring La Mode en Majesté" },
  { src: `${R2_JOURNAL}/france-paris-2.jpg`, alt: "Royal Thai Dress exhibition at Musée des Arts Décoratifs, Paris" },
];

const SX2026_FEATURE = {
  th: {
    label: "EXHIBITION • SUSTAINABILITY EXPO 2026",
    headline: "From Material to Meaning — พบกันที่บูธ B51 งาน SX2026",
    p1: "จากแรงบันดาลใจในพื้นที่ศิลปะ สู่การสร้างสรรค์ที่เคารพวัสดุ ผู้คน และสิ่งแวดล้อม พบกับคอลเลกชันกระเป๋าหัตถศิลป์อัปไซเคิลจากฝาดึงกระป๋องอะลูมิเนียมของ Artcrew Armada ได้ในงาน Sustainability Expo 2026",
    p2: "พิกัด: บูธ B51 (โซนดีไซน์เปลี่ยนโลก) • Hall 7 ชั้น LG • วันที่: 6 – 15 พฤศจิกายน 2569 • สถานที่: ศูนย์การประชุมแห่งชาติสิริกิติ์ (QSNCC) — แวะมาทักทายและสัมผัสงานฝีมือจริงได้ที่บูธ B51",
    caption: "คอลเลกชันกระเป๋าอัปไซเคิล Artcrew Armada ณ งาน Sustainability Expo 2026 (SX2026) บูธ B51 Hall 7 ชั้น LG",
  },
  en: {
    label: "EXHIBITION • SUSTAINABILITY EXPO 2026",
    headline: "From Material to Meaning — Meet Us at Booth B51, SX2026",
    p1: "From artistic inspiration to creation that honors materials, people, and the planet. Discover Artcrew Armada's upcycled aluminum pull-tab handbag collection at Sustainability Expo 2026.",
    p2: "Location: Booth B51 (Design for Change Zone) • Hall 7, LG Floor • Date: November 6 – 15, 2026 • Venue: Queen Sirikit National Convention Center (QSNCC), Bangkok.",
    caption: "Artcrew Armada upcycled handbag showcase at Sustainability Expo 2026 (SX2026), Booth B51, Hall 7 LG Floor.",
  },
  fr: {
    label: "EXPOSITION • SUSTAINABILITY EXPO 2026",
    headline: "From Material to Meaning — Rendez-vous au Stand B51, SX2026",
    p1: "De l'inspiration artistique à une création respectueuse des matières, des artisans et de l'environnement. Découvrez les sacs en languettes d'aluminium recyclées d'Artcrew Armada à Sustainability Expo 2026.",
    p2: "Stand B51 (Zone Design for Change) • Hall 7, Niveau LG • 6 – 15 novembre 2026 • Queen Sirikit National Convention Center (QSNCC), Bangkok.",
    caption: "Collection Artcrew Armada présentée à Sustainability Expo 2026 (SX2026), Stand B51, Hall 7 Niveau LG.",
  },
} as const;

const SX2026_PHOTOS = [
  { src: `${R2_JOURNAL}/sx2026-4.jpg`, alt: "Artcrew Armada upcycled pull-tab handbags for SX2026" },
  { src: `${R2_JOURNAL}/sx2026-2.jpg`, alt: "Handcrafted upcycled bag in gallery setting" },
  { src: `${R2_JOURNAL}/sx2026-1.jpg`, alt: "Artcrew Armada pull-tab bag architectural silhouette" },
  { src: `${R2_JOURNAL}/sx2026-3.jpg`, alt: "SX2026 Booth B51 ArtcrewArmada directory board" },
  { src: `${R2_JOURNAL}/sx2026-5.jpg`, alt: "SX2026 Hall 7 LG booth display rack of colorful upcycled pull-tab bags" },
  { src: `${R2_JOURNAL}/sx2026-6.jpg`, alt: "Floral-motif upcycled aluminum ring-handle handbag at SX2026" },
  { src: `${R2_JOURNAL}/sx2026-7.jpg`, alt: "Close-up of Cotton Wax Macramé and pull-tab weave at SX2026" },
];

const MBK_FEATURE = {
  th: {
    label: "COMMUNITY • GREEN COMMUNITY #3 @ MBK CENTER",
    headline: "ร่วมด้วยช่วยกัน เปลี่ยนทรัพยากรที่เหลืออยู่... ให้เกิดคุณค่าและมูลค่าเพิ่ม",
    p1: "อีกหนึ่งวันแห่งความสุขและความประทับใจของ Armada L'ATELIER ที่ได้มาร่วมเป็นส่วนหนึ่งในงาน Green Community #3 ณ MBK Center บรรยากาศเต็มไปด้วยรอยยิ้มและความสนุกสนาน โดยเฉพาะช่วงเวลาที่ได้พูดคุย แลกเปลี่ยนมุมมอง และจุดประกายไอเดียกับน้องๆ นักเรียนที่ให้ความสนใจเข้ามาเรียนรู้เรื่องการนำ \"ฝาดึงกระป๋องอะลูมิเนียม\" วัสดุเล็กๆ ที่หลายคนมองข้าม มาชุบชีวิตใหม่ผ่านกระบวนการออกแบบและงานฝีมือจนกลายเป็นกระเป๋าหัตถศิลป์ร่วมสมัย",
    p2: "เพราะเราเชื่อว่า \"ความยั่งยืน\" เริ่มต้นได้จากการมองเห็นคุณค่าของสิ่งรอบตัว การรณรงค์ใช้ซ้ำ (Reuse) และต่อยอดด้วยการสร้างสรรค์ (Upcycling) ไม่เพียงช่วยลดปริมาณขยะ แต่ยังสร้างคุณค่าทางจิตใจและมูลค่าเพิ่มทางเศรษฐกิจให้เติบโตไปพร้อมกัน ขอขอบคุณพื้นที่ดีๆ จาก MBK Care และทุกคนที่แวะมาทักทาย ร่วมพูดคุย และส่งกำลังใจให้กัน",
    caption: "Armada L'ATELIER ร่วมงาน Green Community #3 ณ MBK Center โดย MBK Care — แบ่งปันองค์ความรู้การอัปไซเคิลฝาดึงกระป๋องสู่เยาวชนและชุมชน",
  },
  en: {
    label: "COMMUNITY • GREEN COMMUNITY #3 @ MBK CENTER",
    headline: "Transforming Overlooked Resources into Shared Value",
    p1: "Another joyful milestone for Armada L'ATELIER at Green Community #3 at MBK Center. Filled with smiles and curiosity, students and visitors explored how discarded aluminum pull-tabs can be reborn through design and craftsmanship into contemporary handbags.",
    p2: "We believe sustainability begins by recognizing the value around us. Reuse and Upcycling not only reduce waste, but also cultivate emotional meaning and sustainable economic value for communities. Thank you to MBK Care and everyone who visited.",
    caption: "Armada L'ATELIER at Green Community #3, MBK Center — sharing circular craft knowledge with students and visitors.",
  },
  fr: {
    label: "COMMUNAUTÉ • GREEN COMMUNITY #3 @ MBK CENTER",
    headline: "Transformer les Ressources Oubliées en Valeur Partagée",
    p1: "Une journée inspirante pour Armada L'ATELIER lors de Green Community #3 au MBK Center. Étudiants et visiteurs ont découvert comment les languettes d'aluminium recyclées prennent vie grâce au design et à l'artisanat contemporain.",
    p2: "La durabilité commence en reconnaissant la valeur de ce qui nous entoure : réutiliser et surcycler permet de réduire les déchets tout en créant une valeur économique et humaine durable. Merci à MBK Care.",
    caption: "Armada L'ATELIER à Green Community #3, MBK Center — partage du savoir-faire surcyclé avec la jeunesse.",
  },
} as const;

const MBK_PHOTOS = [
  { src: `${R2_JOURNAL}/mbk-green-4.jpg`, alt: "Armada L'ATELIER booth at Green Community #3, MBK Center" },
  { src: `${R2_JOURNAL}/mbk-green-2.jpg`, alt: "Wipawadee Lopez with jar of collected aluminum pull-tabs and upcycled bags" },
  { src: `${R2_JOURNAL}/mbk-green-1.jpg`, alt: "Students learning about upcycling at Green Community #3" },
  { src: `${R2_JOURNAL}/mbk-green-5.jpg`, alt: "Guests visiting the Armada L'ATELIER booth at MBK Center" },
  { src: `${R2_JOURNAL}/mbk-green-3.jpg`, alt: "Green Community #3 installation at MBK Center" },
  { src: `${R2_JOURNAL}/mbk-green-6.jpg`, alt: "Group photo at Green Community #3 by MBK Care" },
];

const NEXTOPIA_FEATURE = {
  th: {
    label: "EXHIBITION & SUSTAINABILITY COLLABORATION",
    headline: "Armada L'ATELIER ร่วมขับเคลื่อนพลังแห่งความยั่งยืน ณ Ecotopia — NEXTOPIA สยามพารากอน",
    p1: "Armada L'ATELIER โดย ArtcrewArmada ได้รับเกียรติเข้าร่วมจัดแสดงผลงานหัตถศิลป์ร่วมสมัยจากวัสดุหมุนเวียน (Upcycled Pull-Tab Art & Craft) ณ พื้นที่ Ecotopia ภายใน NEXTOPIA ชั้น 5 ศูนย์การค้าสยามพารากอน",
    p2: "ความร่วมมือครั้งนี้สะท้อนเจตนารมณ์ร่วมกันในการเชื่อมโยงงานออกแบบ นวัตกรรม และวิถีชีวิตที่ใส่ใจสิ่งแวดล้อม เพื่อร่วมแรงร่วมใจขับเคลื่อนเศรษฐกิจหมุนเวียน (Circular Economy) และสร้างสรรค์สังคมที่ยั่งยืนให้โลกใบนี้ยังคงน่าอยู่สืบไป",
    caption: "Armada L'ATELIER ร่วมจัดแสดงผลงาน ณ Ecotopia ภายใน NEXTOPIA ชั้น 5 ศูนย์การค้าสยามพารากอน",
  },
  en: {
    label: "EXHIBITION & SUSTAINABILITY COLLABORATION",
    headline: "Armada L'ATELIER Driving Sustainable Craft at Ecotopia — NEXTOPIA, Siam Paragon",
    p1: "Armada L'ATELIER by ArtcrewArmada was honored to showcase contemporary Upcycled Pull-Tab Art & Craft at Ecotopia inside NEXTOPIA, 5th Floor, Siam Paragon, Bangkok.",
    p2: "This collaboration reflects a shared commitment to uniting design, innovation, and conscious living—advancing the Circular Economy and nurturing a more sustainable world.",
    caption: "Armada L'ATELIER showcase at Ecotopia inside NEXTOPIA, 5th Floor, Siam Paragon.",
  },
  fr: {
    label: "EXPOSITION & COLLABORATION DURABLE",
    headline: "Armada L'ATELIER au Cœur de la Durabilité à Ecotopia — NEXTOPIA, Siam Paragon",
    p1: "Armada L'ATELIER par ArtcrewArmada a eu l'honneur d'exposer ses créations contemporaines en languettes recyclées à Ecotopia au sein de NEXTOPIA, 5e étage, Siam Paragon.",
    p2: "Cette collaboration incarne une volonté commune d'unir design, innovation et mode de vie responsable pour faire avancer l'économie circulaire.",
    caption: "Exposition d'Armada L'ATELIER à Ecotopia — NEXTOPIA, Siam Paragon, Bangkok.",
  },
} as const;

const NEXTOPIA_PHOTOS = [
  { src: `${R2_JOURNAL}/nextopia-2.jpg`, alt: "NEXTOPIA Global Award Winner group celebration at Siam Paragon" },
  { src: `${R2_JOURNAL}/nextopia-1.jpg`, alt: "NEXTOPIA vertical view at Ecotopia, 5th Floor Siam Paragon" },
];

export default function Journal() {
  const params = useParams();
  const lang = params.lang || "th";
  const locale: Locale = lang === "th" || lang === "fr" ? lang : "en";
  const t = getTranslation(lang);
  const s = (t.home as any).sections?.journal || {};
  const royal = ROYAL_FEATURE[lang as keyof typeof ROYAL_FEATURE] ?? ROYAL_FEATURE.en;
  const france = FRANCE_FEATURE[lang as keyof typeof FRANCE_FEATURE] ?? FRANCE_FEATURE.en;
  const sx2026 = SX2026_FEATURE[lang as keyof typeof SX2026_FEATURE] ?? SX2026_FEATURE.en;
  const mbk = MBK_FEATURE[lang as keyof typeof MBK_FEATURE] ?? MBK_FEATURE.en;
  const nextopia = NEXTOPIA_FEATURE[lang as keyof typeof NEXTOPIA_FEATURE] ?? NEXTOPIA_FEATURE.en;

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <div className="bg-[#111111] text-[#F5F2EA] min-h-screen pb-28">
      {/* 1. Page Header */}
      <PageHero
        badge={lang === "th" ? "บันทึกเรื่องราวและงานวิจัย" : lang === "fr" ? "JOURNAL DE L'ATELIER" : "ATELIER JOURNAL"}
        title={s.title || (lang === "th" ? "Stories Behind the Craft" : "Stories Behind the Craft")}
        desc={
          lang === "th"
            ? "เรื่องราว กระบวนการ แรงบันดาลใจ และมุมมองจากโลกของ Art & Craft"
            : lang === "fr"
            ? "Histoires, processus, inspirations et perspectives du monde de l'Art & de l'Artisanat."
            : "Essays, research archives, artisan voices, and inspirations from the atelier."
        }
      />

      {/* 2. Featured Milestone: Royal Grace & Inspiration */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 md:pt-20 pb-8">
        <article className="border border-[#B08A3E]/35 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-10">
          {/* Editorial Header */}
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-[10px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {royal.label}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl text-[#F5F2EA] font-light leading-tight">
              {royal.headline}
            </h2>
          </div>

          {/* Lead Featured Photo */}
          <figure className="space-y-3">
            <button
              type="button"
              onClick={() => setLightboxImg(ROYAL_PHOTOS[0].src)}
              className="group block w-full aspect-[16/10] overflow-hidden border border-[#B08A3E]/25 bg-[#111111] cursor-pointer"
            >
              <img
                src={ROYAL_PHOTOS[0].src}
                alt={ROYAL_PHOTOS[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="font-sans text-xs italic text-[#AFAFA9] leading-relaxed">
              {royal.caption}
            </figcaption>
          </figure>

          {/* Editorial Body Copy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-sm md:text-[15px] text-[#F5F2EA]/90 leading-relaxed">
              {royal.p1}
            </p>
            <p className="font-sans text-sm md:text-[15px] text-[#AFAFA9] leading-relaxed">
              {royal.p2}
            </p>
          </div>

          {/* 4-Photo Supporting Editorial Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-2">
            {ROYAL_PHOTOS.slice(1).map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxImg(photo.src)}
                className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/15 hover:border-[#B08A3E]/60 bg-[#111111] transition-colors cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
          </div>
        </article>

        {/* 2.5 Featured Global Journey: Paris, France */}
        <article className="mt-10 border border-[#F5F2EA]/15 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-[10px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {france.label}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#F5F2EA] font-light leading-tight">
              {france.headline}
            </h2>
          </div>

          <figure className="space-y-3">
            <button
              type="button"
              onClick={() => setLightboxImg(FRANCE_PHOTOS[0].src)}
              className="group block w-full aspect-[16/10] overflow-hidden border border-[#B08A3E]/25 bg-[#111111] cursor-pointer"
            >
              <img
                src={FRANCE_PHOTOS[0].src}
                alt={FRANCE_PHOTOS[0].alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="font-sans text-xs italic text-[#AFAFA9] leading-relaxed">
              {france.caption}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-sm md:text-[15px] text-[#F5F2EA]/90 leading-relaxed">
              {france.p1}
            </p>
            <p className="font-sans text-sm md:text-[15px] text-[#AFAFA9] leading-relaxed">
              {france.p2}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {FRANCE_PHOTOS.slice(1).map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxImg(photo.src)}
                className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/15 hover:border-[#B08A3E]/60 bg-[#111111] transition-colors cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
          </div>
        </article>

        {/* 2.6 Featured Exhibition: Sustainability Expo 2026 (SX2026 Booth B51) */}
        <article className="mt-10 border border-[#B08A3E]/25 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-[10px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {sx2026.label}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#F5F2EA] font-light leading-tight">
              {sx2026.headline}
            </h2>
          </div>

          <figure className="space-y-3">
            <button
              type="button"
              onClick={() => setLightboxImg(SX2026_PHOTOS[0].src)}
              className="group block w-full aspect-[16/10] overflow-hidden border border-[#B08A3E]/25 bg-[#111111] cursor-pointer"
            >
              <img
                src={SX2026_PHOTOS[0].src}
                alt={SX2026_PHOTOS[0].alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="font-sans text-xs italic text-[#AFAFA9] leading-relaxed">
              {sx2026.caption}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-sm md:text-[15px] text-[#F5F2EA]/90 leading-relaxed">
              {sx2026.p1}
            </p>
            <p className="font-sans text-sm md:text-[15px] text-[#B08A3E] leading-relaxed font-medium">
              {sx2026.p2}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {SX2026_PHOTOS.slice(1).map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxImg(photo.src)}
                className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/15 hover:border-[#B08A3E]/60 bg-[#111111] transition-colors cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
          </div>
        </article>

        {/* 2.7 Featured Community: Green Community #3 @ MBK Center */}
        <article className="mt-10 border border-[#F5F2EA]/15 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-[10px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {mbk.label}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#F5F2EA] font-light leading-tight">
              {mbk.headline}
            </h2>
          </div>

          <figure className="space-y-3">
            <button
              type="button"
              onClick={() => setLightboxImg(MBK_PHOTOS[0].src)}
              className="group block w-full aspect-[16/10] overflow-hidden border border-[#B08A3E]/25 bg-[#111111] cursor-pointer"
            >
              <img
                src={MBK_PHOTOS[0].src}
                alt={MBK_PHOTOS[0].alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="font-sans text-xs italic text-[#AFAFA9] leading-relaxed">
              {mbk.caption}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-sm md:text-[15px] text-[#F5F2EA]/90 leading-relaxed">
              {mbk.p1}
            </p>
            <p className="font-sans text-sm md:text-[15px] text-[#AFAFA9] leading-relaxed">
              {mbk.p2}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 pt-2">
            {MBK_PHOTOS.slice(1).map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxImg(photo.src)}
                className="group aspect-[4/3] overflow-hidden border border-[#F5F2EA]/15 hover:border-[#B08A3E]/60 bg-[#111111] transition-colors cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
          </div>
        </article>

        {/* 2.8 Featured Collaboration: Ecotopia — NEXTOPIA Siam Paragon */}
        <article className="mt-10 border border-[#B08A3E]/25 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-[10px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#B08A3E]">
              {nextopia.label}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#F5F2EA] font-light leading-tight">
              {nextopia.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {NEXTOPIA_PHOTOS.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxImg(photo.src)}
                className="group aspect-[4/3] overflow-hidden border border-[#B08A3E]/25 bg-[#111111] transition-colors cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
          <p className="font-sans text-xs italic text-[#AFAFA9] leading-relaxed -mt-6">
            {nextopia.caption}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pt-2 border-t border-[#F5F2EA]/10">
            <p className="font-sans text-sm md:text-[15px] text-[#F5F2EA]/90 leading-relaxed">
              {nextopia.p1}
            </p>
            <p className="font-sans text-sm md:text-[15px] text-[#AFAFA9] leading-relaxed">
              {nextopia.p2}
            </p>
          </div>
        </article>
      </section>

      {/* 3. Published Essays & Artisanal Research (Issue 01 - 03) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12 md:space-y-16">
        <div className="space-y-6 md:space-y-8">
          <div className="text-center space-y-2">
            <span className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-[#B08A3E]">
              {lang === "th"
                ? "คลังความรู้เบื้องหลังงานหัตถศิลป์"
                : lang === "fr"
                ? "ARCHIVES DU SAVOIR-FAIRE"
                : "BEHIND THE CRAFTSMANSHIP ARCHIVE"}
            </span>
            <h3 className="font-serif-display text-2xl md:text-3xl text-[#F5F2EA] font-light">
              {lang === "th"
                ? "บันทึกเรื่องราว & งานวิจัยศิลป์"
                : lang === "fr"
                ? "Récits & Recherche Artisanale"
                : "Stories & Artisanal Research"}
            </h3>
          </div>

          {selectedArticle ? (
            <article className="border border-[#B08A3E]/35 bg-[#161616] p-6 sm:p-10 md:p-14 space-y-6">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="text-xs font-sans font-bold uppercase tracking-widest text-[#B08A3E] hover:text-[#F5F2EA] cursor-pointer"
              >
                {lang === "th"
                  ? "← กลับสู่หน้ารวมบทความ"
                  : lang === "fr"
                  ? "← Retour au Journal"
                  : "← Back to Journal"}
              </button>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#B08A3E]">
                <span>{selectedArticle.issueNumber}</span>
                <span>•</span>
                <span>{selectedArticle.category[locale]}</span>
                <span>•</span>
                <span>{selectedArticle.readTime[locale]}</span>
              </div>

              <h4 className="font-serif-display text-2xl md:text-4xl text-[#F5F2EA] leading-snug">
                {selectedArticle.title[locale]}
              </h4>

              <div className="aspect-[16/9] w-full overflow-hidden border border-[#B08A3E]/25 bg-[#111111]">
                <img
                  src={selectedArticle.coverImage}
                  alt={selectedArticle.title[locale]}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm md:text-base text-[#B08A3E] italic border-l-2 border-[#B08A3E] pl-4">
                {selectedArticle.excerpt[locale]}
              </p>

              <div className="space-y-5 text-[#F5F2EA]/90 leading-relaxed text-sm md:text-base pt-2">
                {selectedArticle.content[locale].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          ) : (
            <div className="space-y-4 md:space-y-6">
              {journalArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="group cursor-pointer border border-[#F5F2EA]/10 bg-[#161616] p-5 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:border-[#B08A3E]/50 transition-calm"
                >
                  <div className="md:col-span-4 aspect-[16/9] md:aspect-[4/3] bg-[#111111] border border-[#F5F2EA]/10 overflow-hidden relative">
                    <img
                      src={article.coverImage}
                      alt={article.title[locale]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px]">
                      <span className="font-serif-display italic text-[#B08A3E] text-sm">
                        {article.issueNumber}
                      </span>
                      <span className="font-sans uppercase tracking-widest text-[#F5F2EA]/80">
                        {article.readTime[locale]}
                      </span>
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-2 md:space-y-3">
                    <span className="font-sans text-xs font-bold tracking-widest text-[#B08A3E] uppercase">
                      {article.category[locale]}
                    </span>
                    <h4 className="font-serif-display text-lg sm:text-xl md:text-2xl text-[#F5F2EA] group-hover:text-[#B08A3E] font-light leading-snug transition-colors">
                      {article.title[locale]}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[#F5F2EA]/80 leading-relaxed">
                      {article.excerpt[locale]}
                    </p>
                    <span className="inline-block text-xs font-sans font-bold uppercase tracking-widest text-[#B08A3E] pt-1">
                      {lang === "th"
                        ? "อ่านบทความฉบับเต็ม →"
                        : lang === "fr"
                        ? "Lire le numéro complet →"
                        : "Read Full Issue →"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* 4. Bottom Subscription & Editorial Contact */}
        <div className="text-center pt-10 border-t border-[#F5F2EA]/10 space-y-6">
          <div className="max-w-md mx-auto">
            {subscribed ? (
              <div className="p-4 bg-[#B08A3E]/10 border border-[#B08A3E]/40 text-center space-y-1">
                <p className="font-sans text-xs sm:text-sm font-bold text-[#F5F2EA]">
                  {lang === "th" ? "ขอบคุณสำหรับการติดตาม!" : lang === "fr" ? "Merci pour votre inscription !" : "Thank you for subscribing!"}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === "th" ? "ใส่อีเมลของคุณเพื่อรับบทความใหม่" : lang === "fr" ? "Votre adresse email" : "Enter email for editorial releases"}
                  required
                  className="flex-1 bg-[#161616] border border-[#F5F2EA]/20 px-4 py-3 text-sm text-[#F5F2EA] placeholder-[#AFAFA9]/50 focus:outline-none focus:border-[#B08A3E] transition-calm"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B08A3E] hover:bg-[#c49c48] text-[#111111] font-sans text-xs font-bold uppercase tracking-wider transition-calm cursor-pointer"
                >
                  {lang === "th" ? "ติดตามบทความ" : lang === "fr" ? "S'abonner" : "Subscribe"}
                </button>
              </form>
            )}
          </div>
          <p className="font-sans text-xs text-[#AFAFA9]">
            {lang === "th"
              ? "ต้องการส่งบทความ หรือร่วมเขียนเนื้อหากับเรา ติดต่อกองบรรณาธิการได้ที่นี่"
              : lang === "fr"
              ? "Pour soumettre un article ou collaborer sur nos publications, contactez notre équipe."
              : "Interested in contributing or collaborating with our editorial archive? Contact us directly."}
          </p>
          <Link
            to={`/${lang}/contact`}
            className="inline-block px-6 py-2.5 border border-[#F5F2EA]/20 hover:border-[#B08A3E] hover:text-[#B08A3E] font-sans text-xs font-bold uppercase tracking-widest transition-calm text-[#F5F2EA]"
          >
            {lang === "th" ? "ติดต่อกองบรรณาธิการ" : lang === "fr" ? "Contacter l'Équipe" : "Contact Editorial"}
          </Link>
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/95 flex items-center justify-center p-6"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161616] border border-[#B08A3E]/30 p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#111111]/85 text-[#F5F2EA] hover:text-[#B08A3E] font-sans text-[10px] font-bold uppercase tracking-widest cursor-pointer"
            >
              ✕ {lang === "th" ? "ปิด" : lang === "fr" ? "Fermer" : "Close"}
            </button>
            <img
              src={lightboxImg}
              alt={royal.headline}
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
