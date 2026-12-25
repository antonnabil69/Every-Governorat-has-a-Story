import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductImage({ product }) {
  const { t, pick } = useLanguage();

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-card bg-cream">
      <img src={product.image} alt={pick(product, "name")} className="w-full aspect-[4/3] object-cover" />
      {product.oldPrice && (
        <span className="absolute top-4 start-4 bg-terra text-cream text-sm font-bold px-4 py-1.5 rounded-full">{t("sale")}</span>
      )}
    </div>
  );
}
