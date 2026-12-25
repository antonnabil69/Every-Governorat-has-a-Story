import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { WaveSvg } from "./LandmarkWaves.jsx";

export default function LandmarkHero({ gov, landmark, govName, lmName, palette, heroRef }) {
  const { t, pick, isAr } = useLanguage();

  return (
    <section ref={heroRef} className="relative overflow-hidden" style={{ background: palette.deep }}>
      <div
        className="lm-hero-bg absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${landmark.image})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to top, ${palette.deep} 4%, ${palette.deep}55 45%, ${palette.deep}22 75%)` }}
        aria-hidden="true"
      />
      <span className="surf-ghost absolute -bottom-4 start-0 text-[clamp(5rem,15vw,13rem)]" aria-hidden="true">
        {isAr ? gov.name : gov.nameEn}
      </span>

      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-36 md:pt-20 md:pb-44">
        <Link
          to={`/governorate/${gov.id}`}
          className="lm-hero-item surf-btn text-white border-2 border-white/50 hover:bg-white/10 !py-2 !px-5 text-sm"
        >
          <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
          {t("backToGov", govName)}
        </Link>

        <div className="mt-10 md:mt-14">
          <span
            className="lm-hero-item surf-sticker text-white text-sm px-4 py-1.5 -rotate-3"
            style={{ background: palette.pop }}
          >
            {t("landmarkWord")} · {govName}
          </span>
          <h1 className="lm-hero-item surf-headline text-[clamp(2.6rem,7.5vw,6rem)] mt-5 text-white drop-shadow-2xl leading-[1.05]">
            {lmName}
          </h1>
          <p className="lm-hero-item max-w-2xl text-white/85 text-base md:text-lg leading-relaxed mt-4">
            {pick(landmark, "desc")}
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[110px] overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-0 h-[110px] opacity-30">
          <div className="wave-track wave-track-slow">
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[80px] opacity-60">
          <div className="wave-track wave-track-rev">
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[52px]">
          <div className="wave-track">
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
            <WaveSvg fill="#fdfaf3" className="w-1/2 h-full shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
