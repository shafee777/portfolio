export function HeroWebGLFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 400 400"
        className="h-[82%] w-[82%] max-w-[420px]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="165" stroke="#526BFF" strokeOpacity="0.35" />
        <circle
          cx="200"
          cy="200"
          r="128"
          stroke="#9475FF"
          strokeOpacity="0.45"
          strokeDasharray="6 8"
        />
        <polygon
          points="200,52 330,126 330,274 200,348 70,274 70,126"
          stroke="#C7B8FF"
          strokeOpacity="0.3"
        />
        <circle cx="200" cy="200" r="54" fill="#111B35" stroke="#526BFF" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
