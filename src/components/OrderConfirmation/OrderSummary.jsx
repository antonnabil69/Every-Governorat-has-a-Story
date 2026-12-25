import { useLanguage } from "../../context/LanguageContext.jsx";

export default function OrderSummary({ order }) {
  const { t, formatPrice } = useLanguage();

  return (
    <div className="text-start space-y-2.5 bg-sand rounded-xl p-5 mb-7">
      <div className="flex justify-between text-ink-soft"><span>{t("subtotal")}</span><span>{formatPrice(order.subtotal)}</span></div>
      <div className="flex justify-between text-ink-soft"><span>{t("shipping")}</span><span>{order.shipping === 0 ? t("free") : formatPrice(order.shipping)}</span></div>
      <div className="flex justify-between font-bold text-lg border-t border-sand-dark pt-2.5"><span>{t("total")}</span><span className="text-terra">{formatPrice(order.total)}</span></div>
      <div className="flex justify-between text-ink-soft">
        <span>{t("paymentMethod")}</span>
        <span>{order.customer.payment === "cash" ? t("payCash") : t("payCard")}</span>
      </div>
      <div className="flex justify-between gap-4 text-ink-soft"><span className="shrink-0">{t("address")}</span><span className="text-end">{order.customer.address}</span></div>
    </div>
  );
}
