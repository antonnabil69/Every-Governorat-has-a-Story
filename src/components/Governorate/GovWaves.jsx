const WAVE_PATH =
  "M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z";

function WaveSvg({ fill, className = "" }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={WAVE_PATH} fill={fill} />
    </svg>
  );
}

export function WaveDivider({ from, to, height = 64, slow = false, reverse = false }) {
  return (
    <div className="relative overflow-hidden" style={{ background: from, height }} aria-hidden="true">
      <div className={`wave-track ${slow ? "wave-track-slow" : ""} ${reverse ? "wave-track-rev" : ""}`}>
        <WaveSvg fill={to} className="w-1/2 h-full shrink-0" />
        <WaveSvg fill={to} className="w-1/2 h-full shrink-0" />
      </div>
    </div>
  );
}

export function HeroWaves({ palette, into }) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[110px] overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-x-0 bottom-0 h-[110px] opacity-30">
        <div className="wave-track wave-track-slow">
          <WaveSvg fill="#ffffff" className="w-1/2 h-full shrink-0" />
          <WaveSvg fill="#ffffff" className="w-1/2 h-full shrink-0" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[86px] opacity-45">
        <div className="wave-track wave-track-rev">
          <WaveSvg fill={palette.accent} className="w-1/2 h-full shrink-0" />
          <WaveSvg fill={palette.accent} className="w-1/2 h-full shrink-0" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[62px]">
        <div className="wave-track">
          <WaveSvg fill={into} className="w-1/2 h-full shrink-0" />
          <WaveSvg fill={into} className="w-1/2 h-full shrink-0" />
        </div>
      </div>
    </div>
  );
}
