import { useCurrentFrame, interpolate, staticFile, Easing } from 'remotion';
import { COLORS } from '../constants';

/**
 * 8 Fotos · je 37 Frames (≈1.23s) · 8-Frame Crossfade · 10s gesamt
 *
 * Reihenfolge:
 * 01 – Weite Werkshalle mit Rohrrollen (Überblick)
 * 02 – Lagerhalle mit gelbem Kran und Rohren (Dimension)
 * 03 – Mitarbeiter schleift, Funken sprühen (Aktion)
 * 04 – Schweißbereich (Handwerk)
 * 05 – Rohre mit gelben Kappen auf Fertigungslinie (Produkt)
 * 06 – S/W Rohrquerschnitte (Abstrakt / Bildmarken-Echo)
 * 07 – Mitarbeiter mit isoplus-Rohr (Marke trifft Produkt)
 * 08 – Qualitätskontrolle am Mikroskop (Präzision)
 */

const PHOTOS = [
  staticFile('werk_01.jpg'),
  staticFile('werk_02.jpg'),
  staticFile('werk_03.jpg'),
  staticFile('werk_04.jpg'),
  staticFile('werk_05.jpg'),
  staticFile('werk_06.jpg'),
  staticFile('werk_07.jpg'),
  staticFile('werk_08.jpg'),
];

const PER_PHOTO = 37;  // Frames pro Foto
const FADE     = 8;    // Crossfade-Frames

export const Werksbesichtigung: React.FC = () => {
  const frame = useCurrentFrame();

  // Fortschrittsbalken unten
  const TOTAL = PHOTOS.length * PER_PHOTO;
  const progressW = interpolate(frame, [0, TOTAL], [0, 100], { extrapolateRight: 'clamp' });

  // Eyebrow + Label – einmalig einblenden
  const labelOpacity = interpolate(frame, [8, 28], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── FOTOS – gestapelt, Crossfade + Ken Burns ── */}
      {PHOTOS.map((src, i) => {
        const start = i * PER_PHOTO;
        const end   = start + PER_PHOTO;

        // Opacity: fade in → hold → fade out
        const opacity = interpolate(
          frame,
          [start, start + FADE, end - FADE, end],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        if (opacity <= 0) return null;

        // Ken Burns: nur subtiler Zoom, kein Pan (GPU-schonend)
        const zoomDir = i % 2 === 0 ? 1 : -1;
        const progress = interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const scale = 1 + zoomDir * progress * 0.04;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              opacity,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
              willChange: 'opacity, transform',
            }}
          >
            <img
              src={src}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
              }}
            />
          </div>
        );
      })}

      {/* Dunkler Gradient oben + unten für Label-Lesbarkeit */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 25%),
            linear-gradient(to top,   rgba(0,0,0,0.65) 0%, transparent 30%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Label oben links */}
      <div
        style={{
          position: 'absolute',
          top: 70,
          left: 80,
          opacity: labelOpacity,
          zIndex: 5,
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: '6px',
            textTransform: 'uppercase',
            color: COLORS.yellow,
            fontFamily: 'sans-serif',
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          Werksbesichtigung · Hohenberg
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            fontFamily: 'sans-serif',
            color: COLORS.white,
            lineHeight: 1,
            letterSpacing: '-1px',
            textTransform: 'uppercase',
          }}
        >
          Das Produkt.
          <br />
          <span style={{ color: COLORS.yellow }}>Hautnah.</span>
        </div>
      </div>

      {/* Fortschrittsbalken unten */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: `${progressW}%`,
          height: 4,
          background: COLORS.yellow,
          zIndex: 5,
          transition: 'none',
        }}
      />

      {/* Foto-Zähler unten rechts */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          right: 80,
          opacity: labelOpacity,
          zIndex: 5,
          fontSize: 13,
          letterSpacing: '3px',
          color: 'rgba(255,255,255,0.45)',
          fontFamily: 'sans-serif',
          fontWeight: 500,
        }}
      >
        {Math.min(Math.floor(frame / PER_PHOTO) + 1, PHOTOS.length)}/{PHOTOS.length}
      </div>
    </div>
  );
};
