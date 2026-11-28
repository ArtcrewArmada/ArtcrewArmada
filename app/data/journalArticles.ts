export type Locale = "th" | "en" | "fr";

export interface JournalArticle {
  id: string;
  issueNumber: string;
  slug: string;
  status: "published" | "draft";
  publishedDate: string;
  readTime: Record<Locale, string>;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  content: Record<Locale, string[]>;
  coverImage: string;
}

export const journalArticles: JournalArticle[] = [
  {
    id: "issue-01",
    issueNumber: "Issue 01",
    slug: "ancient-bamboo-basketry-wisdom",
    status: "published",
    publishedDate: "2026-11-28",
    readTime: {
      th: "อ่าน 4 นาที",
      en: "4 min read",
      fr: "4 min de lecture",
    },
    category: {
      th: "หัตถศิลป์ & เรื่องราวผู้คน",
      en: "Craft & Human Stories",
      fr: "Savoir-Faire & Récits Humains",
    },
    title: {
      th: "เส้นสายเบื้องหลังภูมิปัญญาจักสานไม้ไผ่โบราณ",
      en: "The Threads Behind Ancient Bamboo Basketry Wisdom",
      fr: "Les Fils Cachés derrière le Savoir-Faire Ancestral de la Vannerie en Bambou",
    },
    excerpt: {
      th: "เจาะลึกเรื่องราวของช่างฝีมือพื้นถิ่น ผู้สืบทอดภูมิปัญญาการจักสานไม้ไผ่โบราณสู่ผลงานร่วมสมัยระดับสากล",
      en: "Exploring the stories of local artisans who pass down ancient bamboo weaving heritage into contemporary global creations.",
      fr: "Plongée au cœur des histoires d'artisans locaux qui perpétuent la vannerie traditionnelle en bambou vers des créations contemporaines d'envergure internationale.",
    },
    content: {
      th: [
        "ท่ามกลางกระแสการเปลี่ยนแปลงของโลกสมัยใหม่ ภูมิปัญญาการจักสานไม้ไผ่โบราณยังคงเป็นหนึ่งในมรดกทางวัฒนธรรมที่สะท้อนความผูกพันระหว่างมนุษย์กับธรรมชาติได้อย่างลึกซึ้ง ภายใต้แนวคิด From Material to Meaning ของ ARTcrew ARMADA เรามองเห็นว่าเบื้องหลังเส้นตอกไม้ไผ่ทุกเส้นที่ขัดประสานกันอย่างประณีต ไม่ได้มีเพียงรูปทรงที่งดงาม หากแต่บรรจุไว้ด้วย \"เวลา ทักษะ และเรื่องราวชีวิต\" ของช่างฝีมือพื้นถิ่นที่สั่งสมประสบการณ์สืบทอดกันมาจากรุ่นสู่รุ่น",
        "กระบวนการสร้างสรรค์เริ่มต้นตั้งแต่การคัดเลือกพันธุ์ไม้ไผ่ที่เติบโตในฤดูกาลที่เหมาะสม การผ่า เหลา และจักตอกด้วยมือให้ได้ขนาดที่สม่ำเสมอ ไปจนถึงการขึ้นโครงสร้างและถักทอลวดลายโบราณที่มีความซับซ้อน ความท้าทายของ ARTcrew ARMADA ในฐานะนักพัฒนาผลิตภัณฑ์ร่วมสมัย คือการร่วมมือกับเครือข่ายช่างฝีมือในชุมชนเพื่อต่อยอดองค์ความรู้นี้ให้ก้าวข้ามข้อจำกัดเดิมๆ โดยผสานงานจักสานเข้ากับวัสดุและโครงสร้างร่วมสมัย อาทิ งานเชือกถักมาคราเม่ (Macramé) หรือเส้นใยธรรมชาติ เพื่อสร้างสรรค์เป็นกระเป๋าและของตกแต่งบ้านที่ตอบโจทย์วิถีชีวิตในระดับสากล",
        "การสานต่อภูมิปัญญาไม้ไผ่โบราณจึงไม่ใช่เพียงการอนุรักษ์อดีตให้คงอยู่ แต่คือการสร้างระบบนิเวศทางอาชีพที่แข็งแกร่ง ให้ช่างฝีมือในชุมชนภาคภูมิใจในทักษะของตนเอง และสามารถส่งต่อคุณค่างานหัตถศิลป์ไทยสู่สายตาโลกได้อย่างยั่งยืน",
      ],
      en: [
        "Amid rapid modern transformation, ancient bamboo basketry remains a living cultural heritage that reflects the deep bond between humanity and nature. Guided by ARTcrew ARMADA’s philosophy of From Material to Meaning, we recognize that behind every intricately interlaced bamboo strip lies not merely aesthetic beauty, but \"time, skill, and human stories\" passed down across generations.",
        "The creative journey begins with selecting bamboo harvested in its optimal season, hand-splitting and shaving each strip to uniform precision, and weaving complex traditional structures. As contemporary product developers, ARTcrew ARMADA collaborates with community artisan networks to evolve this wisdom beyond conventional boundaries—combining bamboo basketry with contemporary materials such as Macramé cordage and natural fibers to craft bags and home objects tailored for international lifestyles.",
        "Preserving ancient bamboo weaving is therefore not merely about safeguarding the past; it is about cultivating a resilient livelihood ecosystem where local artisans take pride in their mastery and share the enduring value of Thai craftsmanship with the world.",
      ],
      fr: [
        "Au cœur des mutations contemporaines, la vannerie ancestrale en bambou demeure un patrimoine culturel vivant qui incarne le lien profond entre l'humain et la nature. Guidée par la philosophie From Material to Meaning d'ARTcrew ARMADA, notre maison considère que derrière chaque lamelle de bambou délicatement entrelacée réside non seulement une beauté esthétique, mais aussi « le temps, le savoir-faire et les récits humains » transmis de génération en génération.",
        "Le processus de création débute par la sélection rigoureuse du bambou récolté à la saison idéale, suivie du fendage et de l'affinage à la main jusqu'au tressage de structures traditionnelles complexes. En tant que créateurs contemporains, ARTcrew ARMADA collabore avec les réseaux d'artisans communautaires pour faire évoluer cet héritage : en mariant la vannerie de bambou à des techniques modernes telles que le Macramé et les fibres naturelles, nous donnons naissance à des sacs et objets de décoration pensés pour un art de vivre international.",
        "Préserver la vannerie de bambou ne consiste pas simplement à conserver le passé, mais à bâtir un écosystème économique durable où les artisans locaux rayonnent par leur excellence sur la scène mondiale.",
      ],
    },
    coverImage: "/images/craft-expertise/macrame/img_1.jpg",
  },
  {
    id: "issue-02",
    issueNumber: "Issue 02",
    slug: "pull-tabs-to-eco-luxury-jewelry",
    status: "published",
    publishedDate: "2026-11-28",
    readTime: {
      th: "อ่าน 4 นาที",
      en: "4 min read",
      fr: "4 min de lecture",
    },
    category: {
      th: "ความยั่งยืน & อัปไซคลิง",
      en: "Sustainability & Upcycling",
      fr: "Durabilité & Surcyclage",
    },
    title: {
      th: "จากฝาดึงกระป๋องสู่เครื่องประดับ Eco-Luxury ระดับรางวัล",
      en: "From Aluminum Pull-Tabs to Award-Winning Eco-Luxury Jewelry",
      fr: "Des Languettes de Canettes aux Bijoux Éco-Luxe Primés",
    },
    excerpt: {
      th: "กระบวนการแปลงเศษอะลูมิเนียมเหลือใช้ในกระบวนการบริโภค ให้กลายเป็นผลงานหัตถศิลป์ล้ำค่าภายใต้แนวคิด Circular Economy",
      en: "Transforming post-consumer aluminum waste into precious contemporary craft pieces under the Circular Economy philosophy.",
      fr: "Le processus de transformation des déchets d'aluminium post-consommation en pièces d'artisanat d'art précieuses selon les principes de l'économie circulaire.",
    },
    content: {
      th: [
        "\"ฝาดึงกระป๋องอะลูมิเนียม\" ชิ้นส่วนโลหะขนาดเล็กที่มักถูกมองข้ามและจบลงในฐานะเศษวัสดุหลังการบริโภค ได้รับการชุบชีวิตและตีความใหม่ผ่านสายตาของ วิภาวดี โลเปซ ผู้ก่อตั้ง ARTcrew ARMADA และแบรนด์ ARMADA L'ATELIER จนก้าวสู่การเป็นผลงานหัตถศิลป์ร่วมสมัยสไตล์ Eco-Luxury ที่ได้รับการยอมรับในระดับรางวัลและเวทีนานาชาติ",
        "หัวใจสำคัญของการเปลี่ยน \"วัสดุที่ถูกมองข้าม\" ให้กลายเป็นชิ้นงานที่มีมูลค่าสูง อยู่ที่ความพิถีพิถันในทุกขั้นตอนการผลิต เริ่มจากการคัดแยกและทำความสะอาดฝาดึงกระป๋องอย่างละเอียด การลบคมและขึ้นรูปด้วยมือ ไปจนถึงการผสานเทคนิคงานฝีมือชั้นสูงหลากหลายแขนง ไม่ว่าจะเป็นการถักร้อยแบบ Chainmaille & Wirework หรือการผสานเข้ากับเชือก Cotton Wax คุณภาพสูงที่มีความทนทาน แข็งแรง และโดนน้ำได้ ทำให้ชิ้นงานไม่เพียงมีประกายเงางามดุจเครื่องประดับโลหะชั้นดี แต่ยังมีความแข็งแรงทนทานและใช้งานได้จริงในชีวิตประจำวัน",
        "เบื้องหลังความงามของเครื่องประดับและกระเป๋าแต่ละใบ คือพลังของแนวคิด Circular Economy (เศรษฐกิจหมุนเวียน) ที่ช่วยลดปริมาณขยะควบคู่ไปกับการสร้างรายได้ให้แก่กลุ่มสตรี ผู้สูงอายุ และช่างฝีมือในชุมชน พิสูจน์ให้เห็นว่าความหรูหราที่แท้จริงในยุคปัจจุบัน คือความงามที่เคารพวัสดุ ผู้คน และโลกที่เราอาศัยอยู่",
      ],
      en: [
        "The aluminum can pull-tab—a tiny metallic component often discarded after a single use—is reimagined and elevated by Wiphawadee Lopez, founder of ARTcrew ARMADA and ARMADA L'ATELIER, into award-winning Eco-Luxury craft creations recognized on international stages.",
        "The essence of transforming \"overlooked materials\" into high-value art lies in meticulous craftsmanship at every stage: careful sorting and sanitization, hand-smoothing and shaping, and integrating refined artisanal techniques such as Chainmaille & Wirework alongside high-durability, water-resistant Cotton Wax cord. The result is wearable art and handbags that radiate the luster of fine metalwork while offering everyday strength and functionality.",
        "Behind the beauty of each piece stands the power of the Circular Economy, reducing waste while generating sustainable income for women, seniors, and community artisans—proving that true modern luxury honors materials, people, and the planet we share.",
      ],
      fr: [
        "La languette de canette en aluminium — un modeste fragment métallique souvent négligé après usage — est réinventée et sublimée par Wiphawadee Lopez, fondatrice d'ARTcrew ARMADA et de la maison ARMADA L'ATELIER, pour devenir une œuvre d'artisanat d'art Éco-Luxe primée et reconnue à l'international.",
        "Le secret de cette métamorphose de la « matière oubliée » en création d'exception réside dans une exigence absolue à chaque étape : tri minutieux, nettoyage, façonnage manuel et alliance de techniques artisanales nobles telles que la cotte de mailles et le travail du fil métallique (Chainmaille & Wirework), associées à un cordon en coton ciré (Cotton Wax) de haute qualité, résistant à l'eau et à l'usure. Chaque sac et bijou révèle ainsi l'éclat de l'orfèvrerie tout en offrant une durabilité remarquable au quotidien.",
        "Derrière l'élégance de chaque pièce s'exprime la force de l'Économie Circulaire, réduisant les déchets tout en créant des revenus durables pour les femmes, les aînés et les artisans locaux — prouvant que le véritable luxe contemporain respecte la matière, l'humain et notre planète.",
      ],
    },
    coverImage: "https://pub-fbe4c0b88b1c4967a575e56eb5f39ecf.r2.dev/Products/armada-hero-bag.jpg",
  },
  {
    id: "issue-03",
    issueNumber: "Issue 03",
    slug: "aesthetics-of-repousse-brass-embossing",
    status: "published",
    publishedDate: "2026-11-28",
    readTime: {
      th: "อ่าน 3 นาที",
      en: "3 min read",
      fr: "3 min de lecture",
    },
    category: {
      th: "เทคนิค & งานวิจัยศิลป์",
      en: "Technique & Artistic Research",
      fr: "Technique & Recherche Artistique",
    },
    title: {
      th: "สุนทรียศาสตร์แห่งมาร์ปูเช่: การเคาะดุนโลหะทองเหลืองไร้รอยต่อ",
      en: "The Aesthetics of Repoussé: Seamless Brass Embossing",
      fr: "L'Esthétique du Repoussé : Le Martelage du Laiton sans Soudure",
    },
    excerpt: {
      th: "การศึกษาวิจัยเชิงลึกถึงวิธีการสร้างเครื่องประดับขนาดโอเวอร์ไซส์ที่มีน้ำหนักเบาและสวมใส่สบายจริงตามหลักการยศาสตร์",
      en: "An in-depth research study on crafting lightweight, oversized statement jewelry engineered for ergonomic comfort.",
      fr: "Une étude approfondie sur la création de bijoux sculpturaux grand format, alliant légèreté aérienne et confort ergonomique.",
    },
    content: {
      th: [
        "ในโลกของการออกแบบเครื่องประดับร่วมสมัย ความท้าทายสูงสุดประการหนึ่งคือการสร้างสรรค์ชิ้นงานขนาดใหญ่ (Statement / Oversized Jewelry) ที่ทรงพลังทางสายตา ทว่ายังคงมอบความรู้สึกเบาสบายและสอดรับกับสรีระของผู้สวมใส่ได้อย่างเป็นธรรมชาติ ARTcrew ARMADA จึงได้ศึกษาวิจัยเชิงลึกถึงเทคนิคงานโลหะโบราณอย่าง \"มาร์ปูเช่\" (Repoussé) หรือศิลปะการเคาะดุนนูนโลหะทองเหลืองและเงินแบบไร้รอยต่อ",
        "เทคนิคนี้เป็นการขึ้นรูปแผ่นโลหะบางผ่านการตอกและดุนจากด้านหลังและด้านหน้าสลับกันอย่างเป็นจังหวะ เพื่อสร้างมิติความนูนต่ำและนูนสูงที่อ่อนช้อยโดยไม่ต้องพึ่งพาการหล่อโลหะตันหรือการเชื่อมรอยต่อที่เพิ่มน้ำหนักส่วนเกิน ผลลัพธ์ที่ได้คือโครงสร้างโลหะที่มีความโปร่งเบาแต่แข็งแรงทนทาน รองรับกับส่วนโค้งเว้าของร่างกายตามหลักการยศาสตร์ (Ergonomics) ทำให้ผู้สวมใส่สามารถเคลื่อนไหวได้อย่างอิสระโดยไม่เกิดอาการเมื่อยล้า",
        "การผสานองค์ความรู้เชิงช่างโลหะเข้ากับแรงบันดาลใจจากลวดลายศิลปะและอารยธรรมไทยโบราณ สะท้อนถึงความมุ่งมั่นของ ARTcrew ARMADA ในการสำรวจความเป็นไปได้ใหม่ๆ ของงาน Art & Craft ที่ก้าวข้ามขีดจำกัดของวัสดุ เพื่อสร้างสรรค์ประติมากรรมที่สวมใส่ได้จริง (Wearable Art) อย่างร่วมสมัย",
      ],
      en: [
        "In contemporary jewelry design, one of the greatest challenges is creating bold, oversized statement pieces that command visual presence while remaining effortlessly lightweight and comfortable on the body. To achieve this balance, ARTcrew ARMADA conducted in-depth research into the traditional metalworking technique of Repoussé—the art of seamless hand-embossing on brass and silver sheets.",
        "By rhythmically hammering and raising thin metal sheets from both the reverse and front sides, artisans sculpt delicate high- and low-relief dimensions without heavy solid casting or bulky solder joints. The resulting structure is airy yet remarkably resilient, contoured according to ergonomic principles so the wearer moves freely without strain.",
        "Merging time-honored metalsmithing with motifs inspired by ancient Thai civilizations reflects ARTcrew ARMADA’s commitment to pushing the boundaries of Art & Craft—transforming metal into living, contemporary wearable sculptures.",
      ],
      fr: [
        "Dans l'univers du bijou contemporain, l'un des défis majeurs consiste à concevoir des pièces sculpturales grand format (Statement Jewelry) dotées d'une forte présence visuelle, tout en demeurant d'une légèreté absolue et agréables à porter. Pour relever ce défi, ARTcrew ARMADA a mené une recherche approfondie sur la technique traditionnelle du Repoussé — l'art du martelage et du ciselage en relief sur feuilles de laiton et d'argent sans soudure.",
        "En martelant délicatement de fines feuilles de métal sur l'envers puis sur l'endroit, l'artisan sculpte des volumes en bas et haut-relief d'une grande finesse, sans recourir à la fonte massive ni aux soudures qui alourdissent la pièce. La structure obtenue est à la fois aérienne, robuste et parfaitement adaptée à l'ergonomie du corps, permettant de porter des créations audacieuses en toute liberté.",
        "L'alliance de ce savoir-faire d'orfèvre et des motifs inspirés des civilisations thaïlandaises anciennes illustre l'engagement d'ARTcrew ARMADA à repousser les frontières de l'Art & Craft pour façonner de véritables sculptures à porter.",
      ],
    },
    coverImage: "/images/craft-expertise/texturing/img_1.jpg",
  },
];
