import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ContactHeader() {
  const { t } = useLanguage();

  return (
    <div className="text-center mb-10">
      <span className="eyebrow">{t("contactEyebrow")}</span>
      <h2 className="font-display text-4xl font-bold mb-2">{t("contactTitle")}</h2>
      <p className="text-ink-soft">{t("contactSub")}</p>
    </div>
  );
}
