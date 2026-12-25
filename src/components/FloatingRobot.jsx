import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import HieroglyphTool from "./HieroglyphTool.jsx";

function RobotIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-11 sm:h-11" aria-hidden="true">
      <defs>
        <clipPath id="robot-nemes-clip">
          <path d="M32 4 C46 4 53 15 53 29 L55 53 C55 56.5 52 58.5 48.5 57.5 L15.5 57.5 C12 58.5 9 56.5 9 53 L11 29 C11 15 18 4 32 4 Z" />
        </clipPath>
      </defs>
      <path
        d="M32 4 C46 4 53 15 53 29 L55 53 C55 56.5 52 58.5 48.5 57.5 L15.5 57.5 C12 58.5 9 56.5 9 53 L11 29 C11 15 18 4 32 4 Z"
        fill="#c08a3e"
        stroke="#2b2118"
        strokeWidth="1.6"
      />
      <g clipPath="url(#robot-nemes-clip)" fill="#1d6fa5">
        <rect x="6" y="11" width="52" height="4.2" />
        <rect x="6" y="19.5" width="52" height="4.2" />
        <rect x="6" y="28" width="52" height="4.2" />
        <rect x="6" y="36.5" width="52" height="4.2" />
        <rect x="6" y="45" width="52" height="4.2" />
        <rect x="6" y="53.5" width="52" height="4.2" />
      </g>
      <circle cx="18.5" cy="31" r="2.6" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.3" />
      <circle cx="45.5" cy="31" r="2.6" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.3" />
      <rect x="20" y="19" width="24" height="24" rx="7" fill="#fdfaf3" stroke="#2b2118" strokeWidth="1.6" />
      <rect x="19" y="15" width="26" height="5.5" rx="2.75" fill="#c08a3e" stroke="#2b2118" strokeWidth="1.2" />
      <circle cx="32" cy="12.5" r="3.1" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.2" />
      <circle cx="32" cy="12.5" r="1.2" fill="#8f4e13" />
      <circle cx="26.5" cy="29" r="2.7" fill="#1f5f5b" />
      <circle cx="37.5" cy="29" r="2.7" fill="#1f5f5b" />
      <circle cx="27.4" cy="28.1" r="0.9" fill="#ffffff" />
      <circle cx="38.4" cy="28.1" r="0.9" fill="#ffffff" />
      <ellipse cx="23.2" cy="34.6" rx="2.2" ry="1.4" fill="#e89a72" opacity="0.55" />
      <ellipse cx="40.8" cy="34.6" rx="2.2" ry="1.4" fill="#e89a72" opacity="0.55" />
      <path d="M28 36.5 Q32 39.6 36 36.5" fill="none" stroke="#2b2118" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="25" y="44.5" width="14" height="4.2" rx="2.1" fill="#c08a3e" stroke="#2b2118" strokeWidth="1.2" />
    </svg>
  );
}

export default function FloatingRobot() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !btnRef.current) return undefined;
    const tween = gsap.to(btnRef.current, {
      y: -7,
      duration: 1.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    return () => tween.kill();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    if (!prefersReducedMotion()) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" });
      gsap.fromTo(
        panelRef.current,
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", clearProps: "transform" }
      );
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleClose = () => {
    if (prefersReducedMotion() || !panelRef.current) {
      setOpen(false);
      return;
    }
    gsap.to(panelRef.current, { y: 50, opacity: 0, duration: 0.22, ease: "power2.in" });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: "power1.in",
      onComplete: () => setOpen(false),
    });
  };

  return (
    <>
      <div className="fixed bottom-4 end-4 sm:bottom-5 sm:end-5 z-50 group">
        <span className="robot-ping absolute inset-0 rounded-full bg-gold/50 pointer-events-none" aria-hidden="true" />
        <span
          className="absolute bottom-full mb-3 end-0 whitespace-nowrap bg-ink text-cream text-xs font-bold px-3 py-1.5 rounded-full shadow-lift opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition pointer-events-none"
          role="tooltip"
        >
          {t("navHieroglyph")}
        </span>
        <button
          ref={btnRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={t("navHieroglyph")}
          title={t("navHieroglyph")}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-nile to-ink ring-2 ring-gold shadow-lift flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
        >
          <RobotIcon />
        </button>
      </div>

      {open && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[60] bg-ink/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("hieroTitle")}
            className="bg-sand w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-lift"
          >
            <div className="sticky top-0 bg-sand/95 backdrop-blur flex items-center justify-between gap-4 px-6 py-4 border-b border-gold/40 z-10">
              <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                <span className="font-hiero text-terra text-2xl leading-none" aria-hidden="true">
                  {"\u{13080}"}
                </span>
                {t("hieroTitle")}
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label={t("hieroClose")}
                className="w-9 h-9 rounded-full bg-cream border border-sand-dark text-ink font-bold flex items-center justify-center hover:bg-sand-dark transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <HieroglyphTool />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
