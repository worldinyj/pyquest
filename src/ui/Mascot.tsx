import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type MascotState = 'idle' | 'cheer' | 'think' | 'oops' | 'sleep';
export type MascotColor = 'mint' | 'sky' | 'lavender' | 'peach' | 'lemon' | 'berry';
export type MascotSize = 'sm' | 'md' | 'lg';

export interface MascotProps {
  state?: MascotState;
  color?: MascotColor;
  size?: MascotSize;
  className?: string;
  label?: string;
}

const SIZE_CLASSES: Record<MascotSize, string> = {
  sm: 'h-14 w-14',
  md: 'h-24 w-24',
  lg: 'h-36 w-36',
};

const COLOR_VARS: Record<MascotColor, { main: string; belly: string; dark: string }> = {
  mint: {
    main: 'var(--mascot-mint)',
    belly: 'var(--mascot-mint-belly)',
    dark: 'var(--mascot-mint-dark)',
  },
  sky: {
    main: 'var(--mascot-sky)',
    belly: 'var(--mascot-sky-belly)',
    dark: 'var(--mascot-sky-dark)',
  },
  lavender: {
    main: 'var(--mascot-lavender)',
    belly: 'var(--mascot-lavender-belly)',
    dark: 'var(--mascot-lavender-dark)',
  },
  peach: {
    main: 'var(--mascot-peach)',
    belly: 'var(--mascot-peach-belly)',
    dark: 'var(--mascot-peach-dark)',
  },
  lemon: {
    main: 'var(--mascot-lemon)',
    belly: 'var(--mascot-lemon-belly)',
    dark: 'var(--mascot-lemon-dark)',
  },
  berry: {
    main: 'var(--mascot-berry)',
    belly: 'var(--mascot-berry-belly)',
    dark: 'var(--mascot-berry-dark)',
  },
};

export function Mascot({
  state = 'idle',
  color = 'mint',
  size = 'md',
  className,
  label,
}: MascotProps) {
  const palette = COLOR_VARS[color];
  const ariaLabel = label ?? `${COPY.ui.mascotName} - ${COPY.ui.mascotStates[state]}`;

  const headTransform =
    state === 'think'
      ? 'rotate(-5 58 54)'
      : state === 'oops'
        ? 'rotate(7 58 54)'
        : state === 'cheer'
          ? 'translate(0 -3)'
          : undefined;

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={ariaLabel}
      className={cn(
        'shrink-0 select-none overflow-visible',
        SIZE_CLASSES[size],
        state === 'cheer' && 'mascot-float',
        className,
      )}
    >
      {/* Ground shadow */}
      <ellipse cx="60" cy="108" rx="34" ry="6" fill="var(--line)" opacity="0.7" />

      {/* Curled tail tip */}
      <path
        d="M84 92 C98 92, 106 82, 100 72 C96 66, 89 71, 92 77"
        fill="none"
        stroke={palette.main}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="92" cy="77" r="3" fill={palette.belly} />

      {/* Lower coiled body */}
      <rect
        x="24"
        y="74"
        width="70"
        height="30"
        rx="15"
        fill={palette.dark}
      />
      <rect
        x="24"
        y="70"
        width="70"
        height="28"
        rx="14"
        fill={palette.main}
      />
      {/* Soft belly stripe */}
      <rect
        x="36"
        y="79"
        width="46"
        height="12"
        rx="6"
        fill={palette.belly}
      />
      <line
        x1="48"
        y1="80"
        x2="48"
        y2="90"
        stroke={palette.main}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <line
        x1="59"
        y1="80"
        x2="59"
        y2="90"
        stroke={palette.main}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <line
        x1="70"
        y1="80"
        x2="70"
        y2="90"
        stroke={palette.main}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Head group */}
      <g transform={headTransform}>
        {/* Cute head crest curl */}
        <path
          d="M54 27 C52 17, 63 14, 65 24"
          fill="none"
          stroke={palette.dark}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M54 27 C52 17, 63 14, 65 24"
          fill="none"
          stroke={palette.main}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Head shape */}
        <ellipse cx="58" cy="54" rx="31" ry="25" fill={palette.main} />
        {/* Subtle snout / chin highlight */}
        <ellipse
          cx="58"
          cy="63"
          rx="18"
          ry="10"
          fill={palette.belly}
          opacity="0.65"
        />

        {/* Sleep nightcap */}
        {state === 'sleep' && (
          <g>
            <path
              d="M34 40 C38 22, 64 16, 84 34 L76 42 C64 34, 46 35, 34 40 Z"
              fill="var(--primary)"
            />
            <rect
              x="31"
              y="36"
              width="52"
              height="8"
              rx="4"
              fill="var(--surface)"
              stroke="var(--line)"
              strokeWidth="1.5"
            />
            <circle cx="85" cy="34" r="5" fill="var(--accent)" />
          </g>
        )}

        {/* Rosy cheeks */}
        <ellipse
          cx="36"
          cy="59"
          rx="5.5"
          ry="3.2"
          fill="var(--mascot-cheek)"
          opacity="0.65"
        />
        <ellipse
          cx="80"
          cy="59"
          rx="5.5"
          ry="3.2"
          fill="var(--mascot-cheek)"
          opacity="0.65"
        />

        {/* Eyes by state */}
        {state === 'idle' && (
          <g className="mascot-blink">
            <circle cx="45" cy="51" r="5" fill="var(--mascot-eye)" />
            <circle cx="43.5" cy="49.2" r="1.8" fill="var(--mascot-highlight)" />
            <circle cx="71" cy="51" r="5" fill="var(--mascot-eye)" />
            <circle cx="69.5" cy="49.2" r="1.8" fill="var(--mascot-highlight)" />
          </g>
        )}

        {state === 'cheer' && (
          <g fill="none" stroke="var(--mascot-eye)" strokeWidth="3.2" strokeLinecap="round">
            <path d="M39 52 Q45 44 51 52" />
            <path d="M65 52 Q71 44 77 52" />
          </g>
        )}

        {state === 'think' && (
          <g>
            <circle cx="45" cy="51" r="5" fill="var(--mascot-eye)" />
            <circle cx="47" cy="49" r="1.8" fill="var(--mascot-highlight)" />
            <circle cx="71" cy="51" r="5" fill="var(--mascot-eye)" />
            <circle cx="73" cy="49" r="1.8" fill="var(--mascot-highlight)" />
            <path
              d="M66 42 Q71 39 76 41"
              fill="none"
              stroke={palette.dark}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {state === 'oops' && (
          <g>
            <circle cx="45" cy="52" r="5.2" fill="var(--mascot-eye)" />
            <circle cx="43.5" cy="50.5" r="2" fill="var(--mascot-highlight)" />
            <circle cx="71" cy="52" r="5.2" fill="var(--mascot-eye)" />
            <circle cx="69.5" cy="50.5" r="2" fill="var(--mascot-highlight)" />
            <path
              d="M40 43 L49 45"
              stroke={palette.dark}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M76 43 L67 45"
              stroke={palette.dark}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {state === 'sleep' && (
          <g fill="none" stroke="var(--mascot-eye)" strokeWidth="2.8" strokeLinecap="round">
            <path d="M40 53 Q45 58 50 53" />
            <path d="M66 53 Q71 58 76 53" />
          </g>
        )}

        {/* Mouth by state */}
        {state === 'idle' && (
          <path
            d="M51 61 Q58 67 65 61"
            fill="none"
            stroke="var(--mascot-eye)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}

        {state === 'cheer' && (
          <path
            d="M49 59 Q58 71 67 59 Z"
            fill="var(--mascot-cheek)"
            stroke="var(--mascot-eye)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        )}

        {state === 'think' && (
          <circle cx="60" cy="63" r="2.6" fill="var(--mascot-eye)" />
        )}

        {state === 'oops' && (
          <path
            d="M51 64 Q54.5 61 58 64 Q61.5 67 65 64"
            fill="none"
            stroke="var(--mascot-eye)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}

        {state === 'sleep' && (
          <ellipse cx="58" cy="63" rx="3" ry="2.2" fill="var(--mascot-eye)" opacity="0.7" />
        )}
      </g>

      {/* State-specific accent decorations */}
      {state === 'cheer' && (
        <g fill="var(--accent)">
          <path d="M18 28 L20 22 L22 28 L28 30 L22 32 L20 38 L18 32 L12 30 Z" />
          <path d="M97 22 L98.5 18 L100 22 L104 23.5 L100 25 L98.5 29 L97 25 L93 23.5 Z" />
          <circle cx="104" cy="44" r="3" fill="var(--primary)" />
        </g>
      )}

      {state === 'think' && (
        <g fill="var(--primary)" opacity="0.85">
          <circle cx="91" cy="36" r="2.5" />
          <circle cx="98" cy="28" r="3.8" />
          <circle cx="106" cy="18" r="5.5" />
        </g>
      )}

      {state === 'oops' && (
        <path
          d="M95 36 C95 36, 100 43, 100 46.5 C100 49.5, 97.8 51.5, 95 51.5 C92.2 51.5, 90 49.5, 90 46.5 C90 43, 95 36, 95 36 Z"
          fill="var(--gem)"
        />
      )}

      {state === 'sleep' && (
        <g
          className="mascot-sleep-z"
          fill="var(--primary)"
          fontFamily="var(--font-sans)"
          fontWeight="800"
        >
          <text x="89" y="25" fontSize="13">
            z
          </text>
          <text x="99" y="16" fontSize="17">
            Z
          </text>
        </g>
      )}
    </svg>
  );
}
