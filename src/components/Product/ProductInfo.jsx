import { productTypes } from "../../data.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductInfo({ product, govName }) {
  const { t, pick, formatPrice, isAr } = useLanguage();

  const productType = productTypes.find((type) => type.name === product.type);
  const typeLabel = isAr ? product.type : productType ? productType.nameEn : product.type;
  const specs = isAr ? product.specs : product.specsEn ?? product.specs;

  return (
    <>
      <span className="text-sm font-bold text-gold">{govName} · {typeLabel}</span>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1 mb-3">{pick(product, "name")}</h1>
      <div className="text-gold mb-4" dir="ltr">
        {"★".repeat(Math.round(product.rating))} <span className="text-ink-soft font-semibold text-sm">{product.rating} / 5</span>
      </div>

      <div className="flex items-baseline gap-3 mb-5">
        <strong className="text-terra text-3xl">{formatPrice(product.price)}</strong>
        {product.oldPrice && <del className="text-ink-soft/70 text-lg">{formatPrice(product.oldPrice)}</del>}
      </div>

      <p className="text-ink-soft leading-loose mb-6">{pick(product, "description")}</p>

      <h3 className="font-display text-xl font-bold mb-2">{t("specsTitle")}</h3>
      <ul className="list-disc ps-5 text-ink-soft space-y-1 mb-7">
        {specs.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </>
  );
}
