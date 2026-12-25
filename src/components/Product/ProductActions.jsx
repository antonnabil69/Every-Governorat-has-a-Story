import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProductActions({ gov, govName, qty, added, onDecrease, onIncrease, onAdd, onBuyNow }) {
  const { t } = useLanguage();

  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-bold">{t("quantity")}:</span>
        <div className="flex items-center gap-2">
          <button className="qty-btn" onClick={onDecrease} aria-label={t("decrease")}>−</button>
          <span className="min-w-8 text-center font-bold">{qty}</span>
          <button className="qty-btn" onClick={onIncrease} aria-label={t("increase")}>+</button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 mb-6">
        <button className="btn btn-primary btn-lg !px-3 sm:!px-8" onClick={onAdd}>
          {added ? t("added") : t("addToCart")}
        </button>
        <button className="btn btn-outline btn-lg !px-3 sm:!px-8" onClick={onBuyNow}>
          {t("buyNow")}
        </button>
      </div>

      <p className="text-ink-soft text-sm">
        {t("productFromGov", govName).split(govName)[0]}
        <Link to={`/governorate/${gov.id}`} className="text-terra font-bold hover:underline">{govName}</Link>
        {t("productFromGov", govName).split(govName)[1] ?? ""}
      </p>
    </>
  );
}
