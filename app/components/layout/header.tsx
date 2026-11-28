import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Logo } from "~/components/branding/logo";
import { getTranslation, type SupportedLanguage } from "~/locales/dictionary";
import { getLanguageFromPath, stripLanguage } from "~/locales/helpers";

interface NavItem {
  to: string;
  label: string;
}

interface NavGroup {
  key: string;
  label: string;
  to?: string;
  items?: NavItem[];
}

const ANNOUNCEMENT_TEXT: Record<SupportedLanguage, string> = {
  th: "หัตถศิลป์ทำมือจากฝาดึงกระป๋องอะลูมิเนียมอัปไซเคิล • 100% HANDCRAFTED • จัดส่งทั่วโลก",
  en: "HANDCRAFTED FROM UPCYCLED ALUMINUM PULL-TABS • 100% HANDMADE • WORLDWIDE SHIPPING",
  fr: "FAIT MAIN EN LANGUETTES RECYCLÉES • 100% ARTISANAL • LIVRAISON MONDIALE",
};

const GROUP_LABELS: Record<
  SupportedLanguage,
  { home: string; shop: string; atelier: string; story: string }
> = {
  th: { home: "หน้าแรก", shop: "ร้านค้า", atelier: "อาเตอลิเยร์", story: "เรื่องราว" },
  en: { home: "Home", shop: "Shop", atelier: "Atelier", story: "Story" },
  fr: { home: "Accueil", shop: "Boutique", atelier: "Atelier", story: "Histoire" },
};

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const currentLang = getLanguageFromPath(location.pathname);
  const t = getTranslation(currentLang);
  const g = GROUP_LABELS[currentLang] ?? GROUP_LABELS.en;

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compact 4-item top navigation with grouped dropdowns
  const navGroups: NavGroup[] = [
    {
      key: "home",
      label: g.home,
      to: `/${currentLang}`,
    },
    {
      key: "shop",
      label: g.shop,
      to: `/${currentLang}/shop`,
    },
    {
      key: "atelier",
      label: g.atelier,
      items: [
        { to: `/${currentLang}/craft`, label: t.nav.craft },
        { to: `/${currentLang}/upcycling`, label: t.nav.upcycling },
        { to: `/${currentLang}/primitive`, label: t.nav.primitive },
        { to: `/${currentLang}/learning`, label: t.nav.learning },
      ],
    },
    {
      key: "story",
      label: g.story,
      items: [
        { to: `/${currentLang}/about`, label: t.nav.about },
        { to: `/${currentLang}/journal`, label: t.nav.journal },
        { to: `/${currentLang}/awareness`, label: t.nav.awareness },
        { to: `/${currentLang}/contact`, label: t.nav.contact },
      ],
    },
  ];

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    const cleanPath = stripLanguage(location.pathname);
    const destination = cleanPath === "/" ? `/${newLang}` : `/${newLang}${cleanPath}`;
    navigate(destination);
  };

  const isHome =
    location.pathname === `/${currentLang}` ||
    location.pathname === `/${currentLang}/`;

  return (
    <>
      {/* TOP ANNOUNCEMENT + HEADER STACK */}
      <header className="fixed top-0 w-full z-30">
        {/* Announcement Strip */}
        <div className="bg-[#111111] border-b border-[#F5F2EA]/10 py-1.5 px-4 text-center">
          <p className="font-sans text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-[#B08A3E] truncate">
            {ANNOUNCEMENT_TEXT[currentLang] ?? ANNOUNCEMENT_TEXT.en}
          </p>
        </div>

        {/* Main Navigation Bar (Elijah-inspired 3-part balanced layout) */}
        <div
          className={`transition-all duration-300 ${
            isScrolled || !isHome
              ? "bg-[#111111]/92 backdrop-blur-md border-b border-[#F5F2EA]/10 shadow-xl"
              : "bg-gradient-to-b from-[#111111]/75 to-transparent border-b border-[#F5F2EA]/10"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[60px] grid grid-cols-3 items-center">
            {/* LEFT: Hamburger (mobile) + 4 Compact Grouped Links (desktop) */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-[#F5F2EA] hover:text-[#B08A3E] transition-colors duration-200 cursor-pointer p-2 -ml-2"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>

              <nav className="hidden lg:flex items-center gap-6">
                {navGroups.map((group) => {
                  if (group.to) {
                    const isActive =
                      group.key === "home"
                        ? isHome
                        : location.pathname.startsWith(group.to);
                    return (
                      <Link
                        key={group.key}
                        to={group.to}
                        className={`whitespace-nowrap font-sans text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200 py-1 ${
                          isActive
                            ? "text-[#F5F2EA] border-b border-[#B08A3E]"
                            : "text-[#F5F2EA]/80 hover:text-[#B08A3E]"
                        }`}
                      >
                        {group.label}
                      </Link>
                    );
                  }

                  const hasActiveChild = group.items?.some((item) =>
                    location.pathname.startsWith(item.to)
                  );
                  const isOpen = openDropdown === group.key;

                  return (
                    <div
                      key={group.key}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(group.key)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : group.key)
                        }
                        aria-expanded={isOpen}
                        className={`whitespace-nowrap inline-flex items-center gap-1 font-sans text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200 py-1 cursor-pointer ${
                          hasActiveChild || isOpen
                            ? "text-[#B08A3E]"
                            : "text-[#F5F2EA]/80 hover:text-[#B08A3E]"
                        }`}
                      >
                        <span>{group.label}</span>
                        <svg
                          className={`w-3 h-3 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Dropdown Panel */}
                      {isOpen && group.items && (
                        <div className="absolute left-0 top-full pt-2 w-56 z-40">
                          <div className="bg-[#111111]/95 backdrop-blur-md border border-[#F5F2EA]/15 py-2 shadow-2xl">
                            {group.items.map((item) => {
                              const active = location.pathname.startsWith(item.to);
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  className={`block px-4 py-2.5 font-sans text-[11px] tracking-[0.14em] uppercase transition-colors ${
                                    active
                                      ? "text-[#B08A3E] bg-[#1A1A1A]"
                                      : "text-[#F5F2EA]/85 hover:text-[#B08A3E] hover:bg-[#1A1A1A]"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* CENTER: Centered Brand Wordmark */}
            <div className="flex items-center justify-center">
              <Link
                to={`/${currentLang}`}
                className="flex items-center gap-2.5 group whitespace-nowrap"
              >
                <Logo variant="symbol" theme="light" className="w-7 h-7 rounded-full shrink-0" />
                <span className="font-serif-display text-base sm:text-xl tracking-[0.2em] text-[#F5F2EA] group-hover:text-[#B08A3E] transition-colors duration-300 uppercase">
                  ARTCREW ARMADA
                </span>
              </Link>
            </div>

            {/* RIGHT: Language Switcher + Dashboard (single-line, no wrapping) */}
            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold tracking-[0.15em] text-[#AFAFA9] whitespace-nowrap">
                {(["th", "en", "fr"] as SupportedLanguage[]).map((lang, i, arr) => (
                  <span key={lang} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleLanguageChange(lang)}
                      className={`transition-colors cursor-pointer px-1 py-0.5 uppercase whitespace-nowrap ${
                        currentLang === lang
                          ? "text-[#B08A3E] font-black"
                          : "hover:text-[#F5F2EA]"
                      }`}
                    >
                      {lang}
                    </button>
                    {i < arr.length - 1 && <span className="text-[#F5F2EA]/25">/</span>}
                  </span>
                ))}
              </div>

              <Link
                to="/app/dashboard"
                className="whitespace-nowrap border border-[#F5F2EA]/25 px-3.5 py-2 font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-[#F5F2EA] hover:bg-[#B08A3E] hover:text-[#111111] hover:border-[#B08A3E] transition-colors duration-200"
              >
                {t.nav.dashboard}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-[#111111]/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 h-full w-80 z-50 bg-[#111111] border-r border-[#F5F2EA]/10 flex flex-col p-6 gap-4 overflow-y-auto transition-transform duration-300 ease-out shadow-2xl lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#F5F2EA]/10">
          <h2 className="font-serif-display text-xl tracking-wide text-[#B08A3E]">
            ArtCrew ARMADA
          </h2>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-[#F5F2EA] hover:text-[#B08A3E] transition-colors duration-200 p-1 cursor-pointer"
            aria-label="Close navigation"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-5">
          {navGroups.map((group) => {
            if (group.to) {
              const isActive =
                group.key === "home"
                  ? isHome
                  : location.pathname.startsWith(group.to);
              return (
                <Link
                  key={group.key}
                  to={group.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-xs tracking-[0.2em] uppercase font-bold py-2.5 px-3 border-l-2 transition-colors ${
                    isActive
                      ? "text-[#B08A3E] border-[#B08A3E] bg-[#1A1A1A]"
                      : "text-[#F5F2EA] border-transparent hover:text-[#B08A3E]"
                  }`}
                >
                  {group.label}
                </Link>
              );
            }

            return (
              <div key={group.key} className="space-y-1.5">
                <p className="px-3 font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#B08A3E]">
                  {group.label}
                </p>
                <div className="flex flex-col gap-0.5">
                  {group.items?.map((item) => {
                    const isActive = location.pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-xs tracking-[0.12em] uppercase font-medium py-2.5 px-4 border-l-2 transition-colors ${
                          isActive
                            ? "text-[#B08A3E] border-[#B08A3E] bg-[#1A1A1A]"
                            : "text-[#AFAFA9] border-transparent hover:text-[#F5F2EA] hover:bg-[#1A1A1A]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-[#F5F2EA]/10 space-y-4">
          <div className="flex items-center gap-4 text-xs font-bold tracking-widest text-[#AFAFA9]">
            {(["th", "en", "fr"] as SupportedLanguage[]).map((lang, i, arr) => (
              <span key={lang} className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`transition-colors cursor-pointer uppercase ${
                    currentLang === lang ? "text-[#B08A3E] font-black border-b border-[#B08A3E]" : "hover:text-[#B08A3E]"
                  }`}
                >
                  {lang}
                </button>
                {i < arr.length - 1 && <span className="text-[#F5F2EA]/20">|</span>}
              </span>
            ))}
          </div>

          <Link
            to="/app/dashboard"
            className="block text-center bg-[#B08A3E] text-[#111111] py-3 font-sans text-xs font-bold tracking-widest uppercase hover:bg-[#F5F2EA] transition-colors"
          >
            {t.nav.dashboard}
          </Link>
        </div>
      </aside>
    </>
  );
}
