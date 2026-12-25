import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

const BASE = import.meta.env.BASE_URL;

export default function AboutCta() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 pb-20">
      <div className="relative overflow-hidden rounded-[2.2rem] bg-ink text-cream px-6 py-14 sm:p-16 text-center shadow-lift">
        <img
          src={BASE + "assets/landmarks/luxor-philae.jpg"}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink/85" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl font-bold">{t("aboutCtaTitle")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/90">{t("aboutCtaText")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn btn-primary btn-lg">{t("aboutCtaShop")}</Link>
            <Link
              to="/map"
              className="btn btn-lg border-2 border-gold-light text-gold-light hover:bg-gold hover:text-ink"
            >
              {t("startJourney")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
