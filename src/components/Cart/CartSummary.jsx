import { useLanguage } from "../../context/LanguageContext.jsx";

export default function CartSummary({ subtotal, shipping, total, freeShippingThreshold }) {
  const { t, formatPrice } = useLanguage();

  return (
    <div className="bg-cream rounded-2xl shadow-card p-4 sm:p-6 space-y-2.5">
      <div className="flex justify-between text-ink-soft"><span>{t("subtotal")}</span><span>{formatPrice(subtotal)}</span></div>
      <div className="flex justify-between text-ink-soft">
        <span>{t("shipping")}</span>
        <span>{shipping === 0 ? t("freeWithParty") : formatPrice(shipping)}</span>
      </div>
      {shipping > 0 && (
        <p className="text-sm text-terra font-semibold bg-sand rounded-xl px-4 py-2.5">
          {t("freeShippingHint", formatPrice(freeShippingThreshold - subtotal))}
        </p>
      )}
      <div className="flex justify-between font-bold text-lg border-t border-sand-dark pt-3"><span>{t("total")}</span><span className="text-terra">{formatPrice(total)}</span></div>
    </div>
  );
}
