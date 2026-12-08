
import { MAX_WRONG_GUESSES } from "../Hangman.logic";

interface Props {
  wrongGuesses: number;
}

export function Drawing({ wrongGuesses }: Props) {
  const visibleParts = Math.min(
    Math.max(wrongGuesses, 0),
    MAX_WRONG_GUESSES
  );

  const parts = [
    // 1. Head
    <circle
      key="head"
      cx="160"
      cy="65"
      r="20"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.65s"
        fill="freeze"
      />
    </circle>,

    // 2. Body
    <path
      key="body"
      d="M160 85 V145"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.55s"
        fill="freeze"
      />
    </path>,

    // 3. Left arm
    <path
      key="left-arm"
      d="M160 105 L130 125"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.45s"
        fill="freeze"
      />
    </path>,

    // 4. Right arm
    <path
      key="right-arm"
      d="M160 105 L190 125"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.45s"
        fill="freeze"
      />
    </path>,

    // 5. Left leg
    <path
      key="left-leg"
      d="M160 145 L132 180"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.5s"
        fill="freeze"
      />
    </path>,

    // 6. Right leg
    <path
      key="right-leg"
      d="M160 145 L188 180"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.5s"
        fill="freeze"
      />
    </path>,

    // 7. Left hand
    <path
      key="left-hand"
      d="M130 125 L122 119 M130 125 L121 127 M130 125 L125 134"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.4s"
        fill="freeze"
      />
    </path>,

    // 8. Right hand
    <path
      key="right-hand"
      d="M190 125 L198 119 M190 125 L199 127 M190 125 L195 134"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.4s"
        fill="freeze"
      />
    </path>,

    // 9. Left foot
    <path
      key="left-foot"
      d="M132 180 L118 183"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.4s"
        fill="freeze"
      />
    </path>,

    // 10. Right foot
    <path
      key="right-foot"
      d="M188 180 L202 183"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="1"
        to="0"
        dur="0.4s"
        fill="freeze"
      />
    </path>,
  ];

  return (
    <div className="flex items-center justify-center rounded-lg bg-[#f0f0e9] p-5 w-full">
      <svg
        viewBox="0 0 240 210"
        className="h-52 w-full max-w-[260px]"
        fill="none"
        stroke="#71836b"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label={`Hangman drawing: ${visibleParts} of ${MAX_WRONG_GUESSES} incorrect guesses`}
        role="img"
      >
        {/* Base */}
        <path d="M35 195 H205" />

        {/* Vertical pole */}
        <path d="M65 195 V15 H160 V45" />

        {/* Hanging parts */}
        {parts.slice(0, visibleParts)}
      </svg>
    </div>
  );
}
