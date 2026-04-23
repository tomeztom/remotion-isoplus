import { useCurrentFrame, interpolate, useVideoConfig, Easing } from 'remotion';
import { COLORS } from '../constants';

export const Underground: React.FC = () => {
  const frame = useCurrentFrame();

  const wordDelay = 12;

  // Zeile 1 und Zeile 2 als je eine Zeile (nowrap) – kein Dreizeiler
  const line1 = ['Wir', 'haben', 'so', 'ein', 'schönes', 'Produkt', '–'];
  const line2 = ['und', 'es', 'ist', 'immer', 'unter', 'der', 'Erde.'];

  const getOpacity = (index: number) =>
    interpolate(frame, [index * wordDelay, index * wordDelay + 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  const getY = (index: number) =>
    interpolate(frame, [index * wordDelay, index * wordDelay + 20], [30, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });

  const subOpacity = interpolate(frame, [140, 180], [0, 1], { extrapolateRight: 'clamp' });

  const pipeY = interpolate(frame, [0, 210], [0, 80], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: COLORS.navy,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 280,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Untergrund-Gradient von unten */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: `${interpolate(frame, [0, 60], [0, 35], { extrapolateRight: 'clamp' })}%`,
          background: 'linear-gradient(to top, #0a0f1a 0%, rgba(10,15,26,0.8) 70%, transparent 100%)',
        }}
      />

      {/* Rohr-Querschnitt – konzentrisch, fährt von unten auf */}
      <div
        style={{
          position: 'absolute',
          bottom: `${-pipeY}px`,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 600,
        }}
      >
        {/* Außenring */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: `12px solid ${COLORS.yellow}`,
          opacity: 0.15,
        }} />
        {/* Innenring – konzentrisch über inset zentriert */}
        <div style={{
          position: 'absolute',
          inset: 90,
          borderRadius: '50%',
          border: `8px solid ${COLORS.yellow}`,
          opacity: 0.1,
        }} />
      </div>

      {/* Zitat */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 100px',
        }}
      >
        {/* Zeile 1 – nowrap verhindert den Dreizeiler */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            justifyContent: 'center',
            gap: '0 14px',
            marginBottom: 10,
          }}
        >
          {line1.map((word, i) => (
            <span
              key={i}
              style={{
                fontSize: 68,
                fontWeight: 800,
                fontFamily: 'sans-serif',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                color: word === 'schönes' ? COLORS.yellow : COLORS.white,
                opacity: getOpacity(i),
                transform: `translateY(${getY(i)}px)`,
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* Zeile 2 – ebenfalls nowrap */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            justifyContent: 'center',
            gap: '0 14px',
          }}
        >
          {line2.map((word, i) => (
            <span
              key={i}
              style={{
                fontSize: 68,
                fontWeight: 800,
                fontFamily: 'sans-serif',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                color: word === 'Erde.' ? COLORS.yellow : 'rgba(255,255,255,0.5)',
                opacity: getOpacity(i + line1.length),
                transform: `translateY(${getY(i + line1.length)}px)`,
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* Attribution */}
        <div
          style={{
            marginTop: 48,
            opacity: subOpacity,
            fontSize: 22,
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontFamily: 'sans-serif',
          }}
        >
          — Beobachtung bei Projektstart
        </div>
      </div>
    </div>
  );
};
