import RealisticMap from "./RealisticMap.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function MapStage({ zoom, setZoom, entering, selectedId, onSelect }) {
  const { t } = useLanguage();

  return (
    <div
      className="relative flex-1 min-w-0 min-h-0"
      style={{ containerType: "size", ...(entering ? { zIndex: 50 } : {}) }}
    >
      <div
        className="map-stage-wrap relative will-change-transform rounded-3xl overflow-hidden shadow-card w-full h-full"
        style={{

          ...(entering
            ? {
                transform: `translate(${50 - entering.x}%, ${50 - entering.y}%) scale(4)`,
                transformOrigin: `${entering.x}% ${entering.y}%`,
                transition: "transform 1s cubic-bezier(0.45, 0, 0.75, 0.6)",
                zIndex: 40,
                pointerEvents: "none",
              }
            : {}),
        }}
      >
        <RealisticMap zoom={zoom} flush selectedId={selectedId} onSelect={onSelect} />

        <div
          className="map-controls absolute bottom-3 right-3 z-30 transition-opacity duration-200"
          style={entering ? { opacity: 0 } : undefined}
        >
          <div className="flex rounded-full bg-cream border border-gold/40 shadow-card overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.25).toFixed(2)))}
              className="flex-1 px-4 py-2 sm:px-3.5 sm:py-1.5 text-lg font-extrabold text-ink hover:bg-sand-dark transition cursor-pointer"
              aria-label={t("zoomIn")}
            >
              +
            </button>
            <span className="w-px bg-gold/40" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.25).toFixed(2)))}
              className="flex-1 px-4 py-2 sm:px-3.5 sm:py-1.5 text-lg font-extrabold text-ink hover:bg-sand-dark transition cursor-pointer"
              aria-label={t("zoomOut")}
            >
              −
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
