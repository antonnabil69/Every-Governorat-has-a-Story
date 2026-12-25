import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LandmarkLightbox({ src, lmName, onClose }) {
  const { t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={lmName}
      onClick={onClose}
    >
      <img
        src={src}
        alt={lmName}
        className="max-h-[88vh] max-w-full rounded-2xl shadow-2xl object-contain"
      />
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 end-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-xl flex items-center justify-center transition"
        aria-label={t("hieroClose")}
      >
        ✕
      </button>
    </div>
  );
}
