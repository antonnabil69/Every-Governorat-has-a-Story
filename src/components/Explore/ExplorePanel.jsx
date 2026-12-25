import {useEffect, useRef} from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../../lib/gsap.js";
import HighlightsPanel from "./HighlightsPanel.jsx";
import GovernorateDetailsPanel from "./GovernorateDetailsPanel.jsx";

export default function ExplorePanel({ selectedId, selectedGov, onPick, onBack }) {
  const { t, isAr, dir } = useLanguage();
  const colScrollRef = useRef(null);
  const colContentRef = useRef(null);

  useEffect(() => {
    colScrollRef.current?.scrollTo({ top: 0 });
    if (prefersReducedMotion() || !colContentRef.current) return;
    gsap.fromTo(
      colContentRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform,opacity" }
    );
  }, [selectedId]);

  return (
    <aside dir={dir} className="map-details-col w-full lg:w-[360px] xl:w-[400px] shrink-0 flex-1 min-h-0 lg:flex-none lg:h-full">
      <div className="rounded-3xl bg-cream border border-gold/30 shadow-card overflow-hidden flex flex-col h-full">
        <div ref={colScrollRef} className="panel-scroll flex-1 min-h-0 overflow-y-auto">
          <div key={selectedId ?? "highlights"} ref={colContentRef}>
            {selectedGov ? (
              <GovernorateDetailsPanel gov={selectedGov} onBack={onBack} />
            ) : (
              <HighlightsPanel onPick={onPick} />
            )}
          </div>
        </div>
        {selectedGov && (
          <div className="shrink-0 border-t border-gold/30 bg-cream/95 backdrop-blur px-5 py-3.5">
            <Link
              to={`/governorate/${selectedGov.id}`}
              className="btn btn-block text-white shadow-card hover:brightness-110"
              style={{ background: selectedGov.theme.primary }}
            >
              {t("exploreGovernorate")} <span aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
