import { useLanguage } from "../../context/LanguageContext.jsx";

export default function CartHeader() {
  const { t } = useLanguage();

  return (
    <div className="text-center mb-10">
      <span className="eyebrow">{t("cartEyebrow")}</span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold">{t("cartTitle")}</h2>
    </div>
  );
}
