import { Link } from "react-router-dom";
import { governorates } from "../../data.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function AboutStories() {
  const { t, pick } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="eyebrow">{t("aboutStoriesEyebrow")}</span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink">
          {t("aboutStoriesTitle")}
        </h2>
        <p className="mt-4 text-lg text-ink-soft leading-relaxed">{t("aboutStoriesSub")}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {governorates.map((gov) => (
          <Link
            key={gov.id}
            to={`/governorate/${gov.id}`}
            className="group relative block overflow-hidden rounded-[1.8rem] shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
          >
            <img
              src={gov.image}
              alt={pick(gov, "name")}
              className="w-full h-72 object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <h3 className="font-display text-3xl font-bold leading-tight">{pick(gov, "name")}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/90">{pick(gov, "brief")}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold text-ink px-4 py-1.5 text-sm font-black">
                {t("aboutStoryBtn")}
                <span aria-hidden="true" className="rtl:-scale-x-100 inline-block">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
