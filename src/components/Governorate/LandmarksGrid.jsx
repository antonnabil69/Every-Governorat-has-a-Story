import { Link } from "react-router-dom";
import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import GovSectionHead from "./GovSectionHead.jsx";
import { WaveDivider } from "./GovWaves.jsx";

export default function LandmarksGrid({ gov, govName, palette }) {
  const { t, pick } = useLanguage();

  return (
    <>
      <WaveDivider from="#fdfaf3" to={palette.soft} height={56} />
      <section id="landmarks" className="scroll-mt-28" style={{ background: palette.soft }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 md:py-16">
          <GovSectionHead num="02" eyebrow={t("landmarksEyebrow")} title={t("landmarksTitle")} accent={palette.primary} />
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-8 sm:mt-10">
            {gov.landmarks.map((l, i) => (
              <Reveal key={l.name} as="article" delay={i * 110} className="surf-card group bg-white rounded-[1.75rem] shadow-card overflow-hidden flex flex-col">
                <Link to={`/governorate/${gov.id}/landmark/${l.id}`} className="flex flex-col flex-1" aria-label={`${t("exploreLandmark")}: ${pick(l, "name")}`}>
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  {l.image ? (
                    <img
                      src={l.image}
                      alt={pick(l, "name")}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl" style={{ background: palette.soft, color: palette.primary }} aria-hidden="true">𓋹</div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                    style={{ background: `linear-gradient(to top, ${palette.deep}80, transparent)` }}
                    aria-hidden="true"
                  />
                  <span
                    className="surf-sticker absolute top-3 start-3 text-white text-sm px-3 py-1 -rotate-6"
                    style={{ background: palette.pop }}
                    dir="ltr"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="surf-sticker absolute bottom-3 start-3 text-white text-[11px] px-2.5 py-1"
                    style={{ background: palette.primary }}
                  >
                    ★ {t("topSpot")}
                  </span>
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <h3 className="font-surf font-black text-xl mb-2" style={{ color: palette.deep }}>{pick(l, "name")}</h3>
                  <p className="text-ink-soft text-sm leading-relaxed flex-1">{pick(l, "desc")}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span
                      className="text-[11px] font-surf font-bold px-2.5 py-1 rounded-full"
                      style={{ background: palette.soft, color: palette.primary }}
                    >
                      {govName}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-surf font-bold" style={{ color: palette.primary }}>{t("exploreLandmark")}</span>
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110"
                        style={{ background: palette.accent }}
                        aria-hidden="true"
                      >
                        <span className="inline-block rtl:-scale-x-100">→</span>
                      </span>
                    </span>
                  </div>
                </div>
                <span className="surf-slant block h-1.5" style={{ background: palette.primary }} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
