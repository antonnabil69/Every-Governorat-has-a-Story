import Reveal from "../shared/Reveal.jsx";

export default function GovSectionHead({ num, eyebrow, title, sub, dark = false, center = false, accent }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <div className={`flex items-end gap-4 ${center ? "justify-center" : ""}`}>
        <span
          className="font-surf font-black text-4xl sm:text-5xl md:text-6xl leading-none"
          style={{ color: accent }}
          dir="ltr"
          aria-hidden="true"
        >
          /{num}
        </span>
        <span className="surf-eyebrow pb-2" style={{ color: dark ? "#ffffffb3" : accent }}>
          {eyebrow}
        </span>
      </div>
      <h2
        className="surf-headline text-3xl sm:text-4xl md:text-6xl mt-3"
        style={{ color: dark ? "#ffffff" : "#221a12" }}
      >
        {title}
      </h2>
      {sub && <p className={`mt-3 max-w-xl ${center ? "mx-auto" : ""}`} style={{ color: dark ? "#ffffffcc" : "#5a4a38" }}>{sub}</p>}
    </Reveal>
  );
}
