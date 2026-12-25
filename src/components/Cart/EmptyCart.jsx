import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function EmptyCart() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
      <div className="bg-cream rounded-2xl shadow-card text-center py-12 sm:py-16 px-5 sm:px-6">
        <h3 className="font-display text-2xl font-bold mb-2">{t("cartEmpty")}</h3>
        <p className="text-ink-soft mb-6">{t("cartEmptySub")}</p>
        <Link to="/shop" className="btn btn-primary">{t("browseShop")}</Link>
      </div>
    </section>
  );
}
