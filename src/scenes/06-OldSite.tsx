import { useCurrentFrame, interpolate, Easing, staticFile } from 'remotion';
import { COLORS } from '../constants';

export const OldSite: React.FC = () => {
  const frame = useCurrentFrame();

  const imgOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Slowly drift the image to simulate time passing
  const imgY = interpolate(frame, [0, 180], [0, -30], { extrapolateRight: 'clamp' });

  const labelOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });

  // Hard cut flash at the end – a white flash preparing for the new site
  const flashOpacity = interpolate(frame, [160, 175, 180], [0, 1, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#1a1a2e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Old site screenshot – desaturated and slightly degraded */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: imgOpacity,
        transform: `translateY(${imgY}px)`,
      }}>
        <img
          src={staticFile('homepage-old.png')}
          style={{
            width: '100%',
            height: '115%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />
      </div>

      {/* Vignette – stärker unten für Textlesbarkeit */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Label – unten links, auf dunklem Gradient */}
      <div style={{
        position: 'absolute',
        bottom: 80,
        left: 80,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        opacity: labelOpacity,
      }}>
        <div style={{
          fontSize: 13,
          letterSpacing: '6px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.45)',
          fontFamily: 'sans-serif',
          fontWeight: 500,
        }}>
          isoplus.de
        </div>
        <div style={{
          fontSize: 72,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          color: COLORS.yellow,
          letterSpacing: '-2px',
          textTransform: 'uppercase',
          lineHeight: 1,
        }}>
          Vorher.
        </div>
        <div style={{
          fontSize: 16,
          color: 'rgba(255,255,255,0.35)',
          fontFamily: 'sans-serif',
          letterSpacing: '3px',
          textTransform: 'uppercase',
        }}>
          Stand 2022
        </div>
      </div>

      {/* Hard cut flash */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: COLORS.white,
        opacity: flashOpacity,
        pointerEvents: 'none',
      }} />
    </div>
  );
};
