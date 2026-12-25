import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import GovSectionHead from "./GovSectionHead.jsx";

export default function GovernorateStory({ gov, govName, palette }) {
  const { t, pick } = useLanguage();

  return (
    <section className="relative overflow-hidden" style={{ background: "#fdfaf3" }}>
      <span className="surf-ghost surf-ghost-dark absolute top-6 end-0 text-[clamp(5rem,14vw,11rem)]" aria-hidden="true">
        {gov.nameEn}
      </span>
      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 md:py-20">
        <GovSectionHead num="01" eyebrow={t("storyEyebrow")} title={t("aboutGov", govName)} accent={palette.primary} />
        <div className="grid md:grid-cols-2 gap-8 mt-10 items-start">
          <Reveal>
            <p className="text-ink-soft text-base sm:text-lg leading-loose">{pick(gov, "description")}</p>
            <span className="surf-slant block w-40 h-2.5 mt-6 rounded-full" style={{ background: palette.accent }} aria-hidden="true" />
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-white rounded-[2rem] shadow-card overflow-hidden">
              <div className="surf-slant h-3" style={{ background: palette.primary }} aria-hidden="true" />
              <div className="p-5 sm:p-7 md:p-8">
                <h3 className="font-surf font-black text-2xl mb-3" style={{ color: palette.deep }}>{t("historyTitle")}</h3>
                <p className="text-ink-soft leading-loose">{pick(gov, "history")}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
