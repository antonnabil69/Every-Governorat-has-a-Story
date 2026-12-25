import {useEffect, useRef, useState} from "react";
import { useNavigate } from "react-router-dom";
import { governorates } from "../../data.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../../lib/gsap.js";

const BASE = import.meta.env.BASE_URL;

const NILE_MAIN =
  "M672.0,708.1 C672.7,702.5 676.4,687.8 676.0,674.8 C675.6,661.8 672.9,642.1 669.6,629.9 C666.3,617.7 659.1,612.1 656.0,601.6 C652.9,591.1 650.9,579.8 651.2,567.1 C651.5,554.4 662.9,530.6 657.6,525.3 C652.3,520.0 632.9,541.0 619.2,535.1 C605.5,529.2 589.3,506.5 575.2,489.6 C561.1,472.8 546.9,457.2 534.4,434.0 C521.9,410.8 501.1,378.7 500.0,350.1 C498.9,321.5 521.5,292.0 528.0,262.6 C534.5,233.2 537.3,188.3 539.2,173.5";
const NILE_BRANCHES = [
  "M539.2,173.5 C534.7,163.3 520.5,127.1 512.0,112.3 C503.5,97.5 494.4,95.3 488.0,84.4 C481.6,73.5 476.0,53.2 473.6,47.0",
  "M539.2,173.5 C538.7,160.2 537.9,113.2 536.0,93.7 C534.1,74.2 529.3,62.5 528.0,56.3",
  "M539.2,173.5 C542.7,161.8 552.5,121.0 560.0,103.0 C567.5,85.0 579.3,75.4 584.0,65.7 C588.7,56.1 587.3,48.5 588.0,45.1",
];

const SHIMMER = [
  { left: 0, top: 0, width: "100%", height: "6%", opacity: 0.5 },
  { left: "63%", top: "18%", width: "37%", height: "82%", opacity: 0.4 },
];

const HOTSPOTS = {
  alexandria: { x: 43.4, y: 8.2, labelSide: "below", anchor: 0.72 },
  giza: { x: 50.0, y: 22.0, labelSide: "below", anchor: 0.88 },
  cairo: { x: 56.5, y: 18.5, labelSide: "above", anchor: 0.92 },
  luxor: { x: 65.1, y: 62.5, labelSide: "below", anchor: 0.88 },
  aswan: { x: 67.2, y: 78.2, labelSide: "below", anchor: 0.9 },
  sinai: { x: 75.8, y: 34.3, labelSide: "below", anchor: 0.9 },
  matrouh: { x: 21.9, y: 8.8, labelSide: "below", anchor: 0.8 },
  fayoum: { x: 44, y: 34, labelSide: "below", anchor: 0.9 },
};

export { HOTSPOTS as MAP_HOTSPOTS };

const LANDMARK_ART = {
  alexandria: { src: BASE + "assets/lm-lighthouse.png", height: "clamp(34px, 6.2cqw, 58px)" },
  giza: { src: BASE + "assets/lm-pyramids.png", width: "clamp(46px, 7.6cqw, 74px)" },
  cairo: { src: BASE + "assets/lm-cairo-tower.png", height: "clamp(42px, 7.6cqw, 72px)" },
  luxor: { src: BASE + "assets/lm-temple.png", width: "clamp(42px, 6.8cqw, 66px)" },
  aswan: { src: BASE + "assets/lm-aswan.png", height: "clamp(38px, 6.8cqw, 64px)" },
  sinai: { src: BASE + "assets/lm-sinai.png", width: "clamp(44px, 7.2cqw, 70px)" },
  matrouh: { src: BASE + "assets/lm-matrouh.png", width: "clamp(40px, 6.4cqw, 62px)" },
  fayoum: { src: BASE + "assets/lm-fayoum.png", height: "clamp(34px, 5.8cqw, 54px)" },
};

const LAMP_POS = { left: "48.6%", top: "12.5%" };
const BEACON_POS = { left: "47.8%", top: "0.6%" };

function LandmarkVisual({ id }) {
  const art = LANDMARK_ART[id];
  if (!art) return null;
  const imgStyle = {
    ...(art.width ? { width: art.width } : {}),
    ...(art.height ? { height: art.height } : {}),
    filter: "drop-shadow(0 5px 5px rgba(43,33,24,0.4))",
  };
  return (
    <span className="relative block" aria-hidden="true">
      {id === "luxor" && <span className="lm-sun-big" />}
      {id === "sinai" && <span className="lm-sunrise" />}
      <img
        src={art.src}
        alt=""
        draggable={false}
        className={`map-lm-img relative block select-none ${id === "aswan" ? "lm-sail-sway" : ""}`}
        style={imgStyle}
      />
      {id === "alexandria" && (
        <>
          <span className="lm-beam2" style={LAMP_POS} />
          <span className="lm-lamp-glow" style={LAMP_POS} />
        </>
      )}
      {id === "giza" && (
        <span className="lm-sand2">
          <i /><i /><i /><i /><i /><i /><i />
        </span>
      )}
      {id === "cairo" && <span className="lm-beacon" style={BEACON_POS} />}
      {id === "matrouh" && <span className="lm-wave-base" />}
      {id === "aswan" && <span className="lm-wave-base" />}
      {id === "fayoum" && <span className="lm-wave-base" />}
    </span>
  );
}

export default function RealisticMap({ zoom = 1, flush = false, selectedId = null, onSelect = null }) {
  const wrapRef = useRef(null);
  const labelsAnimatedRef = useRef(false);
  const navigate = useNavigate();
  const { t, pick, isAr } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);

  const setHovered = (id) => setHoveredId(id);

  useEffect(() => {
    if (labelsAnimatedRef.current || prefersReducedMotion()) return undefined;
    labelsAnimatedRef.current = true;
    const root = wrapRef.current;
    if (!root) return undefined;
    gsap.from(root.querySelectorAll(".map-hotspot"), {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.09,
      delay: 0.35,
    });
    gsap.from(root.querySelectorAll(".lm-enter"), {
      scale: 0.4,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.9)",
      stagger: 0.09,
      delay: 0.4,
      clearProps: "opacity,transform,scale,translate,rotate",
    });
    gsap.from(root.querySelectorAll(".map-label-pill"), {
      scale: 0.6,
      opacity: 0,
      y: 6,
      duration: 0.5,
      ease: "back.out(1.8)",
      stagger: 0.09,
      delay: 0.5,
      clearProps: "opacity,transform,scale,translate,rotate",
    });
    return undefined;
  }, []);

  const pos = (xPct, yPct) => ({ left: `${xPct}%`, top: `${yPct}%` });

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={t("mapAria")}
      className={`relative w-full h-full overflow-hidden ${flush ? "" : "rounded-3xl shadow-card"}`}
      style={{ background: "#0b3d66", containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "50% 55%",
          transition: "transform 0.45s ease",
        }}
      >
        <img
          src={BASE + "assets/egypt-map-topdown.webp"}
          alt=""
          className="absolute inset-0 w-full h-full object-fill select-none"
          draggable={false}
        />

        {SHIMMER.map((s, i) => (
          <div
            key={i}
            className="absolute pointer-events-none sea-shimmer"
            style={{
              left: s.left, top: s.top, width: s.width, height: s.height,
              mixBlendMode: "overlay", opacity: s.opacity,
            }}
            aria-hidden="true"
          />
        ))}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 907"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={NILE_MAIN} fill="none" stroke="#a8dcf5" strokeWidth="13" strokeLinecap="round" opacity="0.28" className="nile-flow" />
          <path d={NILE_MAIN} fill="none" stroke="#eaf7ff" strokeWidth="4" strokeLinecap="round" opacity="0.5" className="nile-flow-fast" />
          {NILE_BRANCHES.map((d) => (
            <path key={d} d={d} fill="none" stroke="#a8dcf5" strokeWidth="6" strokeLinecap="round" opacity="0.3" className="nile-flow" />
          ))}
        </svg>

        {governorates.map((g) => {
          const spot = HOTSPOTS[g.id];
          if (!spot) return null;
          const isActive = hoveredId === g.id;
          const isSelected = selectedId === g.id;
          const handlePick = () => (onSelect ? onSelect(g.id, g.id) : navigate(`/governorate/${g.id}`));
          const labelBelow = spot.labelSide === "below";
          const tooltipBelow = spot.y < 72;
          return (
            <div
              key={g.id}
              className={`map-hotspot absolute z-10 ${isSelected ? "is-selected" : ""}`}
              style={{
                ...pos(spot.x, spot.y),
                transform: `translate(-50%, ${-spot.anchor * 100}%)`,

                zIndex: isActive ? 60 : isSelected ? 25 : g.id === "alexandria" || g.id === "cairo" ? 20 : 10,
              }}
            >
              <button
                type="button"
                aria-label={t("visitGov", pick(g, "name"))}
                onMouseEnter={() => setHovered(g.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(g.id)}
                onBlur={() => setHovered(null)}
                onClick={handlePick}
                className="relative block cursor-pointer"
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <span className={`lm-enter relative block ${isSelected ? "lm-selected" : ""}`}>
                  <span
                    className="relative block transition-transform duration-300"
                    style={{ transform: isActive || isSelected ? "scale(1.14)" : "scale(1)" }}
                  >
                    <LandmarkVisual id={g.id} />
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={handlePick}
                onMouseEnter={() => setHovered(g.id)}
                onMouseLeave={() => setHovered(null)}
                className={`map-label-pill absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[12.5px] font-extrabold text-ink shadow-md cursor-pointer transition-[background-color,scale] hover:bg-white hover:scale-105 ${
                  labelBelow ? "top-full mt-1.5" : "bottom-full mb-1.5"
                }`}
                style={{ border: `${isSelected ? 2.5 : 1.5}px solid ${g.theme.primary}${isSelected ? "" : "66"}`, zIndex: isActive || isSelected ? 30 : 10 }}
              >
                <span className="inline-block w-2 h-2 rounded-full me-1.5 align-middle" style={{ background: g.theme.primary }} aria-hidden="true" />
                <span className="sm:hidden">{{ sinai: isAr ? "سيناء" : "Sinai" }[g.id] ?? pick(g, "name")}</span><span className="hidden sm:inline">{pick(g, "name")}</span>
              </button>

              {hoveredId === g.id && (
                <div
                  className={`hidden lg:block absolute w-[220px] max-w-[70vw] rounded-2xl bg-cream/95 backdrop-blur border-2 shadow-lift px-4 py-3 text-center pointer-events-none ${
                    tooltipBelow ? "top-full mt-10" : "bottom-full mb-10"
                  }`}
                  style={{
                    borderColor: g.theme.primary,
                    zIndex: 50,

                    left: spot.x < 30 ? "0" : spot.x > 70 ? "auto" : "50%",
                    right: spot.x > 70 ? "0" : "auto",
                    transform: spot.x < 30 || spot.x > 70 ? "none" : "translateX(-50%)",
                  }}
                  aria-hidden="true"
                >
                  <span className="mx-auto mb-1.5 block h-1.5 w-10 rounded-full" style={{ background: g.theme.primary }} />
                  <strong className="block font-display text-[16px] mb-0.5" style={{ color: g.theme.dark }}>
                    {pick(g, "name")}
                  </strong>
                  <span className="block text-xs leading-relaxed text-ink-soft">{pick(g, "brief")}</span>
                  <span className="mt-1.5 block text-[11px] font-extrabold" style={{ color: g.theme.primary }}>
                    {t("exploreGovernorate")} {isAr ? "←" : "→"}
                  </span>
                </div>
              )}
            </div>
          );
        })}

      </div>
    </div>
  );
}
