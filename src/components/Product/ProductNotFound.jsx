import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductNotFound() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-cream rounded-2xl shadow-card text-center py-16 px-6">
        <h3 className="font-display text-2xl font-bold mb-2">{t("productNotFound")}</h3>
        <p className="text-ink-soft mb-6">{t("productNotFoundSub")}</p>
        <Link to="/shop" className="btn btn-primary">{t("backToShop")}</Link>
      </div>
    </section>
  );
}
