const WAVE_PATH =
  "M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z";

export function WaveSvg({ fill, className = "" }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={WAVE_PATH} fill={fill} />
    </svg>
  );
}

export function WaveDivider({ from, to, height = 56, slow = false, reverse = false }) {
  return (
    <div className="relative overflow-hidden" style={{ background: from, height }} aria-hidden="true">
      <div className={`wave-track ${slow ? "wave-track-slow" : ""} ${reverse ? "wave-track-rev" : ""}`}>
        <WaveSvg fill={to} className="w-1/2 h-full shrink-0" />
        <WaveSvg fill={to} className="w-1/2 h-full shrink-0" />
      </div>
    </div>
  );
}
