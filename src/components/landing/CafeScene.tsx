import "./CafeScene.css";

type CafeSceneProps = {
  /** whisper = quiet table; conversation = open talk */
  mood?: "whisper" | "conversation";
  className?: string;
};

/**
 * Shared café / chat illustration for hero + closing.
 * Hand-drawn SVG silhouettes — no stock photos or particles.
 */
export function CafeScene({
  mood = "whisper",
  className = "",
}: CafeSceneProps) {
  const isTalk = mood === "conversation";

  return (
    <figure
      className={`cafe-scene cafe-scene--${mood} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg
        className="cafe-scene__art"
        viewBox="0 0 420 240"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <defs>
          <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isTalk ? "#f0d8bc" : "#e8d4b8"} />
            <stop offset="100%" stopColor={isTalk ? "#f7efe0" : "#efe2cb"} />
          </linearGradient>
          <linearGradient id="cafeWindow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9eb5c8" />
            <stop offset="55%" stopColor="#c8d6b8" />
            <stop offset="100%" stopColor="#d9e2c4" />
          </linearGradient>
        </defs>

        <rect width="420" height="240" fill="url(#cafeWall)" rx="14" />

        {/* Window */}
        <rect x="278" y="28" width="110" height="88" rx="8" fill="url(#cafeWindow)" stroke="#231813" strokeWidth="3" />
        <line x1="333" y1="28" x2="333" y2="116" stroke="#231813" strokeWidth="2" />
        <line x1="278" y1="72" x2="388" y2="72" stroke="#231813" strokeWidth="2" />
        <rect x="278" y="108" width="110" height="8" fill="#ebd9c0" stroke="#231813" strokeWidth="2" />

        {/* Pendant light */}
        <line x1="210" y1="18" x2="210" y2="42" stroke="#231813" strokeWidth="2" />
        <path d="M186 42h48l-8 14h-32z" fill="#c1643e" stroke="#231813" strokeWidth="2" />

        {/* Table */}
        <ellipse cx="210" cy="178" rx="118" ry="18" fill="#d8bf9a" stroke="#231813" strokeWidth="3" />
        <rect x="198" y="178" width="24" height="36" rx="3" fill="#c4a882" stroke="#231813" strokeWidth="2" />

        {/* Left person */}
        <g transform="translate(118,98)">
          <ellipse cx="28" cy="18" rx="18" ry="17" fill="#c1643e" stroke="#231813" strokeWidth="2.5" />
          <path d="M6 42c4-16 46-16 50 0v38H6z" fill="#9a4a2c" stroke="#231813" strokeWidth="2.5" />
          <path d="M-2 78h62v8H-2z" fill="#7d8f67" stroke="#231813" strokeWidth="2" />
        </g>

        {/* Right person */}
        <g transform="translate(246,98)">
          <ellipse cx="28" cy="18" rx="18" ry="17" fill="#7d8f67" stroke="#231813" strokeWidth="2.5" />
          <path d="M6 42c4-16 46-16 50 0v38H6z" fill="#5c6b4a" stroke="#231813" strokeWidth="2.5" />
          <path d="M-2 78h62v8H-2z" fill="#c1643e" stroke="#231813" strokeWidth="2" />
        </g>

        {/* Mugs */}
        <rect x="168" y="158" width="18" height="16" rx="3" fill="#fffdf8" stroke="#231813" strokeWidth="2" />
        <path d="M186 162h6v8h-6" fill="none" stroke="#231813" strokeWidth="2" />
        <rect x="234" y="158" width="18" height="16" rx="3" fill="#fffdf8" stroke="#231813" strokeWidth="2" />
        <path d="M252 162h6v8h-6" fill="none" stroke="#231813" strokeWidth="2" />

        {/* Speech */}
        {isTalk ? (
          <g className="cafe-scene__speech cafe-scene__speech--open">
            <rect x="156" y="58" width="108" height="36" rx="16" fill="#fffdf8" stroke="#231813" strokeWidth="2.5" />
            <text
              x="210"
              y="82"
              textAnchor="middle"
              fontFamily="Baloo 2, system-ui, sans-serif"
              fontSize="15"
              fontWeight="800"
              fill="#231813"
            >
              Let’s talk.
            </text>
          </g>
        ) : (
          <g className="cafe-scene__speech">
            <circle cx="198" cy="72" r="5" fill="#fffdf8" stroke="#231813" strokeWidth="2" />
            <circle cx="214" cy="72" r="5" fill="#fffdf8" stroke="#231813" strokeWidth="2" />
            <circle cx="230" cy="72" r="5" fill="#fffdf8" stroke="#231813" strokeWidth="2" />
          </g>
        )}
      </svg>
      <figcaption className="cafe-scene__caption">
        {isTalk ? "From whisper to conversation" : "A quiet start"}
      </figcaption>
    </figure>
  );
}
