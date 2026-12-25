import { governorates, experiences } from "../../data.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

function ExperienceIcon({ icon }) {
  const paths = {
    pyramid: <><path d="M3 20 12 4l9 16Z" /><path d="M12 4v16" /><path d="M7.5 12h9" /></>,
    mountain: <path d="M3 19 9 8l4 6 3-4 5 9H3Z" />,
    lighthouse: <><path d="M10 21 11 9h2l1 12" /><circle cx="12" cy="6" r="2" /><path d="M5 5l2 1M19 5l-2 1M8 21h8" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>,
    boat: <><path d="M12 3v13" /><path d="M12 4l6 9h-6" /><path d="M12 7 8 13h4" /><path d="M4 17h16l-2 3H6l-2-3Z" /></>,
    bazaar: <><path d="M4 7 5.5 3h13L20 7" /><path d="M4 7h16v2.5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-4.8 0A2.8 2.8 0 0 1 4 9.5V7Z" /><path d="M5.5 12v8h13v-8" /></>,
    tower: <><path d="M9 21 10 8h4l1 13" /><path d="M10 8c0-2.5 4-2.5 4 0" /><path d="M10.5 13h3M10.5 17h3" /></>,
    mosque: <><path d="M5 21v-6c0-4 3-5.5 7-9.5 4 4 7 5.5 7 9.5v6" /><path d="M3 21h18" /><path d="M12 5.5V3" /><path d="M10 21v-4a2 2 0 0 1 4 0v4" /></>,
    desert: <><path d="M3 18c4-4.5 8-4.5 12 0 2 2.2 4 2.2 6 1" /><path d="M3 21h18" /><circle cx="17" cy="7" r="3" /></>,
    museum: <><path d="M3 9 12 3l9 6" /><path d="M5 21V9M9.7 21V9M14.3 21V9M19 21V9" /><path d="M3 21h18" /></>,
    temple: <><path d="M3 9 12 4l9 5" /><path d="M5 18V9M9.7 18V9M14.3 18V9M19 18V9" /><path d="M3 18h18M4 21h16" /></>,
    balloon: <><path d="M12 3a6 6 0 0 1 6 6c0 3-2 5-4 6h-4c-2-1-4-3-4-6a6 6 0 0 1 6-6Z" /><path d="M10 15l.7 3M14 15l-.7 3" /><path d="M10.5 18h3l-.7 3h-1.6l-.7-3Z" /></>,
    diving: <><path d="M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /><path d="M2 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /><circle cx="15" cy="7" r="3" /><path d="M12 7H5" /></>,
    beach: <><path d="M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8Z" /><path d="M12 12v5a2 2 0 0 0 4 0" /><path d="M3 21h18" /></>,
    oasis: <><path d="M12 21c0-6 .5-9.5 1.5-12" /><path d="M13.5 9C11 6.5 8 6 5.5 7.5M13.5 9C12 5.5 9.5 4 7 4M13.5 9c1-3.5 3.5-5 6-4.5M13.5 9c2.5-2 5.5-2 7.5 0" /><path d="M4 21h16" /></>,
    wave: <><path d="M2 9c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1" /><path d="M2 15c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1" /><path d="M2 21c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1" /></>,
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[icon] || <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>}
    </svg>
  );
}

function ExperienceRow({ exp }) {
  const { pick } = useLanguage();
  return (
    <div className="w-full flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors hover:bg-sand-dark/50">
      <span className="shrink-0 w-10 h-10 rounded-full bg-sand-dark/70 text-terra flex items-center justify-center">
        <ExperienceIcon icon={exp.icon} />
      </span>
      <span className="flex-1 min-w-0 text-start">
        <span className="block text-sm font-bold text-ink leading-snug">{pick(exp, "name")}</span>
        <span className="block text-xs text-ink-soft">{pick(exp, "meta")}</span>
      </span>
      <span className="shrink-0 text-xs font-extrabold text-gold" dir="ltr">★ {exp.rating.toFixed(1)}</span>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div className="mb-2.5">
      <h3 className="font-display text-xl text-ink leading-tight">{children}</h3>
      <span className="block w-11 h-1 rounded-full bg-gold mt-1" aria-hidden="true" />
    </div>
  );
}

export default function HighlightsPanel({ onPick }) {
  const { t, pick } = useLanguage();
  const topExperiences = [...experiences].sort((a, b) => b.rating - a.rating).slice(0, 5);
  return (
    <div className="pb-4">
      <div className="px-4 sm:px-5 pt-5">
        <h2 className="font-display text-2xl text-ink leading-tight">{t("todaysHighlights")}</h2>
        <span className="block w-11 h-1 rounded-full bg-gold mt-1.5 mb-2.5" aria-hidden="true" />
        <p className="text-sm text-ink-soft leading-relaxed">{t("panelTapHint")}</p>
      </div>

      <div className="px-4 sm:px-5 pt-4">
        <SectionTitle>{t("panelAllGovs")}</SectionTitle>
        <div className="space-y-2.5">
          {governorates.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onPick(g.id, g.id)}
              className="w-full flex items-center gap-3 rounded-2xl border border-gold/30 bg-white/60 p-2.5 shadow-sm text-start transition-all hover:shadow-card hover:-translate-y-0.5 cursor-pointer"
            >
              <img src={g.image} alt="" className="w-16 h-14 sm:w-20 sm:h-16 rounded-xl object-cover shrink-0" loading="lazy" />
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-extrabold leading-snug" style={{ color: g.theme.dark }}>
                  {pick(g, "name")}
                </span>
                <span className="block text-xs text-ink-soft leading-relaxed line-clamp-2">{pick(g, "brief")}</span>
                <span className="block text-[11px] font-bold text-gold mt-0.5">{t("landmarksCount", g.landmarks.length)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-5 pt-5">
        <SectionTitle>{t("topExperiences")}</SectionTitle>
        <div className="space-y-1">
          {topExperiences.map((exp) => (
            <ExperienceRow key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </div>
  );
}
