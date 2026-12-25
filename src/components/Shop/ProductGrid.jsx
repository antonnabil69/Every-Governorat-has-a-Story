import ProductCard from "../shared/ProductCard.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductGrid({ products }) {
  const { t } = useLanguage();

  return (
    <>
      <p className="text-ink-soft text-sm font-semibold mb-4 sm:mb-6">{t("resultsCount", products.length)}</p>

      {products.length === 0 ? (
        <div className="bg-cream rounded-2xl shadow-card text-center py-16 px-6">
          <h3 className="font-display text-2xl font-bold mb-2">{t("noResults")}</h3>
          <p className="text-ink-soft">{t("noResultsSub")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
