import { useCurrentFrame, interpolate, Video, Easing, staticFile } from 'remotion';
import { COLORS } from '../constants';

export const Film: React.FC = () => {
  const frame = useCurrentFrame();

  const overlayOpacity = interpolate(frame, [0, 30, 355, 390], [1, 0, 0, 1], { extrapolateRight: 'clamp' });
  const labelOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [30, 60], [20, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#000',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Video fullscreen */}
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
        startFrom={420}
      />

      {/* Overlay for fade in/out */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: '#000',
        opacity: overlayOpacity,
        pointerEvents: 'none',
      }} />

      {/* Label */}
      <div style={{
        position: 'absolute',
        top: 80,
        right: 80,
        opacity: labelOpacity,
        transform: `translateY(${labelY}px)`,
        textAlign: 'right',
      }}>
        <div style={{
          fontSize: 14,
          letterSpacing: '4px',
          textTransform: 'uppercase',
          color: COLORS.yellow,
          fontFamily: 'sans-serif',
          marginBottom: 8,
        }}>
          Imagefilm
        </div>
        <div style={{
          fontSize: 56,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          color: COLORS.white,
          lineHeight: 1,
          letterSpacing: '-1px',
          textTransform: 'uppercase',
        }}>
          Film.
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
        background: COLORS.yellow,
        opacity: labelOpacity,
      }} />
    </div>
  );
};
