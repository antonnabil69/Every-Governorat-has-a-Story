import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function GovNotFound() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-cream rounded-[2rem] shadow-card text-center py-16 px-6">
        <h3 className="font-surf font-black text-3xl mb-2">{t("govNotFound")}</h3>
        <p className="text-ink-soft mb-6">{t("govNotFoundSub")}</p>
        <Link to="/map" className="surf-btn text-white" style={{ background: "#0e7cc4" }}>{t("backToMap")}</Link>
      </div>
    </section>
  );
}
