import { craftsByGovernorate } from "../../helpers.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function GovernorateDetailsPanel({ gov, onBack }) {
  const { t, pick, isAr } = useLanguage();
  const famousCrafts = craftsByGovernorate(gov.id).slice(0, 3);
  const otherName = isAr ? gov.nameEn : gov.name;

  return (
    <div className="pb-5">

      <div className="relative">
        <img src={gov.image} alt="" className="w-full h-32 sm:h-40 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" aria-hidden="true" />
        <button
          type="button"
          onClick={onBack}
          className="absolute top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur text-ink shadow-card px-3.5 py-1.5 text-xs font-extrabold transition-all hover:bg-white hover:-translate-y-0.5 cursor-pointer"
          style={{ insetInlineEnd: "0.75rem" }}
        >
          <span aria-hidden="true">{isAr ? "→" : "←"}</span> {t("panelAllGovs")}
        </button>
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
          <span
            className="inline-block text-[11px] font-extrabold text-white rounded-full px-2.5 py-0.5 mb-1.5"
            style={{ background: gov.theme.primary }}
          >
            {t("governorateWord")}
          </span>
          <h2 className="font-display text-3xl text-white leading-tight drop-shadow">{pick(gov, "name")}</h2>
          <p className="text-sm font-bold text-white/85" dir="ltr" style={{ textAlign: "start" }}>
            {otherName}
          </p>
        </div>
      </div>

      <p className="px-4 sm:px-5 pt-4 font-bold text-ink leading-relaxed">{pick(gov, "brief")}</p>

      {famousCrafts.length > 0 && (
        <div className="px-4 sm:px-5 pt-4">
          <h3 className="text-xs font-extrabold text-gold mb-2">{t("famousFor")}</h3>
          <div className="flex flex-wrap gap-2">
            {famousCrafts.map((craft) => (
              <span
                key={craft.id}
                className="rounded-full border border-gold/40 bg-white/70 px-3 py-1 text-xs font-extrabold"
                style={{ color: gov.theme.dark }}
              >
                {pick(craft, "name")}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
