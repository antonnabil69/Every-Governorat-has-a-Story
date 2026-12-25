import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import LandmarkSectionHead from "./LandmarkSectionHead.jsx";
import { WaveDivider } from "./LandmarkWaves.jsx";

export default function LandmarkGallery({ gallery, lmName, palette, onOpen }) {
  const { t } = useLanguage();

  return (
    <>
      <WaveDivider from="#fdfaf3" to={palette.soft} height={56} />
      <section style={{ background: palette.soft }}>
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-16">
          <LandmarkSectionHead
            num="02"
            eyebrow={t("landmarksEyebrow")}
            title={t("landmarkGalleryTitle")}
            sub={t("landmarkGallerySub")}
            accent={palette.primary}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {gallery.map((src, i) => (
              <Reveal key={src} delay={i * 90} className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}>
                <button
                  type="button"
                  onClick={() => onOpen(src)}
                  className="surf-card group relative block w-full h-full overflow-hidden rounded-[1.75rem] shadow-card focus:outline-none focus-visible:ring-4"
                  style={{ "--tw-ring-color": palette.accent }}
                  aria-label={`${lmName} — ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`${lmName} (${i + 1})`}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${i === 0 ? "h-72 sm:h-full min-h-72" : "h-52"}`}
                  />
                  <span
                    className="surf-sticker absolute top-3 start-3 text-white text-xs px-2.5 py-1 -rotate-6"
                    style={{ background: palette.pop }}
                    dir="ltr"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300" aria-hidden="true" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
