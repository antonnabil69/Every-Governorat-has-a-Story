export default function LandmarkSectionHead({ num, eyebrow, title, sub, dark = false, accent }) {
  return (
    <div className="flex items-start gap-4 md:gap-6">
      <span
        className="font-surf font-black text-5xl md:text-7xl leading-none select-none"
        style={{ color: accent, opacity: 0.25 }}
        dir="ltr"
        aria-hidden="true"
      >
        {num}
      </span>
      <div>
        <span className="surf-eyebrow" style={{ color: dark ? "#ffffffb3" : accent }}>{eyebrow}</span>
        <h2 className={`surf-headline text-3xl md:text-5xl mt-2 ${dark ? "text-white" : ""}`} style={dark ? undefined : { color: "var(--gov-dark)" }}>
          {title}
        </h2>
        {sub && <p className={`mt-2 max-w-xl leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>{sub}</p>}
      </div>
    </div>
  );
}
