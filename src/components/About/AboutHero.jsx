import { useLanguage } from "../../context/LanguageContext.jsx";

const BASE = import.meta.env.BASE_URL;

export default function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden">
      <img
        src={BASE + "assets/landmarks/luxor-hatshepsut.jpg"}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/80" aria-hidden="true" />
      <div className="relative max-w-4xl mx-auto px-4 py-24 sm:py-32 text-center text-cream">
        <span className="inline-block rounded-full border border-gold-light/70 bg-ink/35 backdrop-blur px-5 py-1.5 text-sm font-bold text-gold-light">
          {t("aboutHeroEyebrow")}
        </span>
        <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight mt-6 hero-title-glow">
          {t("aboutHeroTitle")}
        </h1>
        <div className="ornament-divider my-6" aria-hidden="true"><span>◆</span></div>
        <p className="text-lg sm:text-2xl leading-relaxed text-cream/95 max-w-2xl mx-auto">
          {t("aboutHeroSlogan")}
        </p>
      </div>
    </section>
  );
}
