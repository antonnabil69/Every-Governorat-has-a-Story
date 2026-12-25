import { useLanguage } from "../../context/LanguageContext.jsx";

export default function HieroglyphIntro() {
  const { t } = useLanguage();

  return (
    <div className="text-center mb-10">
      <span className="eyebrow">{t("hieroEyebrow")}</span>
      <h2 className="font-display text-4xl font-bold mb-3">{t("hieroTitle")}</h2>
      <p className="text-ink-soft max-w-2xl mx-auto leading-relaxed">{t("hieroSub")}</p>
    </div>
  );
}
