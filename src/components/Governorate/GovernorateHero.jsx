import {useEffect, useRef} from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../../lib/gsap.js";
import { HeroWaves } from "./GovWaves.jsx";

export default function GovernorateHero({ gov, govName, palette, productCount }) {
  const { t, pick } = useLanguage();
  const heroRef = useRef(null);

  useEffect(() => {
    if (!gov || !heroRef.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".surf-hero-item",
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.15 }
      );
      gsap.to(".surf-float-a", { y: -18, rotation: 8, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".surf-float-b", { y: 14, rotation: -10, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.6 });
      gsap.to(".surf-float-c", { y: -10, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.1 });
      gsap.to(".surf-hero-bg", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, heroRef);
    return () => ctx.revert();
  }, [gov]);

  return (
    <section ref={heroRef} className="relative overflow-hidden" style={{ background: palette.deep }}>
      <div
        className="surf-hero-bg gov-hero-bg absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${gov.image})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(160deg, ${palette.deep}f2 0%, ${palette.deep}b8 42%, ${palette.primary}73 78%, ${palette.deep}d9 100%)`,
        }}
        aria-hidden="true"
      />
      <div className="surf-ring surf-float-a absolute top-16 end-[8%] w-44 h-44 hidden md:block" aria-hidden="true" />
      <div className="surf-ring surf-float-b absolute top-40 end-[22%] w-20 h-20 hidden md:block" style={{ borderColor: `${palette.accent}99` }} aria-hidden="true" />
      <div className="surf-float-c absolute bottom-40 start-[5%] w-4 h-4 rounded-full hidden md:block" style={{ background: palette.pop }} aria-hidden="true" />
      <span className="surf-ghost absolute -bottom-4 start-0 text-[clamp(6rem,17vw,15rem)]" aria-hidden="true">
        {gov.nameEn}
      </span>

      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-36 sm:pt-20 sm:pb-44 md:pt-28 md:pb-52 text-white">
        <span
          className="surf-hero-item surf-sticker text-white text-sm px-4 py-1.5 -rotate-3"
          style={{ background: palette.pop }}
        >
          ★ {t("governorateWord")}
        </span>
        <h1 className="surf-hero-item surf-headline text-[clamp(2.6rem,11vw,7.5rem)] mt-5 drop-shadow-2xl">
          {govName}
        </h1>
        <p className="surf-hero-item max-w-2xl text-white/85 text-base sm:text-lg leading-relaxed mt-4">{pick(gov, "brief")}</p>

        <div className="surf-hero-item flex flex-wrap gap-3 mt-8">
          <a
            href="#landmarks"
            className="surf-btn text-white"
            style={{ background: palette.accent === palette.light ? palette.primary : palette.accent, boxShadow: `0 16px 32px -12px ${palette.accent}` }}
          >
            {t("exploreLandmarks")}
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
          </a>
          <a
            href="#gov-shop"
            className="surf-btn text-white border-2 border-white/60 hover:bg-white/10"
            style={{ backdropFilter: "blur(4px)" }}
          >
            {t("shopProducts")}
          </a>
        </div>

        <div className="surf-hero-item flex flex-wrap gap-x-6 sm:gap-x-10 gap-y-4 mt-10 sm:mt-12">
          <div>
            <div className="font-surf font-black text-3xl sm:text-4xl md:text-5xl" dir="ltr">{gov.landmarks.length}</div>
            <div className="surf-eyebrow text-white/70 mt-1" style={{ fontSize: "0.68rem" }}>{t("landmarkStat")}</div>
          </div>
          <div>
            <div className="font-surf font-black text-3xl sm:text-4xl md:text-5xl" dir="ltr">{productCount}</div>
            <div className="surf-eyebrow text-white/70 mt-1" style={{ fontSize: "0.68rem" }}>{t("productStat")}</div>
          </div>
          <div>
            <div className="font-surf font-black text-3xl sm:text-4xl md:text-5xl" dir="ltr">100%</div>
            <div className="surf-eyebrow text-white/70 mt-1" style={{ fontSize: "0.68rem" }}>{t("handmadeStat")}</div>
          </div>
        </div>
      </div>

      <HeroWaves palette={palette} into={palette.accent} />
    </section>
  );
}
