import { useLanguage } from "../../context/LanguageContext.jsx";

export default function OrderHeader({ order }) {
  const { t } = useLanguage();

  return (
    <>
      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 text-3xl flex items-center justify-center mb-4">✓</div>
      <h1 className="font-display text-4xl font-bold mb-3">{t("orderSuccess")}</h1>
      <p className="text-ink-soft mb-2">{t("orderThanks", order.customer.name, order.customer.phone)}</p>
      <p className="font-semibold mb-7">{t("orderNumber")}: <strong dir="ltr">{order.number}</strong> · {order.date}</p>
    </>
  );
}
