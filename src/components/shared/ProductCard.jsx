import { Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { productTypes } from "../../data.js";
import { getGovernorate } from "../../helpers.js";

export default function ProductCard({ product, surf = false }) {
  const { addItem } = useCart();
  const { t, pick, formatPrice, isAr } = useLanguage();
  const gov = getGovernorate(product.governorateId);
  const productType = productTypes.find((type) => type.name === product.type);
  const typeLabel = isAr ? product.type : productType ? productType.nameEn : product.type;

  if (surf) {
    return (
      <article className="surf-card bg-white rounded-[1.75rem] overflow-hidden shadow-card flex flex-col">
        <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
          <img src={product.image} alt={pick(product, "name")} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-700" />
          <span
            className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgb(0 0 0 / 0.28), transparent)" }}
            aria-hidden="true"
          />
          {product.oldPrice && (
            <span className="surf-sticker absolute top-3 start-3 text-cream text-xs px-3 py-1 -rotate-6" style={{ background: "var(--gov-accent)" }}>
              {t("sale")}
            </span>
          )}
          <span className="surf-sticker absolute bottom-3 start-3 bg-white/90 text-[11px] px-2.5 py-1" style={{ color: "var(--gov-dark)" }}>
            {typeLabel}
          </span>
        </Link>
        <div className="p-3.5 sm:p-5 flex flex-col gap-1.5 flex-1">
          <span className="surf-eyebrow" style={{ color: "var(--gov-primary)", fontSize: "0.68rem" }}>{pick(gov, "name")}</span>
          <Link to={`/product/${product.id}`} className="font-surf font-bold text-ink text-sm sm:text-base leading-snug line-clamp-2 hover:opacity-75 transition">
            {pick(product, "name")}
          </Link>
          <div className="text-amber-500 text-xs sm:text-sm" dir="ltr">
            {"★".repeat(Math.round(product.rating))} <span className="text-ink-soft font-semibold">{product.rating}</span>
          </div>
          <div className="flex items-baseline gap-2 mt-auto pt-1">
            <strong className="font-surf font-black text-base sm:text-xl" style={{ color: "var(--gov-primary)" }}>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del className="text-ink-soft/70 text-sm">{formatPrice(product.oldPrice)}</del>}
          </div>
          <button
            className="surf-btn mt-3 w-full text-white !px-2"
            style={{ background: "var(--gov-primary)", boxShadow: "0 12px 24px -10px var(--gov-primary)" }}
            onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })}
          >
            {t("addToCart")}
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-cream rounded-2xl overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <img src={product.image} alt={pick(product, "name")} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
        {product.oldPrice && (
          <span className="pc-badge absolute top-3 start-3 bg-terra text-cream text-xs font-bold px-3 py-1 rounded-full">{t("sale")}</span>
        )}
      </Link>
      <div className="p-3 sm:p-4 flex flex-col gap-1.5 flex-1">
        <span className="pc-meta text-[11px] sm:text-xs font-bold text-gold line-clamp-1">{pick(gov, "name")} · {typeLabel}</span>
        <Link to={`/product/${product.id}`} className="font-bold text-ink text-sm sm:text-base hover:text-terra transition leading-snug line-clamp-2">
          {pick(product, "name")}
        </Link>
        <div className="text-gold text-xs sm:text-sm" dir="ltr">
          {"★".repeat(Math.round(product.rating))} <span className="text-ink-soft font-semibold">{product.rating}</span>
        </div>
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <strong className="pc-price text-terra text-base sm:text-lg">{formatPrice(product.price)}</strong>
          {product.oldPrice && <del className="text-ink-soft/70 text-sm">{formatPrice(product.oldPrice)}</del>}
        </div>
        <button className="btn btn-primary btn-block mt-2 !px-2 !text-[13px] sm:!text-sm" onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })}>
          {t("addToCart")}
        </button>
      </div>
    </article>
  );
}
