import { Link } from "react-router-dom";
import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import LandmarkSectionHead from "./LandmarkSectionHead.jsx";

export default function LandmarkStory({ gov, landmark, govName, lmName, palette, gallery }) {
  const { t, pick } = useLanguage();
  const longDesc = pick(landmark, "longDesc");
  const facts = pick(landmark, "facts") || {};

  const factItems = [
    { icon: "📍", label: t("factLocation"), value: facts.location },
    { icon: "🏛️", label: t("factEra"), value: facts.era },
    { icon: "🧭", label: t("factType"), value: facts.type },
  ].filter((f) => f.value);

  return (
    <section style={{ background: "#fdfaf3" }}>
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {factItems.length > 0 && (
          <Reveal className="grid gap-4 sm:grid-cols-3 mb-14">
            {factItems.map((f) => (
              <div
                key={f.label}
                className="surf-card bg-white rounded-[1.75rem] shadow-card p-5 flex items-start gap-4"
              >
                <span
                  className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: palette.soft }}
                  aria-hidden="true"
                >
                  {f.icon}
                </span>
                <div>
                  <div className="surf-eyebrow" style={{ color: palette.primary, fontSize: "0.68rem" }}>{f.label}</div>
                  <div className="font-surf font-bold mt-1 leading-snug" style={{ color: palette.deep }}>{f.value}</div>
                </div>
              </div>
            ))}
          </Reveal>
        )}

        <LandmarkSectionHead num="01" eyebrow={t("storyEyebrow")} title={t("landmarkStoryTitle")} accent={palette.primary} />
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] mt-8 items-start">
          <Reveal>
            <div className="space-y-5 text-ink leading-[1.95] text-[1.05rem] max-w-prose">
              {(Array.isArray(longDesc) ? longDesc : [longDesc]).filter(Boolean).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <span className="surf-slant block w-40 h-2.5 mt-8 rounded-full" style={{ background: palette.accent }} aria-hidden="true" />
          </Reveal>
          <Reveal delay={120} className="surf-card bg-white rounded-[1.75rem] shadow-card overflow-hidden">
            <div className="surf-slant h-3" style={{ background: palette.primary }} aria-hidden="true" />
            <img src={gallery[1] || landmark.image} alt={lmName} loading="lazy" className="w-full h-64 object-cover" />
            <div className="p-5">
              <div className="surf-eyebrow" style={{ color: palette.primary, fontSize: "0.68rem" }}>{t("governorateWord")}</div>
              <div className="font-surf font-black text-2xl mt-1" style={{ color: palette.deep }}>{govName}</div>
              <p className="text-ink-soft text-sm leading-relaxed mt-2">{pick(gov, "brief")}</p>
              <Link
                to={`/governorate/${gov.id}`}
                className="surf-btn mt-4 text-white w-full justify-center"
                style={{ background: palette.primary, boxShadow: `0 12px 24px -10px ${palette.primary}` }}
              >
                {t("backToGov", govName)}
                <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
