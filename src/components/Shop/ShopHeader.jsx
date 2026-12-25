import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ShopHeader() {
  const { t } = useLanguage();

  return (
    <div className="text-center mb-6 sm:mb-10">
      <span className="eyebrow">{t("shopEyebrow")}</span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-2">{t("shopTitle")}</h2>
      <p className="text-ink-soft">{t("shopSub")}</p>
    </div>
  );
}
