import { useCurrentFrame, useVideoConfig, interpolate, spring, Video, Easing, staticFile } from 'remotion';
import { COLORS } from '../constants';

export const Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [30, 60], [40, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' });

  const overlayOpacity = interpolate(frame, [0, 20, 120, 150], [1, 0.45, 0.45, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: '#000' }}>
      {/* Hero video */}
      <Video
        src={staticFile('hero-video-web.mp4')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        volume={0}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `rgba(0,0,0,${overlayOpacity})`,
        transition: 'none',
      }} />

      {/* Bottom gradient */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
        background: `linear-gradient(to top, ${COLORS.navy} 0%, transparent 100%)`,
      }} />

      {/* Text */}
      <div style={{
        position: 'absolute',
        bottom: 120,
        left: 120,
        right: 120,
      }}>
        <div style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontFamily: 'sans-serif',
          fontSize: 96,
          fontWeight: 900,
          color: COLORS.white,
          lineHeight: 1,
          letterSpacing: '-2px',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}>
          Der Weg der
          <span style={{ color: COLORS.yellow }}> hübschen Braut.</span>
        </div>

        <div style={{
          opacity: subOpacity,
          fontFamily: 'sans-serif',
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          fontWeight: 400,
        }}>
          isoplus · Connecting District Energy
        </div>
      </div>

      {/* Yellow accent line */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: `${interpolate(frame, [40, 100], [0, 100], { extrapolateRight: 'clamp' })}%`,
        height: 4,
        background: COLORS.yellow,
      }} />
    </div>
  );
};
