import {useEffect, useRef} from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../../lib/gsap.js";
import HeroShopButton from "./HeroShopButton.jsx";
import HeroExploreButton from "./HeroExploreButton.jsx";

const BASE = import.meta.env.BASE_URL;

export default function HeroSection() {
  const { t } = useLanguage();
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.7 })
        .from(".hero-title", { y: 34, opacity: 0, scale: 0.96, duration: 0.9 }, "-=0.4")
        .from(".hero-divider", { scaleX: 0, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.7 }, "-=0.35")
        .from(
          ".hero-btn",
          { y: 28, opacity: 0, scale: 0.88, duration: 0.75, ease: "back.out(1.7)", stagger: 0.13 },
          "-=0.4"
        );

      gsap.utils.toArray(".hero-btn-float").forEach((wrap, i) => {
        gsap.to(wrap, {
          y: i === 0 ? -4 : -5,
          duration: i === 0 ? 2.3 : 2.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.9 + i * 0.35,
        });
      });

      gsap.utils.toArray(".hero-btn").forEach((btn) => {
        const shine = btn.querySelector(".hero-shine");
        const enter = () => {
          gsap.to(btn, {
            y: -4,
            scale: 1.04,
            duration: 0.35,
            ease: "power2.out",
          });
          if (shine) {
            gsap.fromTo(
              shine,
              { left: "-35%" },
              { left: "115%", duration: 0.7, ease: "power2.inOut" }
            );
          }
        };
        const leave = () => {
          gsap.to(btn, {
            y: 0,
            scale: 1,
            duration: 0.35,
            ease: "power2.out",
          });
        };
        btn.addEventListener("mouseenter", enter);
        btn.addEventListener("mouseleave", leave);
        btn.addEventListener("focus", enter);
        btn.addEventListener("blur", leave);
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={rootRef} className="relative min-h-svh flex overflow-hidden bg-ink">
        <video
          className="hero-video absolute inset-0 w-full h-full object-cover will-change-transform"
          src={BASE + "assets/gem-interior-hero-v5.mp4"}
          poster={BASE + "assets/gem-interior-poster-v5.jpg"}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(28,20,12,0.72) 0%, rgba(28,20,12,0.38) 38%, rgba(28,20,12,0.45) 62%, rgba(28,20,12,0.85) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative w-full flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start text-cream pt-28 pb-16 sm:py-24">
              <span className="hero-eyebrow eyebrow !text-gold-light !tracking-[0.18em] sm:!tracking-[0.35em] flex items-center gap-2 sm:gap-3 mb-5">
                <span className="inline-block h-px w-6 sm:w-10 bg-gold-light/70" aria-hidden="true" />
                {t("heroEyebrow")}
                <span className="inline-block h-px w-6 sm:w-10 bg-gold-light/70" aria-hidden="true" />
              </span>
              <h1 className="hero-title font-display text-[2.65rem] sm:text-6xl xl:text-7xl font-bold mb-6 leading-[1.15] hero-title-glow">
                {t("heroTitle")}
              </h1>
              <p className="hero-sub max-w-xl text-base md:text-lg leading-relaxed text-cream/95 mb-9 rounded-3xl border border-white/10 bg-ink/35 backdrop-blur-md px-5 py-4 sm:px-6">
                {t("heroSub")}
              </p>
              <div className="flex flex-row flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-5">
                <span className="hero-btn-float inline-flex will-change-transform">
                  <HeroShopButton to="/shop" title={t("heroShopBtn")} />
                </span>
                <span className="hero-btn-float inline-flex will-change-transform">
                  <HeroExploreButton to="/map" title={t("heroMapBtn")} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
