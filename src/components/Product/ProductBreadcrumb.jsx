import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductBreadcrumb({ product, gov, govName }) {
  const { t, pick } = useLanguage();

  return (
    <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ink-soft mb-5 sm:mb-8">
      <Link to="/shop" className="hover:text-terra font-semibold transition">{t("navShop")}</Link>
      <span>/</span>
      <Link to={`/governorate/${gov.id}`} className="hover:text-terra font-semibold transition">{govName}</Link>
      <span>/</span>
      <span className="text-ink font-bold">{pick(product, "name")}</span>
    </nav>
  );
}
