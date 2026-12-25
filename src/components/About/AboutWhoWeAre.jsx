import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

const BASE = import.meta.env.BASE_URL;

export default function AboutWhoWeAre() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <span className="eyebrow">{t("aboutWhoEyebrow")}</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-snug text-ink">
            {t("aboutWhoTitle")}
          </h2>
          <p className="mt-6 text-lg leading-loose text-ink-soft">{t("aboutWhoP1")}</p>
          <p className="mt-4 text-lg leading-loose text-ink-soft">{t("aboutWhoP2")}</p>

          <blockquote className="mt-8 rounded-3xl bg-sand border border-gold/35 px-6 py-5 shadow-card">
            <p className="font-display text-xl sm:text-2xl leading-relaxed text-terra-dark">
              {t("aboutQuote")}
            </p>
          </blockquote>

          <Link to="/map" className="btn btn-primary btn-lg mt-8">
            {t("aboutWhoBtn")}
            <span aria-hidden="true" className="rtl:-scale-x-100 inline-block">→</span>
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-[2.2rem] border-2 border-gold/40 rotate-1" aria-hidden="true" />
          <img
            src={BASE + "assets/gov-luxor.webp"}
            alt={t("aboutWhoTitle")}
            className="relative w-full h-[520px] sm:h-[620px] object-cover rounded-[2rem] shadow-lift"
            loading="lazy"
          />
          <span className="absolute bottom-5 start-5 rounded-full bg-ink/70 backdrop-blur text-gold-light px-4 py-1.5 text-sm font-bold">
            𓂀 {t("aboutHeroEyebrow")}
          </span>
        </div>
      </div>
    </section>
  );
}
