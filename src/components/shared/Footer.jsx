import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { governorates } from "../../data.js";

export default function Footer() {
  const { t, pick } = useLanguage();
  const linkCls = "block py-1.5 sm:py-1 text-sand/80 hover:text-gold-light transition text-sm";

  return (
    <footer className="bg-ink text-sand mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <div className="font-display text-2xl font-bold mb-3">
            {t("siteNameA")} <em className="text-gold-light not-italic">{t("siteNameB")}</em>
          </div>
          <p className="text-sand/80 text-sm leading-relaxed">{t("footerAbout")}</p>
        </div>
        <div>
          <h4 className="font-bold text-gold-light mb-3">{t("footerBrowse")}</h4>
          <Link to="/shop" className={linkCls}>{t("navShop")}</Link>
          <Link to="/map" className={linkCls}>{t("navMap")}</Link>
          <Link to="/cart" className={linkCls}>{t("cart")}</Link>
        </div>
        <div>
          <h4 className="font-bold text-gold-light mb-3">{t("footerGovernorates")}</h4>
          {governorates.map((g) => (
            <Link key={g.id} to={`/governorate/${g.id}`} className={linkCls}>{pick(g, "name")}</Link>
          ))}
        </div>
        <div>
          <h4 className="font-bold text-gold-light mb-3">{t("footerHelp")}</h4>
          <Link to="/about" className={linkCls}>{t("navAbout")}</Link>
          <Link to="/contact" className={linkCls}>{t("navContact")}</Link>
          <Link to="/faq" className={linkCls}>{t("navFaq")}</Link>
          <Link to="/login" className={linkCls}>{t("login")}</Link>
        </div>
      </div>
      <div className="border-t border-sand/15">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-sand/70">
          {t("footerRights", new Date().getFullYear())}
        </div>
      </div>
    </footer>
  );
}
