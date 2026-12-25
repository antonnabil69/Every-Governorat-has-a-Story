import { useLanguage } from "../../context/LanguageContext.jsx";

export default function GovernorateMarquee({ gov, govName, palette }) {
  const { pick } = useLanguage();
  const marqueeItems = [govName, ...gov.landmarks.map((l) => pick(l, "name")), govName, ...gov.landmarks.map((l) => pick(l, "name"))];

  return (
    <div className="relative overflow-hidden py-3 -mt-1" style={{ background: palette.accent }} aria-hidden="true">
      <div className="marquee-track" dir="ltr">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {marqueeItems.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center font-surf font-black text-white text-lg md:text-xl whitespace-nowrap">
                <span className="px-4">{item}</span>
                <span style={{ color: palette.deep }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
