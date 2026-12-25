import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LandmarkNotFound() {
  const { t } = useLanguage();

  return (
    <section className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-4" aria-hidden="true">𓋹</div>
      <h3 className="font-surf font-black text-3xl mb-2">{t("landmarkNotFound")}</h3>
      <p className="text-ink-soft mb-6">{t("landmarkNotFoundSub")}</p>
      <Link to="/map" className="surf-btn text-white" style={{ background: "#0e7cc4" }}>{t("backToMap")}</Link>
    </section>
  );
}
