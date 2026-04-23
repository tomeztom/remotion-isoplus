import { useCurrentFrame, interpolate, spring, useVideoConfig, Easing } from 'remotion';
import { COLORS } from '../constants';

export const Braut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quoteScale = spring({ frame, fps, config: { damping: 14, stiffness: 120 }, from: 0.85, to: 1 });
  const quoteOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  const nameOpacity = interpolate(frame, [50, 80], [0, 1], { extrapolateRight: 'clamp' });
  const nameX = interpolate(frame, [50, 80], [30, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const bgScale = interpolate(frame, [0, 150], [1, 1.06], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: COLORS.yellow,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Big circle background */}
      <div style={{
        position: 'absolute',
        width: 1200,
        height: 1200,
        borderRadius: '50%',
        background: 'rgba(0,0,0,0.06)',
        transform: `scale(${bgScale})`,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '0 120px',
      }}>
        {/* Opening quote mark */}
        <div style={{
          fontSize: 200,
          lineHeight: 0.6,
          color: 'rgba(0,0,0,0.1)',
          fontFamily: 'Georgia, serif',
          marginBottom: 24,
          opacity: quoteOpacity,
        }}>
          "
        </div>

        <div style={{
          fontSize: 88,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          color: COLORS.navy,
          lineHeight: 1.1,
          letterSpacing: '-2px',
          textTransform: 'uppercase',
          opacity: quoteOpacity,
          transform: `scale(${quoteScale})`,
        }}>
          Macht die<br />
          Braut schön!
        </div>

        <div style={{
          marginTop: 56,
          opacity: nameOpacity,
          transform: `translateX(${nameX}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}>
          <div style={{
            width: 60,
            height: 3,
            background: COLORS.navy,
            marginBottom: 16,
          }} />
          <div style={{
            fontSize: 26,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            color: COLORS.navy,
            letterSpacing: '1px',
          }}>
            Oliver Frey
          </div>
          <div style={{
            fontSize: 18,
            fontFamily: 'sans-serif',
            color: 'rgba(20,27,46,0.6)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Investor · Projektstart 2023
          </div>
        </div>
      </div>
    </div>
  );
};
