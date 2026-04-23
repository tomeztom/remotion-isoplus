import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS } from '../constants';

export const Social: React.FC = () => {
  const frame = useCurrentFrame();

  // ── Hintergrund-Akzentlinie ────────────────────────────────────────────────
  const lineW = interpolate(frame, [0, 50], [0, 100], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // ── Eyebrow ────────────────────────────────────────────────────────────────
  const eyebrowOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const eyebrowY = interpolate(frame, [10, 35], [16, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // ── "LinkedIn." – Clip-Reveal ──────────────────────────────────────────────
  const line1Y = interpolate(frame, [28, 44], [90, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // ── Zeile 2: "Neu aufgesetzt." ─────────────────────────────────────────────
  const line2Y = interpolate(frame, [50, 66], [90, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // ── Zeile 3: "Konsequent zur Marke." ──────────────────────────────────────
  const line3Y = interpolate(frame, [68, 84], [90, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // ── Subline ────────────────────────────────────────────────────────────────
  const subOpacity = interpolate(frame, [110, 145], [0, 1], { extrapolateRight: 'clamp' });
  const subY = interpolate(frame, [110, 145], [12, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const clipStyle = (y: number): React.CSSProperties => ({
    overflow: 'hidden' as const,
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: COLORS.navy,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingLeft: 120,
        paddingRight: 120,
      }}
    >
      {/* Gelbe Akzentlinie oben */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${lineW}%`,
          height: 5,
          background: COLORS.yellow,
        }}
      />

      {/* Subtiles Dot-Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(253,235,25,0.05) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Eyebrow */}
      <div
        style={{
          opacity: eyebrowOpacity,
          transform: `translateY(${eyebrowY}px)`,
          fontSize: 13,
          letterSpacing: '6px',
          textTransform: 'uppercase',
          color: COLORS.yellow,
          fontFamily: 'sans-serif',
          fontWeight: 600,
          marginBottom: 24,
          position: 'relative',
          zIndex: 2,
        }}
      >
        Social Media · LinkedIn
      </div>

      {/* Haupttext – drei Zeilen, je Clip-Reveal */}
      <div style={{ position: 'relative', zIndex: 2 }}>

        {/* "LinkedIn." */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontSize: 160,
              fontWeight: 900,
              fontFamily: 'sans-serif',
              color: COLORS.white,
              lineHeight: 0.95,
              letterSpacing: '-5px',
              textTransform: 'uppercase',
              transform: `translateY(${line1Y}px)`,
            }}
          >
            LinkedIn.
          </div>
        </div>

        {/* "Neu aufgesetzt." */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              fontFamily: 'sans-serif',
              color: COLORS.yellow,
              lineHeight: 1.05,
              letterSpacing: '-3px',
              textTransform: 'uppercase',
              transform: `translateY(${line2Y}px)`,
            }}
          >
            Neu aufgesetzt.
          </div>
        </div>

        {/* "Konsequent zur Marke." */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 300,
              fontFamily: 'sans-serif',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.05,
              letterSpacing: '-2px',
              textTransform: 'uppercase',
              transform: `translateY(${line3Y}px)`,
            }}
          >
            Konsequent zur Marke.
          </div>
        </div>
      </div>

      {/* Subline */}
      <div
        style={{
          marginTop: 48,
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          fontSize: 18,
          color: 'rgba(255,255,255,0.28)',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          fontFamily: 'sans-serif',
          fontWeight: 400,
          position: 'relative',
          zIndex: 2,
        }}
      >
        isoplus Group · Corporate Social Media
      </div>
    </div>
  );
};
