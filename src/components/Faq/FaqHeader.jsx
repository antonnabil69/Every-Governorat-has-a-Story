import { useLanguage } from "../../context/LanguageContext.jsx";

export default function FaqHeader() {
  const { t } = useLanguage();

  return (
    <div className="text-center mb-10">
      <span className="eyebrow">{t("faqEyebrow")}</span>
      <h2 className="font-display text-4xl font-bold mb-2">{t("faqTitle")}</h2>
      <p className="text-ink-soft">{t("faqSub")}</p>
    </div>
  );
}
