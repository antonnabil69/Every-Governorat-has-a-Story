import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "react-use-cart";
import { useLanguage } from "../context/LanguageContext.jsx";

/* Site header.
   Desktop: Home / Shop / Explore / About / Contacts links, the cart
   icon, a compact EN/AR language button, and Login.
   Mobile: brand, cart icon, language button, and a hamburger button
   that opens a collapsible menu with the page links and Login.
   On the home page the bar floats as glass over the hero video. */
export default function Header({ variant = "default" }) {
  const { t, lang, setLang } = useLanguage();
  const { totalItems } = useCart();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const glass = variant === "glass";

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const pageLinks = [
    { to: "/", label: t("navHome"), end: true },
    { to: "/shop", label: t("navShopShort") },
    { to: "/map", label: t("navMapShort") },
    { to: "/about", label: t("navAboutMe") },
    { to: "/contact", label: t("navContact") },
  ];

  const linkClass = ({ isActive }) =>
    `px-3 lg:px-4 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${
      glass
        ? isActive
          ? "bg-gold text-ink"
          : "text-cream hover:bg-white/15"
        : isActive
          ? "bg-terra text-cream"
          : "text-ink hover:bg-sand-dark"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-2xl px-4 py-3 text-base font-bold transition ${
      glass
        ? isActive
          ? "bg-gold text-ink"
          : "text-cream hover:bg-white/15"
        : isActive
          ? "bg-terra text-cream"
          : "text-ink hover:bg-sand-dark"
    }`;

  const iconButtonClass = `relative grid place-items-center w-10 h-10 rounded-full transition shrink-0 ${
    glass ? "text-cream hover:bg-white/15" : "text-ink hover:bg-sand-dark"
  }`;

  return (
    <header
      className={
        glass
          ? "absolute top-0 inset-x-0 z-50 bg-gradient-to-b from-ink/75 via-ink/45 to-transparent backdrop-blur-[2px]"
          : "sticky top-0 z-40 bg-cream/95 backdrop-blur border-b-2 border-gold/40 shadow-sm"
      }
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-x-2 sm:gap-x-3">
        <Link to="/" className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className={`text-2xl sm:text-3xl leading-none shrink-0 ${glass ? "text-gold-light" : "text-terra"}`}>𓂀</span>
          <span className={`font-display text-sm sm:text-xl font-bold truncate hidden min-[480px]:inline ${glass ? "text-cream" : "text-ink"}`}>
            {t("siteNameA")} <em className={`not-italic ${glass ? "text-gold-light" : "text-terra"}`}>{t("siteNameB")}</em>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 ms-auto">
          <div className="hidden md:flex items-center gap-1">
            {pageLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <Link to="/cart" aria-label={t("cart")} title={t("cart")} className={iconButtonClass}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -end-0.5 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-terra text-cream text-[11px] font-black leading-none">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className={`rounded-full border-2 w-10 h-10 grid place-items-center text-xs font-black tracking-wide transition cursor-pointer shrink-0 ${
              glass
                ? "border-gold-light/80 text-gold-light hover:bg-gold hover:text-ink"
                : "border-gold text-terra hover:bg-gold hover:text-cream"
            }`}
            aria-label="Switch language / تبديل اللغة"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>

          <Link
            to="/login"
            className={`hidden md:inline-block rounded-full px-5 py-2 text-sm font-bold transition whitespace-nowrap ${
              glass ? "bg-gold text-ink hover:bg-gold-light" : "bg-terra text-cream hover:bg-terra-dark"
            }`}
          >
            {t("login")}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButtonClass} md:hidden cursor-pointer`}
            aria-label={t("menuLabel")}
            aria-expanded={menuOpen}
          >
            {/* Burger icon morphs into an X with a smooth transition */}
            <span className="relative block w-6 h-6" aria-hidden="true">
              <span className={`absolute left-0.5 right-0.5 top-[5px] h-[2.4px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0.5 right-0.5 top-[11px] h-[2.4px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "opacity-0 scale-x-50" : "opacity-100 scale-x-100"}`} />
              <span className={`absolute left-0.5 right-0.5 top-[17px] h-[2.4px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile menu: always mounted so it can slide down/up smoothly
          (grid rows 0fr -> 1fr + fade + slight drop, links stagger in) */}
      <div
        className={`md:hidden grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100 translate-y-0"
            : "grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden min-h-0">
          <nav className={`mx-3 mb-3 rounded-3xl p-2 shadow-lift ${glass ? "bg-ink/90 backdrop-blur" : "bg-cream border-2 border-gold/40"}`}>
            {pageLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                tabIndex={menuOpen ? undefined : -1}
                style={{ animationDelay: `${70 + i * 45}ms` }}
                className={(state) =>
                  `${mobileLinkClass(state)} ${menuOpen ? "menu-item-in" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/login"
              tabIndex={menuOpen ? undefined : -1}
              style={{ animationDelay: `${70 + pageLinks.length * 45}ms` }}
              className={`mt-1 block rounded-2xl px-4 py-3 text-base font-bold text-center transition ${
                menuOpen ? "menu-item-in" : ""
              } ${glass ? "bg-gold text-ink" : "bg-terra text-cream"}`}
            >
              {t("login")}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
